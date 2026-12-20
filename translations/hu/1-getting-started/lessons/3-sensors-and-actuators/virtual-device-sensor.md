# Éjszakai fény készítése – virtuális IoT-hardver

A lecke ezen részében fényérzékelőt ad hozzá a virtuális IoT-eszközéhez.

## Virtuális hardver

Az éjszakai fényhez egy érzékelőre van szükség, amelyet a CounterFit alkalmazásban hozunk létre.

Az érzékelő egy **fényérzékelő**. Egy fizikai IoT-eszközben ez egy [fotodióda](https://wikipedia.org/wiki/Photodiode) amely a fényt elektromos jellé alakítja. A fényérzékelők analóg érzékelők, amelyek egész számértéket küldenek, amely a fény relatív mennyiségét jelzi, és nem felel meg semmilyen szabványos mértékegységnek, például a [luxnak](https://wikipedia.org/wiki/Lux).

### Érzékelők hozzáadása a CounterFithez

Virtuális fényérzékelő használatához hozzá kell adnia azt a CounterFit alkalmazáshoz

#### Feladat – érzékelők hozzáadása a CounterFithez

Adja hozzá a fényérzékelőt a CounterFit alkalmazáshoz.

1. Győződjön meg arról, hogy a CounterFit webalkalmazás fut a feladat előző részéből. Ha nem fut, indítsa el.

1. Hozzon létre egy fényérzékelőt:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyissa le az *Érzékelő típusa* mezőt, és válassza a *Fény*.

    1. Hagyja az *Egységek* beállítást *NoUnits*

    1. Győződjön meg arról, hogy a *Tű* beállítása *0*

    1. Válassza a **Hozzáadás** gombot a 0-s tűre csatlakoztatott fényérzékelő létrehozásához

    ![A fényérzékelő beállításai](../../../../../translated_images/hu/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Létrejön a fényérzékelő, és megjelenik az érzékelők listájában.

    ![A létrehozott fényérzékelő](../../../../../translated_images/hu/counterfit-light-sensor.5d0f5584df56b90f.webp)

## A fényérzékelő programozása

Az eszköz most már programozható a beépített fényérzékelő használatára.

### Feladat – a fényérzékelő programozása

Programozza az eszközt.

1. Nyissa meg a feladat előző részében létrehozott éjszakai fény projektet a VS Code-ban. Szükség esetén zárja be, majd hozza létre újra a terminált, hogy meggyőződjön arról, hogy a virtuális környezetet használja.

1. Nyissa meg a `app.py` fájlt

1. Adja hozzá a következő kódot a `app.py` fájl tetejéhez, a többi `import` utasítás mellé, hogy importálja a szükséges könyvtárakat:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Az `import time` utasítás importálja a Python `time` modult, amelyet a feladat későbbi részében használunk.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Adja hozzá a következő kódot a fájl aljához, hogy létrehozza a fényérzékelőt kezelő osztályok példányait:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A sor `light_sensor = GroveLightSensor(0)` létrehozza a `GroveLightSensor` osztály egy példányát, amely a következő tűhöz csatlakozik: **0** a CounterFit Grove azon tűjéhez, amelyhez a fényérzékelő csatlakozik.

1. A fenti kód után adjon hozzá egy végtelen ciklust, amely lekérdezi a fényérzékelő értékét, és kiírja azt a konzolra:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Ez a `light` tulajdonság használatával olvassa be az aktuális fényerősséget a `GroveLightSensor` osztályból. Ez a tulajdonság a tű analóg értékét olvassa be. Ezután ez az érték megjelenik a konzolon.

1. Adjon hozzá egy rövid, egy másodperces várakozást a `while` ciklus végéhez, mivel nem szükséges folyamatosan ellenőrizni a fényerősséget. A várakozás csökkenti az eszköz energiafogyasztását.

    ```python
    time.sleep(1)
    ```

1. A VS Code termináljában futtassa a következő parancsot a Python-alkalmazás elindításához:

    ```sh
    python3 app.py
    ```

    A fényértékek megjelennek a konzolon. Kezdetben ez az érték 0 lesz.

1. A CounterFit alkalmazásban módosítsa a fényérzékelő által szolgáltatott értéket. Ezt kétféleképpen teheti meg:

    * Adjon meg egy számot a *Érték* mezőben a fényérzékelőnél, majd válassza a **Beállítás** gombot. A megadott szám lesz az érzékelő által visszaadott érték.

    * Jelölje be a *Véletlenszerű* jelölőnégyzetet, majd adjon meg egy *Min* és *Max* értéket, majd válassza a **Beállítás** gombot. Az érzékelő minden egyes értékbeolvasáskor véletlenszerű számot olvas be a következő értékek között: *Min* és *Max*.

    A beállított értékek megjelennek a konzolon. Módosítsa az *Érték* vagy a *Véletlenszerű* beállításokat az érték megváltoztatásához.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Ezt a kódot a következő mappában találja: [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) mappa.

😀 Sikeresen elkészítette az éjszakai fény programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->