# Relé vezérlése – Virtuális IoT-hardver

A lecke ezen részében a talajnedvesség-érzékelő mellett egy relét is hozzáad a virtuális IoT-eszközéhez, és a talaj nedvességtartalma alapján vezérli azt.

## Virtuális hardver

A virtuális IoT-eszköz egy szimulált Grove relét fog használni. Így ez a labor ugyanúgy működik, mint egy fizikai Grove relével felszerelt Raspberry Pi esetén.

Egy fizikai IoT-eszközben a relé alaphelyzetben nyitott relé lenne (ami azt jelenti, hogy a kimeneti áramkör nyitott, vagyis nincs csatlakoztatva, amikor nem érkezik jel a reléhez). Egy ilyen relé akár 250 V-os és 10 A-es kimeneti áramköröket is képes kezelni.

### A relé hozzáadása a CounterFit alkalmazáshoz

Virtuális relé használatához hozzá kell adnia azt a CounterFit alkalmazáshoz

#### Feladat

Adja hozzá a relét a CounterFit alkalmazáshoz.

1. Nyissa meg a `soil-moisture-sensor` az előző leckéből származó projektet a VS Code-ban, ha még nincs megnyitva. Ehhez a projekthez fog hozzáadni.

1. Győződjön meg arról, hogy a CounterFit webalkalmazás fut

1. Hozzon létre egy relét:

    1. A *Működtető létrehozása* mezőben, a *Működtetők* panelen nyissa le a *Működtető típusa* mezőt, és válassza ki a *Relé*.

    1. Állítsa a *Érintkező* értékét erre: *5*

    1. Válassza a **Hozzáadás** gombot a relé létrehozásához az 5-ös érintkezőn

    ![A relé beállításai](../../../../../translated_images/hu/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    A relé létrejön, és megjelenik a működtetők listájában.

    ![A létrehozott relé](../../../../../translated_images/hu/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## A relé programozása

A talajnedvesség-érzékelő alkalmazása most már beprogramozható a virtuális relé használatára.

### Feladat

Programozza be a virtuális eszközt.

1. Nyissa meg a `soil-moisture-sensor` az előző leckéből származó projektet a VS Code-ban, ha még nincs megnyitva. Ehhez a projekthez fog hozzáadni.

1. Adja hozzá a következő kódot a `app.py` fájlhoz, a meglévő importálások alá:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Ez az utasítás importálja a `GroveRelay` elemet a Grove Python shim-könyvtárakból, hogy kapcsolatba léphessen a virtuális Grove relével.

1. Adja hozzá a következő kódot a `ADC` osztály deklarációja alá egy `GroveRelay` példány létrehozásához:

    ```python
    relay = GroveRelay(5)
    ```

    Ez a kód egy relét hoz létre a következő érintkező használatával: **5**, ahhoz az érintkezőhöz, amelyhez a relét csatlakoztatta.

1. Annak teszteléséhez, hogy működik-e a relé, adja hozzá a következőt a `while True:` ciklushoz:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    A kód bekapcsolja a relét, vár 0,5 másodpercet, majd kikapcsolja.

1. Futtassa a Python-alkalmazást. A relé 10 másodpercenként be- és kikapcsol, a be- és kikapcsolás között fél másodperc késleltetéssel. A CounterFit alkalmazásban láthatja, ahogy a virtuális relé zár és nyit a relé be- és kikapcsolásakor.

    ![A virtuális relé be- és kikapcsolása](../../../../../images/virtual-relay-turn-on-off.gif)

## A relé vezérlése a talajnedvesség alapján

Most, hogy működik a relé, a talajnedvesség-értékekre reagálva vezérelhető.

### Feladat

Vezérelje a relét.

1. Törölje a relé teszteléséhez hozzáadott 3 kódsort. Helyettesítse őket a következő kóddal:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ez a kód ellenőrzi a talajnedvesség-érzékelő talajnedvesség-értékét. Ha az érték nagyobb 450-nél, bekapcsolja a relét; ha 450 alá csökken, kikapcsolja.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Futtassa a Python-alkalmazást. Látni fogja, hogy a relé a talaj nedvességtartalmától függően be- vagy kikapcsol. Módosítsa az érzékelő *Érték* vagy *Véletlenszerű* beállításait, hogy lássa az érték változását.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ezt a kódot a következő helyen találja: [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) mappában.

😀 Sikeresen elkészítette a relét vezérlő virtuális talajnedvesség-érzékelő programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->