# Detectarea proximității - Wio Terminal

În această parte a lecției, vei adăuga un senzor de proximitate la Wio Terminal și vei citi distanța măsurată de acesta.

## Hardware

Wio Terminal are nevoie de un senzor de proximitate.

Senzorul pe care îl vei folosi este un [senzor de distanță Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Acest senzor folosește un modul de măsurare cu laser pentru a detecta distanța. Are o rază de acțiune de la 10 mm la 2000 mm (1 cm - 2 m), iar valorile din acest interval sunt raportate cu destulă precizie; distanțele de peste 1000 mm sunt raportate ca 8109 mm.

Telemetrul laser se află pe spatele senzorului, pe partea opusă mufei Grove.

Acesta este un senzor I<sup>2</sup>C.

### Conectarea senzorului Time of Flight

Senzorul Grove Time of Flight poate fi conectat la Wio Terminal.

#### Sarcină - conectează senzorul Time of Flight

Conectează senzorul Time of Flight.

![Un senzor Grove Time of Flight](../../../../../translated_images/ro/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Introdu un capăt al unui cablu Grove în mufa senzorului Time of Flight. Cablul poate fi introdus într-un singur sens.

1. Cu Wio Terminal deconectat de la computer sau de la altă sursă de alimentare, conectează celălalt capăt al cablului Grove la mufa Grove din stânga a Wio Terminal, privind ecranul. Aceasta este mufa aflată cel mai aproape de butonul de alimentare. Este o mufă combinată digitală și I<sup>2</sup>C.

![Senzorul Grove Time of Flight conectat la mufa din stânga](../../../../../translated_images/ro/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Acum poți conecta Wio Terminal la computer.

## Programarea senzorului Time of Flight

Acum poți programa Wio Terminal pentru a utiliza senzorul Time of Flight conectat.

### Sarcină - programează senzorul Time of Flight

1. Creează un proiect Wio Terminal nou-nouț folosind PlatformIO. Denumește acest proiect `distance-sensor`. Adaugă cod în funcția `setup` pentru a configura portul serial.

1. Adaugă o dependență de bibliotecă pentru biblioteca senzorului de distanță Seeed Grove Time of Flight în fișierul `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. În `main.cpp`, adaugă următorul cod sub directivele include existente pentru a declara o instanță a clasei `Seeed_vl53l0x` cu care vei interacționa cu senzorul Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Adaugă următorul cod la sfârșitul funcției `setup` pentru a inițializa senzorul:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. În funcția `loop` , citește o valoare de la senzor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Acest cod inițializează o structură de date în care vor fi citite datele, apoi o transmite metodei `PerformSingleRangingMeasurement` care va completa structura cu măsurătoarea distanței.

1. Mai jos, afișează măsurătoarea distanței, apoi așteaptă o secundă:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compilează, încarcă și rulează acest cod. Vei putea vedea măsurătorile distanței în monitorul serial. Plasează obiecte în apropierea senzorului și vei vedea măsurătoarea distanței:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Telemetrul se află pe spatele senzorului, așa că asigură-te că folosești partea corectă atunci când măsori distanța.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ro/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Poți găsi acest cod în folderul [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Programul senzorului de proximitate a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->