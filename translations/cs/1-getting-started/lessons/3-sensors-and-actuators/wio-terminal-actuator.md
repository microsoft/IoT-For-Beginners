# Sestavte noční světlo – Wio Terminal

V této části lekce přidáte k zařízení Wio Terminal LED a použijete ji k vytvoření nočního světla.

## Hardware

Noční světlo nyní potřebuje akční člen.

Akční člen je **LED**, světelná [dioda](https://wikipedia.org/wiki/Light-emitting_diode) , která vydává světlo, když jí prochází proud. Jedná se o digitální akční člen se 2 stavy: zapnuto a vypnuto. Odesláním hodnoty 1 se LED rozsvítí a hodnotou 0 se vypne. Jde o externí akční člen Grove, který je třeba připojit k zařízení Wio Terminal.

Logika nočního světla v pseudokódu je následující:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Připojení LED

LED Grove se dodává jako modul s výběrem LED, takže si můžete zvolit barvu.

#### Úkol – připojte LED

Připojte LED.

![LED Grove](../../../../../translated_images/cs/grove-led.6c853be93f473cf2.webp)

1. Vyberte si svou oblíbenou LED a zasuňte její nožičky do dvou otvorů na modulu LED.

    LED jsou světelné diody a diody jsou elektronická zařízení, kterými může proud procházet pouze jedním směrem. To znamená, že LED musí být připojena správnou polaritou, jinak nebude fungovat.

    Jedna nožička LED je kladný vývod, druhá je záporný vývod. LED není dokonale kulatá a na jedné straně je mírně zploštělá. Zploštělá strana označuje záporný vývod. Při připojování LED k modulu se ujistěte, že nožička na zaoblené straně je připojena k zásuvce označené **+** na vnější straně modulu a zploštělá strana je připojena k zásuvce blíže středu modulu.

1. Modul LED má otočný ovladač, kterým lze regulovat jas. Pro začátek ho nastavte na maximum – malým křížovým šroubovákem jím otočte proti směru hodinových ručiček až na doraz.

1. Zasuňte jeden konec kabelu Grove do zásuvky na modulu LED. Lze ho zasunout pouze jedním směrem.

1. Když je zařízení Wio Terminal odpojené od počítače nebo jiného zdroje napájení, připojte druhý konec kabelu Grove k pravé zásuvce Grove na zařízení Wio Terminal při pohledu na obrazovku. Jde o zásuvku nejvzdálenější od tlačítka napájení.

    > 💁 Pravou zásuvku Grove lze používat s analogovými nebo digitálními senzory a akčními členy. Levá zásuvka je určena pouze pro I<sup>2</sup>C a digitální senzory a akční členy. I<sup>2</sup>C se probere v pozdější lekci.

![LED Grove připojená k pravé zásuvce](../../../../../translated_images/cs/wio-led.265a1897e72d7f21.webp)

## Naprogramování nočního světla

Noční světlo lze nyní naprogramovat pomocí vestavěného světelného senzoru a LED Grove.

### Úkol – naprogramujte noční světlo

Naprogramujte noční světlo.

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání

1. Přidejte následující řádek na konec funkce `setup` :

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Tento řádek nastavuje pin používaný ke komunikaci s LED prostřednictvím portu Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Přidejte následující kód bezprostředně před `delay` ve funkci loop:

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

    Tento kód kontroluje hodnotu `light` . Pokud je menší než 300, odešle hodnotu `HIGH` na `D0` digitální pin. Tato `HIGH` je hodnota 1, která LED rozsvítí. Pokud je úroveň osvětlení větší nebo rovna 300, odešle se na pin hodnota `LOW` 0 a LED zhasne.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Znovu připojte zařízení Wio Terminal k počítači a nahrajte nový kód stejně jako předtím.

1. Připojte sériový monitor. Hodnoty osvětlení se budou vypisovat do terminálu.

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

1. Zakryjte a odkryjte světelný senzor. Všimněte si, že LED se rozsvítí, když je úroveň osvětlení 300 nebo nižší, a zhasne, když je vyšší než 300.

![LED připojená k zařízení WIO se zapíná a vypíná podle změn úrovně osvětlení](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Tento kód najdete ve složce [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Program nočního světla se podařilo úspěšně spustit!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->