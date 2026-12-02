// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://ar2723.github.io',
  integrations: [mdx()],
  // 사례 본문(MDX)에서 따옴표·대시를 바꾸거나(~ 범위 표기 등) 주소를 자동 링크로 만들지 않게 한다
  markdown: { smartypants: false, gfm: false },
  // 기존 주소(/cases/<slug>.html)를 그대로 유지한다. 'directory'면 /cases/<slug>/index.html이 된다.
  build: { format: 'file', inlineStylesheets: 'never' },
  trailingSlash: 'never',
  // 2단계(그대로 옮기기)에서 기존 HTML과 비교하기 쉽게 공백을 그대로 둔다
  compressHTML: false,
  // CSS를 압축하면 min-width 같은 미디어 쿼리가 새 문법(width>=…)으로 바뀌어 옛 Safari에서 깨질 수 있어, 원본 그대로 내보낸다
  vite: { build: { cssMinify: false } },
});
