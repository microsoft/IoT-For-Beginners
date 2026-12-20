# Quizzen

Dit zijn de quizzen vóór en na de colleges voor [IoT for Beginners](https://aka.ms/iot-beginners). De app gebruikt Vue 3, Vue Router 4 en Vue I18n 11, met Vite voor ontwikkel- en productiebuilds.

Quizvragen zijn gebundeld vanuit `src/assets/translations`. Behoud bij het bewerken van vragen de bestaande JSON-indeling; vraagteksten worden als platte tekst weergegeven, niet als HTML of expressies voor vertaalberichten.

## Project instellen

Installeer Node.js 22.12 of nieuwer uit de Node 22-reeks, of Node 24 of nieuwer. Installeer vanuit de `quiz-app` map de exacte versies die in het lockbestand zijn vastgelegd:

```sh
npm ci
```

Start de ontwikkelserver en open vervolgens de localhost-URL die in je terminal wordt weergegeven:

```sh
npm run serve
```

De ontwikkelserver luistert op `127.0.0.1`. Houd deze lokaal: het is geen productieserver en mag niet aan het internet worden blootgesteld.

## Bouwen en controleren

Bouw statische productiebestanden in `dist`, en controleer vervolgens de broncode met ESLint:

```sh
npm run build
npm run lint
```

Voer de volgende opdracht uit om de productiebuild lokaal uit te proberen `npm run preview`. Zowel ontwikkel- als previewopdrachten zijn alleen voor lokaal gebruik.

Browserregressietests omvatten alle vier ondersteunde landinstellingen, quizantwoorden en voltooiing, navigatie en niet-ondersteunde invoer voor landinstellingen. Voer na het bouwen van de quizapp hierboven deze opdrachten uit vanuit de hoofdmap van de repository om de testafhankelijkheden en browser te installeren en vervolgens de tests uit te voeren:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementeren op Azure

Implementeer de inhoud van `quiz-app/dist`, niet de broncodeboom of ontwikkelserver. Verbind in [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)je fork en gebruik deze buildinstellingen:

| Instelling | Waarde |
| --- | --- |
| App-locatie | `quiz-app` |
| API-locatie | Leeg laten |
| Uitvoermap | `dist` |
| Node.js | Een versie die wordt ondersteund door `package.json` |

Laat Azure de implementatieworkflow genereren en sla het implementatietoken op als een GitHub Actions-geheim. Zet het token nooit in de broncode.

De meegeleverde `public/staticwebapp.config.json` herschrijft clientzijdige routes zoals `/quiz/1` naar `index.html`, zodat het vernieuwen van een quiz-URL werkt. Andere statische hosts hebben dezelfde fallback voor de geschiedenis nodig. Stel Vite's `base` optie in `vite.config.mjs`in om onder een submap te implementeren; de router gebruikt die basis automatisch.

Met dank aan: gebaseerd op [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->