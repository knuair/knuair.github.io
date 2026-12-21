#!/usr/bin/env python3
"""Refresh student details and publication links from the two data files."""
import json
from pathlib import Path

from student_profiles import render_student_page

ROOT = Path(__file__).resolve().parents[1]
publications = json.loads((ROOT / "data/publications.json").read_text())
page, before, after = render_student_page(ROOT, publications)
if before != after:
    page.write_text(after)
print("Rendered student profiles and paper links.")
