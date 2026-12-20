# Talajnedvesség mérése – Raspberry Pi

A lecke ezen részében egy kapacitív talajnedvesség-érzékelőt csatlakoztatsz a Raspberry Pihez, és leolvasod az értékeit.

## Hardver

A Raspberry Pihez kapacitív talajnedvesség-érzékelő szükséges.

Az érzékelő, amelyet használni fogsz, egy [kapacitív talajnedvesség-érzékelő](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), amely a talaj kapacitásának érzékelésével méri a talaj nedvességtartalmát. Ez a tulajdonság a talaj nedvességtartalmának változásával változik. A talaj nedvességtartalmának növekedésével a feszültség csökken.

Ez egy analóg érzékelő, ezért analóg érintkezőt használ, a Pi Grove Base Hatjában található 10 bites ADC pedig 1–1 023 közötti digitális jellé alakítja a feszültséget. Ezután az I<sup>2</sup>C-n keresztül, a Pi GPIO-érintkezőin továbbítja a jelet.

### Csatlakoztasd a talajnedvesség-érzékelőt

A Grove talajnedvesség-érzékelő csatlakoztatható a Raspberry Pihez.

#### Feladat – csatlakoztasd a talajnedvesség-érzékelőt

Csatlakoztasd a talajnedvesség-érzékelőt.

![Egy Grove talajnedvesség-érzékelő](../../../../../translated_images/hu/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Dugd be egy Grove-kábel egyik végét a talajnedvesség-érzékelő aljzatába. Csak egyféleképpen illeszkedik bele.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a **A0** jelzésű analóg aljzatba a Pihez csatlakoztatott Grove Base Haten. Ez az aljzat jobbról a második, a GPIO-érintkezők melletti aljzatsoron.

![A Grove talajnedvesség-érzékelő az A0 aljzathoz csatlakoztatva](../../../../../translated_images/hu/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Szúrd a talajnedvesség-érzékelőt a talajba. Van rajta egy „legmagasabb helyzetet jelölő vonal” – egy fehér csík az érzékelőn. Az érzékelőt eddig a vonalig szúrd a talajba, de ne azon túl.

![A Grove talajnedvesség-érzékelő a talajban](../../../../../translated_images/hu/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programozd be a talajnedvesség-érzékelőt

A Raspberry Pi most már beprogramozható a csatlakoztatott talajnedvesség-érzékelő használatára.

### Feladat – programozd be a talajnedvesség-érzékelőt

Programozd be az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy csatlakozz a Remote SSH bővítménnyel.

    > ⚠️ Szükség esetén hivatkozhatsz a következőre: [a VS Code beállítására és elindítására vonatkozó útmutató a nightlight 1. leckéjében](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. A terminálból hozz létre egy új mappát a `pi` felhasználó saját könyvtárában, a következő néven `soil-moisture-sensor`. Ebben a mappában hozz létre egy fájlt a következő néven `app.py`.

1. Nyisd meg ezt a mappát a VS Code-ban.

1. Add hozzá a következő kódot a `app.py` fájlhoz a szükséges könyvtárak importálásához:

    ```python
    import time
    from grove.adc import ADC
    ```

    A `import time` utasítás importálja a `time` modult, amelyet később használunk ebben a feladatban.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Az alábbi kóddal hozz létre egy példányt a `ADC` osztályból:

    ```python
    adc = ADC()
    ```

1. Adj hozzá egy végtelen ciklust, amely az A0 érintkezőn keresztül olvas az ADC-ről, majd kiírja az eredményt a konzolra. A ciklus ezután 10 másodpercet várhat a következő leolvasásig.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Futtasd a Python-alkalmazást. A talajnedvesség-mérések megjelennek a konzolon. Öntözd meg a talajt, vagy vedd ki belőle az érzékelőt, és figyeld meg az érték változását.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    A fenti mintakimeneten látható, hogy a víz hozzáadásával csökken a feszültség.

> 💁 Ezt a kódot a következő helyen találod: [kód/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) mappában.

😀 Sikeresen elkészítetted a talajnedvesség-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->