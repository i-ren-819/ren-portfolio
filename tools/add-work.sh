#!/bin/bash
# ============================================================
# 新しい制作実績のサムネイルを自動生成するスクリプト
#
# 使い方:
#   ① works/<slug>/index.html にサイト一式を置く
#   ② bash tools/add-work.sh <slug>
#      → assets/img/works/<slug>.jpg が生成される
#   ③ works-data.js の WORKS 配列の先頭にエントリを1つ追加
#
# 外部URLのサイト（納品済みの実案件など）の場合:
#   bash tools/add-work.sh <slug> "https://example.com"
# ============================================================
set -euo pipefail

SLUG="${1:?使い方: bash tools/add-work.sh <slug> [URL]}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${2:-file://$ROOT/works/$SLUG/index.html}"
OUT="$ROOT/assets/img/works/$SLUG"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

if [ "${2:-}" = "" ] && [ ! -f "$ROOT/works/$SLUG/index.html" ]; then
  echo "エラー: works/$SLUG/index.html がありません" >&2; exit 1
fi

"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1280,880 \
  --virtual-time-budget=8000 \
  --screenshot="$OUT.png" "$TARGET" 2>/dev/null

sips -s format jpeg -s formatOptions 85 "$OUT.png" --out "$OUT.jpg" >/dev/null
rm "$OUT.png"

echo "✔ サムネイル生成: assets/img/works/$SLUG.jpg"
echo ""
echo "works-data.js の WORKS 配列の先頭に、これを埋めて追加してください:"
cat <<SNIPPET
  {
    title: "○○○｜サイトの名前",
    category: "業種",
    tags: ["デザイン", "HTML / CSS / JS", "レスポンシブ"],
    desc: "どんな意図で設計したかを2文くらいで。",
    thumb: "assets/img/works/$SLUG.jpg",
    url: "works/$SLUG/index.html",
    date: "$(date +%Y-%m)",
    demo: true,
  },
SNIPPET
