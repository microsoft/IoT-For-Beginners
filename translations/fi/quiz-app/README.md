# Tietovisat

Nämä ovat luentoa edeltävät ja sen jälkeiset tietovisat kurssille [IoT for Beginners](https://aka.ms/iot-beginners). Sovellus käyttää Vue 3:a, Vue Router 4:ää ja Vue I18n 11:tä sekä Viteä kehitykseen ja tuotantokoontiversioiden luomiseen.

Tietovisakysymykset kootaan tiedostosta `src/assets/translations`. Säilytä kysymyksiä muokatessasi niiden nykyinen JSON-muoto. Kysymysteksti näytetään pelkkänä tekstinä, ei HTML:nä tai käännösviestien lausekkeina.

## Projektin määritys

Asenna Node.js 22.12 tai uudempi Node 22 -sarjasta tai Node 24 tai uudempi. Suorita `quiz-app` -kansiossa asennus lukitustiedostoon tallennetuilla täsmällisillä versioilla:

```sh
npm ci
```

Käynnistä kehityspalvelin ja avaa sitten terminaalissa näkyvä localhost-URL-osoite:

```sh
npm run serve
```

Kehityspalvelin kuuntelee osoitteessa `127.0.0.1`. Pidä se paikallisena: se ei ole tuotantopalvelin, eikä sitä pidä altistaa Internetiin.

## Koontiversion luominen ja tarkistaminen

Luo staattiset tuotantotiedostot kohteeseen `dist`, ja tarkista sitten lähdekoodi ESLintillä:

```sh
npm run build
npm run lint
```

Kokeile tuotantokoontiversiota paikallisesti suorittamalla `npm run preview`. Sekä kehitys- että esikatselukomennot toimivat vain paikallisesti.

Selaimen regressiotestit kattavat kaikki neljä tuettua kieliversiota, tietovisojen vastaukset ja suorittamisen, navigoinnin sekä virheelliset kieliversioarvot. Kun olet luonut yllä olevan tietovisasovelluksen koontiversion, suorita nämä komennot repositorion juurikansiosta asentaaksesi testiriippuvuudet ja selaimen ja käynnistääksesi sitten testit:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Käyttöönotto Azureen

Ota käyttöön hakemiston sisältö `quiz-app/dist`, älä lähdekoodipuuta tai kehityspalvelinta. Palvelussa [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), yhdistä forkki ja määritä seuraavat koontiasetukset:

| Asetus | Arvo |
| --- | --- |
| Sovelluksen sijainti | `quiz-app` |
| API:n sijainti | Jätä tyhjäksi |
| Tulostussijainti | `dist` |
| Node.js | Versio, jota tukee `package.json` |

Anna Azuren luoda käyttöönoton työnkulku ja tallenna käyttöönoton tunniste GitHub Actions -salaisuutena. Älä koskaan lisää tunnistetta lähdekoodiin.

Mukana tuleva `public/staticwebapp.config.json` ohjaa asiakaspuolen reitit, kuten `/quiz/1` osoitteeseen `index.html`, joten tietovisasivun URL-osoitteen päivittäminen toimii. Muissa staattisissa isännöintipalveluissa tarvitaan sama historiavarareititys. Jos haluat ottaa sovelluksen käyttöön alihakemistossa, määritä Viten `base` asetus tiedostossa `vite.config.mjs`. Reititin käyttää kyseistä peruspolkua automaattisesti.

Tekijätiedot: perustuu projektiin [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->