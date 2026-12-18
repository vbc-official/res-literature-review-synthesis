#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
