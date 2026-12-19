# Měření vlhkosti půdy – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT kapacitní senzor vlhkosti půdy a načtete z něj hodnoty.

## Virtuální hardware

Virtuální zařízení IoT bude používat simulovaný kapacitní senzor vlhkosti půdy Grove. Díky tomu bude toto cvičení stejné, jako kdybyste používali Raspberry Pi s fyzickým kapacitním senzorem vlhkosti půdy Grove.

Ve fyzickém zařízení IoT by senzor vlhkosti půdy byl kapacitní senzor, který měří vlhkost půdy zjišťováním její kapacity – vlastnosti, která se mění s vlhkostí půdy. S rostoucí vlhkostí půdy napětí klesá.

Jde o analogový senzor, který k hlášení hodnot v rozsahu 1–1 023 používá simulovaný 10bitový ADC.

### Přidání senzoru vlhkosti půdy do CounterFit

Chcete-li použít virtuální senzor vlhkosti půdy, musíte ho přidat do aplikace CounterFit.

#### Úkol – přidání senzoru vlhkosti půdy do CounterFit

Přidejte senzor vlhkosti půdy do aplikace CounterFit.

1. Vytvořte v počítači novou aplikaci Python ve složce s názvem `soil-moisture-sensor` s jediným souborem s názvem `app.py` a virtuálním prostředím Pythonu a přidejte balíčky pip pro CounterFit.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření a nastavení projektu Python pro CounterFit v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Zkontrolujte, že je webová aplikace CounterFit spuštěná

1. Vytvořte senzor vlhkosti půdy:

    1. V poli *Vytvořit senzor* v podokně *Senzory* rozbalte pole *Typ senzoru* a vyberte *Vlhkost půdy*.

    1. Ponechte *Jednotky* nastavené na *NoUnits*

    1. Zkontrolujte, že *Kolík* je nastavený na *0*

    1. Vyberte tlačítko **Přidat** a vytvořte tak senzor *Vlhkost půdy* na kolíku 0

    ![Nastavení senzoru vlhkosti půdy](../../../../../translated_images/cs/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Senzor vlhkosti půdy se vytvoří a zobrazí v seznamu senzorů.

    ![Vytvořený senzor vlhkosti půdy](../../../../../translated_images/cs/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programování aplikace senzoru vlhkosti půdy

Aplikaci senzoru vlhkosti půdy lze nyní naprogramovat pomocí senzorů CounterFit.

### Úkol – naprogramování aplikace senzoru vlhkosti půdy

Naprogramujte aplikaci senzoru vlhkosti půdy.

1. Zkontrolujte, že je `soil-moisture-sensor` aplikace otevřená ve VS Code

1. Otevřete soubor `app.py` soubor

1. Na začátek souboru `app.py` přidejte následující kód pro připojení aplikace k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Do souboru `app.py` přidejte následující kód, který importuje některé potřebné knihovny:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Příkaz `import time` importuje `time` modul, který se použije později v tomto zadání.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Níže přidejte následující kód, který vytvoří instanci třídy `ADC` :

    ```python
    adc = ADC()
    ```

1. Přidejte nekonečnou smyčku, která bude načítat data z tohoto ADC na kolíku 0 a zapisovat výsledek do konzole. Smyčka pak může před dalším načtením na 10 sekund usnout.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. V aplikaci CounterFit změňte hodnotu senzoru vlhkosti půdy, kterou aplikace načte. Můžete to udělat jedním ze dvou způsobů:

    * Zadejte číslo do pole *Hodnota* u senzoru vlhkosti půdy a potom vyberte tlačítko **Nastavit** . Zadané číslo bude hodnotou vrácenou senzorem.

    * Zaškrtněte políčko *Náhodné* a zadejte hodnoty *Min* a *Max* a potom vyberte tlačítko **Nastavit** . Při každém načtení hodnoty senzorem se načte náhodné číslo z rozsahu mezi hodnotami *Min* a *Max*.

1. Spusťte aplikaci Python. Měření vlhkosti půdy se zobrazí v konzoli. Změňte nastavení *Hodnota* nebo *Náhodné* a sledujte, jak se hodnota mění.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Tento kód najdete ve složce [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program senzoru vlhkosti půdy funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->