#!/usr/bin/env python3
"""Compatibility CLI for the owner's exact PDF → map → Continue workflow."""
import argparse
from pathlib import Path

from Generating.lesson_workflow import run_interactive


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input', '-i', required=True, type=Path)
    parser.add_argument('--output-base', '-o', required=True, type=Path)
    parser.add_argument('--model')
    parser.add_argument('--provider', choices=['gemini'], default='gemini')
    args = parser.parse_args()
    source = args.input.resolve(strict=True)
    pdfs = sorted(source.glob('*.pdf')) if source.is_dir() else [source]
    if not pdfs:
        parser.error('No PDFs found.')
    outputs = [args.output_base / pdf.stem for pdf in pdfs]
    if any(output.exists() for output in outputs):
        parser.error('Choose a new output base; prior results are preserved.')
    for pdf, output in zip(pdfs, outputs):
        run_interactive(pdf, output, model=args.model)


if __name__ == '__main__':
    main()
