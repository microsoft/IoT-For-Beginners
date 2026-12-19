# Tuvasta lähedus – Wio Terminal

Selles õppetüki osas lisate oma Wio Terminalile lähedusanduri ja loete sellelt kaugusnäitu.

## Riistvara

Wio Terminal vajab lähedusandurit.

Kasutatav andur on [Grove'i lennuaja kaugusandur](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). See andur kasutab kauguse mõõtmiseks laserkaugusmõõtemoodulit. Anduri mõõteulatus on 10 mm kuni 2000 mm (1 cm – 2 m), ja see annab selles vahemikus üsna täpseid näite. Üle 1000 mm kaugused kuvatakse väärtusena 8109 mm.

Laserkaugusmõõtur asub anduri tagaküljel, Grove'i pesaga vastasküljel.

See on I<sup>2</sup>C-andur.

### Ühendage lennuaja andur

Grove'i lennuaja anduri saab ühendada Wio Terminaliga.

#### Ülesanne – ühendage lennuaja andur

Ühendage lennuaja andur.

![Grove'i lennuaja andur](../../../../../translated_images/et/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Ühendage Grove'i kaabli üks ots lennuaja anduri pessa. Seda saab ühendada ainult ühtpidi.

1. Kui Wio Terminal pole arvuti ega muu toiteallikaga ühendatud, ühendage Grove'i kaabli teine ots Wio Terminali vasakul küljel asuvasse Grove'i pessa, kui vaatate ekraani. See on toitenupule lähim pesa. See on kombineeritud digitaal- ja I<sup>2</sup>C-pesa.

![Vasakusse pessa ühendatud Grove'i lennuaja andur](../../../../../translated_images/et/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Nüüd saate Wio Terminali arvutiga ühendada.

## Programmeerige lennuaja andur

Nüüd saab Wio Terminali programmeerida ühendatud lennuaja andurit kasutama.

### Ülesanne – programmeerige lennuaja andur

1. Looge PlatformIO abil täiesti uus Wio Terminali projekt. Nimetage projekt `distance-sensor`. Lisage kood `setup` funktsiooni, et seadistada jadaport.

1. Lisage projekti sõltuvus Seeedi Grove'i lennuaja kaugusanduri teegist `platformio.ini` faili:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Failis `main.cpp`, lisage olemasolevate include-direktiivide alla järgmine kood, et deklareerida `Seeed_vl53l0x` klassi eksemplar, mille abil lennuaja anduriga suhelda:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Lisage järgmine kood `setup` funktsiooni lõppu, et andur lähtestada:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Funktsioonis `loop` lugege andurilt väärtus:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    See kood lähtestab andmete lugemiseks andmestruktuuri ja edastab selle seejärel `PerformSingleRangingMeasurement` meetodile, mis täidab selle kaugusmõõtmise tulemusega.

1. Kirjutage selle alla kaugusmõõtmise tulemus ja oodake seejärel 1 sekund:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Koostage kood, laadige see üles ja käivitage. Jadamonitori abil näete kaugusnäite. Asetage esemed anduri lähedale ja näete kaugusnäitu:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Kaugusmõõtur asub anduri tagaküljel, seega kasutage kauguse mõõtmisel kindlasti õiget poolt.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/et/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Selle koodi leiate [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) kaustast.

😀 Teie lähedusanduri programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->