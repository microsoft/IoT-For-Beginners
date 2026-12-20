# Pridėkite jutiklį – Wio Terminal

Šioje pamokos dalyje naudosite Wio Terminal šviesos jutiklį.

## Aparatinė įranga

Šios pamokos jutiklis yra **šviesos jutiklis** kuris naudoja [fotodiodą](https://wikipedia.org/wiki/Photodiode) šviesai paversti elektriniu signalu. Tai analoginis jutiklis, siunčiantis sveikąjį skaičių nuo 0 iki 1 023, rodantį santykinį šviesos kiekį, kuris neatitinka jokio standartinio matavimo vieneto, pavyzdžiui, [liuksų](https://wikipedia.org/wiki/Lux).

Šviesos jutiklis įmontuotas Wio Terminal ir matomas pro permatomą plastikinį langelį galinėje pusėje.

![Šviesos jutiklis Wio Terminal galinėje pusėje](../../../../../translated_images/lt/wio-light-sensor.b1f529f3c95f5165.webp)

## Užprogramuokite šviesos jutiklį

Dabar įrenginį galima užprogramuoti naudoti įmontuotą šviesos jutiklį.

### Užduotis

Užprogramuokite įrenginį.

1. VS Code atidarykite naktinės lemputės projektą, kurį sukūrėte ankstesnėje šios užduoties dalyje

1. Pridėkite šią eilutę pačioje `setup` funkcijos apačioje:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Ši eilutė sukonfigūruoja kontaktus, naudojamus ryšiui su jutiklio aparatine įranga.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Ištrinkite `loop` funkcijos turinį.

1. Pridėkite šį kodą į dabar tuščią `loop` funkciją.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Šis kodas nuskaito analoginę reikšmę iš `WIO_LIGHT` kaiščio. Taip iš įmontuoto šviesos jutiklio nuskaitoma reikšmė nuo 0 iki 1 023. Ši reikšmė siunčiama į nuoseklųjį prievadą, kad vykdant šį kodą galėtumėte ją matyti Serial Monitor. `Serial.print` užrašo tekstą be naujos eilutės pabaigoje, todėl kiekviena eilutė prasidės `Light value:` ir baigsis tikrąja šviesos reikšme.

1. Pridėkite trumpą vienos sekundės delsą ((1 000 ms)) pabaigoje `loop` nes šviesos lygio nereikia tikrinti nuolat. Delsa sumažina įrenginio energijos sąnaudas.

    ```cpp
    delay(1000);
    ```

1. Vėl prijunkite Wio Terminal prie kompiuterio ir, kaip darėte anksčiau, įkelkite naują kodą.

1. Prisijunkite prie Serial Monitor. Šviesos reikšmės bus išvedamos į terminalą. Uždenkite ir atidenkite šviesos jutiklį Wio Terminal galinėje pusėje – reikšmės keisis.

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

> 💁 Šį kodą rasite aplanke [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) aplanke.

😀 Sėkmingai pridėjote jutiklį prie naktinės lemputės programos!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->