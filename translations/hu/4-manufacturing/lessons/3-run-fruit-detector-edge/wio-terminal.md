# Kép osztályozása IoT Edge-alapú képosztályozóval – Wio Terminal

A lecke ezen részében az IoT Edge-eszközön futó képosztályozót fogod használni.

## Az IoT Edge-osztályozó használata

Az IoT-eszköz átirányítható az IoT Edge képosztályozójának használatára. A képosztályozó URL-címe `http://<IP address or name>/image`, a következőt helyettesítve `<IP address or name>` az IoT Edge-et futtató számítógép IP-címével vagy gazdagépnevével.

### Feladat – az IoT Edge-osztályozó használata

1. Nyisd meg a `fruit-quality-detector` alkalmazásprojektet, ha még nincs megnyitva.

1. A képosztályozó REST API-ként, HTTP-t használva fut, nem HTTPS-en, ezért a híváshoz olyan Wi-Fi-klienst kell használni, amely csak HTTP-hívásokat kezel. Ez azt jelenti, hogy nincs szükség a tanúsítványra. Töröld a `CERTIFICATE` elemet a(z) `config.h` fájlból.

1. A(z) `config.h` fájlban lévő előrejelzési URL-t frissíteni kell az új URL-re. A(z) `PREDICTION_KEY` is törölhető, mert nincs rá szükség.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Cseréld le a(z) `<URL>` értékét az osztályozód URL-címére.

1. A(z) `main.cpp`fájlban módosítsd a WiFi Client Secure include direktíváját, hogy a szabványos HTTP-verziót importálja:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Módosítsd a(z) `WiFiClient` deklarációját úgy, hogy a HTTP-verzió legyen:

    ```cpp
    WiFiClient client;
    ```

1. Keresd meg azt a sort, amely beállítja a tanúsítványt a Wi-Fi-klienst használva. Távolítsd el a sort: `client.setCACert(CERTIFICATE);` a(z) `connectWiFi` függvényből.

1. A(z) `classifyImage` függvényben távolítsd el a(z) `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` sort, amely az előrejelzési kulcsot állítja be a fejlécben.

1. Töltsd fel és futtasd a kódot. Irányítsd a kamerát néhány gyümölcsre, majd nyomd meg a C gombot. A kimenet megjelenik a soros monitoron:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ezt a kódot itt találod: [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) mappa.

😀 Sikeresen elkészült a gyümölcsminőséget osztályozó programod!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->