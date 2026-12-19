# Detekce blízkosti – virtuální hardware IoT

V této části lekce přidáte do svého virtuálního zařízení IoT snímač vzdálenosti a budete z něj odečítat vzdálenost.

## Hardware

Virtuální zařízení IoT bude používat simulovaný snímač vzdálenosti.

Ve fyzickém zařízení IoT byste k detekci vzdálenosti použili snímač s laserovým modulem pro měření vzdálenosti.

### Přidání snímače vzdálenosti do CounterFit

Chcete-li použít virtuální snímač vzdálenosti, musíte ho přidat do aplikace CounterFit

#### Úkol – přidání snímače vzdálenosti do CounterFit

Přidejte snímač vzdálenosti do aplikace CounterFit.

1. Otevřete `fruit-quality-detector` kód ve VS Code a ujistěte se, že je aktivní virtuální prostředí.

1. Nainstalujte další balíček Pip, který nainstaluje shim CounterFit schopný komunikovat se snímači vzdálenosti simulací balíčku [balíček Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), balíčku Pythonu, který komunikuje se [snímačem vzdálenosti s dobou průletu VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Ujistěte se, že instalaci provádíte v terminálu s aktivním virtuálním prostředím.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Ujistěte se, že je spuštěná webová aplikace CounterFit

1. Vytvořte snímač vzdálenosti:

    1. V poli *Vytvořit snímač* v podokně *Snímače* rozbalte pole *Typ snímače* a vyberte možnost *Vzdálenost*.

    1. Ponechte *Jednotky* nastavené na `Millimeter`

    1. Tento snímač používá rozhraní I<sup>2</sup>C, proto nastavte adresu na `0x29`. U fyzického snímače VL53L0X by byla tato adresa pevně nastavená.

    1. Kliknutím na tlačítko **Přidat** vytvořte snímač vzdálenosti

    ![Nastavení snímače vzdálenosti](../../../../../translated_images/cs/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Snímač vzdálenosti se vytvoří a zobrazí v seznamu snímačů.

    ![Vytvořený snímač vzdálenosti](../../../../../translated_images/cs/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programování snímače vzdálenosti

Virtuální zařízení IoT lze nyní naprogramovat tak, aby používalo simulovaný snímač vzdálenosti.

### Úkol – programování snímače doby průletu

1. Vytvořte nový soubor v projektu `fruit-quality-detector` s názvem `distance-sensor.py`.

    > 💁 Snadno lze simulovat více zařízení IoT tak, že každé z nich umístíte do jiného souboru Pythonu a pak je spustíte současně.

1. Následujícím kódem navážete spojení s CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Pod něj přidejte následující kód:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Tím se importuje shim knihovny snímače pro snímač doby průletu VL53L0X.

1. Níže přidejte následující kód pro přístup ke snímači:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Tento kód deklaruje snímač vzdálenosti a poté ho spustí.

1. Nakonec přidejte nekonečnou smyčku pro odečítání vzdáleností:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tento kód čeká, až bude ze snímače možné načíst hodnotu, a pak ji vypíše do konzole.

1. Spusťte tento kód.

    > 💁 Nezapomeňte, že tento soubor se jmenuje `distance-sensor.py`! Spusťte ho pomocí Pythonu, nikoli `app.py`.

1. V konzoli se zobrazí naměřené vzdálenosti. Změnou hodnoty v CounterFit uvidíte, jak se naměřená hodnota mění, případně můžete použít náhodné hodnoty.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Tento kód najdete ve složce [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Program snímače blízkosti úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->