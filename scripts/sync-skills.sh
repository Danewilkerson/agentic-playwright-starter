#!/usr/bin/env bash
# Copy .claude/skills to .agents/skills. Edit the canonical tree, then run this.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$root/.agents/skills"
mkdir -p "$root/.agents/skills"
cp -R "$root/.claude/skills/." "$root/.agents/skills/"

cat > "$root/.agents/README.md" << 'EOF'
# Generated skills

This tree is copied from `.claude/skills/` by `npm run skills:sync`.
Edit the canonical skill, then run the sync. Do not edit files here.
EOF
