// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // 上線後改成你的正式網址
  site: 'https://jhcubing.pages.dev',
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
