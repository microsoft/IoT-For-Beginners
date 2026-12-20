# Rydd opp i prosjektet

Når du har fullført hvert prosjekt, er det lurt å slette skyressursene dine.

I leksjonene for hvert prosjekt kan du ha opprettet noen av følgende:

* En ressursgruppe
* En IoT Hub
* IoT-enhetsregistreringer
* En lagringskonto
* En Functions-app
* En Azure Maps-konto
* Et Custom Vision-prosjekt
* Et Azure Container Registry
* En Cognitive Services-ressurs

De fleste av disse ressursene koster ingenting – enten er de helt gratis, eller så bruker du et gratisnivå. For tjenester som krever et betalt nivå, har du brukt dem på et nivå som er inkludert i gratiskvoten, eller de vil bare koste noen få øre.

Selv om kostnadene er relativt lave, er det lurt å slette disse ressursene når du er ferdig. Du kan for eksempel bare ha én IoT Hub på gratisnivået, så hvis du vil opprette en til, må du bruke et betalt nivå.

Alle tjenestene dine ble opprettet i ressursgrupper, noe som gjør dem enklere å administrere. Du kan slette ressursgruppen, og alle tjenestene i den ressursgruppen blir slettet sammen med den.

Kjør følgende kommando i terminalen eller ledeteksten for å slette ressursgruppen:

```sh
az group delete --name <resource-group-name>
```

Erstatt `<resource-group-name>` med navnet på ressursgruppen du vil bruke.

En bekreftelse vises:

```output
Are you sure you want to perform this operation? (y/n): 
```

Skriv inn `y` for å bekrefte og slette ressursgruppen.

Det tar litt tid å slette alle tjenestene.

> 💁 Du kan lese mer om sletting av ressursgrupper i [dokumentasjonen om sletting av ressursgrupper og ressurser i Azure Resource Manager på Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->