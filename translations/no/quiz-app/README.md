# Quizzer

Dette er quizene før og etter forelesningene for [IoT for Beginners](https://aka.ms/iot-beginners). Appen bruker Vue 3, Vue Router 4 og Vue I18n 11, med Vite til utvikling og produksjonsbygg.

Quizspørsmålene er samlet fra `src/assets/translations`. Behold det eksisterende JSON-formatet når du redigerer spørsmål; spørsmålsteksten vises som ren tekst, ikke HTML eller uttrykk for oversettelsesmeldinger.

## Prosjektoppsett

Installer Node.js 22.12 eller nyere i Node 22-serien, eller Node 24 eller nyere. Fra `quiz-app` mappen installerer du de nøyaktige versjonene som er registrert i låsefilen:

```sh
npm ci
```

Start utviklingsserveren, og åpne deretter localhost-URL-en som vises i terminalen:

```sh
npm run serve
```

Utviklingsserveren lytter på `127.0.0.1`. Hold den lokal: Den er ikke en produksjonsserver og skal ikke eksponeres mot Internett.

## Bygg og kontroller

Bygg statiske produksjonsfiler i `dist`, og kontroller deretter kildekoden med ESLint:

```sh
npm run build
npm run lint
```

For å prøve produksjonsbygget lokalt kjører du `npm run preview`. Både utviklings- og forhåndsvisningskommandoene er bare for lokal bruk.

Regresjonstestene for nettleseren dekker alle de fire støttede språkvariantene, quizsvar og fullføring, navigering og ugyldige språkvariantinndata. Når du har bygget quizappen ovenfor, kjører du disse kommandoene fra roten av repositoriet for å installere testavhengighetene og nettleseren, og deretter kjøre testene:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Distribusjon til Azure

Distribuer innholdet i `quiz-app/dist`, ikke kildekodetreet eller utviklingsserveren. I [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)kobler du til forken din og bruker disse byggeinnstillingene:

| Innstilling | Verdi |
| --- | --- |
| Appplassering | `quiz-app` |
| API-plassering | La stå tomt |
| Utdataplassering | `dist` |
| Node.js | En versjon som støttes av `package.json` |

La Azure generere distribusjonsarbeidsflyten, og lagre distribusjonstokenet som en GitHub Actions-hemmelighet. Legg aldri tokenet i kildekoden.

Den medfølgende `public/staticwebapp.config.json` omskriver klientruter som `/quiz/1` til `index.html`, slik at det fungerer å oppdatere en quiz-URL. Andre statiske vertstjenester trenger samme reserve for historikkbasert ruting. Hvis du skal distribuere under en undermappe, angir du Vites `base` alternativ i `vite.config.mjs`; ruteren bruker denne basisbanen automatisk.

Kreditering: Basert på [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->