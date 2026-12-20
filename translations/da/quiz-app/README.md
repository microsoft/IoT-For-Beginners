# Quizzer

Dette er quizzerne før og efter forelæsningen for [IoT for Beginners](https://aka.ms/iot-beginners). Appen bruger Vue 3, Vue Router 4 og Vue I18n 11 med Vite til udviklings- og produktionsbuilds.

Quizspørgsmålene er samlet fra `src/assets/translations`. Bevar deres eksisterende JSON-format, når du redigerer spørgsmål; spørgsmålsteksten vises som almindelig tekst, ikke som HTML eller udtryk for oversættelsesmeddelelser.

## Projektopsætning

Installer Node.js 22.12 eller nyere i Node 22-serien, eller Node 24 eller nyere. Fra `quiz-app` mappen installeres de nøjagtige versioner, der er angivet i lockfilen:

```sh
npm ci
```

Start udviklingsserveren, og åbn derefter localhost-URL'en, der vises i terminalen:

```sh
npm run serve
```

Udviklingsserveren lytter på `127.0.0.1`. Hold den lokal: Den er ikke en produktionsserver og bør ikke eksponeres på internettet.

## Build og kontrol

Byg statiske produktionsfiler i `dist`, og kontrollér derefter kildekoden med ESLint:

```sh
npm run build
npm run lint
```

Kør `npm run preview`. Både udviklings- og preview-kommandoerne er kun til lokal brug.

Browserregressionstestene dækker alle fire understøttede landestandarder, quizsvar og fuldførelse, navigation samt input med ikke-understøttede landestandarder. Når du har bygget quizappen ovenfor, skal du køre disse kommandoer fra rodmappen i repositoriet for at installere testafhængighederne og browseren og derefter køre testene:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Udrulning til Azure

Udrul indholdet af `quiz-app/dist`, ikke kildetræet eller udviklingsserveren. I [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), skal du tilknytte din fork og bruge disse buildindstillinger:

| Indstilling | Værdi |
| --- | --- |
| Appens placering | `quiz-app` |
| API-placering | Lad feltet være tomt |
| Outputplacering | `dist` |
| Node.js | En version, der understøttes af `package.json` |

Lad Azure generere udrulningsworkflowet, og gem dets udrulningstoken som en GitHub Actions-hemmelighed. Læg aldrig tokenet i kildekoden.

Den medfølgende `public/staticwebapp.config.json` omskriver ruter på klientsiden, såsom `/quiz/1` til `index.html`, så det virker at opdatere en quiz-URL. Andre statiske værter skal bruge samme historik-fallback. Hvis du vil udrulle under en undermappe, skal du angive Vites `base` indstilling i `vite.config.mjs`; routeren bruger automatisk denne base.

Kreditering: Baseret på [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->