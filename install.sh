#!/usr/bin/env bash
set -euo pipefail

SKILL_NAME="hiccai-res"
SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

TARGETS=()
[ -d "$HOME/.gemini/config" ] && TARGETS+=("$HOME/.gemini/config/skills/$SKILL_NAME")
[ -d "$HOME/.claude" ] && TARGETS+=("$HOME/.claude/skills/$SKILL_NAME")
[ -d "$HOME/.cursor" ] && TARGETS+=("$HOME/.cursor/skills/$SKILL_NAME")
[ -d "$HOME/.codex" ] && TARGETS+=("$HOME/.codex/skills/$SKILL_NAME")

if [ ${#TARGETS[@]} -eq 0 ]; then
  TARGETS=("$HOME/.gemini/config/skills/$SKILL_NAME")
fi

for DEST in "${TARGETS[@]}"; do
  mkdir -p "$(dirname "$DEST")"
  if [ "$SRC_DIR" = "$DEST" ]; then
    echo "[skip] Already installed at $DEST"
    continue
  fi
  rm -rf "$DEST"
  mkdir -p "$DEST"
  cp -R "$SRC_DIR/SKILL.md" "$SRC_DIR/README.md" "$SRC_DIR/references" "$SRC_DIR/scripts" "$SRC_DIR/templates" "$DEST/"
  echo "[ok] Installed $SKILL_NAME -> $DEST"
done

echo "Done. Invoke /$SKILL_NAME in your agent session."
