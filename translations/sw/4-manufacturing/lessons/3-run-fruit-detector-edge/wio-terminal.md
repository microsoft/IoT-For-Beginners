# ainisha picha kwa kutumia kiainishaji picha kinachotumia IoT Edge - Wio Terminal

Katika sehemu hii ya somo, utatumia Kiainishaji Picha kinachoendeshwa kwenye kifaa cha IoT Edge.

## Tumia kiainishaji cha IoT Edge

Kifaa cha IoT kinaweza kuelekezwa upya ili kitumie kiainishaji picha cha IoT Edge. URL ya Kiainishaji Picha ni `http://<IP address or name>/image`, ikibadilisha `<IP address or name>` kwa anwani ya IP au jina la seva pangishi la kompyuta inayoendesha IoT Edge.

### Kazi - tumia kiainishaji cha IoT Edge

1. Fungua `fruit-quality-detector` mradi wa programu ikiwa bado haujaufungua.

1. Kiainishaji picha kinaendeshwa kama REST API kwa kutumia HTTP, si HTTPS, kwa hivyo simu inahitaji kutumia kiteja cha WiFi kinachotumia simu za HTTP pekee. Hii inamaanisha kuwa cheti hakihitajiki. Futa `CERTIFICATE` kutoka kwenye `config.h` faili.

1. URL ya utabiri katika faili ya `config.h` inahitaji kusasishwa ili itumie URL mpya. Unaweza pia kufuta `PREDICTION_KEY` kwa kuwa haihitajiki.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Badilisha `<URL>` kwa URL ya kiainishaji chako.

1. Katika `main.cpp`, badilisha agizo la kujumuisha la WiFi Client Secure ili kuleta toleo la kawaida la HTTP:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Badilisha tamko la `WiFiClient` liwe toleo la HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Chagua mstari unaoweka cheti kwenye kiteja cha WiFi. Ondoa mstari `client.setCACert(CERTIFICATE);` kutoka kwenye `connectWiFi` kazi.

1. Katika `classifyImage` kazi, ondoa mstari wa `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` unaoweka ufunguo wa utabiri kwenye kichwa.

1. Pakia na uendeshe msimbo wako. Elekeza kamera kwenye tunda fulani na ubonyeze kitufe cha C. Utaona matokeo kwenye kifuatiliaji cha mfululizo:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Unaweza kupata msimbo huu kwenye [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) folda.

😀 Programu yako ya kiainishaji ubora wa matunda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->