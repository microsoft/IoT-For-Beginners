# Mga Pagsusulit

Ito ang mga pagsusulit bago at pagkatapos ng lektura para sa [IoT for Beginners](https://aka.ms/iot-beginners). Ginagamit ng app ang Vue 3, Vue Router 4 at Vue I18n 11, at Vite para sa development at mga production build.

Pinagsama-sama ang mga tanong sa pagsusulit mula sa `src/assets/translations`. Panatilihin ang dati nilang JSON format kapag nag-e-edit ng mga tanong; ipinapakita ang teksto ng tanong bilang plain text, hindi bilang HTML o mga expression ng translation message.

## Pagse-set up ng proyekto

I-install ang Node.js 22.12 o mas bago sa linya ng Node 22, o ang Node 24 o mas bago. Mula sa `quiz-app` folder, i-install ang mga eksaktong bersyong nakatala sa lockfile:

```sh
npm ci
```

Simulan ang development server, pagkatapos ay buksan ang URL ng localhost na naka-print sa terminal mo:

```sh
npm run serve
```

Nakatali ang development server sa `127.0.0.1`. Panatilihin itong lokal: hindi ito production server at hindi ito dapat ilantad sa Internet.

## Pagbuo at pagsusuri

Buuin ang mga static na production file sa `dist`, pagkatapos ay suriin ang source gamit ang ESLint:

```sh
npm run build
npm run lint
```

Para subukan nang lokal ang production build, patakbuhin ang `npm run preview`. Para lamang sa lokal na paggamit ang mga command para sa development at preview.

Saklaw ng mga browser regression test ang lahat ng apat na sinusuportahang lokal, mga sagot sa pagsusulit at pagkumpleto nito, navigation, at mga hindi sinusuportahang input ng lokal. Pagkatapos buuin ang quiz app sa itaas, patakbuhin ang mga command na ito mula sa root ng repository para i-install ang mga dependency at browser na kailangan ng mga test, at pagkatapos ay patakbuhin ang mga test:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Pag-deploy sa Azure

I-deploy ang mga laman ng `quiz-app/dist`, hindi ang source tree o development server. Sa [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), ikonekta ang fork mo at gamitin ang mga setting na ito para sa build:

| Setting | Halaga |
| --- | --- |
| Lokasyon ng app | `quiz-app` |
| Lokasyon ng API | Iwanang blangko |
| Lokasyon ng output | `dist` |
| Node.js | Isang bersyong sinusuportahan ng `package.json` |

Hayaang buuin ng Azure ang deployment workflow at itago ang deployment token nito bilang GitHub Actions secret. Huwag kailanman ilagay ang token sa source code.

Kasamang `public/staticwebapp.config.json` nagre-rewrite ng mga ruta sa client-side gaya ng `/quiz/1` patungong `index.html`, kaya gagana ang pag-refresh ng URL ng quiz. Kailangan din ng ibang static host ang kaparehong history fallback. Para mag-deploy sa ilalim ng subdirectory, itakda ang `base` opsyon sa `vite.config.mjs`; awtomatikong ginagamit ng router ang base na iyon.

Mga kredito: Batay sa [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->