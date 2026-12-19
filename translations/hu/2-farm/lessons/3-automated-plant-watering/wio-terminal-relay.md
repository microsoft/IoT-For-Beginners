# Relé vezérlése – Wio Terminal

A lecke ezen részében a talajnedvesség-érzékelő mellett egy relét is csatlakoztatsz a Wio Terminalhoz, és a talaj nedvességszintje alapján vezérled.

## Hardver

A Wio Terminalhoz egy relére van szükség.

A használandó relé egy [Grove relé](https://www.seeedstudio.com/Grove-Relay.html), egy alaphelyzetben nyitott relé (vagyis a kimeneti áramkör nyitott, azaz nincs csatlakoztatva, amikor nem érkezik jel a reléhez) amely akár 250 V-os és 10 A-es kimeneti áramkörök kezelésére is alkalmas.

Ez egy digitális működtető, ezért a Wio Terminal digitális lábaihoz csatlakozik. A kombinált analóg/digitális portot már használja a talajnedvesség-érzékelő, ezért ezt a másik porthoz csatlakoztasd, amely egy kombinált I<sub>2</sub>C- és digitális port.

### A relé csatlakoztatása

A Grove relé a Wio Terminal digitális portjához csatlakoztatható.

#### Feladat

Csatlakoztasd a relét.

![Egy Grove relé](../../../../../translated_images/hu/grove-relay.d426958ca210fbd0.webp)

1. Dugd a Grove-kábel egyik végét a relé aljzatába. Csak egyféleképpen illeszkedik.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más áramforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal bal oldali Grove-aljzatához, ha a képernyő felől nézed. A talajnedvesség-érzékelőt hagyd a jobb oldali aljzatban.

![A bal oldali aljzathoz csatlakoztatott Grove relé, a jobb oldali aljzathoz csatlakoztatott talajnedvesség-érzékelővel](../../../../../translated_images/hu/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Szúrd a talajnedvesség-érzékelőt a földbe, ha az előző lecke óta még nem tetted meg.

## A relé programozása

Most már beprogramozhatod a Wio Terminalt a csatlakoztatott relé használatára.

### Feladat

Programozd be az eszközt.

1. Nyisd meg a `soil-moisture-sensor` projektet az előző leckéből a VS Code-ban, ha még nincs megnyitva. Ezt a projektet fogod kiegészíteni.

2. Ehhez a működtetőhöz nem tartozik könyvtár – digitális működtető, amelyet magas vagy alacsony jellel lehet vezérelni. Bekapcsolásához magas jelet küldesz a lábra (3,3 V), kikapcsolásához pedig alacsony jelet (0 V)küldesz. Ehhez a beépített Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) függvényt használhatod. Kezdd azzal, hogy hozzáadod a következő kódot a `setup` függvény végéhez, hogy a kombinált I<sub>2</sub>C/digitális port kimeneti lábként működjön, és feszültséget küldhessen a relének:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` a kombinált I<sub>2</sub>C/digitális port száma.

1. Annak teszteléséhez, hogy működik-e a relé, add hozzá a következő kódot a `loop` függvényhez, az utolsó `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    A kód magas jelet ír a reléhez csatlakoztatott lábra, hogy bekapcsolja, majd 500 ms-ig vár (fél másodpercig), végül alacsony jelet ír, hogy kikapcsolja a relét.

1. Fordítsd le, majd töltsd fel a kódot a Wio Terminalra.

1. Feltöltés után a relé 10 másodpercenként be- és kikapcsol, a be- és kikapcsolás között fél másodperces késleltetéssel. Hallani fogod, ahogy a relé bekapcsoláskor, majd kikapcsoláskor kattan. A Grove panelen lévő LED világít, amikor a relé be van kapcsolva, és kialszik, amikor ki van kapcsolva.

    ![A relé be- és kikapcsolása](../../../../../images/relay-turn-on-off.gif)

## A relé vezérlése a talaj nedvessége alapján

Most, hogy a relé működik, a talajnedvesség-értékek alapján vezérelheted.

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

    Ez a kód lekérdezi a talajnedvesség-érzékelővel mért nedvességszintet. Ha az érték meghaladja a 450-et, bekapcsolja a relét, és kikapcsolja, ha 450 alá csökken.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Fordítsd le, majd töltsd fel a kódot a Wio Terminalra.

1. Figyeld az eszközt a soros monitoron. Látni fogod, hogy a relé a talaj nedvességszintjétől függően be- vagy kikapcsol. Próbáld ki száraz földben, majd adj hozzá vizet.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Ezt a kódot a következő mappában találod: [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) mappa.

😀 Sikeresen elkészült a talajnedvesség-érzékelővel vezérelt reléprogram!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->