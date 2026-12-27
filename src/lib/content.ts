import { getCollection, type CollectionEntry } from 'astro:content';
import { sections } from '../site.config';

export type Doc = CollectionEntry<'docs'>;
export interface MenuItem { title: string; href: string; description?: string }
export interface MenuGroup { name?: string; items: MenuItem[] }
export interface MenuSection { key: string; label: string; description: string; href: string; groups: MenuGroup[]; count: number }

export const sectionOf = (id: string) => id.split('/')[0];
export const docHref = (d: Doc) => `/${d.id}/`;

export function formatDate(d?: Date) {
  return d ? d.toISOString().slice(0, 10) : '';
}

// 開發時顯示草稿，正式網站隱藏
export async function getDocs() {
  const list = await getCollection('docs', ({ data }) => import.meta.env.DEV || !data.draft);
  return list.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'zh-Hant'));
}

export async function getMenu(): Promise<MenuSection[]> {
  const docs = await getDocs();
  return sections.map((s) => {
    const groups: MenuGroup[] = [{ items: [] }];
    for (const d of docs.filter((d) => sectionOf(d.id) === s.key)) {
      const item = { title: d.data.title, href: docHref(d), description: d.data.description };
      let g = groups.find((g) => g.name === d.data.group);
      if (!g) groups.push((g = { name: d.data.group, items: [] }));
      g.items.push(item);
    }
    for (const l of s.links ?? []) groups[0].items.push({ title: l.label, href: l.href, description: l.description });
    const nonEmpty = groups.filter((g) => g.items.length);
    return {
      key: s.key,
      label: s.label,
      description: s.description,
      href: `/${s.key}/`,
      groups: nonEmpty,
      count: nonEmpty.reduce((n, g) => n + g.items.length, 0),
    };
  });
}
