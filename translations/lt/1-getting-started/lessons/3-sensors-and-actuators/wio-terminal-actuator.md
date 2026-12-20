# Sukurkite naktinę lemputę – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite šviesos diodą ir panaudosite jį naktinei lemputei sukurti.

## Aparatinė įranga

Naktinei lemputei dabar reikia vykdiklio.

Vykdiklis yra **šviesos diodas**, – [šviesos diodas](https://wikipedia.org/wiki/Light-emitting_diode) kuris skleidžia šviesą, kai juo teka srovė. Tai skaitmeninis vykdiklis, turintis 2 būsenas: įjungta ir išjungta. Nusiuntus reikšmę 1, šviesos diodas įsijungia, o nusiuntus 0 – išsijungia. Tai išorinis Grove vykdiklis, kurį reikia prijungti prie Wio Terminal.

Naktinės lemputės logika pseudokodu:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Prijunkite šviesos diodą

Grove šviesos diodas yra modulis su įvairiais šviesos diodais, todėl galite pasirinkti spalvą.

#### Užduotis – prijunkite šviesos diodą

Prijunkite šviesos diodą.

![Grove šviesos diodas](../../../../../translated_images/lt/grove-led.6c853be93f473cf2.webp)

1. Pasirinkite mėgstamą šviesos diodą ir įkiškite jo kojeles į dvi šviesos diodo modulio angas.

    Šviesos diodai yra diodai, o diodai – elektroniniai komponentai, kuriais srovė gali tekėti tik viena kryptimi. Tai reiškia, kad šviesos diodą reikia prijungti tinkama kryptimi, kitaip jis neveiks.

    Viena šviesos diodo kojelė yra teigiamas kontaktas, kita – neigiamas. Šviesos diodas nėra visiškai apvalus: viena jo pusė yra šiek tiek plokštesnė. Plokštesnė pusė žymi neigiamą kontaktą. Prijungdami šviesos diodą prie modulio įsitikinkite, kad kojelė ties apvaliąja puse prijungta prie lizdo, pažymėto **+** modulio išorinėje pusėje, o plokštesnė pusė – prie lizdo, esančio arčiau modulio vidurio.

1. Šviesos diodo modulyje yra sukama rankenėlė, kuria galima reguliuoti ryškumą. Iš pradžių nustatykite didžiausią ryškumą: mažu kryžminiu atsuktuvu sukite rankenėlę prieš laikrodžio rodyklę, kol ji nebesisuks.

1. Vieną Grove kabelio galą įkiškite į šviesos diodo modulio lizdą. Jį galima įkišti tik viena kryptimi.

1. Kai Wio Terminal atjungtas nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie dešiniojo Wio Terminal Grove lizdo, žiūrint į ekraną. Tai lizdas, esantis toliausiai nuo maitinimo mygtuko.

    > 💁 Dešinįjį Grove lizdą galima naudoti su analoginiais arba skaitmeniniais jutikliais ir vykdikliais. Kairysis lizdas skirtas tik I<sup>2</sup>C ir skaitmeniniams jutikliams bei vykdikliams. I<sup>2</sup>C bus aptarta vėlesnėje pamokoje.

![Grove šviesos diodas, prijungtas prie dešiniojo lizdo](../../../../../translated_images/lt/wio-led.265a1897e72d7f21.webp)

## Suprogramuokite naktinę lemputę

Dabar naktinę lemputę galima suprogramuoti naudojant įmontuotą šviesos jutiklį ir Grove šviesos diodą.

### Užduotis – suprogramuokite naktinę lemputę

Suprogramuokite naktinę lemputę.

1. Atidarykite VS Code ankstesnėje šios užduoties dalyje sukurtą naktinės lemputės projektą

1. Pridėkite šią eilutę į apačią `setup` funkcijos:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Ši eilutė sukonfigūruoja kontaktą, naudojamą ryšiui su šviesos diodu per Grove prievadą.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Pridėkite šį kodą iškart prieš `delay` ciklo funkcijoje:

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

    Šis kodas patikrina `light` reikšmę. Jei ji mažesnė nei 300, siunčiama `HIGH` reikšmė į `D0` skaitmeninį kontaktą. Ši `HIGH` yra reikšmė 1, todėl šviesos diodas įsijungia. Jei šviesos lygis yra 300 arba didesnis, į kontaktą siunčiama `LOW` reikšmė 0, todėl šviesos diodas išsijungia.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Vėl prijunkite Wio Terminal prie kompiuterio ir įkelkite naują kodą, kaip darėte anksčiau.

1. Prijunkite nuoseklųjį monitorių. Šviesos reikšmės bus rodomos terminale.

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

1. Uždenkite ir atidenkite šviesos jutiklį. Atkreipkite dėmesį, kad šviesos diodas įsijungia, kai šviesos lygis yra 300 arba mažesnis, ir išsijungia, kai jis yra didesnis nei 300.

![Prie Wio Terminal prijungtas šviesos diodas įsijungia ir išsijungia keičiantis šviesos lygiui](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Šį kodą rasite aplanke [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Naktinės lemputės programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->