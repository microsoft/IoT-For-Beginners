# Meranie vlhkosti pôdy – Wio Terminal

V tejto časti lekcie pripojíte ku zariadeniu Wio Terminal kapacitný senzor vlhkosti pôdy a načítate z neho hodnoty.

## Hardvér

Wio Terminal potrebuje kapacitný senzor vlhkosti pôdy.

Použijete [kapacitný senzor vlhkosti pôdy](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), ktorý meria vlhkosť pôdy zisťovaním jej kapacity, čo je vlastnosť, ktorá sa mení spolu s vlhkosťou pôdy. Keď sa vlhkosť pôdy zvyšuje, napätie klesá.

Ide o analógový senzor, preto sa pripája k analógovým pinom zariadenia Wio Terminal. Zabudovaný ADC prevádza namerané hodnoty na čísla v rozsahu 0 až 1 023.

### Pripojenie senzora vlhkosti pôdy

Senzor Grove na meranie vlhkosti pôdy možno pripojiť ku konfigurovateľnému analógovému/digitálnemu portu zariadenia Wio Terminal.

#### Úloha – pripojenie senzora vlhkosti pôdy

Pripojte senzor vlhkosti pôdy.

![Senzor vlhkosti pôdy Grove](../../../../../translated_images/sk/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Zasuňte jeden koniec kábla Grove do konektora na senzore vlhkosti pôdy. Dá sa zasunúť iba jedným smerom.

1. Keď je zariadenie Wio Terminal odpojené od počítača alebo iného zdroja napájania, pripojte druhý koniec kábla Grove do konektora Grove na pravej strane zariadenia Wio Terminal, keď sa pozeráte na obrazovku. Je to konektor najďalej od tlačidla napájania.

![Senzor vlhkosti pôdy Grove pripojený k pravému konektoru](../../../../../translated_images/sk/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Zasuňte senzor vlhkosti pôdy do pôdy. Má „značku maximálnej polohy“ – bielu čiaru naprieč senzorom. Zasuňte senzor až po túto čiaru, nie však za ňu.

![Senzor vlhkosti pôdy Grove v pôde](../../../../../translated_images/sk/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Teraz môžete zariadenie Wio Terminal pripojiť k počítaču.

## Programovanie senzora vlhkosti pôdy

Teraz môžete naprogramovať zariadenie Wio Terminal tak, aby používalo pripojený senzor vlhkosti pôdy.

### Úloha – naprogramovanie senzora vlhkosti pôdy

Naprogramujte zariadenie.

1. Vytvorte úplne nový projekt Wio Terminal pomocou PlatformIO. Pomenujte tento projekt `soil-moisture-sensor`. Pridajte kód do funkcie `setup` na konfiguráciu sériového portu.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie projektu PlatformIO v projekte 1, lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Pre tento senzor neexistuje knižnica, namiesto toho môžete čítať hodnoty z analógového pinu pomocou vstavanej funkcie Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funkcie. Najprv nakonfigurujte analógový pin ako vstup, aby sa z neho dali čítať hodnoty, a to pridaním nasledujúceho kódu do `setup` funkcie.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Týmto sa nastaví pin `A0` , kombinovaný analógový/digitálny pin ako vstupný pin, z ktorého možno odčítať napätie.

1. Pridajte nasledujúci kód do funkcie `loop` na čítanie napätia z tohto pinu:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Pod tento kód pridajte nasledujúci kód, ktorý vypíše hodnotu na sériový port:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Nakoniec na koniec pridajte oneskorenie 10 sekúnd:

    ```cpp
    delay(10000);
    ```

1. Zostavte kód a nahrajte ho do zariadenia Wio Terminal.

    > ⚠️ Môžete si pozrieť [pokyny na vytvorenie projektu PlatformIO v projekte 1, lekcii 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Po nahratí môžete sledovať vlhkosť pôdy pomocou sériového monitora. Pridajte do pôdy trochu vody alebo vyberte senzor z pôdy a sledujte, ako sa mení hodnota.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Vo výstupe z príkladu vyššie vidíte, že po pridaní vody napätie klesá.

> 💁 Tento kód nájdete v priečinku [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program senzora vlhkosti pôdy úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->