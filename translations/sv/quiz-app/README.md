# Quiz

Det här är för- och efterföreläsningsquizzen för [IoT for Beginners](https://aka.ms/iot-beginners). Appen använder Vue 3, Vue Router 4 och Vue I18n 11, med Vite för utveckling och produktionsbyggen.

Quizfrågorna paketeras från `src/assets/translations`. Behåll deras befintliga JSON-format när du redigerar frågor; frågetexten visas som vanlig text, inte som HTML eller uttryck för översättningsmeddelanden.

## Projektkonfiguration

Installera Node.js 22.12 eller senare på Node 22-grenen, eller Node 24 eller senare. I `quiz-app` -mappen installerar du de exakta versionerna som anges i låsfilen:

```sh
npm ci
```

Starta utvecklingsservern och öppna sedan localhost-URL:en som visas i terminalen:

```sh
npm run serve
```

Utvecklingsservern lyssnar på `127.0.0.1`. Håll den lokal: den är inte en produktionsserver och ska inte exponeras mot internet.

## Bygg och kontrollera

Bygg statiska produktionsfiler i `dist`, kontrollera sedan källkoden med ESLint:

```sh
npm run build
npm run lint
```

Kör följande för att testa produktionsbygget lokalt: `npm run preview`. Både utvecklings- och förhandsvisningskommandona är endast avsedda att köras lokalt.

Webbläsarregressionstesterna omfattar alla fyra språk som stöds, quizsvar och slutförande, navigering samt indata med språk som inte stöds. När du har byggt quizappen ovan kör du dessa kommandon från arkivets rot för att installera testberoendena och webbläsaren och sedan köra testerna:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Distribuera till Azure

Distribuera innehållet i `quiz-app/dist`, inte källkodsträdet eller utvecklingsservern. I [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), anslut din fork och använd dessa bygginställningar:

| Inställning | Värde |
| --- | --- |
| Appens plats | `quiz-app` |
| API-plats | Lämna tomt |
| Utdataplats | `dist` |
| Node.js | En version som stöds av `package.json` |

Låt Azure generera distributionsarbetsflödet och lagra distributionstoken som en GitHub Actions-hemlighet. Lägg aldrig token i källkoden.

Den medföljande `public/staticwebapp.config.json` skriver om klientrutter, till exempel `/quiz/1` till `index.html`, så att det fungerar att uppdatera en quiz-URL. Andra statiska värdtjänster behöver samma historikreservlösning. Om du vill distribuera under en underkatalog anger du Vites `base` alternativ i `vite.config.mjs`; routern använder automatiskt den basen.

Tack till: Baserat på [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->