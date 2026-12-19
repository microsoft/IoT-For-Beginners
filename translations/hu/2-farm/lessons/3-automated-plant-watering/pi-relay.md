# Relé vezérlése – Raspberry Pi

A lecke ezen részében a talajnedvesség-érzékelő mellett egy relét is csatlakoztatsz a Raspberry Pihez, és a talaj nedvességszintje alapján fogod vezérelni.

## Hardver

A Raspberry Pihez egy relére van szükség.

A használandó relé egy [Grove relé](https://www.seeedstudio.com/Grove-Relay.html), egy alaphelyzetben nyitott relé (ami azt jelenti, hogy a kimeneti áramkör nyitott, vagyis nincs csatlakoztatva, amikor a relé nem kap jelet) , és akár 250 V-os, 10 A-es kimeneti áramkörök kezelésére is alkalmas.

Ez egy digitális működtetőelem, ezért a Grove Base Haton található egyik digitális érintkezőhöz csatlakozik.

### A relé csatlakoztatása

A Grove relé csatlakoztatható a Raspberry Pihez.

#### Feladat

Csatlakoztasd a relét.

![Egy Grove relé](../../../../../translated_images/hu/grove-relay.d426958ca210fbd0.webp)

1. Dugd be egy Grove-kábel egyik végét a relén található aljzatba. Csak egyféleképpen illeszthető be.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a **D5** jelzésű digitális aljzathoz a Pihez csatlakoztatott Grove Base Haton. Ez az aljzat a GPIO-tüskék melletti aljzatsorban balról a második. Hagyd a talajnedvesség-érzékelőt a **A0** aljzathoz csatlakoztatva.

![A D5 aljzathoz csatlakoztatott Grove relé és az A0 aljzathoz csatlakoztatott talajnedvesség-érzékelő](../../../../../translated_images/hu/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Szúrd a talajnedvesség-érzékelőt a földbe, ha az előző lecke óta még nem tetted meg.

## A relé programozása

Most már programozhatod a Raspberry Pi-t a csatlakoztatott relé használatára.

### Feladat

Programozd be az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Nyisd meg a `soil-moisture-sensor` projektet az előző leckéből a VS Code-ban, ha még nincs megnyitva. Ehhez a projekthez fogsz hozzáadni.

1. Add hozzá a következő kódot a `app.py` fájlhoz, a meglévő importálások alá:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Ez az utasítás importálja a `GroveRelay` elemet a Grove Python-könyvtárakból, hogy kapcsolatba léphessen a Grove relével.

1. Add hozzá a következő kódot a `ADC` osztály deklarációja alá egy `GroveRelay` példány létrehozásához:

    ```python
    relay = GroveRelay(5)
    ```

    Ez a kód egy relét hoz létre a következő érintkező használatával: **D5**, amely az a digitális érintkező, amelyhez a relét csatlakoztattad.

1. A relé működésének teszteléséhez add hozzá a következő kódot a `while True:` ciklushoz:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    A kód bekapcsolja a relét, vár 0,5 másodpercet, majd kikapcsolja.

1. Futtasd a Python-alkalmazást. A relé 10 másodpercenként be- és kikapcsol, a be- és kikapcsolás között fél másodperces szünettel. Hallani fogod, ahogy a relé bekapcsol, majd kikapcsol. A Grove kártyán lévő LED világít, amikor a relé be van kapcsolva, majd kialszik, amikor a relé kikapcsol.

    ![A relé be- és kikapcsolása](../../../../../images/relay-turn-on-off.gif)

## A relé vezérlése a talaj nedvessége alapján

Most, hogy a relé működik, a talajnedvesség-értékek alapján vezérelheted.

### Feladat

Vezéreld a relét.

1. Töröld a relé teszteléséhez hozzáadott 3 kódsort. Cseréld le őket a következő kódra:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Ez a kód lekéri a talajnedvesség-érzékelő által mért nedvességszintet. Ha az érték meghaladja a 450-et, bekapcsolja a relét, majd kikapcsolja, amikor az érték 450 alá csökken.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Futtasd a Python-alkalmazást. A talaj nedvességszintjétől függően a relé be- vagy kikapcsol. Próbáld ki száraz talajban, majd adj hozzá vizet.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ezt a kódot a [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) mappában találod.

😀 Sikeresen elkészítetted a talajnedvesség-érzékelővel vezérelt reléprogramot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->