# Éjszakai fény készítése – virtuális IoT-hardver

A lecke ezen részében LED-et adsz hozzá a virtuális IoT-eszközödhöz, és éjszakai fényt készítesz vele.

## Virtuális hardver

Az éjszakai fényhez egy működtetőelemre van szükség, amelyet a CounterFit alkalmazásban hozhatsz létre.

A működtetőelem egy **LED**. Egy fizikai IoT-eszközben ez egy [fénykibocsátó dióda](https://wikipedia.org/wiki/Light-emitting_diode) lenne, amely akkor bocsát ki fényt, amikor áram folyik át rajta. Ez egy digitális működtetőelem, amelynek két állapota van: be és ki. Az 1-es érték küldése bekapcsolja a LED-et, a 0-s értéké pedig kikapcsolja.

Az éjszakai fény logikája pszeudokódban:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### A működtetőelem hozzáadása a CounterFithez

Virtuális LED használatához hozzá kell adnod azt a CounterFit alkalmazáshoz

#### Feladat – működtetőelem hozzáadása a CounterFithez

Add hozzá a LED-et a CounterFit alkalmazáshoz.

1. Győződj meg róla, hogy a CounterFit webalkalmazás fut a feladat előző részéből. Ha nem fut, indítsd el, és add hozzá újra a fényérzékelőt.

1. Hozz létre egy LED-et:

    1. A *Működtetőelem létrehozása* mezőben, a *Működtetőelem* panelen nyisd le a *Működtetőelem típusa* mezőt, és válaszd a *LED*.

    1. Állítsd a *érintkezőt* értékét erre: *5*

    1. Válaszd ki a **Hozzáadás** gombot, hogy létrehozd a LED-et az 5-ös érintkezőn

    ![A LED beállításai](../../../../../translated_images/hu/counterfit-create-led.ba9db1c9b8c622a6.webp)

    A LED létrejön, és megjelenik a működtetőelemek listájában.

    ![A létrehozott LED](../../../../../translated_images/hu/counterfit-led.c0ab02de6d256ad8.webp)

    Miután létrehoztad a LED-et, a színét a *Szín* választóval módosíthatod. Válaszd a **Beállítás** gombot a szín módosításához, miután kiválasztottad azt.

### Az éjszakai fény programozása

Most már beprogramozhatod az éjszakai fényt a CounterFit fényérzékelő és LED használatával.

#### Feladat – az éjszakai fény programozása

Programozd be az éjszakai fényt.

1. Nyisd meg VS Code-ban az éjszakai fény projektjét, amelyet a feladat előző részében hoztál létre. Ha szükséges, zárd be, majd hozd létre újra a terminált, hogy megbizonyosodj arról, hogy a virtuális környezetet használja.

1. Nyisd meg a `app.py` fájlt

1. Add hozzá a következő kódot a `app.py` fájlhoz egy szükséges könyvtár importálásához. Ezt a fájl tetejére, a többi `import` sor alá kell beilleszteni.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    A `from counterfit_shims_grove.grove_led import GroveLed` utasítás importálja a `GroveLed` elemet a CounterFit Grove shim Python-könyvtáraiból. Ez a könyvtár olyan kódot tartalmaz, amellyel kapcsolatba léphetsz a CounterFit alkalmazásban létrehozott LED-del.

1. Add hozzá a következő kódot a `light_sensor` deklaráció után, hogy példányosítsd a LED-et kezelő osztályt:

    ```python
    led = GroveLed(5)
    ```

    A sor `led = GroveLed(5)` létrehoz egy példányt a `GroveLed` osztályból, amely a **5** érintkezőhöz kapcsolódik – ahhoz a CounterFit Grove-érintkezőhöz, amelyhez a LED csatlakozik.

1. Adj hozzá egy ellenőrzést a `while` ciklusba, még a `time.sleep` előtt, hogy ellenőrizd a fényerősséget, és be- vagy kikapcsold a LED-et:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Ez a kód ellenőrzi a `light` értéket. Ha ez kisebb 300-nál, meghívja a `on` osztály `GroveLed` metódusát, amely 1-es digitális értéket küld a LED-nek, így bekapcsolja azt. Ha a fényérték legalább 300, akkor a `off` metódust hívja meg, amely 0-s digitális értéket küld a LED-nek, így kikapcsolja azt.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. A Python-alkalmazás futtatásához futtasd a következő parancsot a VS Code termináljában:

    ```sh
    python3 app.py
    ```

    A fényértékek megjelennek a konzolon.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Módosítsd a *Érték* vagy a *Véletlenszerű* beállításokat, hogy a fényerősség 300 alatti és feletti értékek között változzon. A LED be- és kikapcsol.

![A LED be- és kikapcsol a CounterFit alkalmazásban, ahogy változik a fényerősség](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Ezt a kódot a következő helyen találod: [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) mappa.

😀 Sikeresen elkészítetted az éjszakai fényt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->