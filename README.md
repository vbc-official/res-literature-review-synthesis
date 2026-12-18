# Structured Literature Review and Cross-Source Evidence Synthesis (Tổng quan tài liệu có cấu trúc và tổng hợp bằng chứng đa nguồn)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-literature-review-synthesis` | **License:** MIT

- **EN:** Conducts systematic literature reviews and synthesizes evidence across multiple academic, industry, and technical sources into structured matrices, consensus maps, and research gap analyses.
- **VI:** **Tổng quan tài liệu có cấu trúc và tổng hợp bằng chứng đa nguồn** - Thực hiện tổng quan tài liệu hệ thống và tổng hợp bằng chứng từ nguồn học thuật, ngành và kỹ thuật thành ma trận cấu trúc, bản đồ đồng thuận và phân tích khoảng trống nghiên cứu.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structured Literature Review and Cross-Source Evidence Synthesis** (**Tổng quan tài liệu có cấu trúc và tổng hợp bằng chứng đa nguồn**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Launching a new R&D initiative, whitepaper, or policy brief that requires grounding in existing peer-reviewed and industry literature.
- Reconciling conflicting empirical findings across multiple studies, cohorts, or methodological traditions.
- Identifying high-value research gaps, under-tested hypotheses, or consensus baselines before designing new experiments.

**Sample Prompts (EN / VI):**
- *"Use `res-literature-review-synthesis` to execute Structured Literature Review and Cross-Source Evidence Synthesis for my current project."*
- *"Áp dụng skill `res-literature-review-synthesis` (Tổng quan tài liệu có cấu trúc và tổng hợp bằng chứng đa nguồn) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structured Literature Review and Cross-Source Evidence Synthesis."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Systematic Inclusion Criteria: Define explicit date ranges, study types, and quality thresholds before screening sources to prevent cherry-picking.
- Theme-First Synthesis: Organize findings by conceptual themes, mechanisms, and outcome metrics rather than writing sequential paper-by-paper summaries.
- Evidence Weighting: Weight conclusions by sample size, study design rigor, replication status, and potential conflicts of interest.
- Explicit Provenance: Link every synthesized claim, statistic, and contradiction directly to its primary source citation.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Research Question** | Focused PICO, SPIDER, or scoping question defining the phenomenon, population, or system under review. |
| **Source Corpus** | List of papers, preprints, technical reports, or search queries/databases to screen and extract. |
| **Inclusion & Exclusion Criteria** | Publication window, methodology types, language, and minimum quality bar. |
| **Target Output Format** | Intended deliverable such as an evidence matrix, narrative synthesis, or executive gap report. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Research Question": "<Focused PICO, SPIDER, or scoping question defini>",
  "Source Corpus": "<List of papers, preprints, technical reports, or>",
  "Inclusion & Exclusion Criteria": "<Publication window, methodology types, language,>",
  "Target Output Format": "<Intended deliverable such as an evidence matrix,>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Scope Definition and Protocol Setup
  - Translate the overarching topic into a bounded research question with explicit population, intervention/exposure, and outcome boundaries.
  - Document inclusion/exclusion rules, search strings, and source tiers (peer-reviewed, preprints, gray literature).

### Step 2: Screening and Quality Appraisal
  - Screen titles and abstracts against inclusion rules, logging exclusion reasons for transparency.
  - Appraise retained sources for methodological rigor, sample size, bias risk, and funding conflicts.

### Step 3: Structured Data Extraction
  - Extract standardized fields into an evidence matrix: citation, study design, sample/context, key variables, effect sizes, and limitations.
  - Tag each source with thematic codes and directional findings (supports, refutes, mixed, or neutral).

### Step 4: Cross-Source Thematic Synthesis
  - Group findings by core mechanisms or themes rather than chronological order.
  - Map areas of strong consensus, active debate, and methodological divergence across studies.

### Step 5: Gap Analysis and Synthesis Packaging
  - Identify unanswered questions, under-represented contexts, and measurement bottlenecks.
  - Produce the final synthesis report with an annotated evidence matrix and prioritized next-step research questions.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Synthesis Depth Rule: Never summarize sources one-by-one in prose; every synthesis paragraph must cite at least two sources in comparison or complementarity.
- Evidence Hierarchy Guardrail: Distinguish clearly between causal/experimental evidence, observational correlations, and expert opinion.
- Recency & Saturation Check: Flag claims relying solely on studies older than 5 years in fast-moving fields unless verified as foundational.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing an annotated bibliography ('Author A found X; Author B found Y') instead of an integrated thematic synthesis.
- [!] Treating statistically significant small-sample pilot studies as equivalent to large replicated meta-analyses.
- [!] Omitting negative or null results, which skews the apparent consensus toward publication bias.

### Verification Checklist
- [ ] Completed PRISMA-style screening log with inclusion/exclusion counts.
- [ ] Cross-source evidence extraction matrix with full citations and quality ratings.
- [ ] Thematic synthesis narrative highlighting consensus, contradictions, and boundary conditions.
- [ ] Prioritized list of research gaps and actionable next questions.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-literature-review-synthesis.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-literature-review-synthesis` (Windows) or `~/.gemini/config/plugins/res-literature-review-synthesis` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-literature-review-synthesis/` into `.agents/skills/res-literature-review-synthesis` or `.claude/skills/res-literature-review-synthesis`.

### Repository Layout / Cấu trúc tệp
```text
res-literature-review-synthesis/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-literature-review-synthesis/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
