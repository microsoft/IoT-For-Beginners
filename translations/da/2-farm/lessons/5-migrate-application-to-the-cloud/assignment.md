# Tilføj manuel styring af relæet

## Instruktioner

Serverløs kode kan udløses af mange forskellige ting, herunder HTTP-anmodninger. Du kan bruge HTTP-udløsere til at tilføje en manuel tilsidesættelse af styringen af dit relæ, så nogen kan tænde eller slukke relæet via en webanmodning.

I denne opgave skal du føje to HTTP-udløsere til din Functions-app for at tænde og slukke relæet. Genbrug det, du har lært i denne lektion, til at sende kommandoer til enheden.

Nogle tip:

* Du kan føje en HTTP-udløser til din eksisterende Functions-app med følgende kommando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Erstat `<trigger name>` med navnet på din HTTP-udløser. Brug f.eks. `relay_on` og `relay_off`

* HTTP-udløsere kan have adgangskontrol. Som standard kræver de, at en funktionsspecifik API-nøgle angives i URL'en for at kunne køre. I denne opgave kan du fjerne denne begrænsning, så alle kan køre funktionen. Det gør du ved at opdatere indstillingen `authLevel` i `function.json` -filen for HTTP-udløserne til følgende:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Du kan læse mere om denne adgangskontrol i [dokumentationen om funktionsadgangsnøgler](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-udløsere understøtter som standard GET- og POST-anmodninger. Det betyder, at du kan kalde dem ved hjælp af din webbrowser – webbrowsere sender GET-anmodninger.

    Når du kører din Functions-app lokalt, kan du se udløserens URL:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Indsæt URL'en i din browser, og tryk på `return`, eller `Ctrl+click` (`Cmd+click` på macOS) på linket i terminalvinduet i VS Code for at åbne det i din standardbrowser. Dette kører udløseren.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Når du udruller Functions-appen, vil HTTP-udløserens URL være:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Hvor `<functions app name>` er navnet på din Functions-app, og `<trigger name>` er navnet på din udløser.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkelig | Skal forbedres |
| -------- | --------- | -------- | ----------------- |
| Opret HTTP-udløsere | Oprettede 2 udløsere til at tænde og slukke relæet med passende navne | Oprettede én udløser med et passende navn | Kunne ikke oprette nogen udløsere |
| Styr relæet fra HTTP-udløserne | Kunne forbinde begge udløsere til IoT Hub og styre relæet korrekt | Kunne forbinde én udløser til IoT Hub og styre relæet korrekt | Kunne ikke forbinde udløserne til IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->