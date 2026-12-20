# Vytvorenie nočného svetla – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT svetelný senzor.

## Virtuálny hardvér

Nočné svetlo potrebuje jeden senzor, ktorý vytvoríte v aplikácii CounterFit.

Senzor je **svetelný senzor**. Vo fyzickom zariadení IoT by išlo o [fotodiódu](https://wikipedia.org/wiki/Photodiode) ktorá premieňa svetlo na elektrický signál. Svetelné senzory sú analógové senzory, ktoré odosielajú celočíselnú hodnotu označujúcu relatívne množstvo svetla, ktorá sa nevzťahuje na žiadnu štandardnú mernú jednotku, napríklad [lux](https://wikipedia.org/wiki/Lux).

### Pridanie senzorov do CounterFit

Ak chcete používať virtuálny svetelný senzor, musíte ho pridať do aplikácie CounterFit

#### Úloha – pridanie senzorov do CounterFit

Pridajte svetelný senzor do aplikácie CounterFit.

1. Uistite sa, že webová aplikácia CounterFit je spustená z predchádzajúcej časti tohto zadania. Ak nie, spustite ju.

1. Vytvorte svetelný senzor:

    1. V *poli Vytvoriť senzor* na table *Senzory* rozbaľte pole *Typ senzora* a vyberte možnosť *Svetlo*.

    1. Ponechajte *Jednotky* nastavené na *Bez jednotiek*

    1. Uistite sa, že *Kolík* je nastavený na *0*

    1. Vyberte tlačidlo **Pridať** na vytvorenie svetelného senzora na pine 0

    ![Nastavenia svetelného senzora](../../../../../translated_images/sk/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Svetelný senzor sa vytvorí a zobrazí v zozname senzorov.

    ![Vytvorený svetelný senzor](../../../../../translated_images/sk/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programovanie svetelného senzora

Zariadenie je teraz možné naprogramovať tak, aby používalo zabudovaný svetelný senzor.

### Úloha – naprogramovanie svetelného senzora

Naprogramujte zariadenie.

1. Otvorte vo VS Code projekt nočného svetla, ktorý ste vytvorili v predchádzajúcej časti tohto zadania. V prípade potreby zastavte a znova vytvorte terminál, aby ste sa uistili, že používa virtuálne prostredie.

1. Otvorte `app.py` súbor

1. Pridajte nasledujúci kód na začiatok `app.py` súboru spolu so zvyšnými `import` príkazmi na importovanie potrebných knižníc:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Príkaz `import time` importuje modul Pythonu `time` ktorý sa použije neskôr v tomto zadaní.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Pridajte na koniec súboru nasledujúci kód, ktorý vytvorí inštancie tried spravujúcich svetelný senzor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Riadok `light_sensor = GroveLightSensor(0)` vytvára inštanciu triedy `GroveLightSensor` pripájajúcej sa ku kolíku **0** – kolíku CounterFit Grove, ku ktorému je pripojený svetelný senzor.

1. Za uvedený kód pridajte nekonečnú slučku, ktorá bude načítavať hodnotu svetelného senzora a vypisovať ju do konzoly:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Týmto sa načíta aktuálna úroveň svetla pomocou vlastnosti `light` triedy `GroveLightSensor` Táto vlastnosť načíta analógovú hodnotu z kolíka. Táto hodnota sa potom vypíše do konzoly.

1. Na koniec `while` slučky pridajte krátke oneskorenie jednej sekundy, pretože úroveň osvetlenia netreba kontrolovať nepretržite. Pozastavenie znižuje spotrebu energie zariadenia.

    ```python
    time.sleep(1)
    ```

1. V termináli VS Code spustite nasledujúci príkaz, aby ste spustili aplikáciu Python:

    ```sh
    python3 app.py
    ```

    Hodnoty svetla sa vypíšu do konzoly. Spočiatku bude táto hodnota 0.

1. V aplikácii CounterFit zmeňte hodnotu svetelného senzora, ktorú bude aplikácia načítavať. Môžete to urobiť jedným z dvoch spôsobov:

    * Zadajte číslo do poľa *Hodnota* svetelného senzora a potom vyberte tlačidlo **Nastaviť** Zadané číslo bude hodnota vrátená senzorom.

    * Začiarknite políčko *Náhodne* a zadajte hodnotu *Min* a *Max* potom vyberte tlačidlo **Nastaviť** Pri každom načítaní hodnoty senzor načíta náhodné číslo v rozsahu od *Min* do *Max*.

    Hodnoty, ktoré nastavíte, sa vypíšu do konzoly. Zmeňte nastavenia *Hodnota* alebo *Náhodne* aby sa hodnota menila.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Tento kód nájdete v priečinku [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program nočného svetla bol úspešný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->