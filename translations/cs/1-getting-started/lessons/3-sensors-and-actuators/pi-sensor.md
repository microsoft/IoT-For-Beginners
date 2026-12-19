# Vytvoření nočního světla – Raspberry Pi

V této části lekce přidáte k Raspberry Pi světelný senzor.

## Hardware

Senzor pro tuto lekci je **světelný senzor** který používá [fotodiodu](https://wikipedia.org/wiki/Photodiode) k převodu světla na elektrický signál. Jde o analogový senzor, který odesílá celočíselnou hodnotu od 0 do 1 000 udávající relativní množství světla, jež neodpovídá žádné standardní měrné jednotce, jako je například [lux](https://wikipedia.org/wiki/Lux).

Světelný senzor je externí senzor Grove a je třeba jej připojit k rozšiřující desce Grove Base Hat na Raspberry Pi.

### Připojení světelného senzoru

Světelný senzor Grove, který se používá k detekci úrovně osvětlení, je třeba připojit k Raspberry Pi.

#### Úkol – připojení světelného senzoru

Připojte světelný senzor

![Světelný senzor Grove](../../../../../translated_images/cs/grove-light-sensor.b8127b7c434e632d.webp)

1. Jeden konec kabelu Grove zapojte do konektoru na modulu světelného senzoru. Lze jej zapojit pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k analogovému konektoru označenému **A0** na rozšiřující desce Grove Base Hat připojené k Pi. Tento konektor je druhý zprava v řadě konektorů vedle pinů GPIO.

![Světelný senzor Grove připojený ke konektoru A0](../../../../../translated_images/cs/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programování světelného senzoru

Nyní můžete zařízení naprogramovat pomocí světelného senzoru Grove.

### Úkol – naprogramování světelného senzoru

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, než se spustí

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání. VS Code může běžet přímo na Pi, nebo se k němu můžete připojit pomocí rozšíření Remote SSH.

1. Otevřete `app.py` soubor a odstraňte z něj veškerý kód

1. Do souboru přidejte následující kód, kterým naimportujete potřebné knihovny: `app.py` soubor

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Příkaz `import time` naimportuje `time` modul, který se použije později v tomto zadání.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Za výše uvedený kód přidejte následující kód, kterým vytvoříte instanci třídy spravující světelný senzor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Řádek `light_sensor = GroveLightSensor(0)` vytvoří instanci `GroveLightSensor` třídy připojenou ke kolíku **A0** – analogovému kolíku Grove, ke kterému je připojen světelný senzor.

1. Za výše uvedený kód přidejte nekonečnou smyčku, která bude načítat hodnotu ze světelného senzoru a vypisovat ji do konzole:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Tímto se načte aktuální úroveň osvětlení na stupnici od 0 do 1 023 pomocí `light` vlastnosti třídy `GroveLightSensor` . Tato vlastnost načítá analogovou hodnotu z kolíku. Tato hodnota se pak vypíše do konzole.

1. Na konec příkazu `loop` přidejte krátkou prodlevu jedné sekundy, protože úroveň osvětlení není třeba kontrolovat nepřetržitě. Prodleva snižuje spotřebu energie zařízení.

    ```python
    time.sleep(1)
    ```

1. V terminálu VS Code spusťte svou aplikaci v Pythonu zadáním následujícího příkazu:

    ```sh
    python3 app.py
    ```

    Hodnoty osvětlení se budou vypisovat do konzole. Zakryjte a odkryjte světelný senzor a hodnoty se změní:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Tento kód najdete ve složce [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Úspěšně jste přidali senzor do programu nočního světla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->