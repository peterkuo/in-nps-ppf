# IN PPF vs NPS Tax Calc (`in-nps-ppf`)

**Live App**: https://peterkuo.github.io/in-nps-ppf/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable retirement corpus and income tax savings comparator for India (`IN` region only). Compares **PPF** (15-year EEE, 7.1% p.a., ₹1.5L annual cap) against **NPS Tier-I** (Sec 80CCD(1B) ₹50k under Old Regime, Employer Sec 80CCD(2) up to 14% of Basic + DA under New Regime, 60% tax-free lump sum u/s 10(12A) + 40% mandatory annuity).

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Based on India FY 2025–2026 (AY 2026–27) rules and official PPF/NPS parameters.

## Features

- **New vs Old Tax Regime Comparison**: Instantly see how **PPF** drops to ₹0 upfront tax deduction under the **New Regime** while **Employer NPS 80CCD(2) (up to 14% of Basic + DA)** retains full deduction; switch to **Old Regime** to compare **Sec 80C (₹1.5L)** + **Sec 80CCD(1B) (₹50,000)** + **10% 80CCD(2)**.
- **Exit Split & Monthly Pension**: Breaks down NPS maturity into **60% tax-free lump sum** and **40% annuity corpus** with estimated monthly pension.
- **Interactive SVG Trajectory**: Pure inline SVG chart over 15 / 20 / 25 / 30 years with year-by-year scrubbing and cumulative tax-saved breakdown.
- **Advanced Assumptions in Help (`?`)**: Configure existing Sec 80C usage (EPF/ELSS), annuity yield rate, and 4% Health & Education Cess without cluttering the main view.
- **100% Local & Offline**: All inputs stay in browser `localStorage` on your device. Zero runtime CDN dependencies, single-file `offline.html` export.
- **Languages**: Supports Hindi (`hi`) and English (`en`) UI per `(A)`-class region-specific rules (`IN`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/in-nps-ppf/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
