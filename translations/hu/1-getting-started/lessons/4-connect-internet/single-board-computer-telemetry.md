# Az éjjeli fény interneten keresztüli vezérlése – virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében fényerősség-adatokat küldesz telemetriaként a Raspberry Pi-edről vagy virtuális IoT-eszközödről egy MQTT-közvetítőnek.

## Telemetria közzététele

A következő lépés egy JSON-dokumentum létrehozása a telemetriai adatokkal, majd annak elküldése az MQTT-közvetítőnek.

### Feladat

Telemetria közzététele az MQTT-közvetítőnek.

1. Nyisd meg az éjjeli fény projektjét a VS Code-ban.

1. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a terminálban fut a virtuális környezet. Ha Raspberry Pi-t használsz, nem fogsz virtuális környezetet használni.

1. Add hozzá a következő importálást a `app.py` fájl elejéhez:

    ```python
    import json
    ```

    A `json` könyvtár a telemetria JSON-dokumentummá kódolására szolgál.

1. Add hozzá a következőt az `client_name` deklaráció után:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    A `client_telemetry_topic` az az MQTT-téma, amelyre az eszköz közzéteszi a fényerősség értékeit.

1. Cseréld le a `while True:` fájl végén található ciklus tartalmát a következőre:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Ez a kód JSON-dokumentumba csomagolja a fényerősség értékét, és közzéteszi az MQTT-közvetítőn. Ezután várakozik, hogy ritkábban küldjön üzeneteket.

1. Futtasd a kódot ugyanúgy, ahogy a feladat előző részében futtattad. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a CounterFit alkalmazás fut, és a fényérzékelő, valamint a LED a megfelelő pineken van létrehozva.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Ezt a kódot a [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) mappában vagy a [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) mappában találod.

😀 Sikeresen küldtél telemetriát az eszközödről.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->