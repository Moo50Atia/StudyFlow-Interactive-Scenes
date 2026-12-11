"""Legacy adapters must never substitute medical teaching rules by route."""
import unittest

from Generating.Structure.prompts import get_structure_extraction_prompt
from Generating.Sections.prompts import get_section_generation_prompt
from Generating.DynamicView.prompts import get_view_mapping_prompt, get_prompt_generation_prompt


class SubjectNeutralPromptTests(unittest.TestCase):
    def test_structure_is_identical_across_subject_metadata(self):
        baseline = get_structure_extraction_prompt('source')
        self.assertEqual(baseline, get_structure_extraction_prompt('source', 'Medical', 'Endocrinology'))
        self.assertEqual(baseline, get_structure_extraction_prompt('source', 'Engineering', 'Circuits'))

    def test_first_has_same_eleven_fields_and_no_route_or_assessment_injection(self):
        baseline = get_section_generation_prompt('Lesson', 'original text')
        actual = get_section_generation_prompt('Lesson', 'original text', 'Medical', 'Medicine',
                                              kg_data={'test':'extra'}, questions_data={'test':'extra'})
        self.assertEqual(baseline, actual)
        self.assertIn('core_understanding', actual)
        self.assertIn('real_life_example', actual)
        for injected in ('core_pathological_mechanism', 'hemodynamics', 'clinical_scenario', 'Assessment Alignment'):
            self.assertNotIn(injected, actual)

    def test_second_and_third_do_not_add_medical_objects_or_perspectives(self):
        sections = [{'section_id':'S1','title':'Content','core_concept':'Fact'}]
        self.assertEqual(get_view_mapping_prompt('Lesson', sections),
                         get_view_mapping_prompt('Lesson', sections, 'Medical'))
        mapping = {'section_id':'S1','view_name':'Example','perspectives':['a','b']}
        self.assertEqual(get_prompt_generation_prompt('Lesson', mapping, {}),
                         get_prompt_generation_prompt('Lesson', mapping, {}, 'Medical'))


if __name__ == '__main__':
    unittest.main()
