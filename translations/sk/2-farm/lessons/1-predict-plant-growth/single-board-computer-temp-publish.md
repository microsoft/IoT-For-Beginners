# Publikovanie teploty – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie zverejníte hodnoty teploty zistené zariadením Raspberry Pi alebo virtuálnym zariadením IoT prostredníctvom MQTT, aby sa neskôr dali použiť na výpočet GDD.

## Zverejnenie teploty

Po odčítaní teploty ju možno zverejniť prostredníctvom MQTT pre nejaký kód „servera“, ktorý načíta hodnoty a uloží ich na použitie pri výpočte GDD.

### Úloha – zverejnenie teploty

Napíšte program, ktorý bude zariadením zverejňovať údaje o teplote.

1. Otvorte `temperature-sensor` projekt aplikácie, ak ešte nie je otvorený

1. Zopakujte kroky, ktoré ste vykonali v lekcii 4 na pripojenie k MQTT a odosielanie telemetrie. Použijete ten istý verejný sprostredkovateľ Mosquitto.

    Postup je takýto:

    - Pridajte balík MQTT pip
    - Pridajte kód na pripojenie k sprostredkovateľovi MQTT
    - Pridajte kód na zverejnenie telemetrie

    > ⚠️ V prípade potreby si pozrite [pokyny na pripojenie k MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) a [pokyny na odosielanie telemetrie](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) z lekcie 4.

1. Uistite sa, že `client_name` zodpovedá názvu tohto projektu:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. V telemetrii namiesto hodnoty svetla odošlite hodnotu teploty odčítanú zo snímača DHT vo vlastnosti dokumentu JSON s názvom `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Hodnotu teploty netreba odčítavať veľmi často – v krátkom čase sa príliš nezmení, preto nastavte `time.sleep` na 10 minút:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funkcia `sleep` prijíma čas v sekundách, takže na jednoduchšie pochopenie sa hodnota odovzdáva ako výsledok výpočtu. Minúta má 60 s, takže 10 × (60 s za minútu) vám dá oneskorenie 10 minút.

1. Spustite kód rovnakým spôsobom ako kód z predchádzajúcej časti zadania. Ak používate virtuálne zariadenie IoT, uistite sa, že je spustená aplikácia CounterFit a že snímače vlhkosti a teploty boli vytvorené na správnych pinoch.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> Tento kód nájdete v priečinku [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) alebo v priečinku [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Úspešne ste zverejnili teplotu zo svojho zariadenia ako telemetriu.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->