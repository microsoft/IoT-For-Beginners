# Vaizdo klasifikavimas naudojant IoT Edge pagrįstą vaizdų klasifikatorių – Wio Terminal

Šioje pamokos dalyje naudosite IoT Edge įrenginyje veikiantį vaizdų klasifikatorių.

## Naudokite IoT Edge klasifikatorių

IoT įrenginį galima perkonfigūruoti taip, kad jis naudotų IoT Edge vaizdų klasifikatorių. Vaizdų klasifikatoriaus URL yra `http://<IP address or name>/image`, pakeičiant `<IP address or name>` kompiuterio, kuriame veikia IoT Edge, IP adresu arba pagrindinio kompiuterio vardu.

### Užduotis – naudokite IoT Edge klasifikatorių

1. Atidarykite `fruit-quality-detector` programos projektą, jei jis dar neatidarytas.

1. Vaizdų klasifikatorius veikia kaip REST API, naudojanti HTTP, o ne HTTPS, todėl reikia naudoti WiFi klientą, palaikantį tik HTTP užklausas. Tai reiškia, kad sertifikatas nereikalingas. Ištrinkite `CERTIFICATE` iš `config.h` failo.

1. Prognozavimo URL, esantį `config.h` faile, reikia pakeisti nauju URL. Taip pat galite ištrinti `PREDICTION_KEY` nes jo nereikia.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Pakeiskite `<URL>` savo klasifikatoriaus URL.

1. Faile `main.cpp`pakeiskite WiFi Client Secure įtraukimo direktyvą, kad būtų įtraukta standartinė HTTP versija:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Pakeiskite `WiFiClient` deklaraciją į HTTP versiją:

    ```cpp
    WiFiClient client;
    ```

1. Pasirinkite eilutę, kurioje WiFi klientui nustatomas sertifikatas. Pašalinkite eilutę `client.setCACert(CERTIFICATE);` iš `connectWiFi` funkcijos.

1. Funkcijoje `classifyImage` pašalinkite `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` eilutę, kurioje antraštėje nustatomas prognozavimo raktas.

1. Įkelkite ir paleiskite kodą. Nukreipkite kamerą į vaisius ir paspauskite mygtuką C. Išvestį matysite nuosekliojo ryšio monitoriuje:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Šį kodą rasite aplanke [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Sėkmingai sukūrėte vaisių kokybės klasifikatoriaus programą!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->