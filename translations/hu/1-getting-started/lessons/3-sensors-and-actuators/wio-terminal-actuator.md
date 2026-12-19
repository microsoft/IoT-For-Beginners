# Éjszakai fény készítése – Wio Terminal

A lecke ezen részében egy LED-et csatlakoztatsz a Wio Terminalhoz, és éjszakai fényt készítesz belőle.

## Hardver

Az éjszakai fényhez most egy működtetőre van szükség.

A működtető egy **LED**, egy [fénykibocsátó dióda](https://wikipedia.org/wiki/Light-emitting_diode) amely fényt bocsát ki, amikor áram folyik át rajta. Ez egy digitális működtető, amelynek két állapota van: be- és kikapcsolt. Az 1-es érték bekapcsolja a LED-et, a 0 pedig kikapcsolja. Ez egy külső Grove működtető, amelyet a Wio Terminalhoz kell csatlakoztatni.

Az éjszakai fény működésének pszeudokódja:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### A LED csatlakoztatása

A Grove LED egy modulként kapható, amelyen többféle LED közül választhatsz színt.

#### Feladat – a LED csatlakoztatása

Csatlakoztasd a LED-et.

![Egy Grove LED](../../../../../translated_images/hu/grove-led.6c853be93f473cf2.webp)

1. Válaszd ki a kedvenc LED-edet, és illeszd a lábait a LED-modul két nyílásába.

    A LED-ek fénykibocsátó diódák, a diódák pedig olyan elektronikus eszközök, amelyekben az áram csak egy irányba folyhat. Ez azt jelenti, hogy a LED-et a megfelelő irányban kell csatlakoztatni, különben nem fog működni.

    A LED egyik lába a pozitív, a másik a negatív érintkező. A LED nem teljesen kerek, az egyik oldala kissé laposabb. A kissé laposabb oldal a negatív érintkező. Amikor a LED-et a modulhoz csatlakoztatod, ügyelj arra, hogy a lekerekített oldalhoz tartozó érintkezőt a következővel jelölt aljzatba csatlakoztasd: **+** jelzésű aljzatba a modul külső oldalán, a laposabb oldalt pedig a modul közepe felé eső aljzatba.

1. A LED-modulon van egy forgatógomb, amellyel szabályozhatod a fényerőt. Kezdetben állítsd a legnagyobb értékre: egy kis csillagfejű csavarhúzóval forgasd el ütközésig az óramutató járásával ellentétes irányba.

1. Dugd a Grove-kábel egyik végét a LED-modul aljzatába. Csak egyféleképpen illeszkedik.

1. Miután leválasztottad a Wio Terminalt a számítógépről vagy más áramforrásról, csatlakoztasd a Grove-kábel másik végét a Wio Terminal jobb oldali Grove-aljzatához, a képernyő felől nézve. Ez az aljzat van a legtávolabb a bekapcsológombtól.

    > 💁 A jobb oldali Grove-aljzat analóg vagy digitális érzékelőkkel és működtetőkkel használható. A bal oldali aljzat csak I<sup>2</sup>C- és digitális érzékelőkhöz, illetve működtetőkhöz használható. Az I<sup>2</sup>C-ről egy későbbi leckében lesz szó.

![A jobb oldali aljzathoz csatlakoztatott Grove LED](../../../../../translated_images/hu/wio-led.265a1897e72d7f21.webp)

## Az éjszakai fény programozása

Az éjszakai fény most már programozható a beépített fényérzékelő és a Grove LED segítségével.

### Feladat – az éjszakai fény programozása

Programozd az éjszakai fényt.

1. Nyisd meg VS Code-ban az éjszakai fény projektet, amelyet ennek a feladatnak az előző részében hoztál létre.

1. Add hozzá a következő sort a(z) `setup` függvény végéhez:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Ez a sor beállítja a LED-del a Grove-porton keresztül kommunikáló érintkezőt.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Add hozzá a következő kódot közvetlenül a `delay` elé a loop függvényben:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Ez a kód ellenőrzi a `light` értéket. Ha ez kisebb 300-nál, akkor egy `HIGH` értéket küld a `D0` digitális érintkezőre. Ez a `HIGH` érték 1, így bekapcsolja a LED-et. Ha a fény erőssége legalább 300, akkor egy `LOW` értéket küld az érintkezőre, így kikapcsolja a LED-et.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Csatlakoztasd újra a Wio Terminalt a számítógéphez, és töltsd fel az új kódot az előzőek szerint.

1. Csatlakozz a Serial Monitorhoz. A fényerősség értékei megjelennek a terminálban.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Takard le, majd fedd fel a fényérzékelőt. Figyeld meg, hogy a LED akkor világít, ha a fényerősség legfeljebb 300, és akkor alszik ki, ha az érték nagyobb 300-nál.

![A Wio Terminalhoz csatlakoztatott LED be- és kikapcsol, ahogy változik a fényerősség](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Ezt a kódot a [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) mappában találod.

😀 Sikeresen elkészítetted az éjszakai fény programját!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->