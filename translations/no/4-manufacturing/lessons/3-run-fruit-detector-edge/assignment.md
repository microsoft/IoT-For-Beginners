# Kjør andre tjenester på edge

## Instruksjoner

Det er ikke bare bildekategoriserere som kan kjøres på edge. Alt som kan pakkes inn i en container, kan distribueres til en IoT Edge-enhet. Serverløs kode som kjører som Azure Functions, for eksempel utløserne du opprettet i tidligere leksjoner, kan kjøres i containere og dermed på IoT Edge.

Velg en av de tidligere leksjonene, og prøv å kjøre Azure Functions-appen i en IoT Edge-container. Du finner en veiledning som viser hvordan du gjør dette ved hjelp av et annet Functions-app-prosjekt i [Veiledning: Distribuer Azure Functions som IoT Edge-moduler i Microsoft-dokumentasjonen](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Vurderingskriterier

| Kriterier | Fremragende | Tilstrekkelig | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Distribuere en Azure Functions-app til IoT Edge | Klarte å distribuere en Azure Functions-app til IoT Edge og bruke den med en IoT-enhet til å kjøre en utløser basert på IoT-data | Klarte å distribuere en Functions-app til IoT Edge, men klarte ikke å få utløseren til å utløses | Klarte ikke å distribuere en Functions-app til IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->