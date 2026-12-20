# Tunnista läheisyys – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin läheisyysanturin ja luet siitä etäisyyden.

## Laitteisto

Wio Terminal tarvitsee läheisyysanturin.

Käytettävä anturi on [Grove Time of Flight -etäisyysanturi](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Anturi käyttää etäisyyden tunnistamiseen lasermittausmoduulia. Anturin mittausalue on 10–2000 mm (1 cm–2 m), ja se ilmoittaa arvot tällä alueella melko tarkasti. Yli 1000 mm:n etäisyydet ilmoitetaan arvona 8109 mm.

Lasermittari sijaitsee anturin takana, Grove-liitännän vastakkaisella puolella.

Tämä on I<sup>2</sup>C-anturi.

### Liitä Time of Flight -anturi

Grove Time of Flight -anturin voi liittää Wio Terminaliin.

#### Tehtävä – Time of Flight -anturin liittäminen

Liitä Time of Flight -anturi.

![Grove Time of Flight -anturi](../../../../../translated_images/fi/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Liitä Grove-kaapelin toinen pää Time of Flight -anturin liitäntään. Kaapeli sopii paikalleen vain yhdellä tavalla.

1. Kun Wio Terminal ei ole kytkettynä tietokoneeseen tai muuhun virtalähteeseen, liitä Grove-kaapelin toinen pää Wio Terminalin vasemmanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Tämä on virtapainiketta lähinnä oleva liitäntä. Se on yhdistetty digitaalinen ja I<sup>2</sup>C-liitäntä.

![Grove Time of Flight -anturi liitettynä vasemmanpuoleiseen liitäntään](../../../../../translated_images/fi/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Voit nyt liittää Wio Terminalin tietokoneeseen.

## Ohjelmoi Time of Flight -anturi

Wio Terminalin voi nyt ohjelmoida käyttämään siihen liitettyä Time of Flight -anturia.

### Tehtävä – Time of Flight -anturin ohjelmointi

1. Luo kokonaan uusi Wio Terminal -projekti PlatformIOlla. Nimeä projekti `distance-sensor`. Lisää koodia `setup` -funktioon sarjaportin määrittämistä varten.

1. Lisää projektille riippuvuudeksi Seeed Grove Time of Flight -etäisyysanturikirjasto tiedostoon `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Lisää tiedostoon `main.cpp`, nykyisten include-direktiivien jälkeen seuraava koodi, joka määrittää ilmentymän `Seeed_vl53l0x` -luokasta Time of Flight -anturin kanssa toimimista varten:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Lisää seuraava koodi funktion `setup` loppuun anturin alustamista varten:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Lue anturista arvo `loop` -funktiossa:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Tämä koodi alustaa tietorakenteen tietojen lukemista varten ja välittää sen sitten `PerformSingleRangingMeasurement` -metodille, joka täyttää sen etäisyysmittauksella.

1. Kirjoita tämän jälkeen etäisyysmittaus tulosteeseen ja lisää sitten yhden sekunnin viive:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Käännä, lataa ja suorita tämä koodi. Näet etäisyysmittaukset sarjamonitorissa. Aseta esineitä anturin lähelle, niin näet etäisyysmittauksen:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Lasermittari sijaitsee anturin takana, joten varmista, että käytät etäisyyttä mitatessasi oikeaa puolta.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/fi/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Löydät tämän koodin kansiosta [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Läheisyysanturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->