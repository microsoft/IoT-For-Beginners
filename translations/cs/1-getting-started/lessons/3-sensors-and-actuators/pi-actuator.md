# Sestavte noční světlo – Raspberry Pi

V této části lekce přidáte k Raspberry Pi LED a použijete ji k vytvoření nočního světla.

## Hardware

Noční světlo nyní potřebuje akční člen.

Akční člen je **LED**, a [světelná dioda](https://wikipedia.org/wiki/Light-emitting_diode) která vyzařuje světlo, když jí prochází proud. Jde o digitální akční člen, který má 2 stavy: zapnuto a vypnuto. Odesláním hodnoty 1 se LED rozsvítí a hodnoty 0 se zhasne. LED je externí akční člen Grove a je třeba ji připojit k desce Grove Base na Raspberry Pi.

Logika nočního světla v pseudokódu:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Připojte LED

LED Grove se dodává jako modul s výběrem LED, takže si můžete zvolit barvu.

#### Úkol – připojení LED

Připojte LED.

![LED Grove](../../../../../translated_images/cs/grove-led.6c853be93f473cf2.webp)

1. Vyberte si oblíbenou LED a zasuňte její nožičky do dvou otvorů na modulu LED.

    LED jsou světelné diody a diody jsou elektronická zařízení, kterými může proud procházet pouze jedním směrem. To znamená, že LED musí být zapojena správnou polaritou, jinak nebude fungovat.

    Jedna nožička LED je kladný vývod, druhá záporný. LED není dokonale kulatá a na jedné straně je mírně zploštělá. Zploštělá strana označuje záporný vývod. Při připojování LED k modulu se ujistěte, že vývod na zaoblené straně je připojen k zásuvce označené **+** na vnější straně modulu a zploštělá strana je připojena k zásuvce blíže ke středu modulu.

1. Modul LED má otočný ovladač, kterým lze regulovat jas. Nejprve jej nastavte na maximum otočením proti směru hodinových ručiček až na doraz pomocí malého křížového šroubováku.

1. Zasuňte jeden konec kabelu Grove do zásuvky na modulu LED. Lze jej zasunout pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k digitální zásuvce označené **D5** na desce Grove Base připojené k Pi. Tato zásuvka je druhá zleva v řadě zásuvek vedle pinů GPIO.

![LED Grove připojená k zásuvce D5](../../../../../translated_images/cs/pi-led.97f1d474981dc35d.webp)

## Naprogramujte noční světlo

Noční světlo lze nyní naprogramovat pomocí světelného senzoru Grove a LED Grove.

### Úkol – naprogramování nočního světla

Naprogramujte noční světlo.

1. Zapněte Pi a počkejte, než se spustí

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání. Můžete jej spustit přímo na Pi nebo se připojit pomocí rozšíření Remote SSH.

1. Přidejte následující kód do `app.py` souboru pro import požadované knihovny. Tento kód přidejte nahoru pod ostatní `import` řádky.

    ```python
    from grove.grove_led import GroveLed
    ```

    Příkaz `from grove.grove_led import GroveLed` importuje `GroveLed` z knihoven Grove Python. Tato knihovna obsahuje kód pro práci s LED Grove.

1. Přidejte následující kód za deklaraci `light_sensor` a vytvořte instanci třídy, která spravuje LED:

    ```python
    led = GroveLed(5)
    ```

    Řádek `led = GroveLed(5)` vytvoří instanci třídy `GroveLed` připojenou k pinu **D5** – digitálnímu pinu Grove, ke kterému je připojena LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Přidejte kontrolu do `while` smyčky a před `time.sleep` zkontrolujte úroveň osvětlení a zapněte nebo vypněte LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Tento kód kontroluje `light` . Pokud je hodnota nižší než 300, zavolá metodu `on` třídy `GroveLed` která odešle LED digitální hodnotu 1, čímž ji zapne. Pokud je hodnota osvětlení větší nebo rovna 300, zavolá metodu `off` a odešle LED digitální hodnotu 0, čímž ji vypne.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. V terminálu VS Code spusťte svou aplikaci Python následujícím příkazem:

    ```sh
    python3 app.py
    ```

    Hodnoty osvětlení se budou vypisovat do konzole.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Zakryjte a odkryjte světelný senzor. Všimněte si, že LED se rozsvítí, pokud je úroveň osvětlení 300 nebo nižší, a zhasne, když je úroveň osvětlení vyšší než 300.

    > 💁 Pokud se LED nerozsvítí, zkontrolujte, zda je zapojena správnou polaritou a zda je otočný ovladač nastaven na maximum.

![LED připojená k Pi se zapíná a vypíná podle změn úrovně osvětlení](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Tento kód najdete ve složce [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) složce.

😀 Váš program nočního světla funguje!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->