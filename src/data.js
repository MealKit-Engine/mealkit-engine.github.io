import { languages } from '~/i18n.js';

const GH = 'https://github.com/MealKit-Engine/MealKit';
const FILE = GH + '/blob/main/';

// The manual and the module list exist in English and Korean; the other languages are sent to the English ones
const docsLanguage = (lang) => (lang === 'ko' ? 'ko' : 'en');
export const docs = (lang, page = '') => `https://mealkit.readthedocs.io/${docsLanguage(lang)}/latest/${page}`;
export const modules = (lang) => 'https://mealkit-engine.github.io/MealKit-Modules/?lang=' + docsLanguage(lang);
// English is at the top of the site, every other language in its own folder
export const home = (lang) => (lang === 'en' ? '/' : `/${lang}/`);
export const download = (lang) => home(lang) + 'download/';
export const learn = (lang) => home(lang) + 'learn/';
// For the [lang] pages (src/pages/[lang]/)
export const otherLanguages = () => Object.keys(languages).filter((lang) => lang !== 'en').map((lang) => ({ params: { lang } }));
export const links = {
  github: GH,
  discussions: GH + '/discussions',
  issues: GH + '/issues',
  releases: GH + '/releases',
  contribute: FILE + 'CONTRIBUTING.md',
  security: FILE + 'SECURITY.md',
  license: FILE + 'LICENSE',
};
