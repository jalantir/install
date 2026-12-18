#!/bin/bash
# 페이지를 빌드해 gh-pages 브랜치로 올린다(https://jalantir.github.io/install/).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
rev=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
cp -R dist/. "$tmp"/
cd "$tmp"
git init -q -b gh-pages
git add -A
git commit -q -m "다운로드 페이지 배포 (main $rev)"
git push -q -f https://github.com/jalantir/install.git gh-pages
echo "올렸습니다. 1~2분 뒤 https://jalantir.github.io/install/ 에 반영됩니다."
