# Upravljajte nočno lučko prek interneta – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije se boste naročili na ukaze, poslane iz posrednika MQTT v vaš Raspberry Pi ali navidezno napravo IoT.

## Naročanje na ukaze

Naslednji korak je, da se naročite na ukaze, poslane iz posrednika MQTT, in se nanje odzovete.

### Naloga

Naročite se na ukaze.

1. Odprite projekt nočne lučke v VS Code.

1. Če uporabljate navidezno napravo IoT, se prepričajte, da terminal izvaja navidezno okolje. Če uporabljate Raspberry Pi, navideznega okolja ne boste uporabljali.

1. Dodajte naslednjo kodo za definicijami `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Tema `server_command_topic` je tema MQTT, na katero se naprava naroči, da prejema ukaze za LED.

1. Dodajte naslednjo kodo tik nad glavno zanko, za `mqtt_client.loop_start()` vrstico:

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

    Ta koda določa funkcijo, `handle_command`, ki prebere sporočilo kot dokument JSON in poišče vrednost lastnosti `led_on` lastnosti. Če je nastavljena na `True` se LED prižge, sicer pa ugasne.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Zaženite kodo na enak način kot kodo iz prejšnjega dela naloge. Če uporabljate navidezno napravo IoT, se prepričajte, da se izvaja aplikacija CounterFit in da sta svetlobni senzor in LED ustvarjena na pravilnih nožicah.

1. Spreminjajte ravni svetlobe, ki jih zazna vaša fizična ali navidezna naprava. Prejeta sporočila in poslani ukazi bodo izpisani v terminalu. LED se bo tudi prižigala in ugašala glede na raven svetlobe.

> 💁 To kodo najdete v mapi [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ali v mapi [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Uspešno ste sprogramirali napravo, da se odziva na ukaze iz posrednika MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->