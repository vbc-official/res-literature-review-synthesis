#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="451"
SKILL_SLUG="res-literature-review-synthesis"
REPO_URL="https://github.com/vbc-official/res-literature-review-synthesis.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Research Question" "Focused PICO, SPIDER, or scoping question defining the phenomenon, population, or system under review."
  printf '  - %s: %s\n' "Source Corpus" "List of papers, preprints, technical reports, or search queries/databases to screen and extract."
  printf '  - %s: %s\n' "Inclusion & Exclusion Criteria" "Publication window, methodology types, language, and minimum quality bar."
  printf '  - %s: %s\n' "Target Output Format" "Intended deliverable such as an evidence matrix, narrative synthesis, or executive gap report."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Completed PRISMA-style screening log with inclusion/exclusion counts."
  printf '%s\n' "2. [ ] Cross-source evidence extraction matrix with full citations and quality ratings."
  printf '%s\n' "3. [ ] Thematic synthesis narrative highlighting consensus, contradictions, and boundary conditions."
  printf '%s\n' "4. [ ] Prioritized list of research gaps and actionable next questions."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
