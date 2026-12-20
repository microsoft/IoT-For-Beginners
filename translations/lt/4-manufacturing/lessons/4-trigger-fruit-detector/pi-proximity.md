# Artumo aptikimas – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite artumo jutiklį ir nuskaitysite atstumą.

## Aparatūra

Raspberry Pi reikia artumo jutiklio.

Naudojamas jutiklis yra [Grove Time of Flight atstumo jutiklis](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Šis jutiklis atstumui nustatyti naudoja lazerinį nuotolio matavimo modulį. Jutiklio veikimo diapazonas yra nuo 10 mm iki 2000 mm (1 cm–2 m), o šiame diapazone pateikiamos reikšmės yra gana tikslios; kai atstumas viršija 1000 mm, nurodoma 8109 mm.

Lazerinis nuotolio matuoklis yra kitoje jutiklio pusėje, priešingoje Grove lizdui.

Tai I<sup>2</sup>C jutiklis.

### Prijunkite skrydžio laiko jutiklį

Grove skrydžio laiko jutiklį galima prijungti prie Raspberry Pi.

#### Užduotis – prijunkite skrydžio laiko jutiklį

Prijunkite skrydžio laiko jutiklį.

![Grove skrydžio laiko jutiklis](../../../../../translated_images/lt/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Vieną Grove kabelio galą įkiškite į skrydžio laiko jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi maitinimą, kitą Grove kabelio galą prijunkite prie vieno iš I<sup>2</sup>C lizdų, pažymėtų **I<sup>2</sup>C** ant prie Pi pritvirtintos Grove Base HAT plokštės. Šie lizdai yra apatinėje eilėje, priešingame gale nei GPIO kontaktai ir šalia kameros kabelio lizdo.

![Grove skrydžio laiko jutiklis, prijungtas prie I kvadrato C lizdo](../../../../../translated_images/lt/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Užprogramuokite skrydžio laiko jutiklį

Dabar galima užprogramuoti Raspberry Pi, kad jis naudotų prijungtą skrydžio laiko jutiklį.

### Užduotis – užprogramuokite skrydžio laiko jutiklį

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas.

1. Atidarykite `fruit-quality-detector` kodą naudodami VS Code – tiesiogiai Pi įrenginyje arba prisijungę per Remote SSH plėtinį.

1. Įdiekite rpi-vl53l0x Pip paketą – Python paketą, skirtą sąveikauti su VL53L0X skrydžio laiko atstumo jutikliu. Įdiekite jį naudodami šią pip komandą

    ```sh
    pip install rpi-vl53l0x
    ```

1. Šiame projekte sukurkite naują failą pavadinimu `distance-sensor.py`.

    > 💁 Paprastas būdas imituoti kelis IoT įrenginius – kiekvienam jų skirti atskirą Python failą ir paleisti juos vienu metu.

1. Į šį failą įtraukite šį kodą:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Taip importuojama Grove I<sup>2</sup>C magistralės biblioteka ir Grove skrydžio laiko jutiklyje integruotos pagrindinės jutiklio aparatinės įrangos biblioteka.

1. Po juo įtraukite šį kodą, kad galėtumėte pasiekti jutiklį:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Šiuo kodu deklaruojamas atstumo jutiklis, naudojantis Grove I<sup>2</sup>C magistralę, tada jutiklis paleidžiamas.

1. Galiausiai pridėkite begalinį ciklą atstumams nuskaityti:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Šis kodas laukia, kol jutiklio reikšmę bus galima nuskaityti, tada išveda ją į konsolę.

1. Paleiskite šį kodą.

    > 💁 Nepamirškite, kad šis failas pavadintas `distance-sensor.py`! Būtinai paleiskite jį naudodami Python, o ne `app.py`.

1. Konsolėje bus rodomi išmatuoti atstumai. Padėkite objektus šalia jutiklio ir pamatysite atstumo matavimą:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Nuotolio matuoklis yra kitoje jutiklio pusėje, todėl matuodami atstumą naudokite tinkamą pusę.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/lt/time-of-flight-banana.079921ad8b1496e4.webp)

> Šį kodą rasite aplanke [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) aplanke.

😀 Artumo jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->