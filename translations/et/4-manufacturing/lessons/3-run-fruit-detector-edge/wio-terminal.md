# Kujutise klassifitseerimine IoT Edge’i põhise kujutiseklassifikaatoriga – Wio Terminal

Selles õppetunni osas kasutate IoT Edge’i seadmes töötavat kujutiseklassifikaatorit.

## IoT Edge’i klassifikaatori kasutamine

IoT-seadme saab suunata kasutama IoT Edge’i kujutiseklassifikaatorit. Kujutiseklassifikaatori URL on `http://<IP address or name>/image`, asendades `<IP address or name>` IoT Edge’i käitava arvuti IP-aadressi või hostinimega.

### Ülesanne – IoT Edge’i klassifikaatori kasutamine

1. Avage `fruit-quality-detector` rakenduse projekt, kui see pole juba avatud.

1. Kujutiseklassifikaator töötab REST API-na, kasutades HTTP-d, mitte HTTPS-i, seega tuleb päringu tegemiseks kasutada WiFi klienti, mis töötab ainult HTTP-päringutega. See tähendab, et sertifikaati pole vaja. Kustutage `CERTIFICATE` failist `config.h` .

1. Ennustuse URL-i failis `config.h` tuleb uuendada, et see kasutaks uut URL-i. Võite kustutada ka `PREDICTION_KEY` , sest seda pole vaja.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Asendage `<URL>` oma klassifikaatori URL-iga.

1. Failis `main.cpp`muutke WiFi Client Secure’i kaasamisdirektiivi, et importida standardne HTTP-versioon:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Muutke `WiFiClient` deklaratsioon HTTP-versiooniks:

    ```cpp
    WiFiClient client;
    ```

1. Valige rida, mis määrab WiFi kliendis sertifikaadi. Eemaldage rida `client.setCACert(CERTIFICATE);` failist `connectWiFi` .

1. Funktsioonis `classifyImage` eemaldage `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` rida, mis määrab päises ennustusvõtme.

1. Laadige kood üles ja käivitage see. Suunake kaamera mõne puuvilja poole ja vajutage nuppu C. Väljund kuvatakse jadamonitoris:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Selle koodi leiate kaustast [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Teie puuviljade kvaliteedi klassifitseerimise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->