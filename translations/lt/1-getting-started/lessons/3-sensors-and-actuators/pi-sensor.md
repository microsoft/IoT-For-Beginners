# Sukurkite naktinę lemputę – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite šviesos jutiklį.

## Aparatinė įranga

Šioje pamokoje naudojamas jutiklis yra **šviesos jutiklis** , kuriame naudojamas [fotodiodas](https://wikipedia.org/wiki/Photodiode) šviesai paversti elektriniu signalu. Tai analoginis jutiklis, siunčiantis sveikąjį skaičių nuo 0 iki 1 000, nurodantį santykinį šviesos kiekį, kuris neatitinka jokio standartinio matavimo vieneto, pavyzdžiui, [liuksų](https://wikipedia.org/wiki/Lux).

Šviesos jutiklis yra išorinis Grove jutiklis, kurį reikia prijungti prie Raspberry Pi esančios Grove Base kepurėlės.

### Prijunkite šviesos jutiklį

Grove šviesos jutiklį, naudojamą šviesos lygiui nustatyti, reikia prijungti prie Raspberry Pi.

#### Užduotis – prijunkite šviesos jutiklį

Prijunkite šviesos jutiklį

![Grove šviesos jutiklis](../../../../../translated_images/lt/grove-light-sensor.b8127b7c434e632d.webp)

1. Vieną Grove kabelio galą įkiškite į šviesos jutiklio modulio lizdą. Jį galima įkišti tik viena puse.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie analoginio lizdo, pažymėto **A0** , esančio ant prie Pi prijungtos Grove Base kepurėlės. Šis lizdas yra antras iš dešinės, lizdų eilėje šalia GPIO kontaktų.

![Grove šviesos jutiklis, prijungtas prie A0 lizdo](../../../../../translated_images/lt/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Užprogramuokite šviesos jutiklį

Dabar įrenginį galima užprogramuoti naudoti Grove šviesos jutiklį.

### Užduotis – užprogramuokite šviesos jutiklį

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas

1. Atidarykite ankstesnėje šios užduoties dalyje sukurtą naktinės lemputės projektą programoje VS Code. Tai galite padaryti tiesiogiai Pi įrenginyje arba prisijungę naudodami „Remote SSH“ plėtinį.

1. Atidarykite `app.py` failą ir pašalinkite iš jo visą kodą

1. Pridėkite šį kodą į `app.py` failą, kad importuotumėte kelias reikalingas bibliotekas:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Šis `import time` sakinys importuoja `time` modulį, kuris bus naudojamas vėliau šioje užduotyje.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Po anksčiau pateikto kodo pridėkite šį kodą, kad sukurtumėte šviesos jutiklį valdančios klasės egzempliorių:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Eilutė `light_sensor = GroveLightSensor(0)` sukuria `GroveLightSensor` klasės egzempliorių, prijungtą prie kontakto **A0** – analoginio Grove kontakto, prie kurio prijungtas šviesos jutiklis.

1. Po anksčiau pateikto kodo pridėkite begalinį ciklą, kuris nuskaitys šviesos jutiklio reikšmę ir išves ją į konsolę:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Taip bus nuskaitomas dabartinis šviesos lygis skalėje nuo 0 iki 1 023, naudojant savybę `light` iš `GroveLightSensor` klasės. Ši savybė nuskaito analoginę reikšmę iš kontakto. Tada ši reikšmė išvedama į konsolę.

1. Pridėkite trumpą vienos sekundės pauzę prie `loop` pabaigos, nes šviesos lygio nereikia tikrinti nuolat. Pauzė sumažina įrenginio energijos sąnaudas.

    ```python
    time.sleep(1)
    ```

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python3 app.py
    ```

    Šviesos reikšmės bus išvedamos į konsolę. Uždenkite ir atidenkite šviesos jutiklį – reikšmės keisis:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Šį kodą rasite aplanke [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) aplanke.

😀 Sėkmingai įtraukėte jutiklį į naktinės lemputės programą!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->