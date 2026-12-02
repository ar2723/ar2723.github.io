import { getCollection, type CollectionEntry } from 'astro:content';
import { topics, type Topic, type Group } from './sections';

export type Case = CollectionEntry<'cases'>;
export interface Placed { entry: Case; topic: Topic; group: Group }

// 공개할 사례(draft 제외)를 묶음별로, 분류의 정렬 방향에 맞춰 돌려준다.
export async function casesByGroup() {
  const all = await getCollection('cases', c => !c.data.draft);
  const known = new Set(topics.flatMap(t => t.groups.map(g => g.id)));
  const unknown = all.filter(c => !known.has(c.data.group));
  if (unknown.length) throw new Error(`sections.ts에 없는 group: ${unknown.map(c => `${c.id}(${c.data.group})`).join(', ')}`);
  const byGroup = (t: Topic, groupId: string) => all
    .filter(c => c.data.group === groupId)
    .sort((a, b) => {
      const d = a.data.sortDate.localeCompare(b.data.sortDate) || a.id.localeCompare(b.id);
      return t.order === 'desc' ? -d : d;
    });
  return { byGroup };
}

// 메인 사례 목록에 보이는 순서 그대로 펼친 목록(사례 페이지의 이전·다음에 쓴다)
export async function casesInPageOrder(): Promise<Placed[]> {
  const { byGroup } = await casesByGroup();
  return topics.flatMap(t => t.groups.flatMap(g => byGroup(t, g.id).map(entry => ({ entry, topic: t, group: g }))));
}

// 대표 사례(featured: true), 페이지 순서대로
export async function featuredCases(): Promise<Placed[]> {
  return (await casesInPageOrder()).filter(p => p.entry.data.featured);
}

// 묶음을 짧게 부르는 이름: 실무는 회사 이름, 나머지는 분류 이름
export const placeName = (p: Placed) => p.group.side ?? p.topic.title;
