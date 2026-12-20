# Lägg till manuell styrning av reläet

## Instruktioner

Serverlös kod kan utlösas av många olika saker, bland annat HTTP-förfrågningar. Du kan använda HTTP-utlösare för att lägga till en manuell åsidosättning av relästyrningen, så att någon kan slå på eller av reläet via en webbförfrågan.

I den här uppgiften ska du lägga till två HTTP-utlösare i din Functions-app för att slå på och av reläet. Återanvänd det du har lärt dig i den här lektionen för att skicka kommandon till enheten.

Några tips:

* Du kan lägga till en HTTP-utlösare i din befintliga Functions-app med följande kommando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Ersätt `<trigger name>` med namnet på din HTTP-utlösare. Använd till exempel `relay_on` och `relay_off`

* HTTP-utlösare kan ha åtkomstkontroll. Som standard krävs en funktionsspecifik API-nyckel i URL:en för att köra utlösaren. I den här uppgiften kan du ta bort den här begränsningen så att vem som helst kan köra funktionen. Gör detta genom att uppdatera `authLevel` inställningen i `function.json` -filen för HTTP-utlösarna till följande:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Du kan läsa mer om den här åtkomstkontrollen i [dokumentationen om åtkomstnycklar för Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-utlösare stöder som standard GET- och POST-förfrågningar. Det innebär att du kan anropa dem med webbläsaren – webbläsare skickar GET-förfrågningar.

    När du kör Functions-appen lokalt visas utlösarens URL:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Klistra in URL:en i webbläsaren och tryck på `return`, eller `Ctrl+click` (`Cmd+click` på macOS) länken i terminalfönstret i VS Code för att öppna den i din standardwebbläsare. Då körs utlösaren.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* När du distribuerar Functions-appen ser URL:en till HTTP-utlösaren ut så här:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Där `<functions app name>` är namnet på din Functions-app och `<trigger name>` är namnet på din utlösare.

## Bedömningsmatris

| Kriterier | Utmärkt | Tillräckligt | Behöver förbättras |
| -------- | --------- | -------- | ----------------- |
| Skapa HTTP-utlösare | Skapade två utlösare för att slå på och av reläet, med lämpliga namn | Skapade en utlösare med ett lämpligt namn | Kunde inte skapa några utlösare |
| Styr reläet från HTTP-utlösarna | Kunde ansluta båda utlösarna till IoT Hub och styra reläet på rätt sätt | Kunde ansluta en utlösare till IoT Hub och styra reläet på rätt sätt | Kunde inte ansluta utlösarna till IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->