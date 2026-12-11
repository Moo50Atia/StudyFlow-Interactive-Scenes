"""Native-PDF conversation using only the owner's three prompt sources.

No structured-output adapter, route template, source extraction, or prompt cache.
Each Continue is one model turn in the same PDF/map conversation.
"""

import argparse
import json
import os
import re
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[2]


def load_prompts(root=REPO_ROOT):
    root = Path(root)
    return {
        "divide": (root / "prompts/lesson-workflow/divide.txt").read_text(),
        "steps": (root / "steps.txt").read_text(),
        "execution": (root / "prompts/lesson-workflow/execution.txt").read_text(),
    }


class LessonWorkflow:
    def __init__(self, chat, pdf_part, output_dir, prompts=None):
        self.chat = chat
        self.pdf_part = pdf_part
        self.output_dir = Path(output_dir)
        self.prompts = prompts if prompts is not None else load_prompts()
        self.lesson_number = 0
        self.ready = False
        self.failed = False

    def _save(self, filename, text):
        (self.output_dir / filename).write_text(text, encoding="utf-8")

    def start(self):
        # Never overwrite a historical map, completed lesson, or prompt snapshot.
        self.output_dir.mkdir(parents=True, exist_ok=False)
        for name, text in self.prompts.items():
            self._save(f"input-{name}.txt", text)
        result = self.chat.send_message([self.pdf_part, self.prompts["divide"]])
        text = result.text or ""
        self._save("map.md", text)
        if not text.strip():
            raise RuntimeError("Gemini returned an empty structural map; stopped.")
        # Framework precedes the execution protocol, as in the owner's workflow.
        result = self.chat.send_message([
            self.prompts["steps"], self.prompts["execution"],
        ])
        text = result.text or ""
        self._save("initialization.txt", text)
        if text.strip() != "System Ready":
            raise RuntimeError("Expected exactly System Ready; response saved; stopped.")
        self.ready = True
        return (self.output_dir / "map.md").read_text()

    def continue_lesson(self, command):
        if not self.ready or self.failed:
            raise RuntimeError("Workflow is not ready; no request was made.")
        if command != "Continue":
            raise ValueError("Only the exact command Continue advances a lesson.")
        number = self.lesson_number + 1
        result = self.chat.send_message("Continue")
        text = result.text or ""
        # Save the original response even when the model violates the protocol.
        self._save(f"lesson-{number:03d}.md", text)
        footer = re.search(
            r"✅ Lesson \[?(\d+)\]? Completed\. Awaiting 'Continue' for the next lesson\.",
            text.strip(),
        )
        if not footer or footer.end() != len(text.strip()) or int(footer[1]) != number:
            self.failed = True
            raise RuntimeError("Missing or unexpected lesson completion marker; saved; stopped.")
        self.lesson_number = number
        return text


def run_interactive(pdf_path, output_dir, *, api_key=None, model=None):
    # Lazy SDK imports keep prompt inspection and local contract checks offline.
    from google import genai
    from dotenv import dotenv_values

    env = dotenv_values(REPO_ROOT / ".env")
    key = api_key or os.environ.get("GEMINI_API_KEY") or env.get("GEMINI_API_KEY")
    if not key:
        raise ValueError("Set GEMINI_API_KEY in the environment or project .env.")
    pdf_path = Path(pdf_path).resolve(strict=True)
    if pdf_path.suffix.lower() != ".pdf":
        raise ValueError("The source must be a PDF.")
    if Path(output_dir).exists():
        raise FileExistsError("Choose a new output directory to preserve prior results.")
    chosen_model = model or os.environ.get("GEMINI_MODEL") or env.get("GEMINI_MODEL") or "gemini-3.5-flash-lite"
    with genai.Client(api_key=key) as client:
        source = client.files.upload(file=str(pdf_path))
        try:
            # Deliberately no system_instruction, JSON mode, or other instructions.
            chat = client.chats.create(model=chosen_model)
            workflow = LessonWorkflow(chat, source, output_dir)
            try:
                print(workflow.start())
                print("System Ready")
                while True:
                    try:
                        command = input("Type Continue for one lesson, or Quit: ")
                    except EOFError:
                        break
                    if command == "Quit":
                        break
                    if command != "Continue":
                        print("Use Continue or Quit; no request made.")
                        continue
                    print(workflow.continue_lesson(command))
            finally:
                if workflow.output_dir.is_dir():
                    # Audit model turns without reconstructing or rewriting them.
                    history = [item.model_dump(mode="json", exclude_none=True)
                               for item in chat.get_history()]
                    workflow._save("conversation.json", json.dumps(history, ensure_ascii=False, indent=2))
                    workflow._save("run.json", json.dumps({
                        "source_pdf": str(pdf_path), "model": chosen_model,
                        "completed_lessons": workflow.lesson_number,
                        "ready": workflow.ready, "failed": workflow.failed,
                    }, indent=2))
        finally:
            client.files.delete(name=source.name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--model")
    args = parser.parse_args()
    run_interactive(args.input, args.output, model=args.model)


if __name__ == "__main__":
    main()
