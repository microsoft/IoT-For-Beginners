# Undersøk funksjonsbindinger

## Instruksjoner

Funksjonsbindinger gjør det mulig for koden din å lagre blobber i bloblagring ved å returnere dem fra `main` funksjonen. Azure Storage-kontoen, samlingen og andre detaljer konfigureres i `function.json` filen.

Når du arbeider med Azure eller andre Microsoft-teknologier, er den beste informasjonskilden [Microsoft-dokumentasjonen på docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). I denne oppgaven må du lese dokumentasjonen om bindinger for Azure Functions for å finne ut hvordan du konfigurerer utbindingsbindingen.

Noen sider du kan begynne med, er:

* [Begreper om utløsere og bindinger i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Oversikt over bindinger for Azure Blob Storage i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Utbindingsbinding for Azure Blob Storage i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Vurderingskriterier

| Kriterier | Fremragende | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Konfigurer utbindingsbindingen for bloblagring | Klarte å konfigurere utbindingsbindingen, returnere blobben og lagre den i bloblagring | Klarte å konfigurere utbindingsbindingen eller returnere blobben, men klarte ikke å lagre den i bloblagring |  Klarte ikke å konfigurere utbindingsbindingen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->