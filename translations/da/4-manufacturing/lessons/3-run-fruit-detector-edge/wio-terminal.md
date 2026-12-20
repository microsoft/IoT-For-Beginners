# Klassificér et billede med en IoT Edge-baseret billedklassifikator – Wio Terminal

I denne del af lektionen bruger du Image Classifier, der kører på IoT Edge-enheden.

## Brug IoT Edge-klassifikatoren

IoT-enheden kan omdirigeres til at bruge IoT Edge-billedklassifikatoren. URL'en til Image Classifier er `http://<IP address or name>/image`, hvor `<IP address or name>` erstattes med IP-adressen eller værtsnavnet på den computer, der kører IoT Edge.

### Opgave – brug IoT Edge-klassifikatoren

1. Åbn `fruit-quality-detector` app-projektet, hvis det ikke allerede er åbent.

1. Billedklassifikatoren kører som en REST-API via HTTP, ikke HTTPS, så kaldet skal bruge en WiFi-klient, der kun understøtter HTTP-kald. Det betyder, at certifikatet ikke er nødvendigt. Slet `CERTIFICATE` fra `config.h` filen.

1. Forudsigelses-URL'en i `config.h` filen skal opdateres til den nye URL. Du kan også slette `PREDICTION_KEY` da dette ikke er nødvendigt.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Erstat `<URL>` med URL'en til din klassifikator.

1. I `main.cpp`, skal du ændre include-direktivet for WiFi Client Secure, så standardversionen af HTTP importeres:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Skift deklarationen af `WiFiClient` til HTTP-versionen:

    ```cpp
    WiFiClient client;
    ```

1. Vælg den linje, der angiver certifikatet på WiFi-klienten. Fjern linjen `client.setCACert(CERTIFICATE);` fra `connectWiFi` funktionen.

1. I `classifyImage` funktionen skal du fjerne `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` linjen, der angiver forudsigelsesnøglen i headeren.

1. Upload og kør din kode. Ret kameraet mod noget frugt, og tryk på C-knappen. Du vil se outputtet i serielmonitoren:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du kan finde denne kode i [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) mappen.

😀 Dit program til klassificering af frugtkvalitet blev en succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->