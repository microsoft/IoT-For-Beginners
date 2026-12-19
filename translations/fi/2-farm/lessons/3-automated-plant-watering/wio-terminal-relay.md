# Releen ohjaaminen – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin releen maankosteusanturin lisäksi ja ohjaat sitä maankosteustason perusteella.

## Laitteisto

Wio Terminal tarvitsee releen.

Käytettävä rele on [Grove-rele](https://www.seeedstudio.com/Grove-Relay.html), normaalisti avoin rele (eli lähtöpiiri on avoin eli katkaistu, kun releelle ei lähetetä signaalia) , joka pystyy käsittelemään lähtöpiirejä, joiden jännite on enintään 250 V ja virta 10 A.

Tämä on digitaalinen toimilaite, joten se liitetään Wio Terminalin digitaalisiin nastoihin. Yhdistetty analoginen/digitaalinen portti on jo käytössä maankosteusanturin kanssa, joten tämä liitetään toiseen porttiin, joka on yhdistetty I<sub>2</sub>C- ja digitaalinen portti.

### Releen liittäminen

Grove-releen voi liittää Wio Terminalin digitaaliseen porttiin.

#### Tehtävä

Liitä rele.

![Grove-rele](../../../../../translated_images/fi/grove-relay.d426958ca210fbd0.webp)

1. Liitä Grove-kaapelin toinen pää releen liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Wio Terminal ei ole liitettynä tietokoneeseen tai muuhun virtalähteeseen, liitä Grove-kaapelin toinen pää Wio Terminalin vasemmanpuoleiseen Grove-liitäntään, kun katsot näyttöä. Jätä maankosteusanturi liitetyksi oikeanpuoleiseen liitäntään.

![Grove-rele liitettynä vasemmanpuoleiseen liitäntään ja maankosteusanturi oikeanpuoleiseen liitäntään](../../../../../translated_images/fi/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Työnnä maankosteusanturi maahan, jos et ole jo tehnyt sitä edellisellä oppitunnilla.

## Releen ohjelmointi

Wio Terminal voidaan nyt ohjelmoida käyttämään liitettyä relettä.

### Tehtävä

Ohjelmoi laite.

1. Avaa `soil-moisture-sensor` edellisen oppitunnin projekti VS Codessa, jos se ei ole jo avoinna. Lisäät tähän projektiin.

2. Tälle toimilaitteelle ei ole kirjastoa – se on digitaalinen toimilaite, jota ohjataan korkea- tai matalasignaalilla. Voit kytkeä sen päälle lähettämällä nastaan korkean signaalin (3,3 V)ja sammuttaa sen lähettämällä matalan signaalin (0 V). Voit tehdä tämän sisäänrakennetulla Arduino- [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) funktiolla. Aloita lisäämällä seuraava koodi `setup` funktion loppuun määrittääksesi yhdistetyn I<sub>2</sub>C-/digitaalisen portin lähtönastaksi, joka lähettää jännitteen releelle:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` on yhdistetyn I<sub>2</sub>C-/digitaalisen portin numero.

1. Testaa releen toiminta lisäämällä seuraava koodi `loop` funktioon viimeisen `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Koodi kirjoittaa korkean signaalin nastaan, johon rele on liitetty, kytkeäkseen sen päälle, odottaa 500 ms (puoli sekuntia)ja kirjoittaa sitten matalan signaalin sammuttaakseen releen.

1. Käännä koodi ja lataa se Wio Terminaliin.

1. Kun koodi on ladattu, rele kytkeytyy päälle ja pois päältä 10 sekunnin välein, ja päälle- ja poiskytkennän välillä on puolen sekunnin viive. Kuulet releen napsahtavan päälle ja sitten pois päältä. Grove-kortin LED-valo syttyy, kun rele on päällä, ja sammuu, kun rele on pois päältä.

    ![Rele kytkeytyy päälle ja pois päältä](../../../../../images/relay-turn-on-off.gif)

## Releen ohjaaminen maankosteuden perusteella

Nyt kun rele toimii, sitä voidaan ohjata maankosteuslukemien perusteella.

### Tehtävä

Ohjaa relettä.

1. Poista kolme riviä koodia, jotka lisäsit releen testaamista varten. Korvaa ne seuraavalla koodilla:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Tämä koodi tarkistaa maankosteusanturin mittaaman maankosteustason. Jos arvo on yli 450, rele kytketään päälle, ja se sammutetaan, kun arvo laskee alle 450:n.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Käännä koodi ja lataa se Wio Terminaliin.

1. Seuraa laitteen toimintaa sarjamonitorin kautta. Rele kytkeytyy päälle tai pois päältä maankosteustason mukaan. Kokeile kuivassa maassa ja lisää sitten vettä.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Löydät tämän koodin kansiosta [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Maankosteusanturia käyttävä releenohjausohjelmasi toimii onnistuneesti!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->