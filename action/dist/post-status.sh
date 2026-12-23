# SPDX-License-Identifier: LicenseRef-lyam-terms
# Sets the commit status "lyam" on the pull request head commit. The comment and the check line are posted before this runs.
# Usage: bash post-status.sh <json file with conclusion, title, summary>.
# Needs GH_TOKEN, GITHUB_REPOSITORY, PR_HEAD_SHA, DETAILS_URL and GITHUB_STEP_SUMMARY.
set -uo pipefail
say() { echo "::$1::lyam: $2"; echo "lyam: $2" >> "$GITHUB_STEP_SUMMARY"; }
conclusion="$(jq -r '.conclusion // ""' "$1")"
case "$conclusion" in success|failure|neutral|skipped) ;; *) echo "::error::lyam: the status state needs a conclusion of success, failure, neutral or skipped."; exit 1;; esac
case "${PR_HEAD_SHA:-}" in *[!0-9a-f]*|'') echo "::error::lyam: the pull request head is not a full commit id, so no status is set."; exit 1;; esac
[ ${#PR_HEAD_SHA} = 40 ] || { echo "::error::lyam: the pull request head is not a full commit id, so no status is set."; exit 1; }
[ "$conclusion" != skipped ] || exit 0
post() {
  jq -c --arg url "${DETAILS_URL:-}" \
    '{state: (if .conclusion == "success" then "success" else "failure" end), context: "lyam", description: .title[0:140]} + (if $url == "" then {} else {target_url: $url} end)' "$1" \
    | gh api --method POST "repos/$GITHUB_REPOSITORY/statuses/$PR_HEAD_SHA" --input - 2>&1 >/dev/null
}
err="$(post "$1")" && exit 0
case "$err" in
  *"HTTP 429"*|*"HTTP 5"[0-9][0-9]*) sleep 5; err="$(post "$1")" && exit 0
    say error "GitHub did not accept the status after one more try. The verdict comment is posted."; exit 1;;
  # No statuses: write permission: the status is optional, so say nothing.
  *"HTTP 403"*) exit 0;;
  *"HTTP 422"*) say warning "GitHub no longer has this commit, so no status is set. The verdict comment is posted."; exit 0;;
  *) say error "the status could not be set. The verdict comment is posted."; exit 1;;
esac
