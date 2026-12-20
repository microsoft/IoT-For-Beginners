# Klassificera en bild med en IoT Edge-baserad bildklassificerare – Wio Terminal

I den här delen av lektionen använder du bildklassificeraren som körs på IoT Edge-enheten.

## Använd IoT Edge-klassificeraren

IoT-enheten kan konfigureras om så att den använder IoT Edge-bildklassificeraren. URL:en till bildklassificeraren är `http://<IP address or name>/image`, och ersätt `<IP address or name>` med IP-adressen eller värdnamnet för datorn som kör IoT Edge.

### Uppgift – använd IoT Edge-klassificeraren

1. Öppna `fruit-quality-detector` app-projektet om det inte redan är öppet.

1. Bildklassificeraren körs som ett REST API med HTTP, inte HTTPS, så anropet måste använda en Wi-Fi-klient som endast stöder HTTP-anrop. Det innebär att certifikatet inte behövs. Ta bort `CERTIFICATE` från `config.h` filen.

1. Förutsägelse-URL:en i `config.h` filen måste uppdateras till den nya URL:en. Du kan också ta bort `PREDICTION_KEY` eftersom den inte behövs.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Ersätt `<URL>` med URL:en till din klassificerare.

1. I `main.cpp`, ändrar du include-direktivet för WiFi Client Secure så att standardversionen för HTTP importeras:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Ändra deklarationen av `WiFiClient` till HTTP-versionen:

    ```cpp
    WiFiClient client;
    ```

1. Markera raden som anger certifikatet för Wi-Fi-klienten. Ta bort raden `client.setCACert(CERTIFICATE);` från `connectWiFi` funktionen.

1. I `classifyImage` funktionen tar du bort `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` raden som anger förutsägelsenyckeln i headern.

1. Ladda upp och kör koden. Rikta kameran mot en frukt och tryck på C-knappen. Utdata visas i den seriella monitorn:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Du hittar den här koden i mappen [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Programmet för att klassificera fruktkvalitet fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->