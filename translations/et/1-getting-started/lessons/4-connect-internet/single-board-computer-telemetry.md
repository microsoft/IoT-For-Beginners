# Juhi oma öölampi Interneti kaudu – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetüki osas saadad Raspberry Pi-st või virtuaalsest IoT-seadmest valguse taseme telemeetriat MQTT-brokerisse.

## Telemeetria avaldamine

Järgmise sammuna loo JSON-dokument, mis sisaldab telemeetriat, ja saada see MQTT-brokerisse.

### Ülesanne

Avalda telemeetria MQTT-brokerisse.

1. Ava öölambi projekt VS Code’is.

1. Kui kasutad virtuaalset IoT-seadet, veendu, et terminalis töötaks virtuaalkeskkond. Kui kasutad Raspberry Pi-d, siis virtuaalkeskkonda ei kasutata.

1. Lisa järgmine import faili `app.py` algusesse:

    ```python
    import json
    ```

    Teeki `json` kasutatakse telemeetria JSON-dokumendina kodeerimiseks.

1. Lisa järgmine pärast `client_name` deklaratsiooni:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    See `client_telemetry_topic` on MQTT-teema, kuhu seade valguse tasemeid avaldab.

1. Asenda faili lõpus oleva `while True:` tsükli sisu järgmisega:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    See kood pakendab valguse taseme JSON-dokumenti ja avaldab selle MQTT-brokerisse. Seejärel teeb kood pausi, et vähendada sõnumite saatmise sagedust.

1. Käivita kood samamoodi nagu ülesande eelmises osas. Kui kasutad virtuaalset IoT-seadet, veendu, et CounterFit rakendus töötaks ning valgusandur ja LED oleksid loodud õigetele viikudele.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Selle koodi leiad kaustast [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) või kaustast [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Saatsid edukalt oma seadmest telemeetria.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->