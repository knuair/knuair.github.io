"""Build student cards using the author names and identifiers from Publications."""

import html
import json
import re
from urllib.parse import urlparse


ROLES = {"graduate": "M.S. student", "undergraduate": "Undergraduate student"}


def render_profile(profile, role, papers):
    name = profile['name']
    profile_link = ''
    url = profile.get('homepage', '').strip()
    if url:
        parsed = urlparse(url)
        if parsed.scheme not in ('https', 'http') or not parsed.netloc:
            raise ValueError(f'Invalid homepage URL for {name}')
        accessible_label = html.escape(f"Profile of {name}", quote=True)
        profile_link = (
            f'<a class="person-card__homepage" href="{html.escape(url, quote=True)}"'
            f' aria-label="{accessible_label}">[Profile]</a>'
        )
    since = profile["since"]
    if type(since) is not int:
        raise ValueError(f"Expected a start year for {name}")
    card = (
        '<div class="person-card__heading">'
        f'<h3 class="person-card__name">{html.escape(name)}</h3>{profile_link}</div>'
        f'<p class="person-card__position">{role} <span>· Since {since}</span></p>'
    )
    interests = profile.get("research_interests", [])
    if not isinstance(interests, list) or any(
        not isinstance(topic, str) or not topic.strip() for topic in interests
    ):
        raise ValueError(f"Expected a list of research interests for {name}")
    if interests:
        topics = " · ".join(f'<span>{html.escape(topic.strip())}</span>' for topic in interests)
        card += (
            '<p class="person-card__research">'
            '<span class="person-card__label">Research<span class="visually-hidden"> interests</span>:</span> '
            f'<span class="person-card__topics">{topics}</span></p>'
        )
    if papers:
        links = []
        for paper in papers:
            code = html.escape(paper["code"])
            title = html.escape(paper["title"], quote=True)
            links.append(
                f'<a href="/publications/#{html.escape(paper["id"], quote=True)}"'
                f' aria-label="{code}, {title}" title="{title}">{code}</a>'
            )
        card += (
            '<p class="person-card__papers"><span class="person-card__label">Papers:</span> '
            f'<span class="person-card__links">{", ".join(links)}</span></p>'
        )
    return card


def render_student_page(root, publications):
    page = root / "people/student/index.html"
    source = page.read_text()
    students = json.loads((root / "data/student-profiles.json").read_text())
    profiles = {student["name"]: student for student in students}
    if len(profiles) != len(students):
        raise ValueError("Duplicate student name")

    papers = {name: [] for name in profiles}
    for paper in publications:
        for author in paper["authors"]:
            if author.get("lab_member") and author["name"] in papers:
                papers[author["name"]].append(paper)

    rendered = set()

    def update_section(match):
        role = ROLES[match["level"]]

        def update_card(slot):
            name = slot["name"]
            if name not in profiles or name in rendered:
                raise ValueError(f"Unknown or repeated student profile slot: {name}")
            rendered.add(name)
            card = render_profile(profiles[name], role, papers[name])
            return f"<!-- profile: {name} -->{card}<!-- /profile: {name} -->"

        return re.sub(
            r"<!-- profile: (?P<name>[^<>]+) -->.*?<!-- /profile: (?P=name) -->",
            update_card, match[0], flags=re.S,
        )

    updated = re.sub(
        r'<section [^>]*aria-labelledby="people-(?P<level>graduate|undergraduate)"[^>]*>.*?</section>',
        update_section, source, flags=re.S,
    )
    if missing := profiles.keys() - rendered:
        raise ValueError(f"Missing student profile slots: {sorted(missing)}")
    return page, source, updated
