# Ovládajte svoje nočné svetlo cez internet – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie sa prihlásite na odber príkazov odosielaných sprostredkovateľom MQTT do zariadenia Raspberry Pi alebo virtuálneho zariadenia IoT.

## Prihlásenie na odber príkazov

Ďalším krokom je prihlásiť sa na odber príkazov odosielaných sprostredkovateľom MQTT a reagovať na ne.

### Úloha

Prihláste sa na odber príkazov.

1. Otvorte projekt nočného svetla vo VS Code.

1. Ak používate virtuálne zariadenie IoT, skontrolujte, či je v termináli spustené virtuálne prostredie. Ak používate Raspberry Pi, virtuálne prostredie používať nebudete.

1. Pridajte nasledujúci kód za definície `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Téma `server_command_topic` je téma MQTT, na ktorej bude zariadenie počúvať príkazy na ovládanie LED.

1. Pridajte nasledujúci kód tesne nad hlavný cyklus, za riadok `mqtt_client.loop_start()` :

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

    Tento kód definuje funkciu `handle_command`, ktorá načíta správu ako dokument JSON a vyhľadá hodnotu vlastnosti `led_on` . Ak je nastavená na hodnotu `True` , LED sa zapne, inak sa vypne.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Spustite kód rovnakým spôsobom ako kód z predchádzajúcej časti zadania. Ak používate virtuálne zariadenie IoT, uistite sa, že je spustená aplikácia CounterFit a že svetelný senzor a LED sú vytvorené na správnych pinoch.

1. Upravte úroveň osvetlenia zaznamenávanú fyzickým alebo virtuálnym zariadením. Prijímané správy a odosielané príkazy sa budú zobrazovať v termináli. LED sa tiež bude zapínať a vypínať podľa úrovne osvetlenia.

> Tento kód nájdete v priečinku [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) alebo v priečinku [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Úspešne ste naprogramovali svoje zariadenie tak, aby reagovalo na príkazy zo sprostredkovateľa MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->