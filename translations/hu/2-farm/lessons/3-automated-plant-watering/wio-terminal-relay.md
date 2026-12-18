# Relé vezérlése – Wio Terminal

A lecke ezen részében a talajnedvesség-érzékelő mellett egy relét is csatlakoztatsz a Wio Terminalhoz, és a talaj nedvességtartalma alapján vezérled.

## Hardver

A Wio Terminalhoz egy relére van szükség.

A használni kívánt relé egy [Grove relé](https://www.seeedstudio.com/Grove-Relay.html), alaphelyzetben nyitott relé (ami azt jelenti, hogy a kimeneti áramkör nyitott, vagyis nincs csatlakoztatva, amikor nem érkezik jel a reléhez) amely akár 250 V-os és 10 A-es kimeneti áramkörök kezelésére is alkalmas.

Ez egy digitális működtetőelem, ezért a Wio Terminal digitális tüskéihez csatlakozik. A kombinált analóg/digitális portot már használja a talajnedvesség-érzékelő, ezért ezt a másik porthoz kell csatlakoztatni, amely egy kombinált I<sub>2</sub>C- és digitális port.

### A relé csatlakoztatása

A Grove relé a Wio Terminal digitális portjához csatlakoztatható.

#### Feladat

Csatlakoztasd a relét.

![Egy Grove relé](../../../../../translated_images/hu/grove-relay.d426958ca210fbd0.webp)

1. Dugd be a Grove-kábel egyik végét a relé aljzatába. Csak egyféleképpen illeszkedik.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más áramforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal bal oldali Grove-aljzatához, a képernyő felől nézve. Hagyd a talajnedvesség-érzékelőt a jobb oldali aljzathoz csatlakoztatva.

![A Grove relé a bal oldali aljzathoz, a talajnedvesség-érzékelő pedig a jobb oldali aljzathoz csatlakoztatva](../../../../../translated_images/hu/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Szúrd a talajnedvesség-érzékelőt a földbe, ha az előző lecke óta még nem tetted meg.

## A relé programozása

Most már beprogramozhatod a Wio Terminalt a csatlakoztatott relé használatára.

### Feladat

Programozd be az eszközt.

1. Nyisd meg a `soil-moisture-sensor` projektet az előző leckéből a VS Code-ban, ha még nincs megnyitva. Ezt a projektet fogod bővíteni.

2. Ehhez a működtetőelemhez nincs könyvtár – digitális működtetőelem, amelyet magas vagy alacsony jellel lehet vezérelni. A bekapcsolásához magas jelet kell küldeni a tüskére (3,3 V), a kikapcsolásához pedig alacsony jelet (0 V)kell küldeni. Ezt a beépített Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) függvénnyel teheted meg. Először add hozzá a következőket a `setup` függvény végéhez, hogy a kombinált I<sub>2</sub>C/digitális port kimeneti tüskeként legyen beállítva, és feszültséget küldhessen a relének:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` a kombinált I portszáma<sub>2</sub>C/digitális porté.

1. Annak ellenőrzéséhez, hogy működik-e a relé, add hozzá a következőket a `loop` függvényhez, az utolsó `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    A kód magas jelet ír arra a tüskére, amelyhez a relé csatlakozik, ezzel bekapcsolja, majd 500 ms-ig vár (fél másodpercig), végül alacsony jelet ír, és kikapcsolja a relét.

1. Fordítsd le és töltsd fel a kódot a Wio Terminalra.

1. A feltöltés után a relé 10 másodpercenként be- és kikapcsol, a be- és kikapcsolás között fél másodperces szünettel. Hallani fogod, ahogy a relé bekattan, majd kikapcsoláskor kattan egyet. A Grove panelen lévő LED világít, amikor a relé be van kapcsolva, és kialszik, amikor kikapcsol.

    ![A relé be- és kikapcsolása](../../../../../images/relay-turn-on-off.gif)

## A relé vezérlése a talajnedvesség alapján

Most, hogy működik a relé, a talajnedvesség mérései alapján is vezérelhető.

### Feladat

Vezéreld a relét.

1. Töröld a relé teszteléséhez hozzáadott 3 kódsort. Cseréld le őket a következő kódra:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Ez a kód lekéri a talajnedvesség-érzékelő által mért értéket. Ha az érték 450 fölött van, bekapcsolja a relét, majd 450 alá csökkenésekor kikapcsolja.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Fordítsd le és töltsd fel a kódot a Wio Terminalra.

1. Figyeld az eszközt a soros monitoron. Látni fogod, ahogy a relé a talajnedvesség értékétől függően be- vagy kikapcsol. Próbáld ki száraz talajban, majd adj hozzá vizet.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ezt a kódot a [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted a talajnedvesség-érzékelővel vezérelt relé programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->