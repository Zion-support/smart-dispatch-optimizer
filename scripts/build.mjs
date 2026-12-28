import { readFileSync, writeFileSync } from 'node:fs';
const data = JSON.parse(readFileSync(new URL('./locales.json', import.meta.url), 'utf8'));
const host = 'https://ziontechgroup.com';
const base = host + '/smart-dispatch-optimizer/';
const network = host + '/zion-app-network/';
const source = 'https://github.com/Zion-support/smart-dispatch-optimizer';
const slug = loc => loc.route ? 'index-' + loc.route + '.html' : '';
const file = loc => slug(loc) || 'index.html';
const guide = loc => network + 'field-visit-handoff-2026' + (loc.route ? '-' + loc.route : '') + '.html#checklist-title';
const directory = loc => network + 'directory-' + loc.directory + '.html';
const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css = 'body{font-family:system-ui,Arial,sans-serif;max-width:900px;margin:auto;padding:24px;line-height:1.6;color:#1a1a2e}h1,h2{color:#172b52}a{color:#0b3d91}a:focus-visible{outline:3px solid #0b3d91;outline-offset:3px}nav ul{display:flex;flex-wrap:wrap;gap:4px 16px;list-style:none;padding:0}nav a,.actions a{display:inline-block;padding:8px 0}nav a[aria-current]{font-weight:700}.example{padding:16px;border:1px solid #a5b6d4;border-radius:10px;background:#f4f7fb}.example h2{margin-top:0}footer{border-top:1px solid #a5b6d4;margin-top:28px;padding-top:12px}';
function render(lang, loc) {
  const [title, subtitle, intro, scenario, text, guideLabel, dirLabel, languageLabel, resources, sourceLabel] = loc.copy.map(escape);
  const translations = Object.entries(data.locales).map(([l,x]) =>
    '<link rel="alternate" hreflang="' + l + '" href="' + base + slug(x) + '">');
  const nav = Object.entries(data.locales).map(([l,x]) => '<li><a href="./' + slug(x) + '" lang="' + l + '" hreflang="' + l + '"' +
    (l === lang ? ' aria-current="page"' : '') + '>' + escape(x.language) + '</a></li>');
  const exampleNav = Object.entries(data.locales).filter(([l]) => l !== lang).map(([l,x]) =>
    '<li><a href="./' + slug(x) + '#dispatch-example" lang="' + l + '" hreflang="' + l + '">' + escape(x.language) + '</a></li>');
  const related = data.links.map(([url,label]) => url === 'https://zion-support.github.io/dispatch-window-optimizer/'
    ? '<li><a id="dispatch-window-link" href="' + host + '/dispatch-window-optimizer/' + slug(loc) + '#window-estimate" lang="' + lang + '" hreflang="' + lang + '">' + escape(loc.windowLabel) + '</a></li>'
    : url === 'https://ziontechgroup.com/vendor-onboarding-copilot/'
    ? '<li><a id="coverage-qualification-link" href="' + url + slug(loc) + '#onboarding-example" lang="' + lang + '" hreflang="' + lang + '">' + escape(loc.coverageLabel) + '</a></li>'
    : url === 'https://ziontechgroup.com/quote-builder-ai/'
    ? '<li><a id="labor-quote-link" href="' + url + (lang==='en'?'':loc.directory+'/') + '#calculator" lang="' + lang + '" hreflang="' + lang + '" aria-describedby="labor-quote-note">' + escape(loc.laborQuoteLabel) + '</a><p id="labor-quote-note">' + escape(loc.laborQuoteNote) + '</p></li>'
    : url === 'https://ziontechgroup.com/managed-it-health-check/'
    ? '<li><a id="managed-it-health-link" href="' + url + (lang === 'pt-BR' ? '' : lang + '/') + '" lang="' + lang + '" hreflang="' + lang + '">' + escape(loc.healthLabel) + '</a></li>'
    : '<li><a href="' + url + '" lang="en">' + escape(label) + '</a></li>');
  return [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>', '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + subtitle + ' | ' + title + ' | Zion Tech Group</title>',
    '<meta name="description" content="' + intro + '">',
    '<link rel="canonical" href="' + base + slug(loc) + '">', ...translations,
    '<link rel="alternate" hreflang="x-default" href="' + base + '">','<style>' + css + '</style>',
    '</head>', '<body>', '<header><a href="' + host + '">Zion Tech Group</a></header>',
    '<main>', '<h1>' + subtitle + '</h1>', '<p>' + intro + '</p>',
    '<nav aria-label="' + languageLabel + '">', '<ul>', ...nav, '</ul>', '</nav>',
    '<section class="example" aria-labelledby="dispatch-example">',
    '<h2 id="dispatch-example" tabindex="-1">' + scenario + '</h2>', '<p>' + text + '</p>',
    '<p class="actions"><a id="visit-checklist" href="' + guide(loc) + '" hreflang="' + lang + '">' + guideLabel + '</a></p>',
    '<p class="actions"><a id="sla-workload-return" href="' + host + '/sla-risk-forecaster/' + slug(loc) + '#workload-calculator" hreflang="' + lang + '">' + escape(loc.slaReturnLabel) + '</a></p>',
    '</section>', '<p class="actions"><a id="directory-return" href="' + directory(loc) + '" hreflang="' + lang + '">' + dirLabel + '</a></p>',
    '<p class="actions"><a id="triage-scope-link" href="' + host + '/ticket-triage-ai/' + slug(loc) + '#triage-example" hreflang="' + lang + '">' + escape(loc.triageLabel) + '</a></p>',
    '<nav id="example-languages" aria-labelledby="example-languages-label">',
    '<h2 id="example-languages-label">' + escape(loc.exampleLanguageLabel) + '</h2>', '<ul>', ...exampleNav, '</ul>', '</nav>',
    '<section><h2>' + resources + '</h2><ul>', ...related,
    '<li><a id="replacement-visit-link" href="' + host + '/zion-ai-site-survey-planner/' + slug(loc) + '#visit-checklist" lang="' + lang + '" hreflang="' + lang + '" aria-describedby="replacement-visit-note">' + escape(loc.replacementVisitLabel) + '</a><p id="replacement-visit-note">' + escape(loc.replacementVisitNote) + '</p></li>',
    '<li><a id="quote-cost-evidence-link" href="' + network + 'field-quote-readiness-2026' + (loc.route ? '-' + loc.route : '') + '.html#quote-cost-evidence-example" lang="' + lang + '" hreflang="' + lang + '" aria-describedby="quote-cost-evidence-note">' + escape(loc.quoteCostLabel) + '</a><p id="quote-cost-evidence-note">' + escape(loc.quoteCostNote) + '</p></li>',
    '</ul></section>', '</main>',
    '<footer><a href="' + source + '">' + sourceLabel + '</a> · © 2026 Zion Tech Group</footer>',
    '</body>', '</html>', '',
  ].join('\n');
}
for(const [lang, loc] of Object.entries(data.locales)) {
  const out = new URL('../' + file(loc), import.meta.url);
  const expected = render(lang, loc);
  if(process.argv.includes('--check')) {
    if(readFileSync(out, 'utf8') !== expected) throw new Error('Stale localized page: ' + file(loc));
  } else writeFileSync(out, expected);
}
