// 빌드 결과(dist)를 기준 브랜치의 원본과 비교한다. 공백 차이는 무시하고, 다른 부분만 보여 준다.
// 사용: npm run build 후 node scripts/compare-dist.mjs . [ref]  (Astro 전환이 끝나면 지운다)
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const repo = process.argv[2];
const ref = process.argv[3] || 'main';
const dist = join(repo, 'dist');
const walk = d => readdirSync(d).flatMap(n => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const norm = s => s.replace(/^<!doctype html>/i, '<!doctype html>').replace(/\r\n/g, '\n').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
const textExt = ['.html', '.css', '.svg'];

let bad = 0;
const seen = new Set();
for (const f of walk(dist)) {
  const rel = relative(dist, f).split(sep).join('/');
  seen.add(rel);
  let before;
  try {
    before = execSync(`git -C "${repo}" show ${ref}:${rel}`, { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    console.log(`NEW  ${rel}`); bad++; continue;
  }
  const after = readFileSync(f);
  if (!textExt.some(e => rel.endsWith(e))) {
    if (!before.equals(after)) { console.log(`DIFF(binary) ${rel}`); bad++; }
    continue;
  }
  const a = norm(before.toString()), b = norm(after.toString());
  if (a === b) continue;
  bad++;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  console.log(`DIFF ${rel}`);
  console.log(`  ${ref}: …${a.slice(Math.max(0, i - 60), a.length - j + 20)}…`);
  console.log(`  dist: …${b.slice(Math.max(0, i - 60), b.length - j + 20)}…`);
}

// 원본에는 있는데 빌드 결과에 없는 공개 파일
const tracked = execSync(`git -C "${repo}" ls-tree -r --name-only ${ref}`).toString().split('\n')
  .filter(p => /\.(html|css|svg|png|jpg)$/.test(p) && !p.startsWith('.'));
for (const p of tracked) if (!seen.has(p)) { console.log(`MISSING ${p}`); bad++; }

console.log(bad ? `${bad} file(s) differ` : 'all identical (whitespace ignored)');
