# Éjszakai fény vezérlése az interneten keresztül – virtuális IoT-hardver és Raspberry Pi

Az IoT-eszközt úgy kell kódolni, hogy kommunikáljon a *test.mosquitto.org* címmel, MQTT használatával telemetriai értékek küldéséhez a fényérzékelő mérési adataival, valamint az LED vezérlésére szolgáló parancsok fogadásához.

A lecke ezen részében csatlakoztatod a Raspberry Pi-t vagy a virtuális IoT-eszközt egy MQTT-közvetítőhöz.

## Az MQTT-klienscsomag telepítése

Az MQTT-közvetítővel való kommunikációhoz telepítened kell egy MQTT-könyvtárat tartalmazó pip-csomagot a Pi-re, vagy a virtuális környezetedbe, ha virtuális eszközt használsz.

### Feladat

A pip-csomag telepítése

1. Nyisd meg az éjszakai fény projektet a VS Code-ban.

1. Ha virtuális IoT-eszközt használsz, ellenőrizd, hogy a terminálban fut-e a virtuális környezet. Ha Raspberry Pi-t használsz, nem fogsz virtuális környezetet használni.

1. Futtasd a következő parancsot az MQTT pip-csomag telepítéséhez:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Az eszköz kódolása

Az eszköz készen áll a kódolásra.

### Feladat

Írd meg az eszköz kódját.

1. Add hozzá a következő importálást a `app.py` fájl elejéhez:

    ```python
    import paho.mqtt.client as mqtt
    ```

    A `paho.mqtt.client` könyvtár lehetővé teszi az alkalmazásod számára az MQTT-n keresztüli kommunikációt.

1. Add hozzá a következő kódot a fényérzékelő és a LED definíciói után:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Cseréld le a `<ID>` részt egy egyedi azonosítóra. Ez lesz ennek az eszköznek az ügyfélneve, később pedig az eszköz által közzétett és figyelt témák nevében is szerepelni fog. A *test.mosquitto.org* közvetítő nyilvános, és sokan használják, köztük más diákok is, akik ezt a feladatot végzik. Az egyedi MQTT-ügyfélnév és témanevek biztosítják, hogy a kódod ne ütközzön másokéval. Erre az azonosítóra akkor is szükséged lesz, amikor később elkészíted a kiszolgáló kódját.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Az MQTT-kliensobjektum létrehozásához és az MQTT-közvetítőhöz való csatlakozáshoz add hozzá a következő kódot az új kód alá:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Ez a kód létrehozza az ügyfélobjektumot a Paho 2-es verziójú visszahívási API-jával, és a `client_id` értékét az egyedi ügyfélnevedre állítja. Csatlakozik a nyilvános MQTT-közvetítőhöz, majd elindít egy háttérszálon futó feldolgozási ciklust, amely a feliratkozott témák üzeneteire figyel. A Paho 2 használatához Python 3.7-es vagy újabb verzió szükséges; használj jelenleg támogatott Python-verziót.

1. Futtasd a kódot ugyanúgy, ahogyan a feladat előző részének kódját futtattad. Ha virtuális IoT-eszközt használsz, győződj meg róla, hogy a CounterFit alkalmazás fut, és a fényérzékelő, valamint a LED a megfelelő érintkezőkhöz van rendelve.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Ezt a kódot itt találod: [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) mappában, illetve a [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) mappában.

😀 Sikeresen csatlakoztattad az eszközödet egy MQTT-közvetítőhöz.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->