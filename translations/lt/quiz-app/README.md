# Viktorinos

Tai prieš paskaitą ir po jos atliekamos viktorinos, skirtos [IoT for Beginners](https://aka.ms/iot-beginners). Programėlėje naudojami Vue 3, Vue Router 4 ir Vue I18n 11, o kūrimui ir gamybinėms versijoms kurti – Vite.

Viktorinos klausimai įtraukiami iš `src/assets/translations`. Redaguodami klausimus išsaugokite esamą JSON formatą; klausimų tekstas rodomas kaip paprastas tekstas, o ne HTML ar vertimo pranešimų išraiškos.

## Projekto sąranka

Įdiekite Node.js 22.12 ar naujesnę 22-osios versijos linijos laidą arba Node 24 ar naujesnę versiją. Aplanke `quiz-app` įdiekite tikslias užrakto faile įrašytas versijas:

```sh
npm ci
```

Paleiskite kūrimo serverį, tada atidarykite terminale pateiktą localhost URL:

```sh
npm run serve
```

Kūrimo serveris susieja adresą `127.0.0.1`. Naudokite jį tik vietoje: tai nėra gamybinis serveris, todėl neturėtų būti pasiekiamas iš interneto.

## Kūrimas ir tikrinimas

Sukurkite statinius gamybinius failus aplanke `dist`, tada patikrinkite šaltinio kodą naudodami ESLint:

```sh
npm run build
npm run lint
```

Norėdami išbandyti gamybinę versiją vietoje, paleiskite `npm run preview`. Tiek kūrimo, tiek peržiūros komandos skirtos naudoti tik vietoje.

Naršyklės regresijos testai apima visas keturias palaikomas kalbas, viktorinos atsakymus ir užbaigimą, naršymą bei nepalaikomos kalbos įvestis. Sukūrę anksčiau aprašytą viktorinos programėlę, vykdykite šias komandas iš saugyklos šakninio katalogo, kad įdiegtumėte testavimo priklausomybes ir naršyklę, o tada paleistumėte testus:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Diegimas į Azure

Įdiekite aplanko `quiz-app/dist`turinį, o ne šaltinio medį ar kūrimo serverį. Skiltyje [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)prijunkite savo forką ir naudokite šiuos kūrimo nustatymus:

| Nustatymas | Reikšmė |
| --- | --- |
| Programėlės vieta | `quiz-app` |
| API vieta | Palikite tuščią |
| Išvesties vieta | `dist` |
| Node.js versija | Palaikoma `package.json` |

Leiskite Azure sugeneruoti diegimo darbo eigą ir išsaugokite diegimo prieigos raktą kaip GitHub Actions paslaptį. Niekada nedėkite prieigos rakto į šaltinio kodą.

Pridėtas `public/staticwebapp.config.json` perrašo kliento pusės maršrutus, pavyzdžiui, `/quiz/1` į `index.html`, todėl atnaujinus viktorinos URL jis veikia. Kitiems statiniams prieglobos serveriams taip pat reikia tokio paties istorijos atsarginio maršruto. Norėdami diegti poaplankyje, nustatykite Vite `base` parinktį faile `vite.config.mjs`; maršrutizatorius automatiškai naudoja šį bazinį kelią.

Padėka: paremta [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->