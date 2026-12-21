const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
async function check(files, chromium, launchOptions = {}) {
  const assert = require('node:assert/strict');
  const origin = 'https://ziontechgroup.com';
  const prefix = '/smart-dispatch-optimizer/';
  const entries = [['en','','en'],['pt-BR','pt-br','pt'],['es','es','es'],['fr','fr','fr'],['de','de','de']];
  const filename = suffix => suffix ? 'index-' + suffix + '.html' : 'index.html';
  const href = suffix => origin + prefix + (suffix ? filename(suffix) : '');
  const browser = await chromium.launch(launchOptions);
  try {
    for (const width of [390,1366]) for (const [lang,suffix,dir] of entries) {
      const page = await browser.newPage({viewport:{width,height:768}});
      const guide = origin + '/zion-app-network/field-visit-handoff-2026' + (suffix && '-' + suffix) + '.html#checklist-title';
      const directory = origin + '/zion-app-network/directory-' + dir + '.html';
      const workload = origin + '/dispatch-window-optimizer/' + (suffix ? filename(suffix) : '') + '#window-estimate';
      const triage = origin + '/ticket-triage-ai/' + (suffix ? filename(suffix) : '') + '#triage-example';
      const sla = origin + '/sla-risk-forecaster/' + (suffix ? filename(suffix) : '') + '#workload-calculator';
      const dispatch = href(suffix) + '#dispatch-example';
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        if (u.origin !== origin) return route.abort();
        if (u.pathname.startsWith(prefix)) {
          const name = u.pathname.slice(prefix.length) || 'index.html';
          if (files[name]) return route.fulfill({contentType:'text/html; charset=utf-8',body:files[name]});
        }
        if (u.href === sla.split('#')[0]) {
          const body = '<!doctype html><html lang="'+lang+'"><main><h1 id="workload-calculator" tabindex="-1">SLA workload fixture</h1><a href="'+dispatch+'">Dispatch example</a></main></html>';
          return route.fulfill({contentType:'text/html; charset=utf-8',body});
        }
        if (u.href === triage.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="triage-example" tabindex="-1">Triage fixture</h1></main></html>'});
        }
        if (u.href === workload.split('#')[0]) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="window-estimate" tabindex="-1">Workload fixture</h1></main></html>'});
        }
        if (u.href === guide.split('#')[0] || u.href === directory) {
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><h1 id="checklist-title">Reference fixture</h1></main></html>'});
        }
        return route.abort();
      });
      const slaResponse = await page.goto(sla);
      assert.equal(slaResponse.status(),200);
      await page.waitForFunction(() => document.activeElement?.id === 'workload-calculator');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('a:focus').getAttribute('href'),dispatch);
      await Promise.all([page.waitForURL(dispatch),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      // Verify native fragment behavior; never call focus() to make this pass.
      const heading = page.locator('#dispatch-example');
      assert.equal(await heading.getAttribute('tabindex'),'-1');
      await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
      assert.equal(await heading.evaluate(el => el === el.ownerDocument.activeElement),true);
      console.log(lang+' '+width+'px: native fragment focus OK (no programmatic focus)');
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),href(suffix));
      assert.equal(await page.locator('form, input, select, textarea, button, script, iframe').count(),0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),true);
      const scenario=await page.locator('.example p').first().innerText();
      assert.match(scenario,/20/); assert.match(scenario,/45/);
      assert.equal(await page.locator('nav:not(#example-languages) [aria-current="page"]').getAttribute('hreflang'),lang);
      for (const [l,s] of entries) {
        assert.equal(await page.locator('nav:not(#example-languages) a[hreflang="'+l+'"]').evaluate(e=>e.href),href(s));
        assert.equal(await page.locator('link[rel=alternate][hreflang="'+l+'"]').getAttribute('href'),href(s));
      }
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'visit-checklist');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),guide);
      await page.keyboard.press('Tab');
      const slaLink = page.locator('a#sla-workload-return:focus');
      assert.equal(await slaLink.getAttribute('href'),sla);
      assert.equal(await slaLink.getAttribute('hreflang'),lang);
      assert.equal(await slaLink.innerText(),{"en":"Return to the illustrative workload check","pt-BR":"Voltar à verificação ilustrativa de carga de trabalho","es":"Volver a la comprobación ilustrativa de la carga de trabajo","fr":"Revenir à l’estimation illustrative de la charge de travail","de":"Zurück zum beispielhaften Auslastungscheck"}[lang]);
      await Promise.all([page.waitForURL(sla),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(() => document.activeElement?.id === 'workload-calculator');
      console.log(lang+' '+width+'px: SLA-to-dispatch and same-language return both reached native heading focus');
      await page.keyboard.press('Tab');
      await Promise.all([page.waitForURL(dispatch),page.keyboard.press('Enter')]);
      await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
      for (const id of ['visit-checklist','sla-workload-return','directory-return']) {
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),directory);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'triage-scope-link');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').getAttribute('href'),triage);
      await Promise.all([page.waitForURL(triage),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(() => document.activeElement?.id === 'triage-example');
      console.log(lang+' '+width+'px: checklist, directory, triage Tab order and native target focus OK');
      await page.goBack();
      await Promise.all([page.waitForURL(directory),page.locator('#directory-return').press('Enter')]);
      await page.goBack();
      await page.locator('#visit-checklist').press('Enter');
      await page.waitForURL(guide);
      await page.goBack();
      const windowLink = page.locator('#dispatch-window-link');
      assert.equal(await windowLink.getAttribute('hreflang'),lang);
      assert.equal(await windowLink.getAttribute('lang'),lang);
      assert.equal(await windowLink.getAttribute('href'),workload);
      await windowLink.locator('xpath=../preceding-sibling::li[1]/a').press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'dispatch-window-link');
      await Promise.all([page.waitForURL(workload),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(() => document.activeElement?.id === 'window-estimate');
      await page.goBack();
      const [nextLang,nextSuffix] = entries[(entries.findIndex(x=>x[0]===lang)+1)%entries.length];
      await page.locator('nav:not(#example-languages) a[hreflang="'+nextLang+'"]').press('Enter');
      await page.waitForURL(href(nextSuffix));
      assert.equal(await page.locator('html').getAttribute('lang'),nextLang);
      assert.equal(new URL(page.url()).hash,'');
      const others = entries.filter(([l]) => l !== lang);
      for (const [i,[targetLang,targetSuffix]] of others.entries()) {
        // Open the published entry fragment from a different language first, so focus is native.
        if (new URL(page.url()).pathname === new URL(href(suffix)).pathname) {
          await page.goto(href(targetSuffix));
        }
        await page.goto(href(suffix) + '#dispatch-example');
        await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
        const exampleNav = page.locator('#example-languages');
        const exampleTitle = await exampleNav.locator('#example-languages-label').innerText();
        assert.notEqual(exampleTitle,await page.locator('nav:not(#example-languages)').getAttribute('aria-label'));
        assert.match(exampleTitle.trim(),/\S/);
        assert.equal(await exampleNav.getAttribute('aria-labelledby'),'example-languages-label');
        assert.equal(await exampleNav.locator('a').count(),4);
        assert.equal(await exampleNav.locator('a[hreflang="'+lang+'"]').count(),0);
        for (const id of ['visit-checklist','sla-workload-return','directory-return','triage-scope-link']) {
          await page.keyboard.press('Tab');
          assert.equal(await page.locator(':focus').getAttribute('id'),id);
        }
        for (let j=0;j<=i;j++) await page.keyboard.press('Tab');
        const focused = exampleNav.locator('a:focus');
        const target = href(targetSuffix) + '#dispatch-example';
        assert.equal(await focused.getAttribute('hreflang'),targetLang);
        assert.equal(await focused.getAttribute('lang'),targetLang);
        assert.equal(await focused.evaluate(a=>a.href),target);
        await Promise.all([page.waitForURL(target),page.keyboard.press('Enter')]);
        assert.equal(await page.locator('html').getAttribute('lang'),targetLang);
        await page.waitForFunction(() => document.activeElement?.id === 'dispatch-example');
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),href(targetSuffix));
      }
      console.log(lang+' '+width+'px: all four example language links delivered native fragment focus');
      console.log(lang+' '+width+'px: keyboard, language and links OK');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
const names = ['index.html','index-pt-br.html','index-es.html','index-fr.html','index-de.html'];
const files = Object.fromEntries(names.map(name => [name,fs.readFileSync(path.join(__dirname,'..',name),'utf8')]));
check(files,chromium).catch(e=>{console.error(e);process.exitCode=1;});
