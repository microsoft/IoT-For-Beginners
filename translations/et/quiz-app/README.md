# Viktoriinid

Need on loengueelne ja -järgne viktoriin [IoT for Beginners](https://aka.ms/iot-beginners). Rakendus kasutab Vue 3, Vue Router 4 ja Vue I18n 11 ning arenduseks ja tootmisversioonide koostamiseks Vitet.

Viktoriiniküsimused laaditakse failist `src/assets/translations`. Küsimuste muutmisel säilita nende olemasolev JSON-vorming; küsimuste teksti kuvatakse lihttekstina, mitte HTML-i ega tõlkesõnumiavaldisena.

## Projekti seadistamine

Paigalda Node.js 22.12 või uuem versioon Node 22 harus või Node 24 või uuem versioon. Liigu `quiz-app` kausta ja installi lukustusfailis määratud täpsed versioonid:

```sh
npm ci
```

Käivita arendusserver ja ava seejärel terminalis kuvatud localhosti URL:

```sh
npm run serve
```

Arendusserver seob end aadressiga `127.0.0.1`. Hoia see kohalikuna: see pole tootmisserver ja seda ei tohiks internetti avaldada.

## Koostamine ja kontrollimine

Koosta staatilised tootmisfailid kataloogi `dist`ja kontrolli seejärel lähtekoodi ESLintiga:

```sh
npm run build
npm run lint
```

Tootmisversiooni lokaalseks proovimiseks käivita `npm run preview`. Nii arenduse kui ka eelvaate käsud on mõeldud kasutamiseks ainult kohalikus masinas.

Brauseri regressioonitestid hõlmavad kõiki nelja toetatud lokaati, viktoriini vastuseid ja lõpetamist, navigeerimist ning mittetoetatud lokaadi sisendeid. Pärast ülaltoodud viktoriinirakenduse koostamist käivita hoidla juurkataloogis järgmised käsud, et installida testide sõltuvused ja brauser ning seejärel testid käivitada:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Azure'i juurutamine

Juuruta kataloogi `quiz-app/dist`sisu, mitte lähtekoodipuud ega arendusserverit. Ühenda [Azure Static Web Appsiga](https://learn.microsoft.com/azure/static-web-apps/getting-started)oma fork ja kasuta järgmisi koostesätteid:

| Säte | Väärtus |
| --- | --- |
| Rakenduse asukoht | `quiz-app` |
| API asukoht | Jäta tühjaks |
| Väljundi asukoht | `dist` |
| Node.js | Versioon, mida toetab `package.json` |

Lase Azure'il juurutamise töövoog luua ja salvesta juurutustõend GitHub Actionsi salaväärtusena. Ära kunagi lisa tõendit lähtekoodi.

Kaasasolev `public/staticwebapp.config.json` suunab ümber kliendipoolsed marsruudid, näiteks `/quiz/1` aadressile `index.html`, nii et viktoriini URL-i värskendamine toimib. Teised staatilise sisu majutusteenused vajavad sama ajaloo varuümbersuunamist. Alamkataloogi juurutamiseks määra Vite'i `base` suvand failis `vite.config.mjs`; ruuter kasutab seda baasi automaatselt.

Tunnustus: põhineb projektil [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->