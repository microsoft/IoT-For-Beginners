# Viktorinos

Tai viktorinos prieš paskaitą ir po jos, skirtos [IoT for Beginners](https://aka.ms/iot-beginners). Programėlėje naudojami Vue 3, Vue Router 4 ir Vue I18n 11, o kūrimui ir gamybinės versijos rinkiniams – Vite.

Viktorinų klausimai įtraukiami iš `src/assets/translations`. Redaguodami klausimus išlaikykite esamą JSON formatą; klausimų tekstas rodomas kaip paprastas tekstas, o ne HTML ar vertimo pranešimų išraiškos.

## Projekto paruošimas

Įdiekite Node.js 22.12 arba naujesnę 22-osios pagrindinės versijos laidą arba Node.js 24 ar naujesnę. Iš `quiz-app` aplanko įdiekite tikslias užrakto faile nurodytas versijas:

```sh
npm ci
```

Paleiskite kūrimo serverį, tada atidarykite terminale pateiktą localhost URL:

```sh
npm run serve
```

Kūrimo serveris susiejamas su `127.0.0.1`. Naudokite jį tik lokaliai: tai nėra gamybinis serveris, todėl jo negalima padaryti pasiekiamo iš interneto.

## Kūrimas ir tikrinimas

Sukurkite statinius gamybinės versijos failus aplanke `dist`, tada patikrinkite šaltinio kodą naudodami ESLint:

```sh
npm run build
npm run lint
```

Norėdami išbandyti gamybinę versiją lokaliai, paleiskite `npm run preview`. Tiek kūrimo, tiek peržiūros komandos skirtos naudoti tik lokaliai.

Naršyklės regresiniai testai apima visas keturias palaikomas lokalės, viktorinų atsakymus ir užbaigimą, naršymą bei nepalaikomas lokalės reikšmes. Sukūrę viktorinų programėlę, kaip nurodyta pirmiau, paleiskite šias komandas iš saugyklos šakninio aplanko: jos įdiegs testavimo priklausomybes ir naršyklę, tada paleis testus:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Diegimas į Azure

Įdiekite aplanko `quiz-app/dist`, o ne pradinio kodo medžio ar kūrimo serverio turinį. Skiltyje [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), prijunkite savo šakotą saugyklą ir naudokite šiuos kūrimo parametrus:

| Parametras | Reikšmė |
| --- | --- |
| Programėlės vieta | `quiz-app` |
| API vieta | Palikite tuščią |
| Išvesties vieta | `dist` |
| Node.js | Palaikoma versija `package.json` |

Leiskite Azure sugeneruoti diegimo darbo eigą ir išsaugokite jos diegimo prieigos raktą kaip GitHub Actions paslaptį. Niekada nedėkite prieigos rakto į pradinį kodą.

Kartu pateikiamas `public/staticwebapp.config.json` perrašo kliento pusės maršrutus, tokius kaip `/quiz/1` į `index.html`, todėl atnaujinus viktorinos URL jis veikia. Kitoms statinių failų prieglobos paslaugoms reikia tokio paties atsarginio peradresavimo į istorijos maršrutą. Norėdami diegti pakatalogyje, nustatykite Vite `base` parinktį faile `vite.config.mjs`; maršrutizatorius automatiškai naudoja šį bazinį kelią.

Padėka: paremta [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->