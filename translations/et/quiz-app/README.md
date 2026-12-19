# Viktoriinid

Need on projekti [IoT for Beginners](https://aka.ms/iot-beginners). Rakendus kasutab Vue 3, Vue Router 4 ja Vue I18n 11 ning Vite’i arenduseks ja tootmisjärkude koostamiseks.

Viktoriiniküsimused komplekteeritakse failist `src/assets/translations`. Küsimuste muutmisel säilitage nende olemasolev JSON-vorming; küsimuste tekst kuvatakse lihttekstina, mitte HTML-i ega tõlkesõnumi avaldistena.

## Projekti seadistamine

Installige Node.js 22.12 või uuem Node 22 harust või Node 24 või uuem. Kaustas `quiz-app` installige lukustusfailis kirjas olevad täpsed versioonid:

```sh
npm ci
```

Käivitage arendusserver ja avage seejärel terminalis kuvatud localhosti URL:

```sh
npm run serve
```

Arendusserver kuulab aadressil `127.0.0.1`. Hoidke see kohalikuna: see pole tootmisserver ja seda ei tohi Internetti avada.

## Järk ja kontrollimine

Looge staatilised tootmisfailid kausta `dist`, seejärel kontrollige lähtekoodi ESLintiga:

```sh
npm run build
npm run lint
```

Tootmisjärgu kohalikuks proovimiseks käivitage `npm run preview`. Nii arendus- kui ka eelvaatekäsklused on mõeldud kasutamiseks ainult kohalikus masinas.

Brauseri regressioonitestid hõlmavad kõiki nelja toetatud lokaati, viktoriinivastuseid ja lõpetamist, navigeerimist ning toetamata lokaadi sisendeid. Pärast ülaltoodud viktoriinirakenduse järgu loomist käivitage hoidla juurkaustast järgmised käsud testisõltuvuste ja brauseri installimiseks ning seejärel testide käivitamiseks:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azure’isse juurutamine

Juurutage kausta `quiz-app/dist`sisu, mitte lähtepuud ega arendusserverit. Teenuses [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), ühendage oma fork ja kasutage järgmisi järkuseadeid:

| Seade | Väärtus |
| --- | --- |
| Rakenduse asukoht | `quiz-app` |
| API asukoht | Jätke tühjaks |
| Väljundi asukoht | `dist` |
| Node.js | Versioon, mida toetab `package.json` |

Laske Azure’il juurutamise töövoog luua ja salvestage juurutustoken GitHub Actionsi saladusena. Ärge kunagi lisage tokenit lähtekoodi.

Kaasasolev `public/staticwebapp.config.json` kirjutab kliendipoolsed marsruudid, näiteks `/quiz/1` ümber kujule `index.html`, nii et viktoriini URL-i värskendamine toimib. Teised staatilised hostid vajavad sama ajaloo varumehhanismi. Alamkataloogi juurutamiseks määrake Vite’i `base` valik failis `vite.config.mjs`; ruuter kasutab seda baasaadressi automaatselt.

Tunnustus: põhineb projektil [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->