# Quizer

Dette er quizene før og etter forelesningene for [IoT for nybegynnere](https://aka.ms/iot-beginners). Appen bruker Vue 3, Vue Router 4 og Vue I18n 11, med Vite til utviklings- og produksjonsbygg.

Quizspørsmålene er samlet fra `src/assets/translations`. Behold det eksisterende JSON-formatet når du redigerer spørsmålene; spørsmålsteksten vises som ren tekst, ikke HTML eller uttrykk for oversettelsesmeldinger.

## Prosjektoppsett

Installer Node.js 22.12 eller nyere i Node 22-serien, eller Node 24 eller nyere. Fra `quiz-app` mappen installerer du de nøyaktige versjonene som er registrert i låsefilen:

```sh
npm ci
```

Start utviklingsserveren, og åpne deretter localhost-URL-en som vises i terminalen:

```sh
npm run serve
```

Utviklingsserveren lytter på `127.0.0.1`. Hold den lokal: Den er ikke en produksjonsserver og bør ikke eksponeres mot Internett.

## Bygg og kontroller

Bygg statiske produksjonsfiler i `dist`, og kontroller deretter kildekoden med ESLint:

```sh
npm run build
npm run lint
```

Hvis du vil prøve produksjonsbygget lokalt, kjører du `npm run preview`. Både utviklings- og forhåndsvisningskommandoene er kun for lokal bruk.

Nettleserregresjonstestene dekker alle fire støttede språkvariantene, quizsvar og fullføring, navigasjon og inndata for språkvarianter som ikke støttes. Etter at du har bygget quizappen ovenfor, kjører du disse kommandoene fra rotmappen til repositoriet for å installere testavhengighetene og nettleseren, og deretter kjøre testene:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Distribusjon til Azure

Distribuer innholdet i `quiz-app/dist`, ikke kildetreet eller utviklingsserveren. I [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), kobler du til forken din og bruker disse bygginnstillingene:

| Innstilling | Verdi |
| --- | --- |
| Appplassering | `quiz-app` |
| API-plassering | La stå tomt |
| Utdataplassering | `dist` |
| Node.js | En versjon som støttes av `package.json` |

La Azure generere distribusjonsarbeidsflyten, og lagre distribusjonstokenet som en GitHub Actions-hemmelighet. Legg aldri tokenet i kildekoden.

Den medfølgende `public/staticwebapp.config.json` skriver om klientsideruter som `/quiz/1` til `index.html`, slik at det fungerer å oppdatere en quiz-URL. Andre statiske verter trenger samme reservevisning for historikk. Hvis du vil distribuere under en undermappe, angir du Vites `base` alternativ i `vite.config.mjs`; ruteren bruker automatisk denne basisbanen.

Kreditering: Basert på [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->