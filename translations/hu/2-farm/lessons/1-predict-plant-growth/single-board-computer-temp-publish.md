# Hőmérséklet közzététele – Virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében MQTT-n keresztül közzéteszed a Raspberry Pi vagy a virtuális IoT-eszköz által mért hőmérsékleti értékeket, hogy később felhasználhasd őket a GDD kiszámításához.

## A hőmérséklet közzététele

Miután leolvastad a hőmérsékletet, MQTT-n keresztül közzéteheted néhány „szerveroldali” kód számára, amely beolvassa és eltárolja az értékeket, hogy később felhasználhatók legyenek a GDD kiszámításához.

### Feladat – a hőmérséklet közzététele

Programozd be az eszközt a hőmérsékleti adatok közzétételére.

1. Nyisd meg a `temperature-sensor` alkalmazásprojektet, ha még nincs megnyitva

1. Ismételd meg a 4. leckében elvégzett lépéseket az MQTT-hez való csatlakozáshoz és a telemetria küldéséhez. Ugyanazt a nyilvános Mosquitto-üzenetközvetítőt fogod használni.

    Ehhez a következő lépéseket kell elvégezni:

    - Add hozzá az MQTT pip-csomagot
    - Add hozzá az MQTT-üzenetközvetítőhöz való csatlakozáshoz szükséges kódot
    - Add hozzá a telemetria közzétételéhez szükséges kódot

    > ⚠️ Szükség esetén tekintsd meg a [az MQTT-hez való csatlakozásra vonatkozó utasításokat](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) és a [telemetria küldésére vonatkozó utasításokat](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) a 4. leckéből.

1. Győződj meg róla, hogy a `client_name` az adott projekt nevét tükrözi:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. A telemetria esetében a fényerőérték küldése helyett a DHT-érzékelőről leolvasott hőmérsékleti értéket küldd el a JSON-dokumentum egy `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. A hőmérsékleti értéket nem kell túl gyakran leolvasni – rövid idő alatt nem változik sokat, ezért állítsd be a `time.sleep` értékét 10 percre:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 A `sleep` függvény másodpercben várja az időt, ezért az érték könnyebb leolvashatósága érdekében egy számítás eredményeként adjuk át. Egy perc 60 másodperc, ezért 10 × (60 másodperc egy percben) 10 perces késleltetést eredményez.

1. Futtasd a kódot ugyanúgy, ahogy a feladat előző részében futtattad. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a CounterFit alkalmazás fut, és a páratartalom- és hőmérséklet-érzékelők a megfelelő pineken vannak létrehozva.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Ezt a kódot megtalálod a [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) mappában, vagy a [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) mappában.

😀 Sikeresen közzétetted az eszközödről a hőmérsékletet telemetriaként.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->