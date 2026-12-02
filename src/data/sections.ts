// 사례 목록의 분류(topic)와 그 안의 묶음(group). 사례 MDX의 group 값이 아래 group id를 가리킨다.
// 실무(work)는 회사·사례 모두 최신순, 나머지는 오래된 것부터(이야기 순서).
// 사이드바: 실무는 회사별로 펼쳐 두고, 나머지 분류는 접었다 편다.

export interface Group {
  id: string;           // 사례 MDX의 group 값
  heading?: string;     // 본문 소제목(회사 · 업무). 없으면 소제목 없이 카드만
  period?: string;      // 소제목 옆 기간
  side?: string;        // 사이드바 회사 이름(실무만)
}
export interface Topic {
  id: string;           // 본문 id(t-...)
  title: string;
  period?: string;      // 분류 이름 옆 기간
  order: 'desc' | 'asc';
  sidebar: 'open' | 'fold';
  groups: Group[];      // 실무는 최신 회사부터 적는다
}

export const topics: Topic[] = [
  {
    id: 't-work', title: '실무', order: 'desc', sidebar: 'open',
    groups: [
      { id: 'metlife', heading: '메트라이프생명 · 보험 고객관리', period: '2026.04 –', side: '메트라이프' },
      { id: 'linus', heading: '라이너스 · LMS 학습 포털', period: '2025.07 – 2025.09', side: '라이너스' },
      { id: 'ween', heading: '위엔 · 이제너두 복지 플랫폼', period: '2023.11 – 2025.07', side: '위엔 · 이제너두' },
    ],
  },
  { id: 't-personal', title: '개인 프로젝트', period: '2026.03 –', order: 'asc', sidebar: 'fold', groups: [{ id: 'personal' }] },
  { id: 't-ai', title: 'AI 활용', period: '2026.12 –', order: 'asc', sidebar: 'fold', groups: [{ id: 'ai' }] },
  {
    id: 't-start', title: '개발자 전향', order: 'asc', sidebar: 'fold',
    groups: [{ id: 'mildang', heading: '밀당PT · 온라인 영어 학습 관리', period: '2022.02 – 2023.02' }],
  },
];
