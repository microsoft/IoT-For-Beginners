# Bygg en detektor för fruktkvalitet

## Instruktioner

Bygg detektorn för fruktkvalitet!

Ta allt du har lärt dig hittills och bygg prototypen till en detektor för fruktkvalitet. Utlös bildklassificering baserat på närhet med hjälp av en AI-modell som körs på edge-enheten, spara klassificeringsresultaten i lagringen och styr en lysdiod baserat på fruktens mognad.

Du bör kunna sätta ihop detta med hjälp av kod som du har skrivit tidigare under alla lektionerna hittills.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Konfigurera alla tjänster | Lyckades konfigurera en IoT Hub, en Azure Functions-app och Azure Storage | Lyckades konfigurera IoT Hub, men varken Azure Functions-appen eller Azure Storage | Kunde inte konfigurera några IoT-tjänster |
| Övervaka närhet och skicka data till IoT Hub om ett objekt är närmare än ett förutbestämt avstånd, och utlös kameran via ett kommando | Lyckades mäta avstånd och skicka ett meddelande till en IoT Hub när ett objekt var tillräckligt nära, och skicka ett kommando för att utlösa kameran | Lyckades mäta närhet och skicka data till IoT Hub, men kunde inte skicka ett kommando till kameran | Kunde inte mäta avstånd och skicka ett meddelande till IoT Hub eller utlösa ett kommando  |
| Ta en bild, klassificera den och skicka resultaten till IoT Hub | Lyckades ta en bild, klassificera den med en edge-enhet och skicka resultaten till IoT Hub | Lyckades klassificera bilden, men inte med en edge-enhet, eller kunde inte skicka resultaten till IoT Hub | Kunde inte klassificera en bild |
| Tänd eller släck lysdioden beroende på klassificeringsresultatet med hjälp av ett kommando som skickas till en enhet | Lyckades tända en lysdiod med ett kommando om frukten var omogen | Lyckades skicka kommandot till enheten, men inte styra lysdioden | Kunde inte skicka ett kommando för att styra lysdioden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->