# Meranie vlhkosti pôdy – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT kapacitný snímač vlhkosti pôdy a budete z neho čítať hodnoty.

## Virtuálny hardvér

Virtuálne zariadenie IoT bude používať simulovaný kapacitný snímač vlhkosti pôdy Grove. Vďaka tomu bude toto laboratórne cvičenie rovnaké ako pri použití zariadenia Raspberry Pi s fyzickým kapacitným snímačom vlhkosti pôdy Grove.

Vo fyzickom zariadení IoT by snímač vlhkosti pôdy bol kapacitným snímačom, ktorý meria vlhkosť pôdy zisťovaním jej kapacity, čo je vlastnosť, ktorá sa mení spolu so zmenou vlhkosti pôdy. So zvyšujúcou sa vlhkosťou pôdy napätie klesá.

Ide o analógový snímač, ktorý na hlásenie hodnôt v rozsahu 1 – 1 023 používa simulovaný 10-bitový ADC.

### Pridanie snímača vlhkosti pôdy do CounterFit

Ak chcete použiť virtuálny snímač vlhkosti pôdy, musíte ho pridať do aplikácie CounterFit

#### Úloha – pridanie snímača vlhkosti pôdy do CounterFit

Pridajte snímač vlhkosti pôdy do aplikácie CounterFit.

1. Vytvorte v počítači novú aplikáciu Python v priečinku s názvom `soil-moisture-sensor` s jediným súborom s názvom `app.py` a virtuálnym prostredím Python a pridajte balíky pip pre CounterFit.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie a nastavenie projektu CounterFit Python v lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Skontrolujte, či je webová aplikácia CounterFit spustená

1. Vytvorte snímač vlhkosti pôdy:

    1. V poli *Vytvoriť snímač* na table *Snímače* rozbaľte pole *Typ snímača* a vyberte *Vlhkosť pôdy*.

    1. Ponechajte *Jednotky* nastavené na *NoUnits*

    1. Skontrolujte, či je *Pin* nastavený na *0*

    1. Vyberte tlačidlo **Pridať** a vytvorte tak snímač *Vlhkosť pôdy* na kolíku 0

    ![Nastavenia snímača vlhkosti pôdy](../../../../../translated_images/sk/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Snímač vlhkosti pôdy sa vytvorí a zobrazí v zozname snímačov.

    ![Vytvorený snímač vlhkosti pôdy](../../../../../translated_images/sk/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programovanie aplikácie snímača vlhkosti pôdy

Aplikáciu snímača vlhkosti pôdy teraz môžete naprogramovať pomocou snímačov CounterFit.

### Úloha – naprogramovanie aplikácie snímača vlhkosti pôdy

Naprogramujte aplikáciu snímača vlhkosti pôdy.

1. Skontrolujte, či je aplikácia `soil-moisture-sensor` otvorená vo VS Code

1. Otvorte súbor `app.py` súbor

1. Pridajte na začiatok nasledujúci kód `app.py` na pripojenie aplikácie k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pridajte nasledujúci kód do súboru `app.py` na importovanie niektorých potrebných knižníc:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Príkaz `import time` naimportuje modul `time` ktorý sa použije neskôr v tomto zadaní.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Pridajte pod tento kód nasledujúci kód, aby ste vytvorili inštanciu triedy `ADC` triedy:

    ```python
    adc = ADC()
    ```

1. Pridajte nekonečnú slučku, ktorá bude čítať údaje z tohto ADC na kolíku 0 a zapisovať výsledok do konzoly. Medzi jednotlivými čítaniami môže slučka počkať 10 sekúnd.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. V aplikácii CounterFit zmeňte hodnotu snímača vlhkosti pôdy, ktorú bude aplikácia čítať. Môžete to urobiť jedným z dvoch spôsobov:

    * Zadajte číslo do poľa *Hodnota* pre snímač vlhkosti pôdy a potom vyberte tlačidlo **Nastaviť** Zadané číslo bude hodnota vrátená snímačom.

    * Začiarknite políčko *Náhodné* a zadajte hodnotu *Min* a *Max* potom vyberte tlačidlo **Nastaviť** Pri každom načítaní hodnoty snímač vráti náhodné číslo v rozsahu od *Min* do *Max*.

1. Spustite aplikáciu Python. Merania vlhkosti pôdy sa budú zobrazovať v konzole. Zmeňte nastavenie *Hodnota* alebo *Náhodné* a sledujte, ako sa hodnota mení.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Tento kód nájdete v priečinku [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program snímača vlhkosti pôdy funguje správne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->