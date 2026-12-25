const GH = 'https://github.com/MealKit-Engine/MealKit';
const FILE = GH + '/blob/main/';

export const docs = (lang, page = '') => `https://mealkit.readthedocs.io/${lang}/latest/${page}`;
export const home = (lang) => (lang === 'ko' ? '/ko/' : '/');
export const download = (lang) => home(lang) + 'download/';
export const learn = (lang) => home(lang) + 'learn/';
export const modules = (lang) => 'https://mealkit-engine.github.io/MealKit-Modules/?lang=' + lang;
export const links = {
  github: GH,
  discussions: GH + '/discussions',
  issues: GH + '/issues',
  releases: GH + '/releases',
  contribute: FILE + 'CONTRIBUTING.md',
  security: FILE + 'SECURITY.md',
  license: FILE + 'LICENSE',
};
