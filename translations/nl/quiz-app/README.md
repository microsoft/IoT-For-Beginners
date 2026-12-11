# Quizzen

Dit zijn de quizzen vóór en na de les voor [IoT voor beginners](https://aka.ms/iot-beginners). De app gebruikt Vue 3, Vue Router 4 en Vue I18n 11, met Vite voor ontwikkel- en productiebuilds.

Quizvragen zijn gebundeld uit `src/assets/translations`. Houd bij het bewerken van vragen de bestaande JSON-indeling aan; vraagtekst wordt weergegeven als platte tekst, niet als HTML of als expressies voor vertaalberichten.

## Project instellen

Installeer Node.js 22.12 of nieuwer binnen de Node 22-reeks, of Node 24 of nieuwer. Voer vanuit de `quiz-app` map de exacte versies uit het lockbestand installeren:

```sh
npm ci
```

Start de ontwikkelserver en open vervolgens de localhost-URL die in je terminal wordt weergegeven:

```sh
npm run serve
```

De ontwikkelserver luistert op `127.0.0.1`. Houd deze lokaal: het is geen productie-server en mag niet worden blootgesteld aan het internet.

## Builden en controleren

Bouw statische productiebestanden in `dist`, controleer vervolgens de broncode met ESLint:

```sh
npm run build
npm run lint
```

Voer het volgende uit om de productiebuild lokaal uit te proberen `npm run preview`. Zowel ontwikkel- als previewopdrachten zijn alleen voor lokaal gebruik.

Browserregressietests omvatten alle vier ondersteunde talen, quizantwoorden en voltooiing, navigatie en niet-ondersteunde taalinstellingen. Nadat je de quiz-app hierboven hebt gebouwd, voer je deze opdrachten uit vanuit de hoofdmap van de repository om de testafhankelijkheden en browser te installeren en vervolgens de tests uit te voeren:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Implementeren op Azure

Implementeer de inhoud van `quiz-app/dist`, niet de broncodeboom of de ontwikkelserver. Maak in [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)verbinding met je fork en gebruik deze buildinstellingen:

| Instelling | Waarde |
| --- | --- |
| App-locatie | `quiz-app` |
| API-locatie | Laat leeg |
| Uitvoermap | `dist` |
| Node.js | Een versie die wordt ondersteund door `package.json` |

Laat Azure de implementatieworkflow genereren en sla het implementatietoken op als een GitHub Actions-geheim. Zet het token nooit in de broncode.

De meegeleverde `public/staticwebapp.config.json` herschrijft client-side routes zoals `/quiz/1` naar `index.html`, zodat het vernieuwen van een quiz-URL werkt. Andere statische hostingproviders hebben dezelfde fallback voor de browsergeschiedenis nodig. Stel Vite's `base` optie in `vite.config.mjs`; de router gebruikt die basis automatisch.

Credits: gebaseerd op [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->