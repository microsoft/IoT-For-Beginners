# Ovládanie relé – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi okrem snímača vlhkosti pôdy aj relé a budete ho ovládať podľa úrovne vlhkosti pôdy.

## Hardvér

Raspberry Pi potrebuje relé.

Relé, ktoré použijete, je [relé Grove](https://www.seeedstudio.com/Grove-Relay.html), normálne otvorené relé (čo znamená, že výstupný obvod je otvorený alebo odpojený, keď do relé neprichádza žiadny signál) a zvládne výstupné obvody až do 250 V a 10 A.

Ide o digitálny akčný člen, preto sa pripája k digitálnemu kolíku na doske Grove Base Hat.

### Pripojenie relé

Relé Grove možno pripojiť k Raspberry Pi.

#### Úloha

Pripojte relé.

![Relé Grove](../../../../../translated_images/sk/grove-relay.d426958ca210fbd0.webp)

1. Zasuňte jeden koniec kábla Grove do konektora na relé. Dá sa zasunúť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k digitálnemu konektoru označenému **D5** na doske Grove Base Hat pripojenej k Pi. Tento konektor je druhý zľava v rade konektorov vedľa kolíkov GPIO. Snímač vlhkosti pôdy nechajte pripojený ku konektoru **A0** .

![Relé Grove pripojené ku konektoru D5 a snímač vlhkosti pôdy pripojený ku konektoru A0](../../../../../translated_images/sk/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Zasuňte snímač vlhkosti pôdy do pôdy, ak ste to neurobili už v predchádzajúcej lekcii.

## Programovanie relé

Raspberry Pi možno teraz naprogramovať tak, aby používalo pripojené relé.

### Úloha

Naprogramujte zariadenie.

1. Zapnite Pi a počkajte, kým sa spustí

1. Otvorte `soil-moisture-sensor` projekt z predchádzajúcej lekcie vo VS Code, ak ešte nie je otvorený. Budete doň pridávať kód.

1. Pridajte nasledujúci kód do `app.py` súboru pod existujúce importy:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Tento príkaz importuje `GroveRelay` z knižníc Grove pre Python, aby bolo možné pracovať s relé Grove.

1. Pridajte nasledujúci kód pod deklaráciu triedy `ADC` na vytvorenie inštancie `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Týmto sa vytvorí relé pomocou kolíka **D5**, , teda digitálneho kolíka, ku ktorému ste relé pripojili.

1. Ak chcete otestovať, či relé funguje, pridajte do `while True:` cyklu nasledujúci kód:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kód zapne relé, počká 0,5 sekundy a potom ho vypne.

1. Spustite aplikáciu Python. Relé sa bude každých 10 sekúnd zapínať a vypínať, pričom medzi zapnutím a vypnutím bude polsekundová prestávka. Budete počuť cvaknutie pri zapnutí a potom pri vypnutí relé. Keď je relé zapnuté, rozsvieti sa LED dióda na doske Grove; po vypnutí relé zhasne.

    ![Zapínanie a vypínanie relé](../../../../../images/relay-turn-on-off.gif)

## Ovládanie relé podľa vlhkosti pôdy

Teraz, keď relé funguje, možno ho ovládať podľa nameraných hodnôt vlhkosti pôdy.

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

    Tento kód kontroluje úroveň vlhkosti pôdy nameranú snímačom vlhkosti pôdy. Ak je vyššia ako 450, zapne relé; keď klesne pod 450, vypne ho.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Spustite aplikáciu Python. Relé sa zapne alebo vypne podľa úrovne vlhkosti pôdy. Vyskúšajte to v suchej pôde a potom pridajte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód nájdete v priečinku [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Program, v ktorom snímač vlhkosti pôdy ovláda relé, úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->