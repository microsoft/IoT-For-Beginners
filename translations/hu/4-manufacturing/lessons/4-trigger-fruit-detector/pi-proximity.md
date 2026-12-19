# Közelség érzékelése – Raspberry Pi

A lecke ezen részében egy közelségérzékelőt csatlakoztatsz a Raspberry Pihez, és távolságot mérsz vele.

## Hardver

A Raspberry Pihez közelségérzékelőre van szükség.

Az általad használt érzékelő egy [Grove Time of Flight távolságérzékelő](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ez az érzékelő lézeres távolságmérő modullal érzékeli a távolságot. A hatótávolsága 10 mm és 2000 mm között van (1 cm – 2 m), és ezen a tartományon belül meglehetősen pontos értékeket ad meg. Az 1000 mm feletti távolságokat 8109 mm-ként jelzi.

A lézeres távolságmérő az érzékelő hátoldalán található, a Grove-csatlakozóval ellentétes oldalon.

Ez egy I<sup>2</sup>C-érzékelő.

### A time-of-flight érzékelő csatlakoztatása

A Grove time-of-flight érzékelő csatlakoztatható a Raspberry Pihez.

#### Feladat – csatlakoztasd a time-of-flight érzékelőt

Csatlakoztasd a time-of-flight érzékelőt.

![Egy Grove time-of-flight érzékelő](../../../../../translated_images/hu/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Dugd be egy Grove-kábel egyik végét a time-of-flight érzékelő csatlakozójába. Csak egyféleképpen illeszkedik bele.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a következő I<sup>2</sup>C jelzésű aljzatok egyikéhez **I<sup>2</sup>C** a Pihez csatlakoztatott Grove Base HAT-en. Ezek az aljzatok az alsó sorban vannak, a GPI-tüskékkel ellentétes végén, a kamera kábelének nyílása mellett.

![A Grove time-of-flight érzékelő csatlakoztatva az I²C-aljzathoz](../../../../../translated_images/hu/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## A time-of-flight érzékelő programozása

Most már beprogramozhatod a Raspberry Pi-t a csatlakoztatott time-of-flight érzékelő használatára.

### Feladat – programozd be a time-of-flight érzékelőt

Programozd be az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Nyisd meg a `fruit-quality-detector` kódot a VS Code-ban, akár közvetlenül a Pi-n, akár a Remote SSH-bővítményen keresztül csatlakozva.

1. Telepítsd az rpi-vl53l0x Pip-csomagot, egy olyan Python-csomagot, amely VL53L0X time-of-flight távolságérzékelővel kommunikál. Telepítsd ezzel a pip-paranccsal

    ```sh
    pip install rpi-vl53l0x
    ```

1. Hozz létre egy új fájlt ebben a projektben, ennek a neve legyen `distance-sensor.py`.

    > 💁 Több IoT-eszköz szimulálásának egyszerű módja, ha mindegyikhez külön Python-fájlt használsz, majd egyszerre futtatod őket.

1. Add hozzá a következő kódot ehhez a fájlhoz:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ez importálja a Grove I<sup>2</sup>C buszkönyvtárát, valamint a Grove time-of-flight érzékelőbe épített érzékelő hardveréhez tartozó könyvtárat.

1. Ez alá add hozzá a következő kódot az érzékelő eléréséhez:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Ez a kód egy távolságérzékelőt hoz létre a Grove I<sup>2</sup>C busz használatával, majd elindítja az érzékelőt.

1. Végül adj hozzá egy végtelen ciklust a távolságok leolvasásához:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Ez a kód megvárja, hogy az érzékelőtől beolvasható érték érkezzen, majd kiírja azt a konzolra.

1. Futtasd ezt a kódot.

    > 💁 Ne feledd, hogy ennek a fájlnak a neve `distance-sensor.py`! Ügyelj arra, hogy ezt Pythonon keresztül futtasd, ne `app.py`.

1. A konzolon megjelennek a távolságmérések. Helyezz tárgyakat az érzékelő közelébe, és látni fogod a mért távolságot:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    A távolságmérő az érzékelő hátoldalán található, ezért távolságméréskor ügyelj arra, hogy a megfelelő oldalt használd.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/hu/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ezt a kódot megtalálod a [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) mappában.

😀 Sikeresen elkészítetted a közelségérzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->