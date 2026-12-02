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
// 화면이 같은 차이는 맞춰서 비교한다: doctype 대소문자, &quot;와 ", <br/>와 <br>,
// MDX가 단계(dd) 안 문장을 <p>로 감싼 것(뒤에 목록·자세히가 올 때. p는 margin 0이라 화면 같음)
const norm = s => s.replace(/^<!doctype html>/i, '<!doctype html>').replace(/\r\n/g, '\n')
  .replace(/&quot;/g, '"').replace(/<br\s*\/>/g, '<br>')
  .replace(/\s+/g, ' ').replace(/> </g, '><')
  .replace(/<dd><p>((?:(?!<\/p>).)*)<\/p>(?=<details|<ul)/g, '<dd>$1 ')
  .replace(/> </g, '><')
  .trim();
// <head>는 순서가 화면에 영향이 없으므로 태그를 정렬해 비교하고, 공통 CSS 링크(styles.css?v= ↔ /_astro/*.css)는 뺀다
const headNorm = s => s.replace(/<head>([\s\S]*?)<\/head>/, (_, h) => {
  const tags = h.match(/<(title|style|script)[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<[^>]+>/g) || [];
  return '<head>' + tags.map(t => t.replace(/\s+/g, ' ').trim())
    .filter(t => !/<link rel="stylesheet" href="[^"]*(styles\.css\?v=|\/_astro\/)/.test(t))
    .sort().join('') + '</head>';
});
// <pre> 안은 공백도 화면에 보이므로 그대로 비교한다
const pres = s => [...s.replace(/\r\n/g, '\n').matchAll(/<pre[\s\S]*?<\/pre>/g)].map(m => m[0]);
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
  const pa = pres(before.toString()), pb = pres(after.toString());
  pa.forEach((p, k) => { if (p !== pb[k]) { console.log(`DIFF(pre #${k + 1}) ${rel}\n  ${ref}: ${JSON.stringify(p).slice(0, 400)}\n  dist: ${JSON.stringify(pb[k] ?? '').slice(0, 400)}`); bad++; } });
  if (pa.length !== pb.length) { console.log(`DIFF(pre count) ${rel}`); bad++; }
  const a = norm(headNorm(before.toString())), b = norm(headNorm(after.toString()));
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
