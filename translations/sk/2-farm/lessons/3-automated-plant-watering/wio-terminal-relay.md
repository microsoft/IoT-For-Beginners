# Ovládanie relé – Wio Terminal

V tejto časti lekcie pridáte k zariadeniu Wio Terminal okrem snímača vlhkosti pôdy aj relé a budete ho ovládať podľa úrovne vlhkosti pôdy.

## Hardvér

Zariadenie Wio Terminal potrebuje relé.

Relé, ktoré budete používať, je [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), relé s normálne rozpojeným kontaktom (čo znamená, že výstupný obvod je otvorený alebo odpojený, keď do relé neprichádza žiadny signál) a dokáže ovládať výstupné obvody až do 250 V a 10 A.

Ide o digitálny akčný člen, takže sa pripája k digitálnym pinom zariadenia Wio Terminal. Kombinovaný analógový/digitálny port sa už používa so snímačom vlhkosti pôdy, preto sa relé pripája k druhému portu, ktorý je kombinovaným portom I<sub>2</sub>C a digitálnym portom.

### Pripojenie relé

Relé Grove možno pripojiť k digitálnemu portu zariadenia Wio Terminal.

#### Úloha

Pripojte relé.

![Relé Grove](../../../../../translated_images/sk/grove-relay.d426958ca210fbd0.webp)

1. Jeden koniec kábla Grove zasuňte do konektora na relé. Dá sa zasunúť iba jedným smerom.

1. Keď je zariadenie Wio Terminal odpojené od počítača alebo iného zdroja napájania, pripojte druhý koniec kábla Grove do ľavého konektora Grove na zariadení Wio Terminal, keď sa pozeráte na obrazovku. Snímač vlhkosti pôdy nechajte pripojený k pravému konektoru.

![Relé Grove pripojené k ľavému konektoru a snímač vlhkosti pôdy pripojený k pravému konektoru](../../../../../translated_images/sk/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Zasuňte snímač vlhkosti pôdy do pôdy, ak ste to neurobili už v predchádzajúcej lekcii.

## Programovanie relé

Zariadenie Wio Terminal možno teraz naprogramovať tak, aby používalo pripojené relé.

### Úloha

Naprogramujte zariadenie.

1. Otvorte `soil-moisture-sensor` projekt z predchádzajúcej lekcie vo VS Code, ak ešte nie je otvorený. Budete ho ďalej upravovať.

2. Pre tento akčný člen nie je k dispozícii žiadna knižnica – ide o digitálny akčný člen ovládaný vysokou alebo nízkou úrovňou signálu. Ak ho chcete zapnúť, pošlite na pin signál s vysokou úrovňou (3,3 V), a ak ho chcete vypnúť, pošlite signál s nízkou úrovňou (0 V). Môžete to urobiť pomocou vstavanej funkcie Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funkcie. Začnite pridaním nasledujúceho kódu na koniec `setup` funkcie, ktorá nastaví kombinovaný port I<sub>2</sub>C/a digitálny port ako výstupný pin, ktorým sa bude do relé privádzať napätie:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` označuje číslo portu kombinovaného portu I<sub>2</sub>C/a digitálneho portu.

1. Ak chcete otestovať, či relé funguje, pridajte nasledujúci kód do `loop` funkcie, pod posledný `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kód odošle na pin, ku ktorému je pripojené relé, signál s vysokou úrovňou, čím ho zapne, počká 500 ms (pol sekundy), a potom odošle signál s nízkou úrovňou, čím relé vypne.

1. Zostavte kód a nahrajte ho do zariadenia Wio Terminal.

1. Po nahratí sa relé každých 10 sekúnd zapne a vypne, pričom medzi zapnutím a vypnutím je polsekundová prestávka. Budete počuť, ako relé cvakne pri zapnutí a potom pri vypnutí. Keď je relé zapnuté, rozsvieti sa LED dióda na doske Grove; po vypnutí relé zhasne.

    ![Zapínanie a vypínanie relé](../../../../../images/relay-turn-on-off.gif)

## Ovládanie relé podľa vlhkosti pôdy

Teraz, keď relé funguje, možno ho ovládať podľa údajov o vlhkosti pôdy.

### Úloha

Ovládajte relé.

1. Odstráňte 3 riadky kódu, ktoré ste pridali na otestovanie relé. Nahraďte ich nasledujúcim kódom:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Tento kód kontroluje úroveň vlhkosti pôdy pomocou snímača vlhkosti pôdy. Ak je vyššia ako 450, zapne relé; keď klesne pod 450, vypne ho.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Zostavte kód a nahrajte ho do zariadenia Wio Terminal.

1. Sledujte zariadenie pomocou sériového monitora. Uvidíte, ako sa relé zapína alebo vypína podľa úrovne vlhkosti pôdy. Vyskúšajte to v suchej pôde a potom do nej pridajte vodu.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tento kód nájdete v priečinku [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Váš program, ktorý ovláda relé pomocou snímača vlhkosti pôdy, úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->