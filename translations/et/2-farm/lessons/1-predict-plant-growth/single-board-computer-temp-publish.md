# Temperatuuri avaldamine – virtuaalne IoT-riistvara ja Raspberry Pi

Selles tunni osas avaldad Raspberry Pi või virtuaalse IoT-seadme tuvastatud temperatuuriväärtused MQTT kaudu, et neid saaks hiljem kasutada GDD arvutamiseks.

## Temperatuuri avaldamine

Kui temperatuur on loetud, saab selle MQTT kaudu avaldada mõnele „serveri“ koodile, mis loeb väärtused ja salvestab need GDD arvutamiseks.

### Ülesanne – temperatuuri avaldamine

Programmeerige seade temperatuuriandmeid avaldama.

1. Ava `temperature-sensor` rakenduse projekt, kui see pole juba avatud

1. Korda 4. tunnis tehtud samme MQTT-ga ühenduse loomiseks ja telemeetria saatmiseks. Kasutad sama avalikku Mosquitto maaklerit.

    Selleks tuleb teha järgmist:

    - Lisa MQTT pip-pakett
    - Lisa kood MQTT maakleriga ühenduse loomiseks
    - Lisa telemeetria avaldamise kood

    > ⚠️ Vajaduse korral vaata [MQTT-ga ühendamise juhiseid](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) ja [telemeetria saatmise juhiseid](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) 4. tunnist.

1. Veendu, et `client_name` kajastab selle projekti nime:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Telemeetria jaoks saada valgusväärtuse asemel DHT-andurilt loetud temperatuuriväärtus JSON-dokumendi atribuudina nimega `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperatuuriväärtust pole vaja väga sageli lugeda – see ei muutu lühikese aja jooksul kuigi palju, seega määra `time.sleep` 10 minutile:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funktsioon `sleep` võtab aja sekundites, seega on väärtuse lugemise hõlbustamiseks see esitatud arvutuse tulemusena. Minutis on 60 s, seega 10 × (60 s minutis) annab 10-minutilise viivituse.

1. Käivita kood samamoodi nagu ülesande eelmises osas. Kui kasutad virtuaalset IoT-seadet, veendu, et CounterFit rakendus töötab ning niiskus- ja temperatuuriandurid on õigete viikude külge ühendatud.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Selle koodi leiad kaustast [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) või kaustast [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Oled edukalt avaldanud temperatuuri oma seadmest telemeetriana.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->