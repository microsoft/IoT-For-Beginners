# Mga Pagsusulit

Ito ang mga pagsusulit bago at pagkatapos ng lektura para sa [IoT for Beginners](https://aka.ms/iot-beginners). Gumagamit ang app ng Vue 3, Vue Router 4 at Vue I18n 11, at Vite para sa development at pagbuo ng production build.

Naka-bundle ang mga tanong sa pagsusulit mula sa `src/assets/translations`. Panatilihin ang kasalukuyang JSON format kapag nag-e-edit ng mga tanong; ipinapakita ang teksto ng tanong bilang plain text, hindi bilang HTML o mga expression ng mensahe para sa pagsasalin.

## Pag-setup ng proyekto

I-install ang Node.js 22.12 o mas bago sa linya ng Node 22, o Node 24 o mas bago. Mula sa `quiz-app` folder, i-install ang mga eksaktong bersyong nakatala sa lockfile:

```sh
npm ci
```

Simulan ang development server, pagkatapos ay buksan ang localhost URL na ipinakita sa terminal:

```sh
npm run serve
```

Naka-bind ang development server sa `127.0.0.1`. Panatilihin ito sa lokal na makina: hindi ito production server at hindi ito dapat ilantad sa Internet.

## Bumuo at magsuri

Bumuo ng mga static na production file sa `dist`, pagkatapos ay suriin ang source gamit ang ESLint:

```sh
npm run build
npm run lint
```

Para subukan nang lokal ang production build, patakbuhin ang `npm run preview`. Para sa lokal na paggamit lamang ang mga command na pang-development at pang-preview.

Sinasaklaw ng mga browser regression test ang lahat ng apat na sinusuportahang lokal, mga sagot at pagkumpleto ng pagsusulit, nabigasyon, at mga hindi sinusuportahang input ng lokal. Pagkatapos buuin ang quiz app sa itaas, patakbuhin ang mga command na ito mula sa root ng repository para i-install ang mga dependency at browser para sa mga test, at pagkatapos ay patakbuhin ang mga test:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Pag-deploy sa Azure

I-deploy ang mga nilalaman ng `quiz-app/dist`, hindi ang source tree o development server. Sa [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), ikonekta ang iyong fork at gamitin ang mga setting na ito para sa build:

| Setting | Halaga |
| --- | --- |
| Lokasyon ng app | `quiz-app` |
| Lokasyon ng API | Iwanang walang laman |
| Lokasyon ng output | `dist` |
| Node.js | Isang bersyong sinusuportahan ng `package.json` |

Hayaang buuin ng Azure ang deployment workflow at iimbak ang deployment token nito bilang GitHub Actions secret. Huwag kailanman ilagay ang token sa source code.

Ang kasamang `public/staticwebapp.config.json` ay nagre-rewrite ng mga client-side route gaya ng `/quiz/1` papunta sa `index.html`, kaya gumagana ang pag-refresh ng URL ng pagsusulit. Kailangan din ng ibang static host ang kaparehong history fallback. Para mag-deploy sa ilalim ng subdirectory, itakda ang opsyon ng Vite na `base` sa `vite.config.mjs`; awtomatikong ginagamit ng router ang base na iyon.

Mga kredito: Batay sa [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->