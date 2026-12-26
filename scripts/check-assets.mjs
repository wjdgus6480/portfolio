// content/에 적힌 public 파일이 실제로 있는지 검사한다.
// 이미지 캐시가 남아 있으면 지운 그림도 화면에 보여서, 브라우저 점검만으로는 놓친다 (2026-12-27)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const missing = [];
let count = 0;
for (const file of readdirSync("content").filter((f) => f.endsWith(".ts"))) {
  readFileSync(join("content", file), "utf8")
    .split(/\r?\n/)
    .forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
      for (const [, path] of line.matchAll(/"(\/[^"\s]+\.(?:png|jpe?g|webp|svg|gif|mp4|pdf))"/g)) {
        count += 1;
        if (!existsSync(join("public", path))) missing.push(`content/${file}:${i + 1} ${path}`);
      }
    });
}
if (missing.length) {
  console.error(`없는 파일을 가리킵니다:\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`그림 파일 검사 통과 (${count}개)`);
