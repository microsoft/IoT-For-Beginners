# Ovládejte noční světlo přes internet – virtuální hardware IoT a Raspberry Pi

V této části lekce se přihlásíte k odběru příkazů odesílaných z MQTT brokeru do zařízení Raspberry Pi nebo virtuálního zařízení IoT.

## Přihlášení k odběru příkazů

Dalším krokem je přihlásit se k odběru příkazů odesílaných z MQTT brokeru a reagovat na ně.

### Úkol

Přihlaste se k odběru příkazů.

1. Otevřete projekt nočního světla ve VS Code.

1. Pokud používáte virtuální zařízení IoT, ujistěte se, že terminál spouští virtuální prostředí. Pokud používáte Raspberry Pi, virtuální prostředí používat nebudete.

1. Přidejte následující kód za definice `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Téma `server_command_topic` je téma MQTT, ke kterému se zařízení přihlásí, aby přijímalo příkazy pro LED.

1. Přidejte následující kód těsně před hlavní smyčku, za řádek `mqtt_client.loop_start()` :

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

    Tento kód definuje funkci `handle_command`, která načte zprávu jako dokument JSON a vyhledá hodnotu `led_on` vlastnosti. Pokud je nastavena na `True` LED se zapne, jinak se vypne.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Spusťte kód stejným způsobem jako kód z předchozí části úkolu. Pokud používáte virtuální zařízení IoT, ujistěte se, že je spuštěná aplikace CounterFit a že byly na správných pinech vytvořeny světelný senzor a LED.

1. Upravte úroveň osvětlení detekovanou fyzickým nebo virtuálním zařízením. Přijímané zprávy a odesílané příkazy se budou zobrazovat v terminálu. LED se také bude zapínat a vypínat podle úrovně osvětlení.

> 💁 Tento kód najdete ve složce [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) nebo ve složce [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Úspěšně jste naprogramovali zařízení tak, aby reagovalo na příkazy z MQTT brokeru.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->