import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 所有內容都放在 src/content/<分類>/ 底下，一篇一個 .md
const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number().default(999), // 數字小的排前面
    group: z.string().optional(), // 下拉選單裡的小標題（可省略）
    updated: z.coerce.date().optional(), // 有填會出現在首頁「最近更新」
    draft: z.boolean().default(false), // true = 只在本機看得到
  }),
});

export const collections = { docs };
