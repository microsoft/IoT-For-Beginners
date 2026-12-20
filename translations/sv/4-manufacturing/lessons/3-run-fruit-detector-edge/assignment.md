# Kör andra tjänster på edge

## Instruktioner

Det är inte bara bildklassificerare som kan köras på edge. Allt som kan paketeras i en container kan distribueras till en IoT Edge-enhet. Serverlös kod som körs som Azure Functions, till exempel utlösarna du skapade i tidigare lektioner, kan köras i containrar och därmed på IoT Edge.

Välj en av de tidigare lektionerna och försök köra Azure Functions-appen i en IoT Edge-container. Du hittar en guide som visar hur du gör detta med ett annat Functions-approjekt i [Självstudie: Distribuera Azure Functions som IoT Edge-moduler på Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Distribuera en Azure Functions-app till IoT Edge | Kunde distribuera en Azure Functions-app till IoT Edge och använda den med en IoT-enhet för att köra en utlösare från IoT-data | Kunde distribuera en Functions-app till IoT Edge, men kunde inte få utlösaren att köras | Kunde inte distribuera en Functions-app till IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->