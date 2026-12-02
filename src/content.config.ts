import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 사례 하나 = src/content/cases/<slug>.mdx. 파일 이름이 주소가 된다(/cases/<slug>.html).
// _ 로 시작하는 파일(_template.mdx)은 사이트에 올라가지 않는다.
const cases = defineCollection({
  loader: glob({ pattern: '**/[^_]*.mdx', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),            // 페이지 제목(h1, <title>)
    summary: z.string(),          // 카드 요약 = og:description
    description: z.string(),      // 검색용 meta description
    // 꼬리표는 정해진 목록에서만 고른다(카드를 훑어볼 때 같은 성격끼리 같은 이름으로 보이게)
    tag: z.enum(["장애 대응", "연동", "보안", "전환", "개발", "운영", "계기"]),
    period: z.string(),           // 화면에 보이는 기간(예: 2024.12 – 2025.01)
    meta: z.array(z.string()).default([]), // 기간 뒤에 붙는 짧은 정보
    key: z.string().optional(),   // 제목 아래 숫자 요약 한 줄
    group: z.string(),            // 사례 목록 묶음(src/data/sections.ts의 group id)
    sortDate: z.string(),         // 정렬용 시작 시점(YYYY-MM, 모르면 YYYY)
    sidebarLabel: z.string(),     // 사이드바에 보이는 짧은 이름
    featured: z.boolean().default(false), // true면 첫 화면 약력과 사례 목록 맨 위 "대표 사례"에 나온다(3개 안팎)
    draft: z.boolean().default(false), // true면 사이트에 올리지 않는다
  }),
});

export const collections = { cases };
