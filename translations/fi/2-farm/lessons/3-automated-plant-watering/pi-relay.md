# Releen ohjaaminen – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi releen maankosteusanturin lisäksi ja ohjaat sitä maankosteuden perusteella.

## Laitteisto

Raspberry Pi tarvitsee releen.

Käyttämäsi rele on [Grove-rele](https://www.seeedstudio.com/Grove-Relay.html), normaalisti avoin rele (eli lähtöpiiri on avoin eli katkaistu, kun releelle ei lähetetä signaalia) ja joka kestää enintään 250 V:n ja 10 A:n lähtöpiirejä.

Tämä on digitaalinen toimilaite, joten se liitetään Grove Base Hatin digitaaliseen nastaan.

### Releen liittäminen

Grove-releen voi liittää Raspberry Pi -laitteeseen.

#### Tehtävä

Liitä rele.

![Grove-rele](../../../../../translated_images/fi/grove-relay.d426958ca210fbd0.webp)

1. Liitä Grove-kaapelin toinen pää releen liitäntään. Se sopii paikalleen vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettu, liitä Grove-kaapelin toinen pää digitaaliseen liitäntään, jossa on merkintä **D5** Pi-laitteeseen liitetyssä Grove Base Hatissa. Tämä liitäntä on vasemmalta toinen GPIO-nastojen vieressä olevassa liitäntärivissä. Jätä maankosteusanturi liitettynä liitäntään **A0** .

![Grove-rele liitettynä D5-liitäntään ja maankosteusanturi liitettynä A0-liitäntään](../../../../../translated_images/fi/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Työnnä maankosteusanturi multaan, jos se ei ole jo paikallaan edellisen oppitunnin jäljiltä.

## Releen ohjelmointi

Nyt Raspberry Pi voidaan ohjelmoida käyttämään liitettyä relettä.

### Tehtävä

Ohjelmoi laite.

1. Käynnistä Pi ja odota, että se käynnistyy

1. Avaa `soil-moisture-sensor` edellisen oppitunnin projekti VS Codessa, jos se ei ole jo avoinna. Jatkat tämän projektin työstämistä.

1. Lisää seuraava koodi `app.py` tiedostoon aiempien import-lauseiden alle:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Tämä lause tuo `GroveRelay` Grove Python -kirjastoista releen kanssa toimimista varten.

1. Lisää seuraava koodi `ADC` luokan määrittelyn alle luodaksesi `GroveRelay` ilmentymän:

    ```python
    relay = GroveRelay(5)
    ```

    Tämä luo releen käyttäen nastaa **D5**, eli digitaalista nastaa, johon liitit releen.

1. Voit testata releen toimintaa lisäämällä seuraavan koodin `while True:` silmukkaan:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Koodi kytkee releen päälle, odottaa 0,5 sekuntia ja kytkee sen sitten pois päältä.

1. Suorita Python-sovellus. Rele kytkeytyy päälle ja pois päältä 10 sekunnin välein, ja päälle- ja poiskytkennän välillä on puolen sekunnin viive. Kuulet releen naksahtavan päälle ja sitten pois päältä. Grove-kortin LED-valo syttyy, kun rele on päällä, ja sammuu, kun rele on pois päältä.

    ![Releen kytkeminen päälle ja pois päältä](../../../../../images/relay-turn-on-off.gif)

## Releen ohjaaminen maankosteuden perusteella

Nyt kun rele toimii, sitä voidaan ohjata maankosteusmittausten perusteella.

### Tehtävä

Ohjaa relettä.

1. Poista lisäämäsi kolme releen testaamiseen tarkoitettua koodiriviä. Korvaa ne seuraavalla koodilla:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Tämä koodi tarkistaa maankosteusanturin mittaaman kosteustason. Jos lukema on yli 450, rele kytkeytyy päälle. Se kytkeytyy pois päältä, kun lukema laskee alle 450:n.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Suorita Python-sovellus. Rele kytkeytyy päälle tai pois päältä maankosteuden mukaan. Kokeile kuivassa mullassa ja lisää sitten vettä.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Tämä koodi löytyy kansiosta [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Maankosteusanturia releen ohjaamiseen käyttävä ohjelmasi toimii onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->