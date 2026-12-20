# Sukurkite naktinę lemputę – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite LED ir panaudosite jį naktinei lemputei sukurti.

## Aparatinė įranga

Naktinei lemputei dabar reikia vykdiklio.

Vykdiklis yra **LED**, – [šviesos diodas](https://wikipedia.org/wiki/Light-emitting_diode) kuris skleidžia šviesą, kai juo teka elektros srovė. Tai skaitmeninis vykdiklis, turintis 2 būsenas: įjungtą ir išjungtą. Pasiuntus reikšmę 1, LED įsijungia, o pasiuntus 0 – išsijungia. LED yra išorinis Grove vykdiklis, kurį reikia prijungti prie Raspberry Pi Grove Base Hat.

Naktinės lemputės veikimo logika pseudokodu:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Prijunkite LED

Grove LED tiekiamas kaip modulis su keliais LED, tad galite pasirinkti jų spalvą.

#### Užduotis – prijunkite LED

Prijunkite LED.

![Grove LED](../../../../../translated_images/lt/grove-led.6c853be93f473cf2.webp)

1. Pasirinkite patinkantį LED ir įkiškite jo kojeles į dvi LED modulio skylutes.

    LED yra šviesos diodas, o diodai – elektroniniai įtaisai, kuriais srovė gali tekėti tik viena kryptimi. Todėl LED reikia prijungti tinkama kryptimi, kitaip jis neveiks.

    Viena LED kojelė yra teigiamas kontaktas, kita – neigiamas. LED nėra visiškai apvalus – viena jo pusė yra šiek tiek plokštesnė. Plokštesnė pusė yra neigiamas kontaktas. Prijungdami LED prie modulio įsitikinkite, kad kojelė plokščiojoje pusėje prijungta prie lizdo, pažymėto **+** modulio išorinėje pusėje, o plokščioji pusė – prie lizdo, esančio arčiau modulio vidurio.

1. LED modulyje yra ryškumo reguliavimo rankenėlė. Iš pradžių nustatykite didžiausią ryškumą: mažu kryžminiu atsuktuvu sukite rankenėlę prieš laikrodžio rodyklę iki pat galo.

1. Vieną Grove kabelio galą įkiškite į LED modulio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie skaitmeninio lizdo, pažymėto **D5** prie Pi prijungtame Grove Base Hat. Šis lizdas yra antras iš kairės, lizdų eilėje šalia GPIO kontaktų.

![Grove LED, prijungtas prie D5 lizdo](../../../../../translated_images/lt/pi-led.97f1d474981dc35d.webp)

## Užprogramuokite naktinę lemputę

Dabar naktinę lemputę galima užprogramuoti naudojant Grove šviesos jutiklį ir Grove LED.

### Užduotis – užprogramuokite naktinę lemputę

Užprogramuokite naktinę lemputę.

1. Įjunkite Pi ir palaukite, kol jis pasileis

1. Atidarykite ankstesnėje šios užduoties dalyje sukurtą naktinės lemputės projektą VS Code aplinkoje. Jis gali veikti tiesiogiai Pi įrenginyje arba prie jo galite prisijungti naudodami Remote SSH plėtinį.

1. Pridėkite šį kodą į `app.py` failą, kad būtų galima importuoti reikiamą biblioteką. Jį reikia pridėti viršuje, po kitomis `import` eilutėmis.

    ```python
    from grove.grove_led import GroveLed
    ```

    Teiginys `from grove.grove_led import GroveLed` importuoja `GroveLed` iš Grove Python bibliotekų. Šioje bibliotekoje yra kodas, skirtas sąveikauti su Grove LED.

1. Pridėkite šį kodą po `light_sensor` deklaracijos, kad sukurtumėte LED valdančios klasės egzempliorių:

    ```python
    led = GroveLed(5)
    ```

    Eilutė `led = GroveLed(5)` sukuria klasės `GroveLed` egzempliorių, prijungtą prie kontakto **D5** – skaitmeninio Grove kontakto, prie kurio prijungtas LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Pridėkite patikrą į `while` ciklą, prieš `time.sleep` patikrą, kad būtų patikrintas apšvietimo lygis ir LED įjungtas arba išjungtas:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Šis kodas patikrina `light` reikšmę. Jei ji mažesnė nei 300, iškviečiamas klasės `on` metodas `GroveLed` ir į LED siunčiama skaitmeninė reikšmė 1, jį įjungiant. Jei apšvietimo reikšmė yra 300 arba didesnė, iškviečiamas `off` metodas ir į LED siunčiama skaitmeninė reikšmė 0, jį išjungiant.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python3 app.py
    ```

    Šviesos reikšmės bus išvedamos į konsolę.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Uždenkite ir atidenkite šviesos jutiklį. Atkreipkite dėmesį, kad LED įsižiebs, kai apšvietimo lygis bus 300 arba mažesnis, ir išsijungs, kai jis bus didesnis nei 300.

    > 💁 Jei LED neįsijungia, patikrinkite, ar jis prijungtas tinkama kryptimi ir ar ryškumo reguliavimo rankenėlė nustatyta į didžiausią ryškumą.

![Prie Pi prijungtas LED įsijungia ir išsijungia keičiantis apšvietimo lygiui](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Šį kodą rasite [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) aplanke.

😀 Jūsų naktinės lemputės programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->