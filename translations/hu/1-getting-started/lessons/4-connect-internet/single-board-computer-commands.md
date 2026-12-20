# Az éjjeli fény vezérlése az interneten keresztül – Virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében feliratkozik az MQTT-közvetítőtől a Raspberry Pi-re vagy a virtuális IoT-eszközére küldött parancsokra.

## Feliratkozás parancsokra

A következő lépés az MQTT-közvetítőtől küldött parancsokra való feliratkozás és az azokra adott válasz.

### Feladat

Iratkozzon fel a parancsokra.

1. Nyissa meg az éjjeli fény projektjét a VS Code-ban.

1. Ha virtuális IoT-eszközt használ, győződjön meg arról, hogy a terminálban fut a virtuális környezet. Raspberry Pi használatakor nem kell virtuális környezetet használnia.

1. Adja hozzá a következő kódot a következők definíciói után `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    A(z) `server_command_topic` az az MQTT-téma, amelyre az eszköz feliratkozik a LED-parancsok fogadásához.

1. Adja hozzá a következő kódot közvetlenül a fő ciklus elé, a `mqtt_client.loop_start()` sor után:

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

    Ez a kód definiál egy függvényt, `handle_command`, amely JSON-dokumentumként olvassa be az üzenetet, és megkeresi a(z) `led_on` tulajdonság értékét. Ha az értéke `True` a LED bekapcsol, különben kikapcsol.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Futtassa a kódot ugyanúgy, ahogy a feladat előző részében futtatta. Ha virtuális IoT-eszközt használ, győződjön meg arról, hogy a CounterFit alkalmazás fut, és a fényérzékelő, valamint a LED a megfelelő pineken lett létrehozva.

1. Módosítsa a fizikai vagy virtuális eszköz által érzékelt fényszinteket. A fogadott üzenetek és az elküldött parancsok megjelennek a terminálban. A LED a fényszinttől függően be- és kikapcsol.

> 💁 Ezt a kódot a(z) [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) mappában vagy a(z) [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) mappában találja.

😀 Sikeresen megírta az eszköz kódját, hogy az válaszoljon az MQTT-közvetítőtől érkező parancsokra.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->