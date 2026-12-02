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
    // AI 관여 정도. lead = AI가 구현하고 본인은 요구사항·방향·검증, partial = 기반은 본인이 직접·나머지는 AI 구현(aiNote로 나눠 적음), assist = 본인이 작업하고 AI는 조사·검토 보조. 없으면 표시 안 함
    ai: z.enum(["lead", "partial", "assist"]).optional(),
    aiNote: z.string().optional(), // 기본 설명 대신 쓸 문장(본인이 한 부분과 AI가 한 부분이 섞일 때)
    aiTool: z.string().optional(), // 쓴 AI 이름(예: Claude Code, ChatGPT). 모르면 생략하면 "AI"로 나온다
    featured: z.boolean().default(false), // true면 첫 화면 약력과 사례 목록 맨 위 "대표 사례"에 나온다(3개 안팎)
    draft: z.boolean().default(false), // true면 사이트에 올리지 않는다
  }),
});

export const collections = { cases };
