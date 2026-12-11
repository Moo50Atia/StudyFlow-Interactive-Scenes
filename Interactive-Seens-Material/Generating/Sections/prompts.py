"""
Section Prompts — Prompt templates for educational section generation.

Historical JSON adapter for the subject-independent First step.
The active owner workflow uses steps.txt directly; no medical route is injected.
"""

SECTION_SYSTEM_PROMPT = """You are an educational content architect specializing in
deep conceptual understanding and student-friendly learning.
Your task is NOT summarization. Your task is to decompose and restructure
educational content into rich, visualization-ready sections.
Output ONLY valid JSON."""


def get_section_generation_prompt(
    lesson_title: str,
    lesson_text: str,
    route: str = "General",
    domain: str = "",
    kg_data: dict = None,
    questions_data: dict = None,
) -> str:
    """
    Generate the prompt for creating educational sections from a lesson.

    This implements the "First Step" from the route templates.

    Args:
        lesson_title: Title of the lesson.
        lesson_text: The raw text content of the lesson.
        route: The material route (Medical, Engineering, etc.).
        domain: The specific domain.

    Returns:
        Complete prompt string for the AI.
    """
    section_fields = """For each Section, generate EXACTLY:
- section_identity: What this section covers
- core_understanding: The key concept to grasp
- visual_first_explanation: How to visualize this concept
- visual_scene_script: Step-by-step visual narrative
- dynamic_view_blueprint: Interactive visualization specification
- visual_learning_outcome: What the student should understand visually
- concept_check: A quick self-check question
- conceptual_summary: Brief recap
- arabic_explanation: شرح للجزء بالعامية المصرية
- formulas: القوانين (إن وُجدت)
- real_life_example: إسقاط على مثال أو موقف من الحياة اليومية لتثبيت الفهم"""

    return f"""You will process ONE educational lesson.

LESSON: {lesson_title}

TASK:
1. Identify all implicit and explicit Sections in this lesson.
2. Infer logical Sections if headings are missing.
3. Treat each Section as an independent learning unit.

{section_fields}

RULES:
- This is a SINGLE Lesson, not a full course.
- Do NOT add exam-style questions.
- Do NOT reference Dynamic View engines explicitly.
- Focus on clarity, intuition, and visualization readiness.
- Keep explanations student-oriented and simple.
- Each section must include source_pages: the list of page numbers from the source PDF.

OUTPUT FORMAT — Valid JSON:
{{
    "lesson_id": "...",
    "lesson_title": "{lesson_title}",
    "sections": [
        {{
            "section_id": "S1",
            "title": "Section Title",
            "source_pages": [44, 45],
            "core_concept": "...",
            "visual_metaphor": "...",
            "key_misconception": "...",
            "content": {{
                "section_identity": "...",
                "core_understanding": "...",
                "visual_explanation": "...",
                "scene_script": "...",
                "dynamic_view_blueprint": "...",
                "learning_outcome": "...",
                "concept_check": "...",
                "summary": "...",
                "arabic_explanation": "...",
                "formulas": "...",
                "real_life_example": "..."
            }}
        }}
    ]
}}
LESSON TEXT:
{lesson_text[:12000]}"""
