# Een afbeelding classificeren met een op IoT Edge gebaseerde afbeeldingsclassifier - Wio Terminal

In dit deel van de les gebruik je de afbeeldingsclassifier die op het IoT Edge-apparaat draait.

## De IoT Edge-classifier gebruiken

Je kunt het IoT-apparaat omleiden zodat het de IoT Edge-afbeeldingsclassifier gebruikt. De URL voor de afbeeldingsclassifier is `http://<IP address or name>/image`, waarbij `<IP address or name>` wordt vervangen door het IP-adres of de hostnaam van de computer waarop IoT Edge draait.

### Opdracht - de IoT Edge-classifier gebruiken

1. Open het `fruit-quality-detector` app-project als het nog niet geopend is.

1. De afbeeldingsclassifier draait als een REST API met HTTP, niet HTTPS. Daarom moet de aanroep een WiFi-client gebruiken die alleen met HTTP-aanroepen werkt. Het certificaat is dus niet nodig. Verwijder de `CERTIFICATE` uit het `config.h` bestand.

1. De voorspellings-URL in het `config.h` bestand moet worden bijgewerkt naar de nieuwe URL. Je kunt ook de `PREDICTION_KEY` verwijderen, omdat die niet nodig is.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Vervang `<URL>` door de URL van je classifier.

1. In `main.cpp`, wijzig je de include-instructie voor de WiFi Client Secure zodat de standaard HTTP-versie wordt geïmporteerd:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Wijzig de declaratie van `WiFiClient` zodat die de HTTP-versie gebruikt:

    ```cpp
    WiFiClient client;
    ```

1. Selecteer de regel die het certificaat instelt op de WiFi-client. Verwijder de regel `client.setCACert(CERTIFICATE);` uit de `connectWiFi` functie.

1. Verwijder in de `classifyImage` functie de `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` regel die de voorspellingssleutel in de header instelt.

1. Upload en voer je code uit. Richt de camera op wat fruit en druk op de C-knop. Je ziet de uitvoer in de seriële monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Je vindt deze code in de [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) map.

😀 Je programma voor het classificeren van fruitkwaliteit is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->