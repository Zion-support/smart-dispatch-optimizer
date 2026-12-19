# Smart Dispatch Optimizer

A read-only guide for planning field technician assignments. Compare documented qualifications, availability, travel and the agreed visit window; the page does not select, reserve or dispatch technicians.

🌐 **Live app:** https://ziontechgroup.com/smart-dispatch-optimizer/

## Batch 33 — AI Field Service & Smart Dispatch (Sep 24, 2026)
- [Field Tech Marketplace](https://ziontechgroup.com/field-tech-marketplace/) — [repo](https://github.com/Zion-support/field-tech-marketplace)
- [Geo Coverage Finder](https://ziontechgroup.com/geo-coverage-finder/) — [repo](https://github.com/Zion-support/geo-coverage-finder)
- [Onsite Work Order Copilot](https://ziontechgroup.com/onsite-work-order-copilot/) — [repo](https://github.com/Zion-support/onsite-work-order-copilot)
- [Field Service Quote Engine](https://ziontechgroup.com/field-service-quote-engine/) — [repo](https://github.com/Zion-support/field-service-quote-engine)
- [Technician Route AI](https://ziontechgroup.com/technician-route-ai/) — [repo](https://github.com/Zion-support/technician-route-ai)

## Related apps
- [AI Smart Hands Scheduler](https://ziontechgroup.com/ai-smart-hands-scheduler/) · [AI Route Optimizer](https://ziontechgroup.com/ai-route-optimizer/) · [AI Field Service Automation](https://ziontechgroup.com/ai-field-service-automation/)

## Network
- 🗂️ Master directory: https://github.com/Zion-support/zion-app-network · live: https://ziontechgroup.com/zion-app-network/
- 🆕 Batch 33 showcase: https://ziontechgroup.com/apps/september-2026-batch3.html
- 📓 Apps hub: https://ziontechgroup.com/apps/ · 💳 Plans: https://ziontechgroup.com/en/plans/ · 🔎 Discovery: https://ziontechgroup.com/discovery/

© 2026 Zion Tech Group · https://ziontechgroup.com

## Part of the Zion App Network
🔧 Suite: [Field Service & Dispatch Ops AI Suite](https://github.com/Zion-support/zion-network/blob/main/spotlights/field-service-dispatch-ops-suite.md) · 🌐 [Network Index](https://github.com/Zion-support/zion-network/blob/main/APPS_NETWORK.md) · 📣 [Homepage Spotlight](https://github.com/Zion-support/zion-support.github.io/blob/main/APP_NETWORK_SPOTLIGHT_OCT4_FIELDOPS.md) · 🔎 [Free AI Discovery](https://ziontechgroup.com/app-network-discovery.html) · [Status](https://zion-support.github.io/zion-status/) · [Plans](https://zion-support.github.io/zion-plans/) · [Portal](https://zion-support.github.io/zion-portal/)

## Published page scope and languages

The static site is a read-only dispatch planning guide. It does not select, reserve or dispatch technicians, and includes no forms, storage, or executable app code. The example uses fictional times only. The English root is unchanged; PT-BR, ES, FR and DE use `index-pt-br.html`, `index-es.html`, `index-fr.html` and `index-de.html` under `/smart-dispatch-optimizer/`.

Edit `scripts/locales.json`, run `node scripts/build.mjs`, and verify with `node scripts/build.mjs --check`. Run the keyboard and layout regression with `node tests/browser.cjs` after installing Playwright 1.61.1 and Chromium. The browser test uses mocked destinations; verify real guide and directory routes independently before declaring a release.
