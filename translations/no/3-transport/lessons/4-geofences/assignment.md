# Send varsler ved hjelp av Twilio

## Instruksjoner

I koden din har du så langt bare logget avstanden til geogjerdet. I denne oppgaven må du legge til et varsel, enten en tekstmelding eller en e-post, når GPS-koordinatene er innenfor geogjerdet.

Azure Functions har mange alternativer for bindinger, blant annet til tredjepartstjenester som Twilio, en kommunikasjonsplattform.

* Opprett en gratis konto på [Twilio.com](https://www.twilio.com)
* Les dokumentasjonen om å koble Azure Functions til Twilio SMS i [Microsoft Docs-siden om Twilio-binding for Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Les dokumentasjonen om å koble Azure Functions til Twilio SendGrid for å sende e-post i [Microsoft Docs-siden om SendGrid-bindinger for Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Legg til bindingen i Functions-appen din for å bli varslet når GPS-koordinatene enten er innenfor eller utenfor geogjerdet – ikke begge deler.

## Vurderingskriterier

| Kriterier | Fremragende | Tilfredsstillende | Må forbedres |
| -------- | --------- | -------- | ----------------- |
| Konfigurer funksjonsbindingene, og motta en e-post eller SMS | Klarte å konfigurere funksjonsbindingene og motta en e-post eller SMS når koordinatene var innenfor eller utenfor geogjerdet, men ikke begge deler | Klarte å konfigurere bindingene, men kunne ikke sende e-posten eller SMS-en, eller kunne bare sende når koordinatene var både innenfor og utenfor geogjerdet | Klarte ikke å konfigurere bindingene og sende en e-post eller SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->