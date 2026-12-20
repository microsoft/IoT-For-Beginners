# Pridanie snímača – Wio Terminal

V tejto časti lekcie použijete svetelný snímač vo svojom zariadení Wio Terminal.

## Hardvér

Snímačom použitým v tejto lekcii je **svetelný snímač** využívajúci [fotodiódu](https://wikipedia.org/wiki/Photodiode) na premenu svetla na elektrický signál. Ide o analógový snímač, ktorý odosiela celočíselnú hodnotu od 0 do 1 023 označujúcu relatívnu intenzitu svetla, ktorá sa nedá vyjadriť v žiadnej štandardnej mernej jednotke, ako je napríklad [lux](https://wikipedia.org/wiki/Lux).

Svetelný snímač je zabudovaný do zariadenia Wio Terminal a je viditeľný cez priehľadné plastové okienko na zadnej strane.

![Svetelný snímač na zadnej strane zariadenia Wio Terminal](../../../../../translated_images/sk/wio-light-sensor.b1f529f3c95f5165.webp)

## Programovanie svetelného snímača

Zariadenie teraz môžete naprogramovať tak, aby používalo vstavaný svetelný snímač.

### Úloha

Naprogramujte zariadenie.

1. Vo VS Code otvorte projekt nočného svetla, ktorý ste vytvorili v predchádzajúcej časti tohto zadania

1. Na koniec funkcie `setup` pridajte nasledujúci riadok:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Tento riadok nakonfiguruje piny používané na komunikáciu s hardvérom snímača.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Odstráňte obsah funkcie `loop` .

1. Do teraz prázdnej funkcie `loop` pridajte nasledujúci kód.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Tento kód načíta analógovú hodnotu z pinu `WIO_LIGHT` . Načíta hodnotu od 0 do 1 023 zo vstavaného svetelného snímača. Táto hodnota sa potom odošle na sériový port, takže si ju môžete prečítať v sériovom monitore, keď sa tento kód spustí. `Serial.print` zapíše text bez nového riadka na konci, takže každý riadok sa začne textom `Light value:` a skončí skutočnou hodnotou intenzity svetla.

1. Na koniec funkcie (1 000 ms) pridajte krátke oneskorenie v trvaní jednej sekundy `loop` , pretože intenzitu svetla netreba kontrolovať nepretržite. Oneskorenie znižuje spotrebu energie zariadenia.

    ```cpp
    delay(1000);
    ```

1. Znova pripojte zariadenie Wio Terminal k počítaču a nahrajte nový kód rovnako ako predtým.

1. Pripojte sériový monitor. Hodnoty intenzity svetla sa budú zobrazovať v termináli. Zakryte a odkryte svetelný snímač na zadnej strane zariadenia Wio Terminal a hodnoty sa zmenia.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Tento kód nájdete v priečinku [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Úspešne ste pridali snímač do programu nočného svetla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->