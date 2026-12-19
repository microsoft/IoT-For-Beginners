# Közelség érzékelése – virtuális IoT-hardver

A lecke ezen részében közelségérzékelőt ad hozzá a virtuális IoT-eszközéhez, és leolvassa róla a távolságot.

## Hardver

A virtuális IoT-eszköz egy szimulált távolságérzékelőt fog használni.

Fizikai IoT-eszköz esetén lézeres távolságmérő modullal rendelkező érzékelőt használna a távolság érzékelésére.

### A távolságérzékelő hozzáadása a CounterFit alkalmazáshoz

Virtuális távolságérzékelő használatához hozzá kell adnia egyet a CounterFit alkalmazáshoz.

#### Feladat – távolságérzékelő hozzáadása a CounterFit alkalmazáshoz

Adja hozzá a távolságérzékelőt a CounterFit alkalmazáshoz.

1. Nyissa meg a `fruit-quality-detector` kódot a VS Code-ban, és ellenőrizze, hogy aktiválva van-e a virtuális környezet.

1. Telepítsen egy további Pip-csomagot a CounterFit olyan illesztőrétegének telepítéséhez, amely a következő szimulálásával képes kommunikálni a távolságérzékelőkkel: [rpi-vl53l0x Pip-csomag](https://pypi.org/project/rpi-vl53l0x/), egy Python-csomag, amely kapcsolatba lép egy [VL53L0X repülési idő elvén működő távolságérzékelővel](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Ügyeljen arra, hogy a telepítést olyan terminálból végezze, amelyben aktiválva van a virtuális környezet.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Ellenőrizze, hogy fut-e a CounterFit webalkalmazás.

1. Hozzon létre egy távolságérzékelőt:

    1. Az *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyissa le az *Érzékelőtípus* mezőt, és válassza a *Távolság*.

    1. A *Mértékegységek* mező értékét hagyja `Millimeter`

    1. Ez az érzékelő I<sup>2</sup>C-érzékelő, ezért állítsa a címét erre: `0x29`. Fizikai VL53L0X-érzékelő esetén ez a cím rögzítve lenne.

    1. Válassza a **Hozzáadás** gombot a távolságérzékelő létrehozásához.

    ![A távolságérzékelő beállításai](../../../../../translated_images/hu/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    A távolságérzékelő létrejön, és megjelenik az érzékelők listájában.

    ![A létrehozott távolságérzékelő](../../../../../translated_images/hu/counterfit-distance-sensor.079eefeeea0b68af.webp)

## A távolságérzékelő programozása

A virtuális IoT-eszköz most már beprogramozható a szimulált távolságérzékelő használatára.

### Feladat – a repülési idő érzékelő programozása

1. Hozzon létre egy új fájlt a `fruit-quality-detector` projektben, és nevezze el `distance-sensor.py`.

    > 💁 Több IoT-eszköz egyszerű szimulálásához mindegyiket külön Python-fájlban készítse el, majd futtassa őket egyszerre.

1. Indítson kapcsolatot a CounterFit alkalmazással a következő kóddal:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adja hozzá az alábbi kódot ez alá:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ez importálja a VL53L0X repülésiidő-érzékelő illesztőrétegét biztosító érzékelőkönyvtárat.

1. Ez alá adja hozzá a következő kódot az érzékelő eléréséhez:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Ez a kód deklarál egy távolságérzékelőt, majd elindítja azt.

1. Végül adjon hozzá egy végtelen ciklust a távolságok leolvasásához:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ez a kód megvárja, amíg az érzékelőből kiolvashatóvá válik egy érték, majd kiírja azt a konzolra.

1. Futtassa ezt a kódot.

    > 💁 Ne feledje, hogy a fájl neve `distance-sensor.py`! Ezt Python használatával futtassa, ne `app.py`.

1. A konzolon megjelennek a távolságmérések. Módosítsa az értéket a CounterFit alkalmazásban, hogy lássa, hogyan változik a mérés, vagy használjon véletlen értékeket.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Ezt a kódot a [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) mappában találja.

😀 Sikeresen elkészítette a közelségérzékelő programját.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->