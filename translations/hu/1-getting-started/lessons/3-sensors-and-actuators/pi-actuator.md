# Éjszakai fény készítése – Raspberry Pi

A lecke ezen részében egy LED-et csatlakoztatsz a Raspberry Pi-hez, és éjszakai fényt készítesz vele.

## Hardver

Az éjszakai fényhez most már egy működtetőre is szükség van.

A működtető egy **LED**, olyan [fénykibocsátó dióda,](https://wikipedia.org/wiki/Light-emitting_diode) amely áram hatására fényt bocsát ki. Ez egy digitális működtető, amelynek 2 állapota van: be- és kikapcsolt. Az 1 érték elküldése bekapcsolja a LED-et, a 0 értéké pedig kikapcsolja. A LED egy külső Grove működtető, amelyet a Raspberry Pi-hez csatlakoztatott Grove Base hathez kell csatlakoztatni.

Az éjszakai fény működése pszeudokódban:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### A LED csatlakoztatása

A Grove LED egy modul része, amelyhez többféle LED tartozik, így kiválaszthatod a kívánt színt.

#### Feladat – a LED csatlakoztatása

Csatlakoztasd a LED-et.

![Egy Grove LED](../../../../../translated_images/hu/grove-led.6c853be93f473cf2.webp)

1. Válaszd ki a kedvenc LED-edet, és illeszd a lábait a LED-modul két furatába.

    A LED-ek fénykibocsátó diódák, a diódák pedig olyan elektronikus eszközök, amelyekben az áram csak egy irányba folyhat. Ez azt jelenti, hogy a LED-et a megfelelő irányban kell csatlakoztatni, különben nem fog működni.

    A LED egyik lába a pozitív, a másik a negatív érintkező. A LED nem teljesen kerek, az egyik oldala kissé laposabb. A laposabb oldal a negatív érintkező. Amikor csatlakoztatod a LED-et a modulhoz, ügyelj rá, hogy a lekerekített oldal melletti érintkezőt a következő jelölésű aljzathoz csatlakoztasd: **+** a modul külső szélén, a laposabb oldali érintkezőt pedig a modul közepe felőli aljzathoz.

1. A LED-modulon van egy fényerő-szabályozó gomb. Kezdetben állítsd a fényerőt a maximumra: egy kis csillagcsavarhúzóval forgasd el ütközésig az óramutató járásával ellentétes irányba.

1. Dugd a Grove-kábel egyik végét a LED-modul aljzatába. Csak egyféleképpen lehet bedugni.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a következő jelölésű digitális aljzathoz: **D5** a Pi-re csatlakoztatott Grove Base haten. Ez a balról számított második aljzat a GPIO-tüskék melletti aljzatsorban.

![A Grove LED a D5 aljzathoz csatlakoztatva](../../../../../translated_images/hu/pi-led.97f1d474981dc35d.webp)

## Az éjszakai fény programozása

Az éjszakai fény most már programozható a Grove fényérzékelő és a Grove LED segítségével.

### Feladat – az éjszakai fény programozása

Programozd az éjszakai fényt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul.

1. Nyisd meg a feladat előző részében létrehozott éjszakai fény projektet a VS Code-ban. Ezt a Pi-n közvetlenül futtatva vagy a Remote SSH bővítménnyel csatlakozva is megteheted.

1. Add hozzá a következő kódot a `app.py` fájlhoz, hogy importáld a szükséges könyvtárat. Ezt a fájl tetejére, a többi `import` sor alá kell beilleszteni.

    ```python
    from grove.grove_led import GroveLed
    ```

    A `from grove.grove_led import GroveLed` utasítás importálja a Grove Python-könyvtárakból a `GroveLed` modult. Ez a könyvtár a Grove LED vezérléséhez szükséges kódot tartalmazza.

1. Add hozzá a következő kódot a `light_sensor` deklaráció után, hogy létrehozd a LED-et kezelő osztály egy példányát:

    ```python
    led = GroveLed(5)
    ```

    A sor `led = GroveLed(5)` létrehozza a `GroveLed` osztály egy példányát, amely a **D5** tüskéhez csatlakozik – ez az a digitális Grove-tüske, amelyhez a LED kapcsolódik.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adj hozzá egy ellenőrzést a `while` cikluson belül, még a `time.sleep` előtt, amely ellenőrzi a fényerősséget, és be- vagy kikapcsolja a LED-et:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ez a kód ellenőrzi a `light` értéket. Ha ez 300-nál kisebb, meghívja a `on` metódust a `GroveLed` osztályból, amely 1-es digitális értéket küld a LED-nek, és bekapcsolja azt. Ha a fényérték legalább 300, meghívja a `off` metódust, amely 0-s digitális értéket küld a LED-nek, és kikapcsolja azt.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. A Python-alkalmazás futtatásához írd be a következő parancsot a VS Code termináljába:

    ```sh
    python3 app.py
    ```

    A fényértékek megjelennek a konzolon.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Takard le, majd tedd szabaddá a fényérzékelőt. Figyeld meg, hogy a LED akkor világít, ha a fényerősség legfeljebb 300, és akkor alszik ki, ha a fényerősség nagyobb 300-nál.

    > 💁 Ha a LED nem kapcsol be, ellenőrizd, hogy a megfelelő irányban csatlakozik-e, és a fényerő-szabályozó gomb maximumra van-e állítva.

![A Pi-hez csatlakoztatott LED be- és kikapcsol, ahogy változik a fényerősség](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Ezt a kódot megtalálod a [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) mappában.

😀 Sikeresen elkészítetted az éjszakai fény programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->