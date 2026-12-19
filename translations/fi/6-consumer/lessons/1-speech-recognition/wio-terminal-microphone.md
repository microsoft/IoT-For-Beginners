# Mikrofonin ja kaiuttimien määrittäminen – Wio Terminal

Tässä oppitunnin osassa lisäät Wio Terminaliin kaiuttimen. Wio Terminalissa on jo sisäänrakennettu mikrofoni, jolla voidaan tallentaa puhetta.

## Laitteisto

Wio Terminalissa on jo sisäänrakennettu mikrofoni, jolla voidaan tallentaa ääntä puheentunnistusta varten.

![Wio Terminalin mikrofoni](../../../../../translated_images/fi/wio-mic.3f8c843dbe8ad917.webp)

Voit lisätä kaiuttimen käyttämällä [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Tämä on ulkoinen kortti, jossa on kaksi MEMS-mikrofonia sekä kaiutinliitin ja kuulokeliitäntä.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/fi/respeaker.f5d19d1c6b14ab16.webp)

Tarvitset joko kuulokkeet, 3,5 mm:n liittimellä varustetun kaiuttimen tai JST-liitännällä varustetun kaiuttimen, kuten [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

ReSpeaker 2-Mics Pi Hat -kortin liittämiseen tarvitset 40-nastaisia nastasta nastaan (joita kutsutaan myös uros-uros-) hyppyjohtimiksi.

> 💁 Jos juottaminen sujuu sinulta, voit käyttää [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) ReSpeakerin liittämiseen.

Tarvitset myös SD-kortin äänen lataamista ja toistamista varten. Wio Terminal tukee enintään 16 Gt:n SD-kortteja, ja ne on alustettava FAT32- tai exFAT-tiedostojärjestelmään.

### Tehtävä – ReSpeaker Pi Hat -kortin liittäminen

1. Kun Wio Terminal on sammutettu, liitä ReSpeaker 2-Mics Pi Hat Wio Terminaliin hyppyjohtimilla ja Wio Terminalin takana olevilla GPIO-liitännöillä:

    Nastat on liitettävä seuraavalla tavalla:

    ![Nastakaavio](../../../../../translated_images/fi/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Aseta ReSpeaker ja Wio Terminal niin, että GPIO-liitännät osoittavat ylöspäin ja ovat vasemmalla puolella.

1. Aloita ReSpeakerin GPIO-liitäntöjen vasemmassa yläkulmassa olevasta liitännästä. Yhdistä ReSpeakerin vasemmassa yläkulmassa oleva liitäntä Wio Terminalin vasemmassa yläkulmassa olevaan liitäntään nastasta nastaan -hyppyjohtimella.

1. Toista tämä vasemmalla puolella olevissa GPIO-liitännöissä alaspäin. Varmista, että nastat ovat tukevasti paikoillaan.

    ![ReSpeaker, jonka vasemman puolen nastat on yhdistetty Wio Terminalin vasemman puolen nastoihin](../../../../../translated_images/fi/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker, jonka vasemman puolen nastat on yhdistetty Wio Terminalin vasemman puolen nastoihin](../../../../../translated_images/fi/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Jos hyppyjohtimet ovat kiinni toisissaan nauhana, pidä ne yhdessä – näin on helpompi varmistaa, että olet yhdistänyt kaikki johdot oikeassa järjestyksessä.

1. Toista sama ReSpeakerin ja Wio Terminalin oikean puolen GPIO-liitännöillä. Näiden johtojen pitää kiertää jo paikoillaan olevien johtojen ympäri.

    ![ReSpeaker, jonka oikean puolen nastat on yhdistetty Wio Terminalin oikean puolen nastoihin](../../../../../translated_images/fi/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker, jonka oikean puolen nastat on yhdistetty Wio Terminalin oikean puolen nastoihin](../../../../../translated_images/fi/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Jos hyppyjohtimet ovat kiinni toisissaan nauhana, jaa ne kahdeksi nauhaksi. Vie toinen nauha kummaltakin puolelta olemassa olevia johtoja.

    > 💁 Voit kiinnittää nastat teipillä nipuksi, jotta ne eivät irtoa, kun liität niitä.
    >
    > ![Teipillä kiinnitetyt nastat](../../../../../translated_images/fi/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Sinun on lisättävä kaiutin.

    * Jos käytät JST-kaapelilla varustettua kaiutinta, liitä se ReSpeakerin JST-porttiin.

      ![Kaiutin liitettynä ReSpeakeriin JST-kaapelilla](../../../../../translated_images/fi/respeaker-jst-speaker.a441d177809df945.webp)

    * Jos käytät 3,5 mm:n liittimellä varustettua kaiutinta tai kuulokkeita, liitä ne 3,5 mm:n liitäntään.

      ![Kaiutin liitettynä ReSpeakeriin 3,5 mm:n liitännän kautta](../../../../../translated_images/fi/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tehtävä – SD-kortin valmistelu

1. Liitä SD-kortti tietokoneeseen. Käytä ulkoista kortinlukijaa, jos tietokoneessasi ei ole SD-korttipaikkaa.

1. Alusta SD-kortti tietokoneesi sopivalla työkalulla ja varmista, että käytät FAT32- tai exFAT-tiedostojärjestelmää.

1. Aseta SD-kortti Wio Terminalin vasemmalla puolella olevaan SD-korttipaikkaan, virtapainikkeen alapuolelle. Varmista, että kortti menee kokonaan sisään ja napsahtaa paikalleen. Saatat tarvita ohuen työkalun tai toisen SD-kortin sen työntämiseen kokonaan sisään.

    ![SD-kortin asettaminen virtakytkimen alapuolella olevaan SD-korttipaikkaan](../../../../../translated_images/fi/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 SD-kortti poistetaan painamalla sitä hieman sisään, jolloin se ponnahtaa ulos. Tarvitset tähän ohuen työkalun, kuten talttapäisen ruuvimeisselin tai toisen SD-kortin.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->