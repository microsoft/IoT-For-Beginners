# Ovládajte svoje nočné svetlo cez internet – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie odošlete telemetriu s úrovňami osvetlenia z Raspberry Pi alebo virtuálneho zariadenia IoT do brokera MQTT.

## Publikovanie telemetrie

Ďalším krokom je vytvoriť dokument JSON s telemetriou a odoslať ho do brokera MQTT.

### Úloha

Publikujte telemetriu do brokera MQTT.

1. Otvorte projekt nočného svetla vo VS Code.

1. Ak používate virtuálne zariadenie IoT, uistite sa, že terminál používa virtuálne prostredie. Ak používate Raspberry Pi, virtuálne prostredie používať nebudete.

1. Na začiatok súboru `app.py` pridajte:

    ```python
    import json
    ```

    Knižnica `json` sa používa na zakódovanie telemetrie ako dokumentu JSON.

1. Pridajte nasledujúci kód za `client_name` deklaráciu:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Téma `client_telemetry_topic` je téma MQTT, do ktorej bude zariadenie publikovať úrovne osvetlenia.

1. Nahraďte obsah `while True:` slučky na konci súboru nasledujúcim kódom:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Tento kód zabalí úroveň osvetlenia do dokumentu JSON a publikuje ho do brokera MQTT. Potom počká, aby sa znížila frekvencia odosielania správ.

1. Spustite kód rovnakým spôsobom ako kód z predchádzajúcej časti zadania. Ak používate virtuálne zariadenie IoT, uistite sa, že aplikácia CounterFit je spustená a snímač svetla aj LED dióda sú vytvorené na správnych pinoch.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Tento kód nájdete v [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) priečinku alebo v [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) priečinku.

😀 Úspešne ste odoslali telemetriu zo svojho zariadenia.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->