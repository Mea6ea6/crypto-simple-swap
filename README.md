<div align="center">
  <img src="img/short/LogoShort.svg" width="88" alt="SimpleSwap icon">

# SimpleSwap
**Crypto exchange page layout with a coin selector, converter and order popup.**

[![Live demo](https://img.shields.io/badge/Live%20demo-open-111827?style=for-the-badge)](https://mea6ea6.github.io/crypto-simple-swap/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)

<img src="docs/screenshots/home-desktop.png" width="720" alt="SimpleSwap home page, desktop">
</div>

## About

A static mockup of a crypto exchange page ("Crypto Exchange"), built as practice in the Yandex Practicum web development course. It has the most JavaScript of the crypto mockups, but all rates and addresses are placeholders and no real exchange takes place.

Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.

## Screenshots

<p>
  <img src="docs/screenshots/home-desktop.png" width="560" alt="home-desktop">
  <img src="docs/screenshots/home-mobile.png" width="170" alt="home-mobile">
</p>

<p><img src="docs/screenshots/popup.png" width="560" alt="popup"></p>

## Features

- "Send from" / "To gain" panels with nine selectable coins (BTC, ETH, LTC, SOL, BNB, APT, USDT ERC20/TRC20, XRP) and amount inputs
- Converter logic in `js/main.js`; email and address fields for the exchange form
- Demo order dialogs built with the native `<dialog>` element (amounts, a placeholder address with copy button, a placeholder QR code, Cancel / Continue) followed by a second demo screen (`js/popup.js`)
- "How it works" section with three steps
- Responsive layout: media queries at 1440, 1199, 991, 768, 580, 465 and 422 px; no horizontal scroll at 390 and 320 px
- Uses jQuery and clipboard.js from CDNs, and Inter from Google Fonts

## Tech stack

- HTML5, CSS3 (Flexbox, Grid), BEM naming
- Vanilla JavaScript, `<dialog>` element
- jQuery 3.6 and clipboard.js (CDN)
- Git

## Project structure

```text
css/   styles (style.css)
img/   logos, coin icons, UI icons (img/short = favicon logo)
js/    main.js (converter), popup.js (dialogs)
index.html
```

## Getting started

No build step. Open `index.html` in a browser, or serve the folder locally:

```bash
git clone https://github.com/Mea6ea6/crypto-simple-swap.git
cd crypto-simple-swap
npx serve .
```

Live demo: https://mea6ea6.github.io/crypto-simple-swap/

## Related projects

Other pages from the same crypto landing-page practice series:

- [crypto-doge](https://github.com/Mea6ea6/crypto-doge)
- [crypto-terium](https://github.com/Mea6ea6/crypto-terium)
- [crypto-solscan-1](https://github.com/Mea6ea6/crypto-solscan-1)
- [crypto-solscan-2](https://github.com/Mea6ea6/crypto-solscan-2)
- [crypto-shib](https://github.com/Mea6ea6/crypto-shib)
- [crypto-serum](https://github.com/Mea6ea6/crypto-serum)
- [crypto-phantom](https://github.com/Mea6ea6/crypto-phantom)
- [crypto-magic-eden](https://github.com/Mea6ea6/crypto-magic-eden)
- [crypto-beastbot](https://github.com/Mea6ea6/crypto-beastbot)
- [crypto-aptos](https://github.com/Mea6ea6/crypto-aptos)

## Notes

- Educational layout mockup; not affiliated with the brand; names/logos belong to their owners.
- Made with the Yandex Practicum web development stack (HTML, CSS, JS, Git, Flexbox, Grid, BEM).
- All addresses and QR codes are placeholders (`img/demo-qr.svg`); no external QR service is used. Copy-to-clipboard relies on clipboard.js from a CDN.
