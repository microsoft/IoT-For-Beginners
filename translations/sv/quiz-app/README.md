# Quiz

Här finns quizzen före och efter föreläsningarna för [IoT for Beginners](https://aka.ms/iot-beginners). Appen använder Vue 3, Vue Router 4 och Vue I18n 11, med Vite för utveckling och produktionsbyggen.

Quizfrågorna hämtas från `src/assets/translations`. Behåll det befintliga JSON-formatet när du redigerar frågor. Frågetext visas som vanlig text, inte som HTML eller uttryck för översättningsmeddelanden.

## Projektinställningar

Installera Node.js 22.12 eller senare i Node 22-serien, eller Node 24 eller senare. Gå till mappen `quiz-app` och installera de exakta versionerna som anges i låsfilen:

```sh
npm ci
```

Starta utvecklingsservern och öppna sedan localhost-URL:en som visas i terminalen:

```sh
npm run serve
```

Utvecklingsservern lyssnar på `127.0.0.1`. Håll den lokal: den är inte en produktionsserver och ska inte exponeras mot internet.

## Bygg och kontrollera

Bygg statiska produktionsfiler i `dist`, och kontrollera sedan källkoden med ESLint:

```sh
npm run build
npm run lint
```

Om du vill prova produktionsbygget lokalt kör du `npm run preview`. Både utvecklings- och förhandsgranskningskommandona är endast avsedda att köras lokalt.

Webbläsarbaserade regressionstester omfattar alla fyra språkversioner som stöds, quizsvar och slutförande, navigering samt indata med språkversioner som inte stöds. När du har byggt quizappen ovan kör du dessa kommandon från lagringsplatsens rot för att installera testberoendena och webbläsaren och sedan köra testerna:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Distribuera till Azure

Distribuera innehållet i `quiz-app/dist`, inte källkodsträdet eller utvecklingsservern. I [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), ansluter du din fork och använder dessa bygginställningar:

| Inställning | Värde |
| --- | --- |
| Appens plats | `quiz-app` |
| API-plats | Lämna tomt |
| Utdataplats | `dist` |
| Node.js | En version som stöds av `package.json` |

Låt Azure skapa distributionsarbetsflödet och lagra distributionstoken som en GitHub Actions-hemlighet. Lägg aldrig tokenen i källkoden.

Den medföljande `public/staticwebapp.config.json` skriver om klientrutter som `/quiz/1` till `index.html`, så att det fungerar att uppdatera en quiz-URL. Andra statiska värdtjänster behöver samma reservlösning för historik. Om du vill distribuera till en underkatalog anger du Vites `base` alternativ i `vite.config.mjs`. Routern använder automatiskt den basadressen.

Krediter: Baserat på [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->