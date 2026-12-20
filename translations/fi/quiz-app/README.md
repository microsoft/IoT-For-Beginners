# Tietovisat

Nämä ovat luentoa edeltävät ja sen jälkeiset tietovisat [IoT for Beginners](https://aka.ms/iot-beginners). Sovellus käyttää Vue 3:a, Vue Router 4:ää ja Vue I18n 11:tä, ja kehitys- ja tuotantokoontiversiot tehdään Vitellä.

Tietovisakysymykset sisältyvät pakettiin tiedostosta `src/assets/translations`. Säilytä kysymyksiä muokatessasi niiden nykyinen JSON-muoto; kysymysteksti näytetään pelkkänä tekstinä, ei HTML:nä tai käännösviestilausekkeina.

## Projektin määritys

Asenna Node.js 22.12 tai uudempi Node 22 -sarjan versio tai Node 24 tai uudempi. Siirry kansioon `quiz-app` ja asenna lukitustiedostoon merkityt täsmälliset versiot:

```sh
npm ci
```

Käynnistä kehityspalvelin ja avaa sitten päätteessä näkyvä localhost-URL-osoite:

```sh
npm run serve
```

Kehityspalvelin kuuntelee osoitteessa `127.0.0.1`. Pidä se paikallisena: se ei ole tuotantopalvelin, eikä sitä pidä altistaa internetille.

## Koontiversion luominen ja tarkistaminen

Luo staattiset tuotantotiedostot kohteeseen `dist`ja tarkista sitten lähdekoodi ESLintillä:

```sh
npm run build
npm run lint
```

Jos haluat kokeilla tuotantokoontiversiota paikallisesti, suorita `npm run preview`. Sekä kehitys- että esikatselukomennot on tarkoitettu vain paikalliseen käyttöön.

Selaimen regressiotestit kattavat kaikki neljä tuettua lokaalia, tietovisojen vastaukset ja suorittamisen, navigoinnin sekä tuetut lokaalit ohittavat syötteet. Kun olet luonut yllä olevan tietovisasovelluksen koontiversion, suorita nämä komennot tietovaraston juuresta asentaaksesi testiriippuvuudet ja selaimen ja käynnistääksesi testit:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Käyttöönotto Azureen

Ota käyttöön kohteen `quiz-app/dist`sisältö, älä lähdepuuta tai kehityspalvelinta. Yhdistä [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)-palvelussa forkkiisi ja käytä näitä koontiversion asetuksia:

| Asetus | Arvo |
| --- | --- |
| Sovelluksen sijainti | `quiz-app` |
| API:n sijainti | Jätä tyhjäksi |
| Tulosteen sijainti | `dist` |
| Node.js | Versio, jota `package.json` |

Azure tukee. Anna Azuren luoda käyttöönottotyönkulku ja tallenna sen käyttöönottotunniste GitHub Actions -salaisuutena. Älä koskaan lisää tunnistetta lähdekoodiin.

Mukana oleva `public/staticwebapp.config.json` uudelleenkirjoittaa asiakaspuolen reitit, kuten `/quiz/1` muotoon `index.html`, jotta tietovisan URL-osoitteen päivittäminen toimii. Muut staattiset isännät tarvitsevat samanlaisen historiavarmistuksen. Jos otat sovelluksen käyttöön alihakemistossa, aseta Viten `base` asetus tiedostossa `vite.config.mjs`; reititin käyttää tätä peruspolkua automaattisesti.

Kiitokset: Perustuu projektiin [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->