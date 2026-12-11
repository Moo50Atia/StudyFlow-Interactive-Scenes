"""Request-boundary checks; these do not claim live PDF coverage or quality."""
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from Generating.lesson_workflow import LessonWorkflow, load_prompts, run_interactive
from Generating.pipeline import Pipeline


class FakeChat:
    def __init__(self, responses):
        self.responses = iter(responses)
        self.requests = []

    def send_message(self, message):
        self.requests.append(message)
        return SimpleNamespace(text=next(self.responses))

    def get_history(self):
        return []


def completion(number):
    return (f'Lecture: Example\nLec{number} (Sec1):\n"Comparison: objects highlight."\n'
            f"✅ Lesson {number} Completed. Awaiting 'Continue' for the next lesson.")


class ExactWorkflowTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.output = Path(self.tmp.name) / 'new-run'
        self.prompts = load_prompts()

    def workflow(self, responses):
        self.chat = FakeChat(responses)
        return LessonWorkflow(self.chat, 'native-pdf-part', self.output, self.prompts)

    def test_only_owner_messages_and_one_request_per_continue(self):
        workflow = self.workflow(['Chapter => Example', 'System Ready', completion(1), completion(2)])
        workflow.start()
        self.assertEqual(self.chat.requests, [
            ['native-pdf-part', self.prompts['divide']],
            [self.prompts['steps'], self.prompts['execution']],
        ])
        for number in (1, 2):
            self.assertEqual(workflow.continue_lesson('Continue'), completion(number))
            self.assertEqual(len(self.chat.requests), 2 + number)
            self.assertEqual((self.output / f'lesson-{number:03d}.md').read_text(), completion(number))
        self.assertEqual((self.output / 'map.md').read_text(), 'Chapter => Example')
        self.assertEqual(self.chat.requests[2:], ['Continue', 'Continue'])

    def test_initialization_violation_stops_before_any_lesson(self):
        workflow = self.workflow(['Chapter => Example', 'System Ready\nExtra instructions'])
        with self.assertRaisesRegex(RuntimeError, 'exactly System Ready'):
            workflow.start()
        with self.assertRaises(RuntimeError):
            workflow.continue_lesson('Continue')
        self.assertEqual(len(self.chat.requests), 2)

    def test_bad_completion_cannot_advance_or_retry_with_changed_history(self):
        workflow = self.workflow(['Chapter => Example', 'System Ready', completion(2)])
        workflow.start()
        with self.assertRaisesRegex(RuntimeError, 'completion marker'):
            workflow.continue_lesson('Continue')
        self.assertEqual(workflow.lesson_number, 0)
        self.assertEqual((self.output / 'lesson-001.md').read_text(), completion(2))
        with self.assertRaises(RuntimeError):
            workflow.continue_lesson('Continue')
        self.assertEqual(len(self.chat.requests), 3)

    def test_other_input_and_existing_outputs_never_send_requests(self):
        workflow = self.workflow(['Chapter => Example', 'System Ready'])
        workflow.start()
        with self.assertRaises(ValueError):
            workflow.continue_lesson('continue')
        with self.assertRaises(FileExistsError):
            workflow.start()
        self.assertEqual(len(self.chat.requests), 2)

    def test_sdk_receives_native_pdf_and_no_hidden_system_or_json_config(self):
        pdf = Path(self.tmp.name) / 'source.pdf'
        pdf.write_bytes(b'%PDF-test')
        chat = FakeChat(['Chapter => Example', 'System Ready', completion(1)])
        captured = {}

        class Client:
            def __init__(self, **kwargs):
                captured['client'] = kwargs
                self.files = SimpleNamespace(upload=self.upload, delete=self.delete)
                self.chats = SimpleNamespace(create=self.create)
            def __enter__(self): return self
            def __exit__(self, *args): return False
            def upload(self, **kwargs):
                captured['upload'] = kwargs
                return SimpleNamespace(name='test-pdf')
            def delete(self, **kwargs): captured['delete'] = kwargs
            def create(self, **kwargs):
                captured['chat'] = kwargs
                return chat

        modules = {
            'google': SimpleNamespace(genai=SimpleNamespace(Client=Client)),
            'dotenv': SimpleNamespace(dotenv_values=lambda path: {}),
        }
        with patch.dict('sys.modules', modules), patch('builtins.input', side_effect=['Continue', 'Quit']), patch('builtins.print'):
            run_interactive(pdf, self.output, api_key='test-key', model='test-model')
        self.assertEqual(captured['chat'], {'model': 'test-model'})
        self.assertEqual(captured['upload'], {'file': str(pdf)})
        self.assertEqual(chat.requests[0][1], self.prompts['divide'])
        self.assertEqual(chat.requests[1], [self.prompts['steps'], self.prompts['execution']])
        self.assertEqual(chat.requests[2:], ['Continue'])

    def test_legacy_prompt_stages_cannot_send_competing_instructions(self):
        pipeline = object.__new__(Pipeline)
        for stage in ('route', 'structure', 'knowledge_graph', 'questions', 'sections', 'validate', 'view_map', 'view_prompt'):
            with self.subTest(stage=stage), self.assertRaisesRegex(RuntimeError, 'Legacy AI stage disabled'):
                pipeline.run_stage(stage)

    def test_full_pipeline_uses_exact_workflow_instead_of_legacy_stages(self):
        pipeline = object.__new__(Pipeline)
        pipeline._ai_provider = 'gemini'
        pipeline._api_key = None
        pipeline._ai_model = 'test-model'
        pipeline.material_dir = Path(self.tmp.name)
        pipeline.run_id = 'test-run'
        with patch('Generating.lesson_workflow.run_interactive') as run:
            pipeline.run_full('source.pdf', stop_after='view_prompt')
        run.assert_called_once_with(
            'source.pdf', Path(self.tmp.name) / 'lesson-workflow-test-run',
            api_key=None, model='test-model',
        )


if __name__ == '__main__':
    unittest.main()
