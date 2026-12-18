# Juhi oma öölampi Interneti kaudu – virtuaalne IoT-riistvara ja Raspberry Pi

IoT-seade tuleb programmeerida suhtlema teenusega *test.mosquitto.org* kasutades MQTT-d, et saata telemeetria väärtusi koos valgusanduri näiduga ning võtta vastu LED-i juhtimise käske.

Selles õppetunni osas ühendad oma Raspberry Pi või virtuaalse IoT-seadme MQTT-maakleriga.

## Paigalda MQTT-kliendi pakett

MQTT-maakleriga suhtlemiseks tuleb paigaldada MQTT teegi pip-pakett kas oma Pi-le või virtuaalkeskkonda, kui kasutad virtuaalseadet.

### Ülesanne

Paigalda pip-pakett

1. Ava VS Code’is öölambi projekt.

1. Kui kasutad virtuaalset IoT-seadet, veendu, et terminalis töötab virtuaalkeskkond. Kui kasutad Raspberry Pi-d, siis virtuaalkeskkonda ei kasutata.

1. Käivita MQTT pip-paketi paigaldamiseks järgmine käsk:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Seadme programmeerimine

Seade on programmeerimiseks valmis.

### Ülesanne

Kirjuta seadme kood.

1. Lisa järgmine import-lause faili `app.py` algusesse:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Teek `paho.mqtt.client` võimaldab sinu rakendusel MQTT kaudu suhelda.

1. Lisa järgmine kood pärast valgusanduri ja LED-i definitsioone:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Asenda `<ID>` unikaalse ID-ga, mida kasutatakse selle seadmekliendi nimena ning hiljem ka teemades, mida see seade avaldab ja mille tellimusi ta esitab. *test.mosquitto.org* maakler on avalik ja seda kasutavad paljud inimesed, sealhulgas teised õpilased, kes seda ülesannet lahendavad. Kordumatu MQTT-kliendi nimi ja teemade nimed tagavad, et sinu kood ei lähe kellegi teise omaga vastuollu. Seda ID-d läheb vaja ka serverikoodi loomisel selle ülesande hilisemas osas.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Lisa selle uue koodi alla järgmine kood, et luua MQTT-kliendi objekt ja ühendada see MQTT-maakleriga:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    See kood loob kliendiobjekti, kasutades Paho versiooni 2 tagasihelistamise API-t, kus `client_id` on määratud sinu kordumatu kliendinimi. See loob ühenduse avaliku MQTT-maakleriga ja käivitab taustalõimes töötava töötlussilmuse, mis kuulab tellitud teemadel saabuvaid sõnumeid. Paho 2 vajab Python 3.7 või uuemat versiooni; kasuta praegu toetatud Pythoni versiooni.

1. Käivita kood samamoodi, nagu käivitasid koodi ülesande eelmises osas. Kui kasutad virtuaalset IoT-seadet, veendu, et CounterFit rakendus töötab ning valgusandur ja LED on loodud õigetele viikudele.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Selle koodi leiad kaustast [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) või kaustast [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) kaustast.

😀 Ühendasid seadme edukalt MQTT-maakleriga.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->