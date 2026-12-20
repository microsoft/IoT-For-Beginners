# Laitteisto

IoT:n **T** tarkoittaa **asioita** ja viittaa laitteisiin, jotka ovat vuorovaikutuksessa ympäröivän maailman kanssa. Jokainen projekti perustuu todelliseen laitteistoon, joka on opiskelijoiden ja harrastajien saatavilla. IoT-laitteistoksi voi valita kahdesta vaihtoehdosta omien mieltymysten, ohjelmointikielitaidon tai -mieltymysten, oppimistavoitteiden ja saatavuuden mukaan. Olemme tarjonneet myös virtuaalisen laitteistoversion niille, joilla ei ole pääsyä laitteistoon tai jotka haluavat oppia lisää ennen ostopäätöstä.

> 💁 Tehtävien suorittamista varten ei tarvitse ostaa IoT-laitteistoa. Kaiken voi tehdä virtuaalisella IoT-laitteistolla.

Fyysisiksi laitteistovaihtoehdoiksi voi valita Arduinon tai Raspberry Pi:n. Kummallakin alustalla on omat etunsa ja haittansa, ja niitä käsitellään alkuvaiheen oppitunneilla. Jos et ole vielä päättänyt laitteistoalustasta, voit tutustua [ensimmäisen projektin toiseen oppituntiin](./1-getting-started/lessons/2-deeper-dive/README.md) ja päättää, minkä laitteistoalustan käyttöä haluat oppia.

Tietyt laitteistot valittiin oppituntien ja tehtävien monimutkaisuuden vähentämiseksi. Vaikka muutkin laitteistot saattavat toimia, emme voi taata, että kaikki tehtävät onnistuvat laitteellasi ilman lisälaitteita. Esimerkiksi monissa Arduino-laitteissa ei ole Wi-Fi-yhteyttä, jota tarvitaan pilvipalveluun yhdistämiseen. Wio Terminal valittiin, koska siinä on sisäänrakennettu Wi-Fi.

Tarvitset myös muutamia muita kuin teknisiä tarvikkeita, kuten multaa tai ruukkukasvin sekä hedelmiä tai vihanneksia.

## Osta tarvikepaketit

