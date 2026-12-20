# Ovládanie relé – virtuálny hardvér IoT

V tejto časti lekcie pridáte k svojmu virtuálnemu zariadeniu IoT relé a okrem toho aj snímač vlhkosti pôdy. Relé budete ovládať podľa úrovne vlhkosti pôdy.

## Virtuálny hardvér

Virtuálne zariadenie IoT bude používať simulované relé Grove. Vďaka tomu bude toto cvičenie rovnaké ako pri použití Raspberry Pi s fyzickým relé Grove.

Vo fyzickom zariadení IoT by relé bolo normálne rozpojené relé (čo znamená, že výstupný obvod je otvorený alebo odpojený, keď do relé nie je vyslaný žiadny signál). Takéto relé zvládne výstupné obvody s napätím do 250 V a prúdom 10 A.

### Pridanie relé do CounterFit

Ak chcete použiť virtuálne relé, musíte ho pridať do aplikácie CounterFit

#### Úloha

Pridajte relé do aplikácie CounterFit.

1. Otvorte `soil-moisture-sensor` projekt z predchádzajúcej lekcie vo VS Code, ak ešte nie je otvorený. Budete doň pridávať.

1. Skontrolujte, či je webová aplikácia CounterFit spustená

1. Vytvorte relé:

    1. V poli *Vytvoriť akčný člen* v *paneli* rozbaľte *Typ akčného člena* a vyberte *Relé*.

    1. Nastavte *Pin* na *5*

    1. Kliknite na tlačidlo **Pridať** a vytvorte relé na pine 5

    ![Nastavenia relé](../../../../../translated_images/sk/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Relé sa vytvorí a zobrazí v zozname akčných členov.

    ![Vytvorené relé](../../../../../translated_images/sk/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programovanie relé

Aplikáciu snímača vlhkosti pôdy teraz môžete naprogramovať tak, aby používala virtuálne relé.

### Úloha

Naprogramujte virtuálne zariadenie.

1. Otvorte `soil-moisture-sensor` projekt z predchádzajúcej lekcie vo VS Code, ak ešte nie je otvorený. Budete doň pridávať.

1. Pridajte nasledujúci kód do súboru `app.py` pod existujúce importy:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Tento príkaz importuje `GroveRelay` z knižníc Grove Python shim na komunikáciu s virtuálnym relé Grove.

1. Pridajte nasledujúci kód pod deklaráciu triedy `ADC` na vytvorenie `GroveRelay` inštancie:

    ```python
    relay = GroveRelay(5)
    ```

    Týmto sa vytvorí relé pomocou pinu **5**, pinu, ku ktorému ste pripojili relé.

1. Ak chcete otestovať, či relé funguje, pridajte nasledujúci kód do `while True:` cyklu:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kód zapne relé, počká 0,5 sekundy a potom ho vypne.

1. Spustite aplikáciu Python. Relé sa bude zapínať a vypínať každých 10 sekúnd, pričom medzi zapnutím a vypnutím bude polsekundová prestávka. V aplikácii CounterFit uvidíte, ako sa virtuálne relé pri zapnutí a vypnutí zatvára a otvára.

    ![Zapínanie a vypínanie virtuálneho relé](../../../../../images/virtual-relay-turn-on-off.gif)

## Ovládanie relé podľa vlhkosti pôdy

Teraz, keď relé funguje, možno ho ovládať na základe údajov o vlhkosti pôdy.

### Úloha

Ovládajte relé.

1. Odstráňte 3 riadky kódu, ktoré ste pridali na otestovanie relé. Nahraďte ich nasledujúcim kódom:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Tento kód kontroluje úroveň vlhkosti pôdy zo snímača vlhkosti pôdy. Ak je vyššia ako 450, zapne relé; ak klesne pod 450, vypne ho.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Spustite aplikáciu Python. Uvidíte, že sa relé zapína alebo vypína podľa úrovne vlhkosti pôdy. Zmeňte *Hodnotu* alebo nastavenie *Náhodne* snímača vlhkosti pôdy a sledujte, ako sa mení hodnota.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód nájdete v priečinku [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Váš program na ovládanie relé pomocou virtuálneho snímača vlhkosti pôdy úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->