const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const healthLabels={"en":"Review your IT support","pt-BR":"Avalie o suporte de TI","es":"Evalúa el soporte de TI","fr":"Évaluer le support informatique","de":"IT-Support prüfen"};
const healthURL=lang=>'https://ziontechgroup.com/managed-it-health-check/'+(lang==='pt-BR'?'':lang+'/');
const legacyRelated=['https://zion-support.github.io/field-tech-marketplace/','https://zion-support.github.io/technician-route-ai/','https://zion-support.github.io/onsite-work-order-copilot/','https://zion-support.github.io/escalation-sentinel/','https://zion-support.github.io/incident-runbook-ai/'];
const coverageLabels={"en":"Supplier checklist: confirmed coverage is not confirmed qualification","pt-BR":"Checklist de fornecedores: cobertura confirmada não comprova qualificação","es":"Lista de proveedores: la cobertura confirmada no demuestra la cualificación","fr":"Liste de contrôle fournisseur : une zone couverte ne prouve pas la qualification","de":"Lieferantencheckliste: Ein bestätigtes Einsatzgebiet belegt keine Qualifikation"};
const coverageURL=lang=>'https://ziontechgroup.com/vendor-onboarding-copilot/'+(lang==='en'?'':'index-'+lang.toLowerCase()+'.html')+'#onboarding-example';
const replacementContracts={
  "en": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/#visit-checklist",
    "label": "For a replacement-part visit, review the separate readiness checklist",
    "note": "Use this manual checklist to review part receipt and identity, site access and written approvals. Checking items does not authorize or dispatch a visit, and this link transfers no data."
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-pt-br.html#visit-checklist",
    "label": "Para uma visita de substituição de peça, confira o checklist específico de preparação",
    "note": "Use este checklist manual para revisar o recebimento e a identificação da peça, o acesso ao local e as aprovações por escrito. Marcar itens não autoriza a visita nem mobiliza um técnico, e este link não transfere dados."
  },
  "es": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-es.html#visit-checklist",
    "label": "Para una visita de sustitución de pieza, consulte la lista específica de preparación",
    "note": "Use esta lista manual para revisar la recepción y la identificación de la pieza, el acceso al sitio y las aprobaciones por escrito. Marcar elementos no autoriza la visita ni moviliza a un técnico, y este enlace no transfiere datos."
  },
  "fr": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-fr.html#visit-checklist",
    "label": "Pour une visite de remplacement de pièce, consultez la liste de préparation dédiée",
    "note": "Utilisez cette liste manuelle pour vérifier la réception et l’identification de la pièce, l’accès au site et les autorisations écrites. Cocher des éléments n’autorise ni ne déclenche une intervention, et ce lien ne transfère aucune donnée."
  },
  "de": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-de.html#visit-checklist",
    "label": "Checkliste zur Vorbereitung eines Ersatzteilaustauschs vor Ort ansehen",
    "note": "Nutzen Sie diese manuelle Checkliste, um den Erhalt und die Identifizierung des Teils, den Standortzugang und schriftliche Freigaben zu prüfen. Das Abhaken genehmigt oder veranlasst keinen Einsatz, und dieser Link überträgt keine Daten."
  }
};
const quoteContracts={
  "en": {
    "href": "https://ziontechgroup.com/zion-app-network/field-quote-readiness-2026.html#quote-cost-evidence-example",
    "label": "Before confirming the visit price, review the fictional full-cost evidence example",
    "note": "Qualification and written availability do not establish full cost. Keep the quote provisional if travel or taxes are unconfirmed; record zero only when there is written confirmation of no separate charge. This link transfers no data and does not authorize a quote or dispatch."
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/zion-app-network/field-quote-readiness-2026-pt-br.html#quote-cost-evidence-example",
    "label": "Antes de confirmar o preço da visita, veja o exemplo fictício de evidência de custo completo",
    "note": "Qualificação e disponibilidade por escrito não comprovam o custo completo. Mantenha a cotação provisória se deslocamento ou impostos não estiverem confirmados; registre zero só quando houver confirmação escrita de que não haverá cobrança à parte. Este link não transfere dados nem autoriza cotação ou despacho."
  },
  "es": {
    "href": "https://ziontechgroup.com/zion-app-network/field-quote-readiness-2026-es.html#quote-cost-evidence-example",
    "label": "Antes de confirmar el precio de la visita, consulte el ejemplo ficticio de evidencia del costo total",
    "note": "La cualificación y la disponibilidad por escrito no demuestran el costo total. Mantenga la cotización provisional si no se confirman el desplazamiento o los impuestos; registre cero solo cuando haya confirmación escrita de que no se cobrará aparte. Este enlace no transfiere datos ni autoriza una cotización o un envío de técnicos."
  },
  "fr": {
    "href": "https://ziontechgroup.com/zion-app-network/field-quote-readiness-2026-fr.html#quote-cost-evidence-example",
    "label": "Avant de confirmer le prix de l’intervention, consultez l’exemple fictif de justificatifs du coût complet",
    "note": "La qualification et la disponibilité écrite ne prouvent pas le coût complet. Gardez le devis provisoire si le déplacement ou les taxes ne sont pas confirmés ; indiquez zéro uniquement si l’absence de facturation distincte est confirmée par écrit. Ce lien ne transfère aucune donnée et n’autorise ni devis ni intervention."
  },
  "de": {
    "href": "https://ziontechgroup.com/zion-app-network/field-quote-readiness-2026-de.html#quote-cost-evidence-example",
    "label": "Vor der Preisbestätigung das fiktive Beispiel für den Nachweis der Gesamtkosten prüfen",
    "note": "Qualifikation und schriftlich bestätigte Verfügbarkeit belegen nicht die Gesamtkosten. Lassen Sie das Angebot vorläufig, wenn Anfahrt oder Steuern unbestätigt sind; tragen Sie null nur bei schriftlicher Bestätigung ein, dass keine gesonderte Berechnung erfolgt. Dieser Link überträgt keine Daten und genehmigt weder ein Angebot noch einen Einsatz."
  }
};
const laborContracts={
  "en": [
    "Quote Builder AI: enter documented cost totals manually",
    "Fictional labor example: USD 150 covers up to two hours and one additional hour costs USD 60. A planned three-hour visit has a labor cost of USD 210, before other costs. Record this labor once in the appropriate category, not in both supplier fees and technician labor. Choose the same currency for every line; leave unconfirmed costs blank. The separate calculator does not calculate hourly packages or authorize a quote, purchase or dispatch; no visit data is transferred."
  ],
  "pt-BR": [
    "Quote Builder AI: informe manualmente os custos totais documentados",
    "Exemplo fictício de mão de obra: USD 150 cobrem até duas horas e uma hora adicional custa USD 60. Uma visita planejada de três horas tem custo de mão de obra de USD 210, antes dos demais custos. Registre essa mão de obra uma única vez na categoria adequada, não tanto em serviços do fornecedor quanto em mão de obra técnica. Escolha a mesma moeda em todas as linhas; deixe custos não confirmados em branco. A calculadora separada não calcula pacotes de horas nem autoriza cotação, compra ou despacho; nenhum dado da visita é transferido."
  ],
  "es": [
    "Quote Builder AI: introduce manualmente los costos totales documentados",
    "Ejemplo ficticio de mano de obra: USD 150 cubren hasta dos horas y una hora adicional cuesta USD 60. Una visita planificada de tres horas tiene un costo de mano de obra de USD 210, antes de otros costos. Registra esta mano de obra una sola vez en la categoría correspondiente, no tanto en servicios del proveedor como en mano de obra técnica. Elige la misma moneda para todas las líneas; deja en blanco los costos sin confirmar. La calculadora independiente no calcula paquetes de horas ni autoriza cotizaciones, compras o envíos de técnicos; no se transfieren datos de la visita."
  ],
  "fr": [
    "Quote Builder AI : saisir manuellement les coûts totaux documentés",
    "Exemple fictif de main-d’œuvre : 150 USD couvrent jusqu’à deux heures et une heure supplémentaire coûte 60 USD. Une intervention prévue de trois heures a un coût de main-d’œuvre de 210 USD, avant les autres coûts. Enregistrez cette main-d’œuvre une seule fois dans la catégorie appropriée, et non à la fois dans les services du fournisseur et la main-d’œuvre technique. Choisissez la même devise pour toutes les lignes ; laissez vides les coûts non confirmés. Le calculateur distinct ne calcule pas les forfaits horaires et n’autorise ni devis, ni achat, ni intervention ; aucune donnée de visite n’est transférée."
  ],
  "de": [
    "Quote Builder AI: dokumentierte Kostensummen manuell eingeben",
    "Fiktives Arbeitskostenbeispiel: 150 USD decken bis zu zwei Stunden ab, eine weitere Stunde kostet 60 USD. Ein geplanter dreistündiger Einsatz hat Arbeitskosten von 210 USD vor weiteren Kosten. Erfassen Sie diese Arbeitskosten einmal in der passenden Kategorie, nicht sowohl in Lieferantengebühren als auch in Technikerarbeitskosten. Wählen Sie dieselbe Währung für alle Zeilen; lassen Sie unbestätigte Kosten leer. Der separate Rechner berechnet keine Stundenpakete und genehmigt weder Angebot, Einkauf noch Einsatz; es werden keine Besuchsdaten übertragen."
  ]
};
const laborURL=lang=>'https://ziontechgroup.com/quote-builder-ai/'+(lang==='en'?'':(lang==='pt-BR'?'pt':lang)+'/')+'#calculator';
function checkLabor(files){
 for(const [lang,[label,note]] of Object.entries(laborContracts)){
  const name=lang==='en'?'index.html':'index-'+lang.toLowerCase()+'.html',html=files[name];
  assert.ok(!html.includes('https://zion-support.github.io/field-service-quote-engine/'),lang);
  const section=html.split('<nav id="example-languages"')[1].split('</nav>')[1].split('</section>')[0];
  assert.deepEqual([...section.matchAll(/<a id="labor-quote-link" href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)" aria-describedby="([^"]+)">([^<]+)<\/a>/g)].map(m=>m.slice(1)),[[laborURL(lang),lang,lang,'labor-quote-note',label]],lang);
  assert.ok(section.includes('<p id="labor-quote-note">'+note+'</p>'),lang);
  assert.equal((html.match(/<a\b/g)||[]).length,26,lang);
 }
 assert.equal(150+60*(3-2),210);
}
function checkHealth(files) {
 for(const [lang,label] of Object.entries(healthLabels)){
  const name=lang==='en'?'index.html':'index-'+lang.toLowerCase()+'.html';
  const html=files[name];
  assert.ok(!html.includes('https://zion-support.github.io/managed-it-health-check/'),lang);
  const section=html.split('<nav id="example-languages"')[1].split('</nav>')[1].split('</section>')[0];
  const health=[...section.matchAll(/<a id="managed-it-health-link" href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)];
  assert.deepEqual(health.map(([,href,own,destination,text])=>[href,own,destination,text]),[[healthURL(lang),lang,lang,label]],lang);
  const links=[...section.matchAll(/<a(?: id="[^"]+")? href="([^"]+)"/g)].map(m=>m[1]);
  const window='https://ziontechgroup.com/dispatch-window-optimizer/'+(lang==='en'?'':name)+'#window-estimate';
  const replacement=replacementContracts[lang];
  const quote=quoteContracts[lang];
  assert.deepEqual(links,[legacyRelated[0],coverageURL(lang),legacyRelated[1],laborURL(lang),legacyRelated[2],window,...legacyRelated.slice(3),healthURL(lang),replacement.href,quote.href],lang);
  assert.deepEqual([...section.matchAll(/<a id="coverage-qualification-link" href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)">([^<]+)<\/a>/g)].map(([,href,own,dest,text])=>[href,own,dest,text]),[[coverageURL(lang),lang,lang,coverageLabels[lang]]],lang);
  assert.ok(!section.includes('geo-coverage-finder'),lang);
  assert.ok(section.includes('<a id="quote-cost-evidence-link" href="'+quote.href+'" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="quote-cost-evidence-note">'+quote.label+'</a><p id="quote-cost-evidence-note">'+quote.note+'</p>'),lang);
  assert.equal((html.match(/\bid="quote-cost-evidence-link"/g)||[]).length,1,lang);
  assert.equal((html.match(/\bid="quote-cost-evidence-note"/g)||[]).length,1,lang);
  assert.equal(new URL(quote.href).search,'');
  assert.equal(new URL(quote.href).hash,'#quote-cost-evidence-example');
  assert.ok(section.includes('<a id="replacement-visit-link" href="'+replacement.href+'" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="replacement-visit-note">'+replacement.label+'</a><p id="replacement-visit-note">'+replacement.note+'</p>'),lang);
  assert.equal((html.match(/\bid="replacement-visit-link"/g)||[]).length,1,lang);
  assert.equal((html.match(/\bid="replacement-visit-note"/g)||[]).length,1,lang);
  assert.equal(new URL(replacement.href).search,'');
 }
 console.log('Five native health-check and replacement-visit contracts, native coverage link and all other prior related links/order unchanged');
}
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
      const coverage=coverageURL(lang);
      const coverageDoc=coverage.split('#')[0];
      const coverageVisits=[];
      const health = healthURL(lang);
      const healthVisits=[];
      const replacement=replacementContracts[lang];
      const replacementDoc=replacement.href.split('#')[0];
      const replacementVisits=[];
      const quote=quoteContracts[lang];
      const quoteDoc=quote.href.split('#')[0];
      const quoteVisits=[];
      const laborTarget=laborURL(lang),laborDoc=laborTarget.split('#')[0],laborVisits=[];
      const defaultCurrency=({'en':'USD','pt-BR':'BRL','es':'USD','fr':'EUR','de':'EUR'})[lang];
      await page.route('**/*', route => {
        const u = new URL(route.request().url());
        if (u.origin !== origin || route.request().method() !== 'GET') return route.abort();
        if (u.href === coverageDoc) {
          coverageVisits.push([route.request().method(),u.href]);
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+coverageDoc+'"></head><main><h2 id="onboarding-example" tabindex="-1">Coverage confirmed, qualification pending fixture</h2></main></html>'});
        }
        if (u.href === health) {
          healthVisits.push(u.href);
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+health+'"></head><main><h1>'+healthLabels[lang]+'</h1></main></html>'});
        }
        if (u.href === replacementDoc) {
          replacementVisits.push(u.href);
          const checks=Array.from({length:8},(_,i)=>'<label><input type="checkbox">Fictional checklist item '+(i+1)+'</label>').join('');
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+replacementDoc+'"></head><main><section aria-labelledby="visit-checklist"><h2 id="visit-checklist" tabindex="-1">Replacement visit fixture</h2><fieldset><legend>Manual checks</legend>'+checks+'</fieldset></section></main></html>'});
        }
        if (u.href === quoteDoc) {
          quoteVisits.push([route.request().method(),u.href]);
          // Match the separately observed native section and untouched local controls.
          const controls='<input id="country" value=""><select id="asset"><option value="0">Initial</option></select><select id="service"><option value="0">Initial</option></select><select id="window"><option value="0">Initial</option></select><select id="currency"><option value="USD">USD</option></select>'+['labor','travel','parts','tax','other'].map(id=>'<input id="'+id+'" type="number" value="0">').join('')+'<button type="button" id="calculate">Calculate</button><textarea id="brief"></textarea><button type="button" id="copy">Copy</button>';
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+quoteDoc+'"></head><main>'+controls+'<section id="quote-cost-evidence-example" tabindex="-1"><h2>Fictional unknown cost is not zero fixture</h2></section></main></html>'});
        }
        if(u.href===laborDoc&&route.request().postData()===null){
          laborVisits.push([route.request().method(),u.href,route.request().postData()]);
          const fields=['supplier','labor','equipment','tax','travel','freight','import','other'].map(id=>'<input type="text" id="'+id+'" value="">').join('');
          return route.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><main><section id="calculator" tabindex="-1"><form id="quote-form" novalidate>'+fields+'<input type="text" id="markup" value="40"><select><option>'+defaultCurrency+'</option></select><input type="checkbox" id="reviewed"></form><div id="result" hidden></div></section></main></html>'});
        }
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
      const healthLink=page.locator('#managed-it-health-link');
      assert.equal(await healthLink.getAttribute('href'),health);
      assert.equal(await healthLink.getAttribute('lang'),lang);
      assert.equal(await healthLink.getAttribute('hreflang'),lang);
      assert.equal(await healthLink.innerText(),healthLabels[lang]);
      await healthLink.locator('xpath=../preceding-sibling::li[1]/a').press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'managed-it-health-link');
      assert.equal(await healthLink.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(health),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),health);
      assert.deepEqual(healthVisits,[health]);
      await page.goBack();
      console.log(lang+' '+width+'px: native IT health-check keyboard destination');
      const replacementLink=page.locator('#replacement-visit-link');
      assert.equal(await replacementLink.getAttribute('href'),replacement.href);
      assert.equal(await replacementLink.getAttribute('lang'),lang);
      assert.equal(await replacementLink.getAttribute('hreflang'),lang);
      assert.equal(await replacementLink.getAttribute('aria-describedby'),'replacement-visit-note');
      assert.equal(await replacementLink.innerText(),replacement.label);
      assert.equal(await page.locator('#replacement-visit-note').innerText(),replacement.note);
      await healthLink.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'replacement-visit-link');
      assert.equal(await replacementLink.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(replacement.href),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),replacementDoc);
      // The real five target H2 elements are focusable. Observe Chromium's native fragment focus;
      // do not set it. The first checkbox should be the next real Tab, still unchecked.
      assert.equal(await page.locator('#visit-checklist').getAttribute('tabindex'),'-1');
      await page.waitForFunction(()=>document.activeElement===document.querySelector('h2#visit-checklist'),undefined,{timeout:5000});
      assert.equal(await page.locator('#visit-checklist').evaluate(el=>el===el.ownerDocument.activeElement),true);
      assert.equal(await page.locator('input[type=checkbox]').count(),8);
      assert.equal(await page.locator('input:checked,form').count(),0);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('input[type=checkbox]').first().evaluate(el=>el===el.ownerDocument.activeElement),true);
      assert.equal(await page.locator('input:checked,form').count(),0);
      assert.deepEqual(replacementVisits,[replacementDoc]);
      await page.goBack();
      assert.equal(await page.locator('form, input, select, textarea, button, script, iframe').count(),0);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      console.log(lang+' '+width+'px: native replacement visit checklist, immediate heading and first checkbox Tab, no checked data');

      const quoteLink=page.locator('#quote-cost-evidence-link');
      assert.equal(await quoteLink.getAttribute('href'),quote.href);
      assert.equal(await quoteLink.getAttribute('lang'),lang);
      assert.equal(await quoteLink.getAttribute('hreflang'),lang);
      assert.equal(await quoteLink.getAttribute('aria-describedby'),'quote-cost-evidence-note');
      assert.equal(await quoteLink.innerText(),quote.label);
      assert.equal(await page.locator('#quote-cost-evidence-note').innerText(),quote.note);
      await replacementLink.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'quote-cost-evidence-link');
      assert.equal(await quoteLink.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(quote.href),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),quoteDoc);
      await page.waitForFunction(()=>document.activeElement===document.querySelector('section#quote-cost-evidence-example'),undefined,{timeout:5000});
      const fields=['country','asset','service','window','currency','labor','travel','parts','tax','other','brief'];
      assert.deepEqual(await Promise.all(fields.map(id=>page.locator('#'+id).inputValue())),['','0','0','0','USD','0','0','0','0','0','']);
      assert.equal(await page.locator('form,button[type=submit]').count(),0);
      assert.deepEqual(quoteVisits,[['GET',quoteDoc]]);
      await page.goBack();
      assert.equal(await page.locator('form, input, select, textarea, button, script, iframe').count(),0);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('#quote-cost-evidence-note').innerText(),quote.note);
      console.log(lang+' '+width+'px: native quote cost evidence, focus and unchanged default local inputs, no quote or dispatch');
      const coverageLink=page.locator('#coverage-qualification-link');
      assert.equal(await coverageLink.getAttribute('href'),coverage);
      assert.equal(await coverageLink.getAttribute('lang'),lang);
      assert.equal(await coverageLink.getAttribute('hreflang'),lang);
      assert.equal(await coverageLink.innerText(),coverageLabels[lang]);
      await coverageLink.locator('xpath=../preceding-sibling::li[1]/a').press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'coverage-qualification-link');
      assert.equal(await coverageLink.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(coverage),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),coverageDoc);
      await page.waitForFunction(()=>document.activeElement?.id==='onboarding-example');
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      assert.deepEqual(coverageVisits,[['GET',coverageDoc]]);
      await page.goBack();
      assert.equal(page.url(),dispatch);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      assert.equal(await page.locator('main > section:last-of-type ul a').count(),11);
      console.log(lang+' '+width+'px: native coverage/qualification checklist, Back and no operational action');

      const labor=page.locator('#labor-quote-link');
      assert.equal(await labor.getAttribute('href'),laborTarget);
      assert.equal(await labor.getAttribute('lang'),lang);
      assert.equal(await labor.getAttribute('hreflang'),lang);
      assert.equal(await labor.getAttribute('aria-describedby'),'labor-quote-note');
      assert.equal(await labor.innerText(),laborContracts[lang][0]);
      assert.equal(await page.locator('#labor-quote-note').innerText(),laborContracts[lang][1]);
      await labor.locator('xpath=../preceding-sibling::li[1]/a').press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'labor-quote-link');
      assert.equal(await labor.evaluate(a=>getComputedStyle(a).outlineStyle),'solid');
      await Promise.all([page.waitForURL(laborTarget),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.waitForFunction(()=>document.activeElement?.id==='calculator');
      const costFields=['supplier','labor','equipment','tax','travel','freight','import','other'];
      assert.deepEqual(await Promise.all(costFields.map(id=>page.locator('#'+id).inputValue())),Array(8).fill(''));
      assert.equal(await page.locator('#markup').inputValue(),'40');
      assert.equal(await page.locator('select').inputValue(),defaultCurrency);
      assert.equal(await page.locator('#reviewed').isChecked(),false);
      assert.equal(await page.locator('#result').isVisible(),false);
      assert.deepEqual(laborVisits,[['GET',laborDoc,null]]);
      await page.goBack();
      assert.equal(page.url(),dispatch);
      assert.equal(await page.locator('.example p').first().innerText(),scenario);
      assert.equal(await page.locator('form,input,select,textarea,button,script,iframe').count(),0);
      console.log(lang+' '+width+'px: native manual cost totals, GET only, blank costs and Back');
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
checkHealth(files);
checkLabor(files);
assert.throws(()=>checkLabor({...files,'index-pt-br.html':files['index-pt-br.html'].replace(laborURL('pt-BR'),laborURL('en'))}));
assert.throws(()=>checkLabor({...files,'index.html':files['index.html'].replace('USD 210','USD 450')}));
assert.throws(()=>checkLabor({...files,'index-de.html':files['index-de.html'].replace('aria-describedby="labor-quote-note"','aria-describedby="missing"')}));
console.log('Five native manual labor quote contracts and three mutants rejected');
assert.throws(()=>checkHealth({...files,'index-pt-br.html':files['index-pt-br.html'].replace(coverageURL('pt-BR'),coverageURL('en'))}));
assert.throws(()=>checkHealth({...files,'index-pt-br.html':files['index-pt-br.html'].replace(coverageLabels['pt-BR'],'Mapa de cobertura em tempo real')}));
assert.throws(()=>checkHealth({...files,'index-pt-br.html':files['index-pt-br.html'].replace(coverageURL('pt-BR'),'https://zion-support.github.io/geo-coverage-finder/')}));
console.log('Three coverage mutations rejected (wrong locale, unsupported real-time claim, legacy link)');
if(!process.argv.includes('--static-only')) {
  const {chromium}=require('playwright');
  check(files,chromium).catch(e=>{console.error(e);process.exitCode=1;});
}
