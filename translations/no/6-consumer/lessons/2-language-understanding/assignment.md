# Avbryt timeren

## Instruksjoner

Så langt i denne leksjonen har du trent en modell til å forstå hvordan man stiller inn en timer. En annen nyttig funksjon er å avbryte en timer – kanskje er brødet ferdig og kan tas ut av ovnen før tiden er ute.

Legg til en ny intensjon i LUIS-appen for å avbryte timeren. Den trenger ingen entiteter, men trenger noen eksempelsetninger. Håndter dette i den serverløse koden hvis dette er den øverste intensjonen, loggfør at intensjonen ble gjenkjent, og returner et passende svar.

## Vurderingskriterier

| Kriterier | Fremragende | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Legg til intensjonen for å avbryte timeren i LUIS-appen | Klarte å legge til intensjonen og trene modellen | Klarte å legge til intensjonen, men ikke å trene modellen | Klarte ikke å legge til intensjonen og trene modellen  |
| Håndter intensjonen i den serverløse appen | Klarte å oppdage intensjonen som den øverste intensjonen og loggføre den | Klarte å oppdage intensjonen som den øverste intensjonen | Klarte ikke å oppdage intensjonen som den øverste intensjonen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->