![Seeed Studiosin logo](../../translated_images/fi/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios on ystävällisesti koonnut kaikki laitteistot helposti ostettaviksi tarvikepaketeiksi:

### Arduino – Wio Terminal

**[IoT aloittelijoille Seeedin ja Microsoftin kanssa – Wio Terminal -aloituspakkaus](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal -laitteistopaketti](../../translated_images/fi/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT aloittelijoille Seeedin ja Microsoftin kanssa – Raspberry Pi 4 -aloituspakkaus](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi -laitteistopaketti](../../translated_images/fi/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Kaikki Arduino-laitteen koodi on kirjoitettu C++-kielellä. Kaikkien tehtävien suorittamiseen tarvitset seuraavat:

### Arduino-laitteisto

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Valinnainen* – USB-C-kaapeli tai USB-A–USB-C-sovitin. Wio Terminalissa on USB-C-portti, ja sen mukana toimitetaan USB-C–USB-A-kaapeli. Jos tietokoneessasi tai Macissasi on vain USB-C-portteja, tarvitset USB-C-kaapelin tai USB-A–USB-C-sovittimen.

### Arduino-kohtaiset anturit ja toimilaitteet

Nämä ovat tarpeen Wio Terminal -Arduino-laitteen käyttöön, eivätkä ne liity Raspberry Pi:n käyttöön.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Koekytkentälevyn hyppyjohdot](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Kuulokkeet tai muu kaiutin, jossa on 3,5 mm:n liitin, tai JST-kaiutin, kuten:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Enintään 16 Gt:n microSD-kortti sekä liitin, jolla kortin voi liittää tietokoneeseen, jos siinä ei ole sisäänrakennettua kortinlukijaa. **HUOMAUTUS** – Wio Terminal tukee vain enintään 16 Gt:n SD-kortteja, eikä se tue tätä suurempia kortteja.

## Raspberry Pi

Kaikki Raspberry Pi -laitteen koodi on kirjoitettu Python-kielellä. Kaikkien tehtävien suorittamiseen tarvitset seuraavat:

### Raspberry Pi -laitteisto

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Näiden oppituntien tehtävien pitäisi toimia Pi 2B:llä ja sitä uudemmilla versioilla. Jos aiot käyttää VS Codea suoraan Pi:llä, tarvitset Pi 4:n, jossa on vähintään 2 Gt RAM-muistia. Jos käytät Pi:tä etäyhteyden kautta, mikä tahansa Pi 2B tai uudempi toimii.
* microSD-kortti (Saatavilla on Raspberry Pi -paketteja, joiden mukana tulee microSD-kortti), sekä liitin, jolla kortin voi liittää tietokoneeseen, jos siinä ei ole sisäänrakennettua kortinlukijaa.
* USB-virtalähde (Saatavilla on Raspberry Pi 4 -paketteja, joiden mukana tulee virtalähde). Raspberry Pi 4 tarvitsee USB-C-virtalähteen, kun taas vanhemmat laitteet tarvitsevat micro-USB-virtalähteen.

### Raspberry Pi -kohtaiset anturit ja toimilaitteet

Nämä ovat tarpeen Raspberry Pi:n käyttöön, eivätkä ne liity Arduino-laitteen käyttöön.

* [Grove Pi -laajennuskortti](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi -kameramoduuli](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofoni ja kaiutin:

  Käytä jotakin seuraavista (tai vastaavaa):
  * Mitä tahansa USB-mikrofonia ja USB-kaiutinta, kaiutinta, jossa on 3,5 mm:n liitäntäkaapeli, tai HDMI-äänilähtöä, jos Raspberry Pi on liitetty näyttöön tai televisioon, jossa on kaiuttimet
  * Mitä tahansa USB-kuulokemikrofonia, jossa on sisäänrakennettu mikrofoni
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ja
    * kuulokkeet tai muu kaiutin, jossa on 3,5 mm:n liitin, tai JST-kaiutin, kuten:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-kaiutinpuhelin](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-valoanturi](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-painike](https://www.seeedstudio.com/Grove-Button.html)

## Anturit ja toimilaitteet

Useimmat tarvittavista antureista ja toimilaitteista ovat käytössä sekä Arduinon että Raspberry Pi:n oppimispoluilla:

* [Grove-LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-kosteus- ja lämpötila-anturi](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove-kapasitiivinen maankosteusanturi](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-rele](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove-GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove-lentoajan etäisyysanturi](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Valinnainen laitteisto

Automaattista kastelua käsittelevät oppitunnit toimivat releen avulla. Halutessasi voit liittää tähän releeseen USB-virralla toimivan vesipumpun käyttämällä alla lueteltua laitteistoa.

* [6 V:n vesipumppu](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-liitin](https://www.adafruit.com/product/3628)
* Silikoniletkut
* Punaiset ja mustat johdot
* Pieni tasapäinen ruuvimeisseli

## Virtuaalinen laitteisto

Virtuaalisen laitteiston vaihtoehto sisältää anturien ja toimilaitteiden simulaattorit, jotka on toteutettu Pythonilla. Laitteiston saatavuuden mukaan voit käyttää niitä tavallisella kehityslaitteellasi, kuten Macilla tai PC:llä, tai Raspberry Pi:llä simuloida vain niitä laitteita, joita sinulla ei ole. Jos sinulla on esimerkiksi Raspberry Pi -kamera mutta ei Grove-antureita, voit ajaa virtuaalisen laitteen koodia Pi:lläsi ja simuloida Grove-antureita samalla kun käytät fyysistä kameraa.

Virtuaalisessa laitteistossa käytetään [CounterFit-projektia](https://github.com/CounterFit-IoT/CounterFit).

Näiden oppituntien suorittamiseen tarvitset verkkokameran, mikrofonin ja äänentoistolaitteen, kuten kaiuttimet tai kuulokkeet. Ne voivat olla sisäänrakennettuja tai ulkoisia, ja ne on määritettävä toimimaan käyttöjärjestelmässäsi sekä kaikkien sovellusten käytettäväksi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->