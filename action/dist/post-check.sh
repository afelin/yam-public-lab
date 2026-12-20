# SPDX-License-Identifier: LicenseRef-lyam-terms
# Adds the line "lyam" to the checks of the pull request head commit. The comment is posted before this runs.
# Usage: bash post-check.sh <json file with conclusion, title, summary>.
# Needs GH_TOKEN, GITHUB_REPOSITORY, PR_HEAD_SHA, DETAILS_URL and GITHUB_STEP_SUMMARY.
set -uo pipefail
say() { echo "::$1::lyam: $2"; echo "lyam: $2" >> "$GITHUB_STEP_SUMMARY"; }
conclusion="$(jq -r '.conclusion // ""' "$1")"
case "$conclusion" in success|failure|neutral|skipped) ;; *) echo "::error::lyam: the check conclusion must be success, failure, neutral or skipped."; exit 1;; esac
case "${PR_HEAD_SHA:-}" in *[!0-9a-f]*|'') echo "::error::lyam: the pull request head is not a full commit id, so no check line is added."; exit 1;; esac
[ ${#PR_HEAD_SHA} = 40 ] || { echo "::error::lyam: the pull request head is not a full commit id, so no check line is added."; exit 1; }
post() {
  jq -c --arg sha "$PR_HEAD_SHA" --arg url "${DETAILS_URL:-}" \
    '{name: "lyam", head_sha: $sha, status: "completed", conclusion: .conclusion, details_url: $url, output: {title: .title, summary: .summary}}' "$1" \
    | gh api --method POST "repos/$GITHUB_REPOSITORY/check-runs" --input - 2>&1 >/dev/null
}
err="$(post "$1")" && exit 0
case "$err" in
  *"HTTP 429"*|*"HTTP 5"[0-9][0-9]*) sleep 5; err="$(post "$1")" && exit 0
    say error "GitHub did not accept the check line after one more try. The verdict comment is posted."; exit 1;;
  *"HTTP 403"*) say error "this run may not add the check line. Add \`checks: write\` to the verdict job in .github/workflows/lyam.yml. The verdict comment is posted."; exit 1;;
  *"HTTP 422"*) say warning "GitHub no longer has this commit, so no check line is added. The verdict comment is posted."; exit 0;;
  *) say error "the check line could not be added. The verdict comment is posted."; exit 1;;
esac
