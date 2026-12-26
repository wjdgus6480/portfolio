/**
 * 화면에 나오는 글의 말투 검사. "~했습니다 · ~합니다"로 통일하고 "~했다" · "~해요"를 막는다.
 * 숨긴 프로젝트(hidden: true)와 관리자 화면은 보지 않는다. 실행: npm run lint
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "..");
const files = fs
  .globSync("{content/*.ts,app/**/*.tsx,components/**/*.tsx}", { cwd: root })
  .filter((file) => !file.replaceAll("\\", "/").startsWith("app/admin/"));

// 문장 끝의 "다"(니다 제외)와 "요"(주세요 제외). 제품 이름 "다누비"는 문장 끝이 아니라 걸리지 않는다.
const END = String.raw`(?=\s*(?:[.!]|$|—|\())`;
const plain = new RegExp(String.raw`[가-힣](?<!니)다${END}`);
const casual = new RegExp(String.raw`[가-힣]요(?<!세요)${END}`);
// 한 칸에 여러 문장이 있으면 중간 문장도 "~니다."로 끝나야 한다.
const cut = /[가-힣'")](?<!니다)(?<!세요)\. /;
// 문장으로 쓰는 칸은 "~니다"로 끝나야 한다. 제목 · 캡션 · 흐름 · 지표 이름은 명사로 둔다.
const sentenceKeys = new Set([
  "summary", "aiRole", "highlights", "overview", "background", "customer", "company", "limit", "insight", "before", "after",
  "desc", "why", "role", "concerns", "symptom", "cause", "fix", "prevent", "results", "implementation", "items", "limits",
  "learnings", "reason", "use", "starts", "does", "stops", "state",
]);

const errors = [];
for (const file of files) {
  const source = ts.createSourceFile(file, fs.readFileSync(path.join(root, file), "utf8"), ts.ScriptTarget.Latest, true);
  const isProjects = file.endsWith("projects.ts");

  const visit = (node, key) => {
    if (ts.isObjectLiteralExpression(node)) {
      const hidden = node.properties.some((p) => p.name?.getText() === "hidden" && p.initializer?.getText() === "true");
      if (hidden) return;
    }
    if (ts.isPropertyAssignment(node)) key = node.name.getText();
    if ((ts.isStringLiteralLike(node) || ts.isJsxText(node)) && /[가-힣]/.test(node.text) && key !== "spec") {
      const text = node.text.trim();
      const needsEnding = isProjects && sentenceKeys.has(key) && !/니다[.)]?$|니다 \([^)]*\)$/.test(text);
      if (plain.test(text) || casual.test(text) || cut.test(text) || needsEnding) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart());
        errors.push(`${file}:${line + 1} ${text}`);
      }
    }
    ts.forEachChild(node, (child) => visit(child, key));
  };
  visit(source, "");
}

// 승인한 영상은 예약 공개하므로, 포트폴리오 전체 소개에서 자동 발행이 없다고 쓰면 AX 페이지와 모순된다 (2026-12-27).
if (/자동 발행(은|이|을) (일부러|없|만들지)/.test(fs.readFileSync(path.join(root, "content/profile.ts"), "utf8"))) {
  errors.push("content/profile.ts 자동 발행이 없다는 문구가 AX 페이지의 예약 공개와 모순됩니다");
}

if (errors.length) {
  console.error(`말투 검사: ${errors.length}곳을 "~했습니다 · ~합니다"로 고쳐 주세요.\n${errors.join("\n")}`);
  process.exit(1);
}
console.log(`말투 검사 통과 (${files.length}개 파일)`);
