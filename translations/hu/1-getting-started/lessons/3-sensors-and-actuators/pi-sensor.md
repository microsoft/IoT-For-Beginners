# Építs éjszakai fényt – Raspberry Pi

A lecke ezen részében fényérzékelőt adsz a Raspberry Pi-hez.

## Hardver

A leckéhez használt érzékelő egy **fényérzékelő** , amely [fotodiódát](https://wikipedia.org/wiki/Photodiode) használ a fény elektromos jellé alakítására. Ez egy analóg érzékelő, amely 0 és 1000 közötti egész értéket küld, jelezve a fény relatív mennyiségét, amely nem feleltethető meg semmilyen szabványos mértékegységnek, például [luxnak](https://wikipedia.org/wiki/Lux).

A fényérzékelő egy külső Grove-érzékelő, és a Raspberry Pi Grove Base HAT-jához kell csatlakoztatni.

### A fényérzékelő csatlakoztatása

A fényerő mérésére használt Grove fényérzékelőt a Raspberry Pi-hez kell csatlakoztatni.

#### Feladat – a fényérzékelő csatlakoztatása

Csatlakoztasd a fényérzékelőt

![Egy Grove fényérzékelő](../../../../../translated_images/hu/grove-light-sensor.b8127b7c434e632d.webp)

1. Csatlakoztasd egy Grove-kábel egyik végét a fényérzékelőmodul aljzatához. Csak egyféleképpen illeszkedik bele.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a következő jelölésű analóg aljzathoz: **A0** a Pi-re szerelt Grove Base HAT-on. Ez az aljzat a jobb széltől a második, a GPIO-tüskék melletti aljzatsorban.

![A0 aljzathoz csatlakoztatott Grove fényérzékelő](../../../../../translated_images/hu/pi-light-sensor.66cc1e31fa48cd7d.webp)

## A fényérzékelő programozása

Most már programozhatod az eszközt a Grove fényérzékelő használatával.

### Feladat – a fényérzékelő programozása

Programozd az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Nyisd meg a feladat előző részében létrehozott éjszakai fény projektet a VS Code-ban. Ezt megteheted közvetlenül a Pi-n, vagy a Remote SSH bővítménnyel csatlakozva.

1. Nyisd meg a `app.py` fájlt, és törölj belőle minden kódot

1. Add hozzá a következő kódot a `app.py` fájlhoz a szükséges könyvtárak importálásához:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Az `import time` utasítás importálja a `time` modult, amelyet a feladat későbbi részében fogunk használni.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Add hozzá a következő kódot a fentiek után egy, a fényérzékelőt kezelő osztály példányának létrehozásához:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A sor `light_sensor = GroveLightSensor(0)` létrehozza a `GroveLightSensor` osztály egy példányát, amely a következő tűhöz csatlakozik: **A0** – ez az az analóg Grove-tű, amelyhez a fényérzékelő csatlakozik.

1. A fényérzékelő értékének lekérdezéséhez és konzolra írásához adj egy végtelen ciklust a fenti kód után:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Ez a(z) `light` osztály `GroveLightSensor` tulajdonságával olvassa le az aktuális fényszintet 0–1023-as skálán. Ez a tulajdonság a tű analóg értékét olvassa be, majd kiírja azt a konzolra.

1. Adj hozzá egy rövid, egy másodperces várakozást a(z) `loop` végére, mivel a fényszintet nem kell folyamatosan ellenőrizni. A várakozás csökkenti az eszköz energiafogyasztását.

    ```python
    time.sleep(1)
    ```

1. A VS Code termináljában futtasd a következő parancsot a Python-alkalmazás indításához:

    ```sh
    python3 app.py
    ```

    A fényértékek megjelennek a konzolon. Takard le, majd fedd fel a fényérzékelőt, és az értékek megváltoznak:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) mappa.

😀 Sikeresen hozzáadtál egy érzékelőt az éjszakai fény programjához!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->