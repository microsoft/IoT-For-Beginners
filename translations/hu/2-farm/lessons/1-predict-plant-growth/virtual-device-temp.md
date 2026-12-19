# Hőmérséklet mérése – Virtuális IoT-hardver

A lecke ezen részében hőmérséklet-érzékelőt adsz hozzá a virtuális IoT-eszközödhöz.

## Virtuális hardver

A virtuális IoT-eszköz egy szimulált Grove digitális páratartalom- és hőmérséklet-érzékelőt fog használni. Így ez a labor ugyanazt a feladatot valósítja meg, mint egy fizikai Grove DHT11 érzékelővel felszerelt Raspberry Pi.

Az érzékelő egyesít egy **hőmérséklet-érzékelőt** és egy **páratartalom-érzékelőt**, de ebben a laborban csak a hőmérséklet-érzékelő részegységre van szükséged. Egy fizikai IoT-eszközben a hőmérséklet-érzékelő egy [termisztor](https://wikipedia.org/wiki/Thermistor) lenne, amely a hőmérséklet változásakor az ellenállás változását érzékeli. A hőmérséklet-érzékelők általában digitális érzékelők, amelyek belsőleg átszámítják a mért ellenállást Celsius-fokban megadott hőmérsékletté (vagy kelvinné, illetve Fahrenheit-fokká).

### Érzékelők hozzáadása a CounterFithez

Virtuális páratartalom- és hőmérséklet-érzékelő használatához hozzá kell adnod a két érzékelőt a CounterFit alkalmazáshoz

#### Feladat – érzékelők hozzáadása a CounterFithez

Add hozzá a páratartalom- és hőmérséklet-érzékelőt a CounterFit alkalmazáshoz.

1. Hozz létre egy új Python-alkalmazást a számítógépeden egy ilyen nevű mappában: `temperature-sensor` egyetlen ilyen nevű fájllal: `app.py` és egy Python virtuális környezettel, majd add hozzá a CounterFit pip-csomagokat.

    > ⚠️ Ha szükséges, tekintsd meg [az 1. leckében található útmutatót CounterFit Python-projekt létrehozásához és beállításához](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Telepíts egy további Pip-csomagot, amely telepíti a DHT11 érzékelő CounterFit shimjét. Ügyelj arra, hogy a telepítést olyan terminálból végezd, amelyben aktiválva van a virtuális környezet.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Győződj meg róla, hogy fut a CounterFit webalkalmazás

1. Hozz létre egy páratartalom-érzékelőt:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyisd le az *Érzékelő típusa* mezőt, és válaszd ki a *Páratartalom*.

    1. Hagyd a *Mértékegység* értékét *Százalék*

    1. Ellenőrizd, hogy a *Érintkező* értéke *5*

    1. Válaszd ki a **Hozzáadás** gombot, hogy létrehozd az 5-ös érintkezőre csatlakozó páratartalom-érzékelőt

    ![A páratartalom-érzékelő beállításai](../../../../../translated_images/hu/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Létrejön a páratartalom-érzékelő, és megjelenik az érzékelők listájában.

    ![A létrehozott páratartalom-érzékelő](../../../../../translated_images/hu/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Hozz létre egy hőmérséklet-érzékelőt:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyisd le az *Érzékelő típusa* mezőt, és válaszd ki a *Hőmérséklet*.

    1. Hagyd a *Mértékegység* értékét *Celsius*

    1. Ellenőrizd, hogy a *Érintkező* értéke *6*

    1. Válaszd ki a **Hozzáadás** gombot, hogy létrehozd a 6-os érintkezőre csatlakozó hőmérséklet-érzékelőt

    ![A hőmérséklet-érzékelő beállításai](../../../../../translated_images/hu/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Létrejön a hőmérséklet-érzékelő, és megjelenik az érzékelők listájában.

    ![A létrehozott hőmérséklet-érzékelő](../../../../../translated_images/hu/counterfit-temperature-sensor.f0560236c96a9016.webp)

## A hőmérséklet-érzékelő alkalmazás programozása

A hőmérséklet-érzékelő alkalmazás most már programozható a CounterFit érzékelőinek használatával.

### Feladat – a hőmérséklet-érzékelő alkalmazás programozása

Programozd a hőmérséklet-érzékelő alkalmazást.

1. Győződj meg róla, hogy a `temperature-sensor` alkalmazás meg van nyitva a VS Code-ban

1. Nyisd meg a `app.py` fájlt

1. Add hozzá a következő kódot a `app.py` elejéhez, hogy az alkalmazás kapcsolódjon a CounterFithez:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add hozzá a következő kódot a `app.py` fájlhoz a szükséges könyvtárak importálásához:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    A `from seeed_dht import DHT` utasítás importálja a `DHT` érzékelőosztályt, amellyel egy virtuális Grove hőmérséklet-érzékelővel léphetsz kapcsolatba a `counterfit_shims_seeed_python_dht` modul shimjének használatával.

1. A fenti kód után add hozzá a következő kódot, hogy létrehozd a virtuális páratartalom- és hőmérséklet-érzékelőt kezelő osztály egy példányát:

    ```python
    sensor = DHT("11", 5)
    ```

    Ez létrehozza a `DHT` osztály egy példányát, amely a virtuális **D**igitális **P**áratartalom- és **H**őmérséklet-érzékelőt kezeli. Az első paraméter azt jelzi a kódnak, hogy az érzékelő egy virtuális *DHT11* érzékelő. A második paraméter azt jelzi a kódnak, hogy az érzékelő a következő portra csatlakozik: `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. A fenti kód után adj hozzá egy végtelen ciklust, amely lekéri a hőmérséklet-érzékelő értékét, és kiírja a konzolra:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A `sensor.read()` hívás a páratartalom és a hőmérséklet értékét tartalmazó rendezett párt ad vissza. Neked csak a hőmérséklet értékére van szükséged, ezért a páratartalmat figyelmen kívül hagyod. Ezután a hőmérséklet értéke kiíródik a konzolra.

1. Adj hozzá egy rövid, tíz másodperces várakozást a `loop` végére, mivel a hőmérsékleti értékeket nem kell folyamatosan ellenőrizni. A várakozás csökkenti az eszköz energiafogyasztását.

    ```python
    time.sleep(10)
    ```

1. Aktivált virtuális környezet mellett futtasd a következő parancsot a VS Code termináljából a Python-alkalmazás indításához:

    ```sh
    python app.py
    ```

1. A CounterFit alkalmazásban módosítsd a hőmérséklet-érzékelő értékét, amelyet az alkalmazás beolvas. Ezt kétféleképpen teheted meg:

    * Írj be egy számot a hőmérséklet-érzékelő *Érték* mezőjébe, majd válaszd ki a **Beállítás** gombot. A beírt szám lesz az érzékelő által visszaadott érték.

    * Jelöld be a *Véletlenszerű* jelölőnégyzetet, és írd be a *Minimum* és a *Maximum* értékét, majd válaszd ki a **Beállítás** gombot. Az érzékelő minden leolvasáskor véletlenszerű számot ad vissza a *Minimum* és a *Maximum*.

    érték között. A konzolon meg kell jelennie az általad beállított értékeknek. Módosítsd az *Érték* vagy a *Véletlenszerű* beállításokat, és figyeld meg, hogyan változik az érték.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) mappa.

😀 Sikeresen elkészítetted a hőmérséklet-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->