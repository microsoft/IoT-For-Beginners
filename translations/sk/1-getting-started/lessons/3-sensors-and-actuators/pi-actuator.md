# Vytvorenie nočného svetla – Raspberry Pi

V tejto časti lekcie pridáte k Raspberry Pi LED diódu a použijete ju na vytvorenie nočného svetla.

## Hardvér

Nočné svetlo teraz potrebuje akčný člen.

Akčný člen je **LED dióda**, známa ako [svetelná dióda](https://wikipedia.org/wiki/Light-emitting_diode) ktorá vyžaruje svetlo, keď ňou preteká prúd. Ide o digitálny akčný člen, ktorý má 2 stavy: zapnutý a vypnutý. Odoslaním hodnoty 1 sa LED dióda zapne a hodnotou 0 sa vypne. LED dióda je externý akčný člen Grove a treba ju pripojiť k doske Grove Base hat na Raspberry Pi.

Logika nočného svetla v pseudokóde je takáto:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Pripojenie LED diódy

LED dióda Grove sa dodáva ako modul s výberom LED diód, takže si môžete zvoliť farbu.

#### Úloha – pripojenie LED diódy

Pripojte LED diódu.

![LED dióda Grove](../../../../../translated_images/sk/grove-led.6c853be93f473cf2.webp)

1. Vyberte si obľúbenú LED diódu a zasuňte jej nožičky do dvoch otvorov na module LED diódy.

    LED diódy sú svetelné diódy a diódy sú elektronické súčiastky, ktorými môže prúd pretekať iba jedným smerom. To znamená, že LED diódu treba pripojiť správnym smerom, inak nebude fungovať.

    Jedna nožička LED diódy je kladný pól a druhá záporný pól. LED dióda nie je úplne okrúhla a na jednej strane je mierne sploštená. Mierne sploštená strana je záporný pól. Keď pripájate LED diódu k modulu, uistite sa, že nožička pri zaoblenej strane je pripojená k zásuvke označenej **+** na vonkajšej strane modulu a sploštená strana je pripojená k zásuvke bližšie k stredu modulu.

1. Modul LED diódy má otočný gombík, pomocou ktorého môžete ovládať jas. Na začiatok ho nastavte na maximum: pomocou malého krížového skrutkovača ho otočte proti smeru hodinových ručičiek až na doraz.

1. Jeden koniec kábla Grove zapojte do zásuvky na module LED diódy. Zasunúť sa dá iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k digitálnej zásuvke označenej **D5** na doske Grove Base hat pripojenej k Pi. Táto zásuvka je druhá zľava v rade zásuviek vedľa pinov GPIO.

![LED dióda Grove pripojená k zásuvke D5](../../../../../translated_images/sk/pi-led.97f1d474981dc35d.webp)

## Programovanie nočného svetla

Nočné svetlo teraz môžete naprogramovať pomocou svetelného senzora Grove a LED diódy Grove.

### Úloha – naprogramovanie nočného svetla

Naprogramujte nočné svetlo.

1. Zapnite Pi a počkajte, kým sa spustí.

1. Otvorte vo VS Code projekt nočného svetla, ktorý ste vytvorili v predchádzajúcej časti tejto úlohy. Môžete pracovať priamo na Pi alebo sa pripojiť pomocou rozšírenia Remote SSH.

1. Pridajte nasledujúci kód do súboru `app.py` na pripojenie a importovanie potrebnej knižnice. Tento kód treba pridať na začiatok, pod ostatné `import` riadky.

    ```python
    from grove.grove_led import GroveLed
    ```

    Príkaz `from grove.grove_led import GroveLed` import `GroveLed` importuje z knižníc Grove pre Python. Táto knižnica obsahuje kód na ovládanie LED diódy Grove.

1. Pridajte nasledujúci kód za deklaráciu `light_sensor` a vytvorte inštanciu triedy, ktorá ovláda LED diódu:

    ```python
    led = GroveLed(5)
    ```

    Riadok `led = GroveLed(5)` vytvára inštanciu triedy `GroveLed` a pripája ju k pinu **D5** – digitálnemu pinu Grove, ku ktorému je pripojená LED dióda.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Pridajte kontrolu do cyklu `while` a pred príkaz `time.sleep` na kontrolu úrovne osvetlenia a zapnutie alebo vypnutie LED diódy:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tento kód kontroluje hodnotu `light` . Ak je nižšia ako 300, zavolá metódu `on` triedy `GroveLed` , ktorá odošle LED dióde digitálnu hodnotu 1 a zapne ju. Ak je hodnota osvetlenia väčšia alebo rovná 300, zavolá metódu `off` , ktorá odošle LED dióde digitálnu hodnotu 0 a vypne ju.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. V termináli VS Code spustite nasledujúci príkaz na spustenie aplikácie Python:

    ```sh
    python3 app.py
    ```

    Hodnoty osvetlenia sa zobrazia v konzole.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Zakryte a odkryte svetelný senzor. Všimnite si, že LED dióda sa rozsvieti, ak je úroveň osvetlenia 300 alebo nižšia, a zhasne, keď je úroveň osvetlenia vyššia ako 300.

    > 💁 Ak sa LED dióda nerozsvieti, skontrolujte, či je pripojená správnym smerom a či je otočný gombík nastavený na maximum.

![LED dióda pripojená k Pi sa zapína a vypína podľa zmien úrovne osvetlenia](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Tento kód nájdete v priečinku [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Program nočného svetla funguje správne!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->