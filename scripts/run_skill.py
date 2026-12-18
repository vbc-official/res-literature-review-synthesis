#!/usr/bin/env python3
"""Python runner and input validator for res-literature-review-synthesis."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "451",
  "slug": "res-literature-review-synthesis",
  "title": "Structured Literature Review and Cross-Source Evidence Synthesis",
  "description": "Conducts systematic literature reviews and synthesizes evidence across multiple academic, industry, and technical sources into structured matrices, consensus maps, and research gap analyses.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Research Question",
      "detail": "Focused PICO, SPIDER, or scoping question defining the phenomenon, population, or system under review."
    },
    {
      "field": "Source Corpus",
      "detail": "List of papers, preprints, technical reports, or search queries/databases to screen and extract."
    },
    {
      "field": "Inclusion & Exclusion Criteria",
      "detail": "Publication window, methodology types, language, and minimum quality bar."
    },
    {
      "field": "Target Output Format",
      "detail": "Intended deliverable such as an evidence matrix, narrative synthesis, or executive gap report."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Scope Definition and Protocol Setup",
      "actions": [
        "Translate the overarching topic into a bounded research question with explicit population, intervention/exposure, and outcome boundaries.",
        "Document inclusion/exclusion rules, search strings, and source tiers (peer-reviewed, preprints, gray literature)."
      ]
    },
    {
      "stepTitle": "Screening and Quality Appraisal",
      "actions": [
        "Screen titles and abstracts against inclusion rules, logging exclusion reasons for transparency.",
        "Appraise retained sources for methodological rigor, sample size, bias risk, and funding conflicts."
      ]
    },
    {
      "stepTitle": "Structured Data Extraction",
      "actions": [
        "Extract standardized fields into an evidence matrix: citation, study design, sample/context, key variables, effect sizes, and limitations.",
        "Tag each source with thematic codes and directional findings (supports, refutes, mixed, or neutral)."
      ]
    },
    {
      "stepTitle": "Cross-Source Thematic Synthesis",
      "actions": [
        "Group findings by core mechanisms or themes rather than chronological order.",
        "Map areas of strong consensus, active debate, and methodological divergence across studies."
      ]
    },
    {
      "stepTitle": "Gap Analysis and Synthesis Packaging",
      "actions": [
        "Identify unanswered questions, under-represented contexts, and measurement bottlenecks.",
        "Produce the final synthesis report with an annotated evidence matrix and prioritized next-step research questions."
      ]
    }
  ],
  "rules": [
    "Synthesis Depth Rule: Never summarize sources one-by-one in prose; every synthesis paragraph must cite at least two sources in comparison or complementarity.",
    "Evidence Hierarchy Guardrail: Distinguish clearly between causal/experimental evidence, observational correlations, and expert opinion.",
    "Recency & Saturation Check: Flag claims relying solely on studies older than 5 years in fast-moving fields unless verified as foundational."
  ],
  "pitfalls": [
    "Writing an annotated bibliography ('Author A found X; Author B found Y') instead of an integrated thematic synthesis.",
    "Treating statistically significant small-sample pilot studies as equivalent to large replicated meta-analyses.",
    "Omitting negative or null results, which skews the apparent consensus toward publication bias."
  ],
  "checklist": [
    "Completed PRISMA-style screening log with inclusion/exclusion counts.",
    "Cross-source evidence extraction matrix with full citations and quality ratings.",
    "Thematic synthesis narrative highlighting consensus, contradictions, and boundary conditions.",
    "Prioritized list of research gaps and actionable next questions."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
