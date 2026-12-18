import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
