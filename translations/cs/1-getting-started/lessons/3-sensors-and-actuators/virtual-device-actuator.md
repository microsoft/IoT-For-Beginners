# Sestavte noční světlo – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT LED a použijete ji k vytvoření nočního světla.

## Virtuální hardware

Noční světlo potřebuje jeden akční člen, který vytvoříte v aplikaci CounterFit.

Akční člen je **LED**. Ve fyzickém zařízení IoT by šlo o [světelnou diodu](https://wikipedia.org/wiki/Light-emitting_diode) která vydává světlo, když jí protéká proud. Jde o digitální akční člen se 2 stavy: zapnuto a vypnuto. Odesláním hodnoty 1 LED zapnete a hodnotou 0 ji vypnete.

Logika nočního světla v pseudokódu vypadá takto:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Přidání akčního členu do CounterFit

Chcete-li použít virtuální LED, musíte ji přidat do aplikace CounterFit

#### Úkol – přidání akčního členu do CounterFit

Přidejte LED do aplikace CounterFit.

1. Ujistěte se, že webová aplikace CounterFit spuštěná v předchozí části tohoto zadání stále běží. Pokud ne, spusťte ji a znovu přidejte světelný senzor.

1. Vytvořte LED:

    1. V poli *Vytvořit akční člen* v podokně *Akční člen* otevřete rozevírací seznam *Typ akčního členu* a vyberte možnost *LED*.

    1. Nastavte *Pin* na hodnotu *5*

    1. Vyberte tlačítko **Přidat** a vytvořte LED na pinu 5

    ![Nastavení LED](../../../../../translated_images/cs/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED se vytvoří a zobrazí se v seznamu akčních členů.

    ![Vytvořená LED](../../../../../translated_images/cs/counterfit-led.c0ab02de6d256ad8.webp)

    Po vytvoření LED můžete změnit její barvu pomocí *výběru barvy* . Vyberte tlačítko **Nastavit** a po výběru barvy ji změňte.

### Naprogramování nočního světla

Nyní můžete naprogramovat noční světlo pomocí světelného senzoru CounterFit a LED.

#### Úkol – naprogramování nočního světla

Naprogramujte noční světlo.

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání. V případě potřeby ukončete a znovu vytvořte terminál, abyste měli jistotu, že používá virtuální prostředí.

1. Otevřete `app.py` soubor

1. Přidejte následující kód do `app.py` souboru, abyste importovali požadovanou knihovnu. Přidejte ho na začátek, pod ostatní `import` řádky.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Příkaz `from counterfit_shims_grove.grove_led import GroveLed` importuje `GroveLed` z knihoven Pythonu CounterFit Grove shim. Tato knihovna obsahuje kód pro práci s LED vytvořenou v aplikaci CounterFit.

1. Přidejte následující kód za deklaraci `light_sensor` a vytvořte instanci třídy, která spravuje LED:

    ```python
    led = GroveLed(5)
    ```

    Řádek `led = GroveLed(5)` vytvoří instanci třídy `GroveLed` připojenou k pinu **5** – pinu CounterFit Grove, ke kterému je LED připojena.

1. Přidejte kontrolu do smyčky `while` a před příkaz `time.sleep` a zkontrolujte úroveň osvětlení a zapněte nebo vypněte LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tento kód kontroluje hodnotu `light` . Pokud je nižší než 300, zavolá metodu `on` třídy `GroveLed` , která odešle LED digitální hodnotu 1 a zapne ji. Pokud je hodnota osvětlení větší nebo rovna 300, zavolá metodu `off` a odešle digitální hodnotu 0, čímž LED vypne.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. V terminálu VS Code spusťte svou aplikaci Python následujícím příkazem:

    ```sh
    python3 app.py
    ```

    Hodnoty osvětlení se zobrazí v konzoli.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Změňte nastavení *Hodnota* nebo *Náhodně* a měňte úroveň osvětlení tak, aby kolísala nad a pod hodnotou 300. LED se bude zapínat a vypínat.

![LED v aplikaci CounterFit se zapíná a vypíná podle změn úrovně osvětlení](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Tento kód najdete ve složce [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Program nočního světla úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->