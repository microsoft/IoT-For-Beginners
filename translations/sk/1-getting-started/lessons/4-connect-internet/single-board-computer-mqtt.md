# Ovládajte nočné svetlo cez internet – virtuálny hardvér IoT a Raspberry Pi

Zariadenie IoT treba naprogramovať tak, aby komunikovalo so serverom *test.mosquitto.org* pomocou MQTT na odosielanie telemetrických hodnôt s údajmi zo svetelného senzora a prijímanie príkazov na ovládanie LED diódy.

V tejto časti lekcie pripojíte Raspberry Pi alebo virtuálne zariadenie IoT k sprostredkovateľovi MQTT.

## Inštalácia balíka klienta MQTT

Ak chcete komunikovať so sprostredkovateľom MQTT, musíte nainštalovať knižnicu MQTT ako balík pip buď do svojho Pi, alebo do virtuálneho prostredia, ak používate virtuálne zariadenie.

### Úloha

Nainštalujte balík pip

1. Otvorte projekt nočného svetla vo VS Code.

1. Ak používate virtuálne zariadenie IoT, uistite sa, že terminál používa virtuálne prostredie. Ak používate Raspberry Pi, virtuálne prostredie používať nebudete.

1. Spustite nasledujúci príkaz na inštaláciu balíka MQTT pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Naprogramujte zariadenie

Zariadenie je pripravené na programovanie.

### Úloha

Napíšte kód zariadenia.

1. Pridajte nasledujúci import na začiatok súboru `app.py` súboru:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Knižnica `paho.mqtt.client` umožňuje vašej aplikácii komunikovať cez MQTT.

1. Pridajte nasledujúci kód za definície svetelného senzora a LED diódy:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Nahraďte `<ID>` jedinečným ID, ktoré sa použije ako názov klienta tohto zariadenia a neskôr aj pre témy, do ktorých toto zariadenie publikuje a odoberá ich. Sprostredkovateľ *test.mosquitto.org* je verejný a používa ho veľa ľudí vrátane ďalších študentov, ktorí pracujú na tomto zadaní. Jedinečný názov klienta MQTT a názvy tém zabezpečia, že váš kód nebude kolidovať s kódom nikoho iného. Toto ID budete potrebovať aj pri vytváraní kódu servera v neskoršej časti tohto zadania.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Pridajte pod tento nový kód nasledujúci kód, ktorý vytvorí objekt klienta MQTT a pripojí sa k sprostredkovateľovi MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Tento kód vytvorí objekt klienta pomocou rozhrania API spätných volaní verzie 2 knižnice Paho, pričom parameter `client_id` je nastavený na váš jedinečný názov klienta. Pripojí sa k verejnému sprostredkovateľovi MQTT a spustí spracovateľskú slučku, ktorá beží vo vlákne na pozadí a počúva správy vo všetkých odoberaných témach. Paho 2 vyžaduje Python 3.7 alebo novší; použite aktuálne podporovanú verziu Pythonu.

1. Spustite kód rovnako ako kód z predchádzajúcej časti zadania. Ak používate virtuálne zariadenie IoT, uistite sa, že aplikácia CounterFit je spustená a svetelný senzor aj LED dióda sú vytvorené na správnych pinoch.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Tento kód nájdete v priečinku [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) alebo v priečinku [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Úspešne ste pripojili svoje zariadenie k sprostredkovateľovi MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->