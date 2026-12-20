# Sestavení nočního světla – virtuální hardware IoT

V této části lekce přidáte do virtuálního zařízení IoT virtuální světelný senzor.

## Virtuální hardware

Noční světlo potřebuje jeden senzor, který vytvoříte v aplikaci CounterFit.

Senzor je **světelný senzor**. Ve fyzickém zařízení IoT by šlo o [fotodiodu](https://wikipedia.org/wiki/Photodiode) která převádí světlo na elektrický signál. Světelné senzory jsou analogové senzory, které odesílají celočíselnou hodnotu udávající relativní množství světla, jež neodpovídá žádné standardní měrné jednotce, například [lux](https://wikipedia.org/wiki/Lux).

### Přidání senzorů do aplikace CounterFit

Chcete-li použít virtuální světelný senzor, musíte ho přidat do aplikace CounterFit

#### Úkol – přidání senzorů do aplikace CounterFit

Přidejte do aplikace CounterFit světelný senzor.

1. Ujistěte se, že je webová aplikace CounterFit spuštěná z předchozí části tohoto zadání. Pokud ne, spusťte ji.

1. Vytvořte světelný senzor:

    1. V poli *Create sensor* v podokně *Sensors* rozbalte pole *Sensor type* a vyberte možnost *Light*.

    1. Ponechte položku *Units* nastavenou na *NoUnits*

    1. Ujistěte se, že *Pin* je nastaven na *0*

    1. Vyberte tlačítko **Add** a vytvořte tak světelný senzor na pinu 0

    ![Nastavení světelného senzoru](../../../../../translated_images/cs/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Světelný senzor se vytvoří a zobrazí v seznamu senzorů.

    ![Vytvořený světelný senzor](../../../../../translated_images/cs/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programování světelného senzoru

Nyní lze zařízení naprogramovat tak, aby používalo vestavěný světelný senzor.

### Úkol – naprogramování světelného senzoru

Naprogramujte zařízení.

1. Otevřete ve VS Code projekt nočního světla, který jste vytvořili v předchozí části tohoto zadání. V případě potřeby ukončete a znovu vytvořte terminál, abyste měli jistotu, že běží ve virtuálním prostředí.

1. Otevřete `app.py` soubor

1. Přidejte následující kód na začátek `app.py` souboru spolu se zbytkem `import` příkazů pro import požadovaných knihoven:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Příkaz `import time` importuje modul Pythonu `time` , který bude použit později v tomto zadání.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Přidejte na konec souboru následující kód, který vytvoří instance tříd spravujících světelný senzor:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Řádek `light_sensor = GroveLightSensor(0)` vytvoří instanci třídy `GroveLightSensor` připojené k pinu **0** – pinu CounterFit Grove, ke kterému je připojen světelný senzor.

1. Za výše uvedený kód přidejte nekonečnou smyčku, která bude zjišťovat hodnotu světelného senzoru a vypisovat ji do konzole:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Tím se přečte aktuální úroveň osvětlení pomocí vlastnosti `light` třídy `GroveLightSensor` . Tato vlastnost načítá analogovou hodnotu z pinu. Poté se tato hodnota vypíše do konzole.

1. Na konec smyčky `while` přidejte krátké pozastavení na jednu sekundu, protože není nutné kontrolovat úroveň osvětlení nepřetržitě. Pozastavení snižuje spotřebu energie zařízení.

    ```python
    time.sleep(1)
    ```

1. Spusťte svou aplikaci Python zadáním následujícího příkazu v terminálu VS Code:

    ```sh
    python3 app.py
    ```

    Hodnoty osvětlení se budou vypisovat do konzole. Zpočátku bude tato hodnota 0.

1. V aplikaci CounterFit změňte hodnotu světelného senzoru, kterou bude aplikace načítat. Můžete to udělat jedním ze dvou způsobů:

    * Zadejte číslo do pole *Value* u světelného senzoru a poté vyberte tlačítko **Set** . Zadané číslo bude hodnota vrácená senzorem.

    * Zaškrtněte políčko *Random* a zadejte hodnoty *Min* a *Max* , poté vyberte tlačítko **Set** . Při každém načtení hodnoty senzorem se načte náhodné číslo v rozmezí od *Min* do *Max*.

    Nastavené hodnoty se budou vypisovat do konzole. Změňte nastavení *Value* nebo *Random* , aby se hodnota změnila.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Tento kód najdete ve složce [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program nočního světla funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->