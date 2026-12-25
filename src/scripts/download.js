// Shows the visitor's system and the newest MealKit Manager from the release index (MealKit tools/release_index.ps1, format 1).
const INDEX = 'https://raw.githubusercontent.com/MealKit-Engine/MealKit-Releases/main/index.json';
const root = document.getElementById('manager');
const systems = [...root.querySelectorAll('[data-os]')];

function show(os) {
  for (const b of systems) b.setAttribute('aria-pressed', String(b.dataset.os === os));
  for (const block of root.querySelectorAll('[data-for]')) block.hidden = block.dataset.for !== os;
}

const agent = navigator.userAgent;
const phone = /android|iphone|ipad|ipod/i.test(agent) || (/mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1);
const mac = !phone && /mac os x/i.test(agent);
document.getElementById('phone').hidden = !phone;
document.getElementById('mac').hidden = !mac;
const asked = location.hash.match(/^#os=(windows|linux)$/)?.[1];
show(asked || (!phone && /linux|x11/i.test(agent) ? 'linux' : 'windows'));

for (const b of systems) b.addEventListener('click', () => { show(b.dataset.os); history.replaceState(null, '', '#os=' + b.dataset.os); });

// The next step after a download
for (const a of root.querySelectorAll('[data-url]')) a.addEventListener('click', () => { root.querySelector('details').open = true; });

for (const b of root.querySelectorAll('[data-sha]')) b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.sha); b.textContent = root.dataset.copied; setTimeout(() => (b.textContent = label), 1200); }
  catch { b.textContent = b.dataset.sha; }
});

// The page was built with the list of that day; replace it when a newer one answers
try {
  const answer = await fetch(INDEX, { cache: 'no-cache' });
  const index = answer.ok ? await answer.json() : {};
  if (index.format === 1) for (const m of [index.manager ?? []].flat()) {
    const block = [...root.querySelectorAll('[data-for]')].find((x) => x.dataset.for + '-x64' === m.platform && x.querySelector('[data-url]'));
    if (!block || !/^https:\/\/github\.com\/MealKit-Engine\//.test(m.url)) continue;
    block.querySelector('[data-url]').href = m.url;
    block.querySelector('[data-version]').textContent = 'v' + m.version;
    block.querySelector('[data-size]').textContent = (m.size / 1024 / 1024).toFixed(1) + ' MB';
    block.querySelector('[data-sha]').dataset.sha = m.sha256;
  }
} catch {}
