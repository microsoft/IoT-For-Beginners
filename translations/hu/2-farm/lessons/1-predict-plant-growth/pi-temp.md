# Hőmérséklet mérése – Raspberry Pi

A lecke ezen részében hőmérséklet-érzékelőt csatlakoztatsz a Raspberry Pihez.

## Hardver

A használandó érzékelő egy [DHT11 páratartalom- és hőmérséklet-érzékelő](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), amely két érzékelőt egyesít egyetlen csomagban. Ez meglehetősen népszerű megoldás; számos kereskedelmi forgalomban kapható érzékelő egyesíti a hőmérséklet, a páratartalom, esetenként pedig a légköri nyomás mérését. A hőmérséklet-érzékelő egy negatív hőmérsékleti együtthatójú (NTC) termisztor, vagyis olyan termisztor, amelynek ellenállása a hőmérséklet emelkedésével csökken.

Ez digitális érzékelő, ezért beépített ADC-vel rendelkezik, amely a hőmérséklet- és páratartalom-adatokat tartalmazó digitális jelet állít elő, amelyet a mikrokontroller le tud olvasni.

### A hőmérséklet-érzékelő csatlakoztatása

A Grove hőmérséklet-érzékelő csatlakoztatható a Raspberry Pihez.

#### Feladat

Csatlakoztasd a hőmérséklet-érzékelőt

![Egy Grove hőmérséklet-érzékelő](../../../../../translated_images/hu/grove-dht11.07f8eafceee17004.webp)

1. Dugd be a Grove-kábel egyik végét a páratartalom- és hőmérséklet-érzékelő aljzatába. Csak egyféleképpen illeszthető be.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a digitális aljzatba, amelynek jelölése **D5** és a Pihez csatlakoztatott Grove Base haton található. Ez az aljzat a balról második, a GPIO-tüskék melletti aljzatsorban.

![A Grove hőmérséklet-érzékelő az A0 aljzathoz csatlakoztatva](../../../../../translated_images/hu/pi-temperature-sensor.3ff82fff672c8e56.webp)

## A hőmérséklet-érzékelő programozása

Most már beprogramozhatod az eszközt a csatlakoztatott hőmérséklet-érzékelő használatára.

### Feladat

Programozd be az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy csatlakozz a Remote SSH bővítményen keresztül.

    > ⚠️ Szükség esetén lásd [az 1. leckében található útmutatót a VS Code beállításához és elindításához](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. A terminálból hozz létre egy új mappát a `pi` felhasználó saját könyvtárában, ezen a néven `temperature-sensor`. Hozz létre ebben a mappában egy fájlt a következő néven `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Nyisd meg ezt a mappát a VS Code-ban

1. A hőmérséklet- és páratartalom-érzékelő használatához egy további Pip-csomagot kell telepíteni. A VS Code termináljából futtasd a következő parancsot a Pip-csomag Pi-re telepítéséhez:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Add hozzá a következő kódot a `app.py` fájlhoz a szükséges könyvtárak importálásához:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Az `from seeed_dht import DHT` utasítás importálja a `DHT` érzékelőosztályt a Grove hőmérséklet-érzékelő kezeléséhez a `seeed_dht` modulból.

1. A fenti kód után add hozzá a következő kódot az osztály egy példányának létrehozásához, amely kezeli a hőmérséklet-érzékelőt:

    ```python
    sensor = DHT("11", 5)
    ```

    Ez létrehoz egy példányt a `DHT` osztályból, amely a **Digit**ális **P**áratartalom és **Hő**mérséklet-érzékelőt kezeli. Az első paraméter azt adja meg a kódnak, hogy a használt érzékelő a *DHT11* érzékelő – a használt könyvtár az érzékelő más változatait is támogatja. A második paraméter azt adja meg a kódnak, hogy az érzékelő a Grove Base hat digitális portjára csatlakozik: `D5` -ra.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. A fenti kód után adj hozzá egy végtelen ciklust, amely lekéri a hőmérséklet-érzékelő értékét, és kiírja a konzolra:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A `sensor.read()` hívás egy páratartalomból és hőmérsékletből álló tuple-t ad vissza. Csak a hőmérséklet értékére van szükséged, ezért a páratartalom értékét figyelmen kívül hagyjuk. Ezután a hőmérséklet értéke kiíródik a konzolra.

1. A `loop` végére tegyél egy rövid, tíz másodperces várakozást, mivel nem szükséges folyamatosan ellenőrizni a hőmérsékletet. A várakozás csökkenti az eszköz energiafogyasztását.

    ```python
    time.sleep(10)
    ```

1. A Python-alkalmazás futtatásához futtasd a következőt a VS Code termináljából:

    ```sh
    python3 app.py
    ```

    A konzolban meg kell jelenniük a hőmérsékleti értékeknek. Melegítsd fel valamivel az érzékelőt – például nyomd rá a hüvelykujjad, vagy használj ventilátort –, és figyeld meg, hogyan változnak az értékek:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) mappa.

😀 Sikeresen elkészítetted a hőmérséklet-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->