import { getCollection, type CollectionEntry } from 'astro:content';
import { topics, type Topic } from './sections';

export type Case = CollectionEntry<'cases'>;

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
