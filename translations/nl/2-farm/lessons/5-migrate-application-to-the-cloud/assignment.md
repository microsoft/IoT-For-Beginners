# Handmatige relaisbesturing toevoegen

## Instructies

Serverloze code kan door veel verschillende dingen worden geactiveerd, waaronder HTTP-aanvragen. Je kunt HTTP-triggers gebruiken om een handmatige override aan je relaisbesturing toe te voegen, zodat iemand het relais via een webaanvraag in- of uit kan schakelen.

Voor deze opdracht moet je twee HTTP-triggers toevoegen aan je Functions-app om het relais in en uit te schakelen. Gebruik daarbij wat je in deze les hebt geleerd om opdrachten naar het apparaat te sturen.

Enkele tips:

* Je kunt met de volgende opdracht een HTTP-trigger toevoegen aan je bestaande Functions-app:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Vervang `<trigger name>` door de naam van je HTTP-trigger. Gebruik bijvoorbeeld `relay_on` en `relay_off`

* HTTP-triggers kunnen toegangsbeheer hebben. Standaard is een API-sleutel nodig die specifiek is voor de functie en met de URL moet worden meegestuurd om de functie uit te voeren. Voor deze opdracht kun je deze beperking verwijderen, zodat iedereen de functie kan uitvoeren. Werk hiervoor de `authLevel` instelling in het `function.json` bestand voor de HTTP-triggers bij naar het volgende:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Je kunt meer lezen over dit toegangsbeheer in de [documentatie over toegangssleutels voor Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-triggers ondersteunen standaard GET- en POST-aanvragen. Dit betekent dat je ze met je webbrowser kunt aanroepen: webbrowsers versturen GET-aanvragen.

    Wanneer je je Functions-app lokaal uitvoert, zie je de URL van de trigger:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Plak de URL in je browser en druk op `return`, of `Ctrl+click` (`Cmd+click` op macOS) klik op de link in het terminalvenster in VS Code om deze in je standaardbrowser te openen. Hiermee wordt de trigger uitgevoerd.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Wanneer je de Functions-app implementeert, is de URL van de HTTP-trigger:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    waarbij `<functions app name>` de naam van je Functions-app is, en `<trigger name>` de naam van je trigger is.

## Beoordelingsrubriek

| Criteria | Uitstekend | Voldoende | Voor verbetering vatbaar |
| -------- | --------- | -------- | ----------------- |
| HTTP-triggers maken | Twee triggers gemaakt om het relais in en uit te schakelen, met passende namen | Eén trigger met een passende naam gemaakt | Kon geen triggers maken |
| Het relais besturen via de HTTP-triggers | Beide triggers konden worden verbonden met IoT Hub en het relais kon correct worden bestuurd | Eén trigger kon worden verbonden met IoT Hub en het relais kon correct worden bestuurd | Kon de triggers niet verbinden met IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->