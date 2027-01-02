import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://mealkit-engine.github.io',
  output: 'static',
  integrations: [icon()],
  i18n: { locales: ['en', 'ko', 'ja', 'zh-Hans', 'zh-Hant', 'es', 'fr', 'de', 'pt-BR'], defaultLocale: 'en' },
  devToolbar: { enabled: false },
  vite: {
    resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
    plugins: [tailwindcss()],
  },
});
