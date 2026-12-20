# Éjszakai fényed vezérlése az interneten keresztül – Virtuális IoT-hardver és Raspberry Pi

Az IoT-eszközt úgy kell programozni, hogy kommunikáljon a *test.mosquitto.org* borkerrel MQTT használatával: telemetriai értékként elküldi a fényérzékelő leolvasását, és parancsokat fogad a LED vezérléséhez.

A lecke ezen részében csatlakoztatod a Raspberry Pi-t vagy a virtuális IoT-eszközt egy MQTT-brokerhez.

## Az MQTT-klienscsomag telepítése

Az MQTT-brokerrel való kommunikációhoz telepítened kell egy MQTT-könyvtárat tartalmazó pip-csomagot a Pi-re, vagy a virtuális környezetbe, ha virtuális eszközt használsz.

### Feladat

Telepítsd a pip-csomagot

1. Nyisd meg az éjszakai fény projektjét a VS Code-ban.

1. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a terminálban fut a virtuális környezet. Raspberry Pi használata esetén nem fogsz virtuális környezetet használni.

1. A következő paranccsal telepítsd az MQTT pip-csomagot:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Az eszköz programozása

Az eszköz készen áll a programozásra.

### Feladat

Írd meg az eszköz kódját.

1. Add hozzá a következő importálást a(z) `app.py` fájl elejéhez:

    ```python
    import paho.mqtt.client as mqtt
    ```

    A `paho.mqtt.client` könyvtár lehetővé teszi, hogy az alkalmazásod MQTT-n keresztül kommunikáljon.

1. Add hozzá a következő kódot a fényérzékelő és a LED definíciói után:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Cseréld le a `<ID>` részt egy egyedi azonosítóra, amelyet az eszközkliens neveként, később pedig az eszköz által közzétett és fogadott témákhoz fogsz használni. A *test.mosquitto.org* broker nyilvános, és sokan használják, köztük más tanulók is, akik ezt a feladatot végzik. Az egyedi MQTT-kliensnév és témanevek biztosítják, hogy a kódod ne ütközzön másokéval. Erre az azonosítóra akkor is szükséged lesz, amikor a feladat későbbi részében megírod a szerver kódját.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Az új kód alá add hozzá a következő kódot MQTT-kliensobjektum létrehozásához és az MQTT-brokerhez való csatlakozáshoz:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ez a kód a Paho 2-es verziójának callback API-ját használva hozza létre a kliensobjektumot, és a `client_id` értékét az egyedi kliensnevedre állítja. Csatlakozik a nyilvános MQTT-brokerhez, és elindít egy háttérszálban futó feldolgozási ciklust, amely az előfizetett témákon érkező üzenetekre figyel. A Paho 2-höz Python 3.7 vagy újabb szükséges; használj jelenleg támogatott Python-verziót.

1. Futtasd a kódot ugyanúgy, ahogy a feladat előző részében futtattad. Ha virtuális IoT-eszközt használsz, győződj meg arról, hogy fut a CounterFit alkalmazás, és a fényérzékelőt, valamint a LED-et a megfelelő pineken hoztad létre.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Ezt a kódot a(z) [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) mappában, vagy a(z) [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) mappában találod.

😀 Sikeresen csatlakoztattad az eszközödet egy MQTT-brokerhez.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->