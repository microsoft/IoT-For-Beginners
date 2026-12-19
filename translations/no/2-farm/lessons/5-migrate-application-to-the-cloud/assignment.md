# Legg til manuell styring av reléet

## Instruksjoner

Serverløs kode kan utløses av mange forskjellige ting, blant annet HTTP-forespørsler. Du kan bruke HTTP-utløsere til å legge til en manuell overstyring av reléstyringen, slik at noen kan slå reléet på eller av via en webforespørsel.

I denne oppgaven må du legge til to HTTP-utløsere i Functions-appen for å slå reléet av og på. Bruk det du har lært i denne leksjonen til å sende kommandoer til enheten.

Noen tips:

* Du kan legge til en HTTP-utløser i den eksisterende Functions-appen med følgende kommando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Erstatt `<trigger name>` med navnet på HTTP-utløseren. Bruk for eksempel `relay_on` og `relay_off`

* HTTP-utløsere kan ha tilgangskontroll. Som standard krever de at en funksjonsspesifikk API-nøkkel sendes med URL-en når de kjøres. I denne oppgaven kan du fjerne denne begrensningen, slik at hvem som helst kan kjøre funksjonen. For å gjøre dette oppdaterer du `authLevel` innstillingen i `function.json` filen for HTTP-utløserne til følgende:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Du kan lese mer om denne tilgangskontrollen i [dokumentasjonen om tilgangsnøkler for funksjoner](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-utløsere støtter som standard GET- og POST-forespørsler. Det betyr at du kan kalle dem fra nettleseren din – nettlesere sender GET-forespørsler.

    Når du kjører Functions-appen lokalt, ser du URL-en til utløseren:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Lim inn URL-en i nettleseren, og trykk på `return`, eller `Ctrl+click` (`Cmd+click` på macOS) lenken i terminalvinduet i VS Code for å åpne den i standardnettleseren din. Dette kjører utløseren.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Når du distribuerer Functions-appen, blir URL-en til HTTP-utløseren:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Der `<functions app name>` er navnet på Functions-appen din, og `<trigger name>` er navnet på utløseren din.

## Vurderingskriterier

| Kriterier | Svært bra | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Opprette HTTP-utløsere | Opprettet to utløsere for å slå reléet av og på, med passende navn | Opprettet én utløser med et passende navn | Klarte ikke å opprette noen utløsere |
| Styre reléet fra HTTP-utløserne | Klarte å koble begge utløserne til IoT Hub og styre reléet på riktig måte | Klarte å koble én utløser til IoT Hub og styre reléet på riktig måte | Klarte ikke å koble utløserne til IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->