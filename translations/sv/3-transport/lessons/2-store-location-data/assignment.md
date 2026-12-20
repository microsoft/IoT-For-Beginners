# Undersök funktionsbindningar

## Instruktioner

Med funktionsbindningar kan koden spara blobbar i bloblagring genom att returnera dem från `main` funktionen. Azure Storage-kontot, samlingen och andra detaljer konfigureras i `function.json` filen.

När du arbetar med Azure eller annan Microsoft-teknik är den bästa informationskällan [Microsofts dokumentation på docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). I den här uppgiften behöver du läsa dokumentationen om Azure Functions-bindningar för att ta reda på hur du konfigurerar utdata-bindningen.

Några sidor att börja med är:

* [Begrepp för utlösare och bindningar i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Översikt över Azure Blob Storage-bindningar för Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Utdata-bindning för Azure Blob Storage i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Bedömningsmatris

| Kriterier | Utmärkt | Godtagbart | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Konfigurera utdata-bindningen för bloblagring | Kunde konfigurera utdata-bindningen och returnera blobben så att den lagrades i bloblagringen utan problem | Kunde konfigurera utdata-bindningen eller returnera blobben, men kunde inte få den att lagras i bloblagringen |  Kunde inte konfigurera utdata-bindningen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->