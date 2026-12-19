# Klassifiser et bilde ved hjelp av en IoT Edge-basert bildeklassifikator – Wio Terminal

I denne delen av leksjonen skal du bruke bildeklassifikatoren som kjører på IoT Edge-enheten.

## Bruk IoT Edge-klassifikatoren

IoT-enheten kan omdirigeres til å bruke IoT Edge-bildeklassifikatoren. URL-en til bildeklassifikatoren er `http://<IP address or name>/image`, og erstatt `<IP address or name>` med IP-adressen eller vertsnavnet til datamaskinen som kjører IoT Edge.

### Oppgave – bruk IoT Edge-klassifikatoren

1. Åpne `fruit-quality-detector` app-prosjektet hvis det ikke allerede er åpent.

1. Bildeklassifikatoren kjører som et REST API med HTTP, ikke HTTPS, så forespørselen må bruke en WiFi-klient som bare fungerer med HTTP-forespørsler. Det betyr at sertifikatet ikke trengs. Slett `CERTIFICATE` fra `config.h` filen.

1. Prediksjons-URL-en i `config.h` filen må oppdateres til den nye URL-en. Du kan også slette `PREDICTION_KEY` siden dette ikke trengs.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Erstatt `<URL>` med URL-en til klassifikatoren din.

1. I `main.cpp`endrer du include-direktivet for WiFi Client Secure slik at det importerer standardversjonen for HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Endre deklarasjonen av `WiFiClient` til HTTP-versjonen:

    ```cpp
    WiFiClient client;
    ```

1. Velg linjen som angir sertifikatet for WiFi-klienten. Fjern linjen `client.setCACert(CERTIFICATE);` fra `connectWiFi` funksjonen.

1. I `classifyImage` funksjonen fjerner du `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` linjen som angir prediksjonsnøkkelen i headeren.

1. Last opp og kjør koden. Rett kameraet mot litt frukt, og trykk på C-knappen. Du vil se resultatet i seriemonitoren:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du finner denne koden i [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) mappen.

😀 Programmet for klassifisering av fruktkvalitet fungerte som det skulle!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->