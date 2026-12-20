# Meranie teploty – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT snímač teploty.

## Virtuálny hardvér

Virtuálne zariadenie IoT bude používať simulovaný snímač vlhkosti a teploty Grove Digital. Vďaka tomu bude toto laboratórne cvičenie rovnaké ako pri použití Raspberry Pi s fyzickým snímačom Grove DHT11.

Snímač kombinuje **snímač teploty** so **snímačom vlhkosti**, ale v tomto cvičení vás zaujíma iba jeho súčasť na meranie teploty. Vo fyzickom zariadení IoT by snímač teploty tvoril [termistor](https://wikipedia.org/wiki/Thermistor) ktorý meria teplotu zaznamenávaním zmeny odporu pri zmene teploty. Snímače teploty sú zvyčajne digitálne snímače, ktoré interne prevádzajú nameraný odpor na teplotu v stupňoch Celzia (alebo Kelvina či Fahrenheita).

### Pridanie snímačov do CounterFit

Ak chcete používať virtuálny snímač vlhkosti a teploty, musíte do aplikácie CounterFit pridať oba snímače

#### Úloha – pridanie snímačov do CounterFit

Pridajte snímače vlhkosti a teploty do aplikácie CounterFit.

1. Vytvorte v počítači novú aplikáciu Python v priečinku s názvom `temperature-sensor` s jediným súborom s názvom `app.py` a virtuálnym prostredím Pythonu a pridajte balíky CounterFit pip.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie a nastavenie projektu CounterFit Python v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainštalujte ďalší balík Pip, ktorým pridáte shim CounterFit pre snímač DHT11. Inštaláciu spustite v termináli s aktivovaným virtuálnym prostredím.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Skontrolujte, či je webová aplikácia CounterFit spustená

1. Vytvorte snímač vlhkosti:

    1. V poli *Create sensor* na paneli *Sensors* rozbaľte pole *Sensor type* a vyberte možnosť *Humidity*.

    1. Ponechajte nastavenie *Units* na hodnote *Percentage*

    1. Skontrolujte, či je *Pin* nastavený na hodnotu *5*

    1. Vyberte tlačidlo **Add** a vytvorte snímač vlhkosti na pine 5

    ![Nastavenia snímača vlhkosti](../../../../../translated_images/sk/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Snímač vlhkosti sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorený snímač vlhkosti](../../../../../translated_images/sk/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Vytvorte snímač teploty:

    1. V poli *Create sensor* na paneli *Sensors* rozbaľte pole *Sensor type* a vyberte možnosť *Temperature*.

    1. Ponechajte nastavenie *Units* na hodnote *Celsius*

    1. Skontrolujte, či je *Pin* nastavený na hodnotu *6*

    1. Vyberte tlačidlo **Add** a vytvorte snímač teploty na pine 6

    ![Nastavenia snímača teploty](../../../../../translated_images/sk/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Snímač teploty sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorený snímač teploty](../../../../../translated_images/sk/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Napíšte program pre aplikáciu snímača teploty

Teraz môžete aplikáciu snímača teploty naprogramovať pomocou snímačov CounterFit.

### Úloha – naprogramovanie aplikácie snímača teploty

Naprogramujte aplikáciu snímača teploty.

1. Uistite sa, že je aplikácia `temperature-sensor` otvorená vo VS Code

1. Otvorte súbor `app.py` file

1. Na začiatok súboru `app.py` pridajte nasledujúci kód, ktorý pripojí aplikáciu k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Do súboru `app.py` pridajte nasledujúci kód, ktorý importuje požadované knižnice:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Príkaz `from seeed_dht import DHT` importuje `DHT` triedu snímača, ktorá umožňuje pracovať s virtuálnym snímačom teploty Grove pomocou shimu z modulu `counterfit_shims_seeed_python_dht` .

1. Za kód uvedený vyššie pridajte nasledujúci kód, ktorý vytvorí inštanciu triedy spravujúcej virtuálny snímač vlhkosti a teploty:

    ```python
    sensor = DHT("11", 5)
    ```

    Týmto sa deklaruje inštancia triedy `DHT` ktorá spravuje virtuálny snímač **D**igital **H**umidity and **T**emperature. Prvý parameter určuje, že použitý snímač je virtuálny snímač *DHT11* . Druhý parameter určuje, že snímač je pripojený k portu `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Za kód uvedený vyššie pridajte nekonečnú slučku, ktorá bude zisťovať hodnotu zo snímača teploty a vypisovať ju do konzoly:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Volanie `sensor.read()` vracia n-ticu s hodnotami vlhkosti a teploty. Potrebujete iba hodnotu teploty, preto hodnotu vlhkosti ignorujte. Potom sa hodnota teploty vypíše do konzoly.

1. Na koniec príkazu `loop` pridajte krátke desaťsekundové pozastavenie, pretože teplotu netreba kontrolovať nepretržite. Pozastavenie znižuje spotrebu energie zariadenia.

    ```python
    time.sleep(10)
    ```

1. Spustením nasledujúceho príkazu v termináli VS Code s aktivovaným virtuálnym prostredím spustite aplikáciu Python:

    ```sh
    python app.py
    ```

1. V aplikácii CounterFit zmeňte hodnotu snímača teploty, ktorú bude aplikácia načítavať. Môžete to urobiť jedným z dvoch spôsobov:

    * Zadajte číslo do poľa *Value* pri snímači teploty a potom vyberte tlačidlo **Set** . Zadané číslo bude hodnota vrátená snímačom.

    * Začiarknite políčko *Random* a zadajte hodnoty *Min* a *Max* , potom vyberte tlačidlo **Set** . Pri každom načítaní hodnoty zo snímača sa načíta náhodné číslo z rozsahu medzi hodnotami *Min* a *Max*.

    V konzole by sa mali zobrazovať nastavené hodnoty. Zmeňte nastavenia *Value* alebo *Random* a sledujte, ako sa hodnota mení.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Tento kód nájdete v priečinku [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Program snímača teploty úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->