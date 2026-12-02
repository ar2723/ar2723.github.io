// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://ar2723.github.io',
  integrations: [mdx()],
  // 기존 주소(/cases/<slug>.html)를 그대로 유지한다. 'directory'면 /cases/<slug>/index.html이 된다.
  build: { format: 'file' },
  trailingSlash: 'never',
  // 2단계(그대로 옮기기)에서 기존 HTML과 비교하기 쉽게 공백을 그대로 둔다
  compressHTML: false,
});
