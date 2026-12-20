# Zostavte nočné svetlo – Wio Terminal

V tejto časti lekcie pridáte k zariadeniu Wio Terminal LED diódu a použijete ju na vytvorenie nočného svetla.

## Hardvér

Nočné svetlo teraz potrebuje akčný člen.

Akčným členom je **LED**, čiže [svetelná dióda](https://wikipedia.org/wiki/Light-emitting_diode) ktorá vyžaruje svetlo, keď ňou preteká prúd. Ide o digitálny akčný člen, ktorý má 2 stavy: zapnutý a vypnutý. Odoslaním hodnoty 1 sa LED dióda zapne a hodnotou 0 sa vypne. Ide o externý akčný člen Grove, ktorý treba pripojiť k zariadeniu Wio Terminal.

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

    LED diódy sú svetelné diódy a diódy sú elektronické súčiastky, ktorými môže prúd pretekať iba jedným smerom. To znamená, že LED diódu treba pripojiť správnou orientáciou, inak nebude fungovať.

    Jedna nožička LED diódy je kladný pól a druhá záporný pól. LED dióda nie je dokonale okrúhla a na jednej strane je mierne sploštená. Táto mierne sploštená strana označuje záporný pól. Pri pripájaní LED diódy k modulu sa uistite, že nožička pri zaoblenej strane je pripojená do zásuvky označenej **+** na vonkajšej strane modulu a sploštená strana do zásuvky bližšie k stredu modulu.

1. Modul LED diódy má otočný ovládač, ktorým môžete regulovať jas. Na začiatok ho nastavte na maximum: pomocou malého krížového skrutkovača ho otočte proti smeru hodinových ručičiek až na doraz.

1. Jeden koniec kábla Grove zasuňte do zásuvky na module LED diódy. Dá sa zasunúť iba jednou orientáciou.

1. Keď zariadenie Wio Terminal nie je pripojené k počítaču ani k inému zdroju napájania, pripojte druhý koniec kábla Grove do pravej zásuvky Grove na zariadení Wio Terminal, keď sa pozeráte na obrazovku. Je to zásuvka najvzdialenejšia od tlačidla napájania.

    > 💁 Pravú zásuvku Grove možno používať s analógovými alebo digitálnymi snímačmi a akčnými členmi. Ľavá zásuvka je určená iba pre I<sup>2</sup>C a digitálne snímače a akčné členy. I<sup>2</sup>C sa preberie v neskoršej lekcii.

![LED dióda Grove pripojená k pravej zásuvke](../../../../../translated_images/sk/wio-led.265a1897e72d7f21.webp)

## Napísanie programu pre nočné svetlo

Teraz môžete naprogramovať nočné svetlo pomocou vstavaného snímača svetla a LED diódy Grove.

### Úloha – naprogramovanie nočného svetla

Naprogramujte nočné svetlo.

1. Vo VS Code otvorte projekt nočného svetla, ktorý ste vytvorili v predchádzajúcej časti tohto zadania

1. Pridajte nasledujúci riadok na koniec `setup` funkcie:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Tento riadok nastavuje pin, ktorý sa používa na komunikáciu s LED diódou cez port Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Pridajte nasledujúci kód bezprostredne pred `delay` vo funkcii loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Tento kód kontroluje hodnotu `light` . Ak je nižšia ako 300, odošle hodnotu `HIGH` na `D0` digitálny pin. Táto hodnota `HIGH` je 1, čím sa LED dióda zapne. Ak je hodnota osvetlenia väčšia alebo rovná 300, na pin sa odošle hodnota `LOW` 0 a LED dióda sa vypne.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Znova pripojte zariadenie Wio Terminal k počítaču a nahrajte nový kód rovnako ako predtým.

1. Pripojte sériový monitor. Hodnoty osvetlenia sa budú zobrazovať v termináli.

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

1. Zakryte a odkryte snímač svetla. Všimnite si, že LED dióda sa rozsvieti, keď je úroveň osvetlenia 300 alebo menej, a zhasne, keď je vyššia ako 300.

![LED dióda pripojená k zariadeniu Wio sa zapína a vypína podľa zmien úrovne osvetlenia](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Tento kód nájdete v priečinku [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Program nočného svetla úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->