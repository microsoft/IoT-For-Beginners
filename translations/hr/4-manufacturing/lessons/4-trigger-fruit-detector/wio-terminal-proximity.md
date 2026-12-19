# Otkrivanje blizine – Wio Terminal

U ovom ćete dijelu lekcije dodati senzor blizine u Wio Terminal i očitavati udaljenost.

## Hardver

Wio Terminalu potreban je senzor blizine.

Senzor koji ćete koristiti je [Grove senzor udaljenosti s vremenom leta](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Ovaj senzor koristi laserski modul za mjerenje udaljenosti. Domet senzora je od 10 mm do 2000 mm (1 cm – 2 m), a vrijednosti unutar tog raspona prikazuje prilično precizno, dok se udaljenosti veće od 1000 mm prikazuju kao 8109 mm.

Laserski daljinomjer nalazi se na stražnjoj strani senzora, nasuprot Grove priključku.

Ovo je I<sup>2</sup>C senzor.

### Povezivanje senzora s vremenom leta

Senzor Grove s vremenom leta može se povezati s uređajem Wio Terminal.

#### Zadatak – povezivanje senzora s vremenom leta

Povežite senzor s vremenom leta.

![Grove senzor s vremenom leta](../../../../../translated_images/hr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Umetnite jedan kraj Grove kabela u priključak senzora s vremenom leta. Može se umetnuti samo u jednom smjeru.

1. Dok Wio Terminal nije povezan s računalom ili drugim izvorom napajanja, spojite drugi kraj Grove kabela u Grove priključak na lijevoj strani uređaja Wio Terminal, gledajući u zaslon. To je priključak najbliži gumbu za uključivanje. To je kombinirana digitalna I<sup>2</sup>C utičnica.

![Grove senzor s vremenom leta povezan s lijevim priključkom](../../../../../translated_images/hr/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Sada možete povezati Wio Terminal s računalom.

## Programiranje senzora s vremenom leta

Sada se Wio Terminal može programirati za korištenje povezanog senzora s vremenom leta.

### Zadatak – programiranje senzora s vremenom leta

1. Izradite potpuno novi projekt za Wio Terminal koristeći PlatformIO. Nazovite ovaj projekt `distance-sensor`. Dodajte kod u `setup` funkciju za konfiguriranje serijskog priključka.

1. Dodajte ovisnost o biblioteci Seeed Grove za senzor udaljenosti s vremenom leta u datoteku `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. U `main.cpp`, dodajte sljedeće ispod postojećih direktiva include kako biste deklarirali instancu `Seeed_vl53l0x` klase za rad sa senzorom s vremenom leta:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Dodajte sljedeće na kraj `setup` funkcije za inicijalizaciju senzora:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. U `loop` funkciji očitajte vrijednost sa senzora:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Ovaj kod inicijalizira strukturu podataka u koju će se učitati podaci, a zatim je prosljeđuje metodi `PerformSingleRangingMeasurement` koja će je popuniti izmjerenom udaljenošću.

1. Ispod toga ispišite izmjerenu udaljenost, a zatim pričekajte 1 sekundu:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Izgradite, prenesite i pokrenite ovaj kod. Očitane udaljenosti moći ćete vidjeti pomoću serijskog monitora. Postavite predmete blizu senzora i vidjet ćete izmjerenu udaljenost:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Daljinomjer se nalazi na stražnjoj strani senzora, stoga za mjerenje udaljenosti pazite da koristite ispravnu stranu.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/hr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Ovaj kod možete pronaći u mapi [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program senzora blizine uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->