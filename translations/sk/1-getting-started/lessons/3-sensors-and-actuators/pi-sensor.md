# Vytvorte nočné svetlo – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi svetelný senzor.

## Hardvér

Senzor v tejto lekcii je **svetelný senzor** ktorý využíva [fotodiódu](https://wikipedia.org/wiki/Photodiode) na premenu svetla na elektrický signál. Ide o analógový senzor, ktorý odosiela celočíselnú hodnotu od 0 do 1 000 označujúcu relatívnu intenzitu svetla. Táto hodnota nezodpovedá žiadnej štandardnej mernej jednotke, ako je napríklad [lux](https://wikipedia.org/wiki/Lux).

Svetelný senzor je externý senzor Grove a treba ho pripojiť k doske Grove Base Hat na Raspberry Pi.

### Pripojenie svetelného senzora

Svetelný senzor Grove, ktorý sa používa na zisťovanie úrovne osvetlenia, treba pripojiť k Raspberry Pi.

#### Úloha – pripojenie svetelného senzora

Pripojte svetelný senzor

![Svetelný senzor Grove](../../../../../translated_images/sk/grove-light-sensor.b8127b7c434e632d.webp)

1. Jeden koniec kábla Grove zasuňte do konektora na module svetelného senzora. Kábel sa dá zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k analógovému konektoru označenému **A0** na doske Grove Base Hat pripojenej k Pi. Tento konektor je druhý sprava v rade konektorov vedľa pinov GPIO.

![Svetelný senzor Grove pripojený ku konektoru A0](../../../../../translated_images/sk/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Naprogramovanie svetelného senzora

Teraz môžete zariadenie naprogramovať pomocou svetelného senzora Grove.

### Úloha – naprogramovanie svetelného senzora

Naprogramujte zariadenie.

1. Zapnite Pi a počkajte, kým sa spustí

1. Otvorte projekt nočného svetla vo VS Code, ktorý ste vytvorili v predchádzajúcej časti tohto zadania. Môžete ho spustiť priamo na Pi alebo sa pripojiť pomocou rozšírenia Remote SSH.

1. Otvorte `app.py` súbor a odstráňte z neho všetok kód

1. Pridajte nasledujúci kód do `app.py` súboru, aby ste importovali potrebné knižnice:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Príkaz `import time` importuje `time` modul, ktorý sa použije neskôr v tomto zadaní.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Za vyššie uvedený kód pridajte nasledujúci kód a vytvorte inštanciu triedy, ktorá spravuje svetelný senzor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Riadok `light_sensor = GroveLightSensor(0)` vytvorí inštanciu triedy `GroveLightSensor` a pripojí ju k pinu **A0** – analógovému pinu Grove, ku ktorému je pripojený svetelný senzor.

1. Za vyššie uvedený kód pridajte nekonečnú slučku, ktorá bude zisťovať hodnotu svetelného senzora a vypisovať ju do konzoly:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Tento kód načíta aktuálnu úroveň osvetlenia na stupnici od 0 do 1 023 pomocou vlastnosti `light` triedy `GroveLightSensor` . Táto vlastnosť načíta analógovú hodnotu z pinu. Následne sa táto hodnota vypíše do konzoly.

1. Na koniec príkazu `loop` pridajte krátke pozastavenie na jednu sekundu, pretože úroveň osvetlenia netreba kontrolovať neustále. Pozastavenie znižuje spotrebu energie zariadenia.

    ```python
    time.sleep(1)
    ```

1. V termináli VS Code spustite svoju aplikáciu Python týmto príkazom:

    ```sh
    python3 app.py
    ```

    Hodnoty osvetlenia sa budú vypisovať do konzoly. Zakryte a odkryte svetelný senzor a hodnoty sa zmenia:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Tento kód nájdete v priečinku [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Úspešne ste pridali senzor do programu nočného svetla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->