# Talajnedvesség mérése – virtuális IoT-hardver

A lecke ezen részében egy kapacitív talajnedvesség-érzékelőt adsz hozzá a virtuális IoT-eszközödhöz, és leolvasod az értékeit.

## Virtuális hardver

A virtuális IoT-eszköz egy szimulált Grove kapacitív talajnedvesség-érzékelőt fog használni. Így ez a labor ugyanúgy működik, mint amikor egy fizikai Grove kapacitív talajnedvesség-érzékelővel felszerelt Raspberry Pi-t használsz.

Egy fizikai IoT-eszközben a talajnedvesség-érzékelő kapacitív érzékelő lenne, amely a talaj kapacitásának érzékelésével méri a talaj nedvességtartalmát. Ez a tulajdonság a talaj nedvességtartalmának változásával együtt változik. A talaj nedvességtartalmának növekedésével a feszültség csökken.

Ez egy analóg érzékelő, ezért egy szimulált 10 bites ADC-t használ az 1 és 1 023 közötti értékek jelentésére.

### A talajnedvesség-érzékelő hozzáadása a CounterFithez

Virtuális talajnedvesség-érzékelő használatához hozzá kell adnod azt a CounterFit alkalmazáshoz.

#### Feladat – A talajnedvesség-érzékelő hozzáadása a CounterFithez

Add hozzá a talajnedvesség-érzékelőt a CounterFit alkalmazáshoz.

1. Hozz létre egy új Python-alkalmazást a számítógépeden egy ilyen nevű mappában: `soil-moisture-sensor` egy ilyen nevű fájllal: `app.py` valamint egy Python virtuális környezettel, és add hozzá a CounterFit pip-csomagokat.

    > ⚠️ Szükség esetén lásd [az 1. leckében található útmutatót egy CounterFit Python-projekt létrehozásáról és beállításáról](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Győződj meg arról, hogy a CounterFit webalkalmazás fut.

1. Hozz létre egy talajnedvesség-érzékelőt:

    1. A *Érzékelő létrehozása* mezőben, az *Érzékelők* panelen nyisd le az *Érzékelőtípus* mezőt, majd válaszd ki a *Talajnedvesség*.

    1. Hagyd a *Mértékegységek* beállítást *Nincs mértékegység*

    1. Győződj meg arról, hogy a *Tű* értéke *0*

    1. Válaszd ki a **Hozzáadás** gombot a *Talajnedvesség* érzékelő létrehozásához a 0-s tűn

    ![A talajnedvesség-érzékelő beállításai](../../../../../translated_images/hu/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    A talajnedvesség-érzékelő létrejön, és megjelenik az érzékelők listájában.

    ![A létrehozott talajnedvesség-érzékelő](../../../../../translated_images/hu/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## A talajnedvesség-érzékelő alkalmazás programozása

A talajnedvesség-érzékelő alkalmazása most már programozható a CounterFit-érzékelők használatával.

### Feladat – A talajnedvesség-érzékelő alkalmazás programozása

Programozd a talajnedvesség-érzékelő alkalmazást.

1. Győződj meg arról, hogy a `soil-moisture-sensor` alkalmazás meg van nyitva a VS Code-ban

1. Nyisd meg a `app.py` fájlt

1. Add hozzá a következő kódot a(z) `app.py` elejéhez, hogy az alkalmazás csatlakozzon a CounterFithez:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Add hozzá a következő kódot a(z) `app.py` fájlhoz a szükséges könyvtárak importálásához:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    A `import time` utasítás importálja a `time` modult, amelyet később használunk ebben a feladatban.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Add hozzá az alábbi kódot, hogy létrehozd a(z) `ADC` osztály egy példányát:

    ```python
    adc = ADC()
    ```

1. Adj hozzá egy végtelen ciklust, amely a 0-s tűn lévő ADC-ről olvas, és az eredményt a konzolra írja. Ezután a ciklus az olvasások között 10 másodpercet várakozhat.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. A CounterFit alkalmazásban módosítsd az alkalmazás által leolvasandó talajnedvesség-érzékelő értékét. Ezt kétféleképpen teheted meg:

    * Írj be egy számot a talajnedvesség-érzékelő *Érték* mezőjébe, majd válaszd a **Beállítás** gombot. A beírt szám lesz az érzékelő által visszaadott érték.

    * Jelöld be a *Véletlenszerű* jelölőnégyzetet, majd adj meg egy *Min.* és egy *Max.* értéket, aztán válaszd a **Beállítás** gombot. Az érzékelő minden leolvasáskor egy véletlenszerű számot ad vissza a következő értékek között: *Min.* és *Max.*.

1. Futtasd a Python-alkalmazást. A talajnedvesség-mérések megjelennek a konzolon. Módosítsd az *Érték* vagy a *Véletlenszerű* beállításokat, és figyeld meg, hogyan változik az érték.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Ezt a kódot a(z) [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) mappában találod.

Sikeresen elkészítetted a talajnedvesség-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->