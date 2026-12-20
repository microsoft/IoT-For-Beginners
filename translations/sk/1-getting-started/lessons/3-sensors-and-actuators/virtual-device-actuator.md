# Vytvorenie nočného svetla – virtuálny hardvér IoT

V tejto časti lekcie pridáte do svojho virtuálneho zariadenia IoT LED diódu a použijete ju na vytvorenie nočného svetla.

## Virtuálny hardvér

Nočné svetlo potrebuje jeden akčný člen, ktorý vytvoríte v aplikácii CounterFit.

Akčným členom je **LED dióda**. Vo fyzickom zariadení IoT by to bola [svetelná dióda](https://wikipedia.org/wiki/Light-emitting_diode) ktorá vyžaruje svetlo, keď ňou preteká prúd. Ide o digitálny akčný člen, ktorý má 2 stavy: zapnutý a vypnutý. Odoslaním hodnoty 1 sa LED dióda zapne a odoslaním hodnoty 0 sa vypne.

Logika nočného svetla v pseudokóde je:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Pridanie akčného člena do CounterFit

Ak chcete použiť virtuálnu LED diódu, musíte ju pridať do aplikácie CounterFit

#### Úloha – pridanie akčného člena do CounterFit

Pridajte LED diódu do aplikácie CounterFit.

1. Uistite sa, že webová aplikácia CounterFit z predchádzajúcej časti tohto zadania stále beží. Ak nie, spustite ju a znova pridajte svetelný senzor.

1. Vytvorte LED diódu:

    1. V poli *Vytvoriť akčný člen* v *paneli Akčný člen* rozbaľte pole *Typ akčného člena* a vyberte možnosť *LED dióda*.

    1. Nastavte *Pin* na hodnotu *5*

    1. Vyberte tlačidlo **Pridať** a vytvorte LED diódu na pine 5

    ![Nastavenia LED diódy](../../../../../translated_images/sk/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED dióda sa vytvorí a zobrazí sa v zozname akčných členov.

    ![Vytvorená LED dióda](../../../../../translated_images/sk/counterfit-led.c0ab02de6d256ad8.webp)

    Po vytvorení LED diódy môžete zmeniť jej farbu pomocou *výberu farby. Vyberte tlačidlo* Nastaviť **Nastaviť** a po výbere farby ju zmeňte.

### Programovanie nočného svetla

Teraz môžete naprogramovať nočné svetlo pomocou svetelného senzora a LED diódy v CounterFit.

#### Úloha – naprogramovanie nočného svetla

Naprogramujte nočné svetlo.

1. Vo VS Code otvorte projekt nočného svetla, ktorý ste vytvorili v predchádzajúcej časti tohto zadania. V prípade potreby ukončite a znova vytvorte terminál, aby ste sa uistili, že používa virtuálne prostredie.

1. Otvorte `app.py` súbor

1. Pridajte do súboru `app.py` nasledujúci kód, ktorý importuje požadovanú knižnicu. Pridajte ho navrch, pod ostatné riadky `import` .

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Príkaz `from counterfit_shims_grove.grove_led import GroveLed` importuje `GroveLed` z knižníc Pythonu CounterFit Grove shim. Táto knižnica obsahuje kód na prácu s LED diódou vytvorenou v aplikácii CounterFit.

1. Pridajte nasledujúci kód za deklaráciu `light_sensor` a vytvorte inštanciu triedy, ktorá ovláda LED diódu:

    ```python
    led = GroveLed(5)
    ```

    Riadok `led = GroveLed(5)` vytvára inštanciu triedy `GroveLed` pripojenej k pinu **5** – pinu CounterFit Grove, ku ktorému je pripojená LED dióda.

1. Pridajte kontrolu do cyklu `while` a pred príkaz `time.sleep` a skontrolujte úroveň osvetlenia, aby ste LED diódu zapli alebo vypli:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tento kód kontroluje hodnotu `light` . Ak je menšia ako 300, zavolá metódu `on` triedy `GroveLed` , ktorá odošle LED dióde digitálnu hodnotu 1 a zapne ju. Ak je hodnota osvetlenia väčšia alebo rovná 300, zavolá metódu `off` , ktorá odošle digitálnu hodnotu 0 a LED diódu vypne.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. V termináli VS Code spustite svoju aplikáciu Python týmto príkazom:

    ```sh
    python3 app.py
    ```

    Hodnoty osvetlenia sa zobrazia v konzole.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Zmeňte nastavenia *Hodnota* alebo *Náhodné* a meňte úroveň osvetlenia tak, aby bola vyššia alebo nižšia ako 300. LED dióda sa bude zapínať a vypínať.

![LED dióda v aplikácii CounterFit sa zapína a vypína podľa toho, ako sa mení úroveň osvetlenia](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Tento kód nájdete v priečinku [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Program nočného svetla úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->