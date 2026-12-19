# Detekce blízkosti – Raspberry Pi

V této části lekce připojíte k Raspberry Pi snímač blízkosti a budete z něj odečítat vzdálenost.

## Hardware

Raspberry Pi potřebuje snímač blízkosti.

Použitý snímač je [snímač vzdálenosti Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Tento snímač používá laserový měřicí modul k detekci vzdálenosti. Jeho rozsah je 10 mm až 2000 mm (1 cm–2 m), přičemž v tomto rozsahu hlásí hodnoty poměrně přesně; vzdálenosti nad 1000 mm hlásí jako 8109 mm.

Laserový dálkoměr se nachází na zadní straně snímače, tedy na opačné straně, než je konektor Grove.

Jde o snímač I<sup>2</sup>C.

### Připojte snímač Time of Flight

Snímač Grove Time of Flight lze připojit k Raspberry Pi.

#### Úkol – připojení snímače Time of Flight

Připojte snímač Time of Flight.

![Snímač Grove Time of Flight](../../../../../translated_images/cs/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Jeden konec kabelu Grove zapojte do konektoru na snímači Time of Flight. Lze ho zapojit pouze jedním směrem.

1. Když je Raspberry Pi vypnuté, připojte druhý konec kabelu Grove k jedné ze zásuvek I<sup>2</sup>C označených **I<sup>2</sup>C** na rozšiřující desce Grove Base HAT připojené k Pi. Tyto zásuvky jsou ve spodní řadě, na opačné straně než piny GPI a vedle slotu pro kabel kamery.

![Snímač Grove Time of Flight připojený k zásuvce I²C](../../../../../translated_images/cs/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Naprogramujte snímač Time of Flight

Nyní lze Raspberry Pi naprogramovat tak, aby používalo připojený snímač Time of Flight.

### Úkol – naprogramování snímače Time of Flight

Naprogramujte zařízení.

1. Zapněte Pi a počkejte, až se spustí.

1. Otevřete soubor `fruit-quality-detector` ve VS Code, buď přímo na Pi, nebo se připojte pomocí rozšíření Remote SSH.

1. Nainstalujte balíček Pip rpi-vl53l0x, balíček Pythonu, který komunikuje se snímačem vzdálenosti Time-of-Flight VL53L0X. Nainstalujte ho pomocí tohoto příkazu pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Vytvořte v tomto projektu nový soubor s názvem `distance-sensor.py`.

    > 💁 Snadný způsob, jak simulovat více zařízení IoT, je vytvořit pro každé z nich samostatný soubor Pythonu a pak je spustit současně.

1. Do tohoto souboru přidejte následující kód:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Tím se importuje knihovna sběrnice Grove I<sup>2</sup>C a knihovna snímače pro základní hardware zabudovaný ve snímači Grove Time of Flight.

1. Pod tento kód přidejte následující kód pro přístup ke snímači:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Tento kód deklaruje snímač vzdálenosti využívající sběrnici Grove I<sup>2</sup>C a poté snímač spustí.

1. Nakonec přidejte nekonečnou smyčku pro odečítání vzdáleností:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Tento kód počká, až bude ze snímače připravena hodnota k načtení, a poté ji vypíše do konzole.

1. Spusťte tento kód.

    > 💁 Nezapomeňte, že tento soubor se jmenuje `distance-sensor.py`! Spusťte jej pomocí Pythonu, nikoli `app.py`.

1. V konzoli se budou zobrazovat naměřené vzdálenosti. Umístěte objekty blízko snímače a uvidíte naměřenou vzdálenost:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Dálkoměr se nachází na zadní straně snímače, proto při měření vzdálenosti použijte správnou stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/cs/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Tento kód najdete ve složce [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program snímače blízkosti funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->