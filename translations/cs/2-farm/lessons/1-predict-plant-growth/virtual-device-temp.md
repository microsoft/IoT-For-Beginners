# Měření teploty – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT teplotní snímač.

## Virtuální hardware

Virtuální zařízení IoT bude používat simulovaný digitální snímač vlhkosti a teploty Grove. Díky tomu bude tato laboratorní úloha stejná jako při použití Raspberry Pi s fyzickým snímačem Grove DHT11.

Snímač kombinuje **teplotní snímač** se **snímačem vlhkosti**, ale v této laboratorní úloze vás zajímá pouze teplotní část. Ve fyzickém zařízení IoT by teplotní snímač tvořil [termistor](https://wikipedia.org/wiki/Thermistor) který měří teplotu snímáním změny odporu při změně teploty. Teplotní snímače jsou obvykle digitální snímače, které interně převádějí naměřený odpor na teplotu ve stupních Celsia (nebo Kelvina či Fahrenheita).

### Přidání snímačů do CounterFit

Chcete-li použít virtuální snímač vlhkosti a teploty, musíte do aplikace CounterFit přidat oba snímače.

#### Úloha – přidání snímačů do CounterFit

Přidejte do aplikace CounterFit snímače vlhkosti a teploty.

1. Vytvořte v počítači novou aplikaci Python ve složce s názvem `temperature-sensor` s jediným souborem s názvem `app.py` a virtuálním prostředím Pythonu a přidejte balíčky CounterFit pip.

    > ⚠️ V případě potřeby se můžete podívat na [pokyny k vytvoření a nastavení projektu CounterFit Python v lekci 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Nainstalujte další balíček Pip, který nainstaluje shim CounterFit pro snímač DHT11. Ujistěte se, že jej instalujete v terminálu s aktivovaným virtuálním prostředím.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Ujistěte se, že webová aplikace CounterFit běží

1. Vytvořte snímač vlhkosti:

    1. V poli *Vytvořit snímač* v podokně *Snímače* rozbalte pole *Typ snímače* a vyberte možnost *Vlhkost*.

    1. Ponechte *Jednotky* nastavené na *Procenta*

    1. Ujistěte se, že *Pin* je nastaven na *5*

    1. Kliknutím na tlačítko **Přidat** vytvoříte snímač vlhkosti na pinu 5

    ![Nastavení snímače vlhkosti](../../../../../translated_images/cs/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Snímač vlhkosti se vytvoří a zobrazí v seznamu snímačů.

    ![Vytvořený snímač vlhkosti](../../../../../translated_images/cs/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Vytvořte teplotní snímač:

    1. V poli *Vytvořit snímač* v podokně *Snímače* rozbalte pole *Typ snímače* a vyberte možnost *Teplota*.

    1. Ponechte *Jednotky* nastavené na *Celsia*

    1. Ujistěte se, že *Pin* je nastaven na *6*

    1. Kliknutím na tlačítko **Přidat** vytvoříte teplotní snímač na pinu 6

    ![Nastavení teplotního snímače](../../../../../translated_images/cs/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Teplotní snímač se vytvoří a zobrazí v seznamu snímačů.

    ![Vytvořený teplotní snímač](../../../../../translated_images/cs/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Naprogramování aplikace teplotního snímače

Aplikaci teplotního snímače lze nyní naprogramovat pomocí snímačů CounterFit.

### Úloha – naprogramování aplikace teplotního snímače

Naprogramujte aplikaci teplotního snímače.

1. Ujistěte se, že je aplikace `temperature-sensor` otevřená ve VS Code

1. Otevřete soubor `app.py` soubor

1. Na začátek souboru přidejte následující kód `app.py` pro připojení aplikace k CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Do souboru přidejte následující kód `app.py` pro import požadovaných knihoven:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Příkaz `from seeed_dht import DHT` importuje třídu snímače `DHT` pro práci s virtuálním teplotním snímačem Grove pomocí shimu z modulu `counterfit_shims_seeed_python_dht` .

1. Za výše uvedený kód přidejte následující kód, který vytvoří instanci třídy spravující virtuální snímač vlhkosti a teploty:

    ```python
    sensor = DHT("11", 5)
    ```

    Tím se deklaruje instance třídy `DHT` která spravuje virtuální snímač **D**igital **H**umidity and **T**emperature. První parametr sděluje kódu, že použitý snímač je virtuální snímač *DHT11* . Druhý parametr sděluje kódu, že je snímač připojen k portu `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Za výše uvedený kód přidejte nekonečnou smyčku, která bude načítat hodnotu teplotního snímače a vypisovat ji do konzole:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Volání funkce `sensor.read()` vrací n-tici s vlhkostí a teplotou. Potřebujete pouze hodnotu teploty, takže vlhkost se ignoruje. Hodnota teploty se pak vypíše do konzole.

1. Na konec souboru přidejte krátké desetisekundové čekání `loop` protože úroveň teploty není třeba kontrolovat nepřetržitě. Čekání snižuje spotřebu energie zařízení.

    ```python
    time.sleep(10)
    ```

1. Spusťte aplikaci Python z terminálu VS Code s aktivovaným virtuálním prostředím pomocí následujícího příkazu:

    ```sh
    python app.py
    ```

1. V aplikaci CounterFit změňte hodnotu teplotního snímače, kterou aplikace načte. Můžete to udělat jedním ze dvou způsobů:

    * Zadejte číslo do pole *Hodnota* u teplotního snímače a potom klikněte na tlačítko **Nastavit** . Zadané číslo bude hodnotou vrácenou snímačem.

    * Zaškrtněte políčko *Náhodně* a zadejte hodnoty *Minimum* a *Maximum* , potom klikněte na tlačítko **Nastavit** . Pokaždé, když snímač načte hodnotu, načte náhodné číslo mezi hodnotami *Minimum* a *Maximum*.

    V konzole by se měly zobrazovat nastavené hodnoty. Změňte nastavení *Hodnota* nebo *Náhodně* a sledujte, jak se hodnota mění.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Tento kód najdete ve složce [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Program teplotního snímače úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->