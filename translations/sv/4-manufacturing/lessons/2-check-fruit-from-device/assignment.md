# Svara på klassificeringsresultat

## Instruktioner

Enheten har klassificerat bilder och har värden för förutsägelserna. Enheten kan använda den här informationen till något – den kan skicka den till IoT Hub för bearbetning av andra system eller styra ett ställdon, till exempel tända en LED när frukten är omogen.

Lägg till kod på enheten så att den svarar på valfritt sätt – antingen genom att skicka data till en IoT Hub, styra ett ställdon eller kombinera båda och skicka data till en IoT Hub med serverlös kod som avgör om frukten är mogen och skickar tillbaka ett kommando för att styra ett ställdon.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Svara på förutsägelser | Kunde implementera ett svar på förutsägelser som fungerar konsekvent för förutsägelser med samma värde. | Kunde implementera ett svar som inte är beroende av förutsägelserna, till exempel genom att bara skicka rådata till en IoT Hub. | Kunde inte programmera enheten att svara på förutsägelserna. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->