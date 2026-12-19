# Mittaa maankosteutta – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin kapasitiivisen maankosteusanturin ja luet siitä arvoja.

## Laitteisto

Wio Terminal tarvitsee kapasitiivisen maankosteusanturin.

Käyttämäsi anturi on [kapasitiivinen maankosteusanturi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), joka mittaa maankosteutta tunnistamalla maaperän kapasitanssin. Tämä ominaisuus muuttuu maaperän kosteuden mukaan. Maaperän kosteuden lisääntyessä jännite pienenee.

Tämä on analoginen anturi, joten se liitetään Wio Terminalin analogisiin nastoihin. Laitteen sisäinen ADC muuntaa lukeman arvoksi väliltä 0–1 023.

### Maankosteusanturin liittäminen

Grove-maankosteusanturi voidaan liittää Wio Terminalin määritettävään analogiseen/digitaaliseen porttiin.

#### Tehtävä – liitä maankosteusanturi

Liitä maankosteusanturi.

![Grove-maankosteusanturi](../../../../../translated_images/fi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Työnnä Grove-kaapelin toinen pää maankosteusanturin liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Wio Terminal ei ole liitettynä tietokoneeseen tai muuhun virtalähteeseen, liitä Grove-kaapelin toinen pää Wio Terminalin oikeanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Tämä on liitäntä, joka on kauimpana virtapainikkeesta.

![Grove-maankosteusanturi liitettynä oikeanpuoleiseen liitäntään](../../../../../translated_images/fi/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Työnnä maankosteusanturi maahan. Siinä on ”ylärajan merkki” eli valkoinen viiva anturin poikki. Työnnä anturi maahan tähän viivaan asti, mutta älä sen yli.

![Grove-maankosteusanturi maassa](../../../../../translated_images/fi/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Voit nyt liittää Wio Terminalin tietokoneeseesi.

## Maankosteusanturin ohjelmointi

Voit nyt ohjelmoida Wio Terminalin käyttämään siihen liitettyä maankosteusanturia.

### Tehtävä – ohjelmoi maankosteusanturi

Ohjelmoi laite.

1. Luo PlatformIO:lla aivan uusi Wio Terminal -projekti. Nimeä projekti `soil-moisture-sensor`. Lisää koodia `setup` -funktioon sarjaportin määrittämiseksi.

    > ⚠️ Voit tarvittaessa tutustua [projektin 1 oppitunnin 1 ohjeisiin PlatformIO-projektin luomisesta](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tälle anturille ei ole kirjastoa. Sen sijaan voit lukea analogisesta nastasta sisäänrakennetun Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) -funktion avulla. Määritä ensin analoginen nasta tuloksi, jotta siitä voidaan lukea arvoja. Lisää seuraava koodi `setup` -funktioon.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Tällä määritetään `A0` nasta, yhdistetty analoginen/digitaalinen nasta tulonastaksi, josta voidaan lukea jännitettä.

1. Lisää seuraava koodi `loop` -funktioon, jotta voit lukea tämän nastan jännitteen:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Lisää tämän koodin alle seuraava koodi, joka tulostaa arvon sarjaporttiin:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Lisää lopuksi 10 sekunnin viive:

    ```cpp
    delay(10000);
    ```

1. Käännä koodi ja lataa se Wio Terminaliin.

    > ⚠️ Voit tarvittaessa tutustua [projektin 1 oppitunnin 1 ohjeisiin PlatformIO-projektin luomisesta](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Kun koodi on ladattu, voit seurata maankosteutta sarjamonitorissa. Lisää maahan vettä tai poista anturi maasta ja tarkkaile, miten arvo muuttuu.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Yllä olevasta tulostusesimerkistä näet, kuinka jännite laskee veden lisäämisen myötä.

> 💁 Tämä koodi löytyy [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) -kansiosta.

😀 Maankosteusanturiohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->