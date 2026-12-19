# Juhi oma öölampi Interneti kaudu – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetunni osas tellid MQTT-vahendajalt Raspberry Pi-le või virtuaalsele IoT-seadmele saadetavaid käske.

## Telli käske

Järgmise sammuna tuleb tellida MQTT-vahendajalt saadetavad käsud ja neile reageerida.

### Ülesanne

Telli käske.

1. Ava öölambi projekt VS Code'is.

1. Kui kasutad virtuaalset IoT-seadet, veendu, et terminalis töötab virtuaalkeskkond. Kui kasutad Raspberry Pi-d, siis virtuaalkeskkonda ei kasutata.

1. Lisa järgmine kood pärast järgmiste definitsioonide lisamist `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Teema `server_command_topic` on MQTT teema, mille seadmelt tellitakse LED-i käskude vastuvõtmiseks.

1. Lisa järgmine kood vahetult enne põhitsüklit, pärast järgmist `mqtt_client.loop_start()` rida:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    See kood määratleb funktsiooni `handle_command`, mis loeb sõnumi JSON-dokumendina ja otsib välja atribuudi `led_on` väärtuse. Kui selle väärtuseks on `True` lülitatakse LED sisse, vastasel juhul lülitatakse see välja.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Käivita kood samamoodi nagu ülesande eelmises osas. Kui kasutad virtuaalset IoT-seadet, veendu, et CounterFiti rakendus töötab ning valgusandur ja LED on loodud õigetele viikudele.

1. Muuda füüsilise või virtuaalse seadme tuvastatavaid valgustasemeid. Vastuvõetud sõnumid ja saadetud käsud kuvatakse terminalis. LED lülitatakse valgustaseme järgi sisse ja välja.

> 💁 Selle koodi leiad kaustast [käsukood/virtuaalse seadme](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) või kaustast [käsukood/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Oled edukalt programmeerinud oma seadme reageerima MQTT-vahendajalt saadetavatele käskudele.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->