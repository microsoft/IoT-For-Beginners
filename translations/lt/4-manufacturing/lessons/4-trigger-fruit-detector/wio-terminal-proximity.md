# Aptikti objektų artumą – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite artumo jutiklį ir nuskaitysite atstumą.

## Aparatinė įranga

Wio Terminal reikia artumo jutiklio.

Naudosite [Grove skrydžio trukmės atstumo jutiklį](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Šis jutiklis atstumui nustatyti naudoja lazerinį nuotolio matavimo modulį. Jo veikimo nuotolis yra nuo 10 mm iki 2000 mm (1 cm – 2 m), o šiame diapazone atstumas matuojamas gana tiksliai; kai atstumas viršija 1000 mm, rodoma 8109 mm.

Lazerinis nuotolio ieškiklis yra kitoje jutiklio pusėje nei Grove lizdas.

Tai I<sup>2</sup>C jutiklis.

### Prijunkite skrydžio trukmės jutiklį

Grove skrydžio trukmės jutiklį galima prijungti prie Wio Terminal.

#### Užduotis – prijungti skrydžio trukmės jutiklį

Prijunkite skrydžio trukmės jutiklį.

![Grove skrydžio trukmės jutiklis](../../../../../translated_images/lt/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Vieną Grove kabelio galą įkiškite į skrydžio trukmės jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Atjungę Wio Terminal nuo kompiuterio ar kito maitinimo šaltinio, kitą Grove kabelio galą prijunkite prie kairėje esančio Wio Terminal Grove lizdo, žiūrėdami į ekraną. Tai arčiausiai maitinimo mygtuko esantis lizdas. Tai kombinuotas skaitmeninis ir I<sup>2</sup>C lizdas.

![Prie kairiojo lizdo prijungtas Grove skrydžio trukmės jutiklis](../../../../../translated_images/lt/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Dabar galite prijungti Wio Terminal prie kompiuterio.

## Užprogramuokite skrydžio trukmės jutiklį

Dabar galima užprogramuoti Wio Terminal, kad jis naudotų prijungtą skrydžio trukmės jutiklį.

### Užduotis – užprogramuoti skrydžio trukmės jutiklį

1. Sukurkite visiškai naują Wio Terminal projektą naudodami PlatformIO. Pavadinkite šį projektą `distance-sensor`. `setup` funkciją, kad sukonfigūruotumėte nuoseklųjį prievadą.

1. Pridėkite Seeed Grove skrydžio trukmės atstumo jutiklio bibliotekos priklausomybę prie projekto `platformio.ini` failą:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Faile `main.cpp`, po esamų include direktyvų pridėkite toliau pateiktą kodą, kad deklaruotumėte `Seeed_vl53l0x` klasės egzempliorių, skirtą sąveikauti su skrydžio trukmės jutikliu:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Pridėkite toliau pateiktą kodą į `setup` funkcijos pabaigą, kad inicijuotumėte jutiklį:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Funkcijoje `loop` nuskaitykite jutiklio reikšmę:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Šis kodas inicijuoja duomenų struktūrą duomenims nuskaityti, tada perduoda ją į `PerformSingleRangingMeasurement` metodą, kuriame bus įrašytas išmatuotas atstumas.

1. Po to įrašykite atstumo matavimo reikšmę, tada palaukite 1 sekundę:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Sukompiliuokite, įkelkite ir paleiskite šį kodą. Atstumo matavimus galėsite matyti nuosekliojo prievado monitoriuje. Padėkite objektus šalia jutiklio ir pamatysite atstumo matavimo reikšmę:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Nuotolio ieškiklis yra kitoje jutiklio pusėje, todėl matuodami atstumą naudokite tinkamą pusę.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/lt/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Šį kodą rasite aplanke [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Artumo jutiklio programa veikė sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->