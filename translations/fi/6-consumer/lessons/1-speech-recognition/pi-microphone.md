# Mikrofonin ja kaiuttimien määrittäminen – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi mikrofonin ja kaiuttimet.

## Laitteisto

Raspberry Pi tarvitsee mikrofonin.

Pi-laitteessa ei ole sisäänrakennettua mikrofonia, joten sinun on liitettävä siihen ulkoinen mikrofoni. Tähän on useita tapoja:

* USB-mikrofoni
* USB-kuulokemikrofoni
* USB-kaiutinpuhelin
* USB-äänisovitin ja mikrofoni, jossa on 3,5 mm:n liitin
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi ei tue kaikkia Bluetooth-mikrofoneja, joten jos sinulla on Bluetooth-mikrofoni tai -kuulokemikrofoni, sen pariliitoksen muodostamisessa tai äänen tallentamisessa voi ilmetä ongelmia.

Raspberry Pi -laitteissa on 3,5 mm:n kuulokeliitäntä. Sen avulla voit liittää kuulokkeet, kuulokemikrofonin tai kaiuttimen. Voit liittää kaiuttimet myös seuraavilla tavoilla:

* HDMI-ääni näytön tai television kautta
* USB-kaiuttimet
* USB-kuulokemikrofoni
* USB-kaiutinpuhelin
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) johon on liitetty kaiutin joko 3,5 mm:n liitäntään tai JST-porttiin

## Mikrofonin ja kaiuttimien liittäminen ja määrittäminen

Mikrofoni ja kaiuttimet on liitettävä ja määritettävä.

### Tehtävä – mikrofonin liittäminen ja määrittäminen

1. Liitä mikrofoni sopivalla tavalla. Liitä se esimerkiksi johonkin USB-porttiin.

1. Jos käytät ReSpeaker 2-Mics Pi HAT -korttia, voit irrottaa Grove base hat -kortin ja asentaa ReSpeaker hat -kortin sen tilalle.

    ![Raspberry Pi, jossa on ReSpeaker hat -kortti](../../../../../translated_images/fi/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Tarvitset Grove-painikkeen myöhemmin tällä oppitunnilla, mutta tässä hat-kortissa on sisäänrakennettu painike, joten Grove base hat -korttia ei tarvita.

    Kun hat-kortti on asennettu, sinun on asennettava ohjaimet. Katso [Seeedin aloitusohjeet](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) ohjainten asennusohjeita varten.

    > ⚠️ Ohjeissa käytetään komentoa `git` tietovaraston kloonaamiseen. Jos `git` ei ole asennettuna Pi-laitteeseesi, voit asentaa sen suorittamalla seuraavan komennon:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Suorita seuraava komento Pi-laitteen päätelaitteessa tai etä-SSH-istunnon kautta VS Codella yhdistettynä nähdäksesi tiedot liitetystä mikrofonista:

    ```sh
    arecord -l
    ```

    Näet luettelon liitetyistä mikrofoneista. Se näyttää suunnilleen tältä:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Jos oletetaan, että sinulla on vain yksi mikrofoni, näet vain yhden merkinnän. Mikrofonien määrittäminen voi olla Linuxissa hankalaa, joten on helpointa käyttää vain yhtä mikrofonia ja irrottaa kaikki muut.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tehtävä – kaiuttimen liittäminen ja määrittäminen

1. Liitä kaiuttimet sopivalla tavalla.

1. Suorita seuraava komento Pi-laitteen päätelaitteessa tai etä-SSH-istunnon kautta VS Codella yhdistettynä nähdäksesi tiedot liitetyistä kaiuttimista:

    ```sh
    aplay -l
    ```

    Näet luettelon liitetyistä kaiuttimista. Se näyttää suunnilleen tältä:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Näet aina `card 0: Headphones` koska kyseessä on sisäänrakennettu kuulokeliitäntä. Jos olet liittänyt muita kaiuttimia, esimerkiksi USB-kaiuttimen, myös se näkyy luettelossa.

1. Jos käytät lisäkaiutinta etkä sisäänrakennettuun kuulokeliitäntään liitettyä kaiutinta tai kuulokkeita, sinun on määritettävä lisäkaiutin oletukseksi. Suorita tätä varten seuraava komento:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Tämä avaa asetustiedoston sovelluksessa `nano`, joka on päätelaitteessa käytettävä tekstieditori. Vieritä näppäimistön nuolinäppäimillä alaspäin, kunnes löydät seuraavan rivin:

    ```output
    defaults.pcm.card 0
    ```

    Muuta arvo `0` sen kortin numeroksi, jota haluat käyttää luettelossa, jonka sait komennolla `aplay -l`. Yllä olevassa tulosteessa on esimerkiksi toinen äänikortti nimeltä `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, jonka korttinumero on 1. Jos haluaisin käyttää sitä, päivittäisin rivin näin:

    ```output
    defaults.pcm.card 1
    ```

    Aseta arvoksi oikea korttinumero. Siirry numeron kohdalle näppäimistön nuolinäppäimillä ja poista vanha numero. Kirjoita sitten uusi numero tavalliseen tapaan, kuten tekstitiedostoja muokatessasi.

1. Tallenna muutokset ja sulje tiedosto painamalla `Ctrl+x`. Tallenna tiedosto painamalla `y` ja valitse sitten tiedostonimi painamalla `return` .

### Tehtävä – mikrofonin ja kaiuttimen testaaminen

1. Tallenna mikrofonin kautta viisi sekuntia ääntä suorittamalla seuraava komento:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Kun komento on käynnissä, tuota mikrofonin lähellä ääntä esimerkiksi puhumalla, laulamalla, beatboxaamalla, soittamalla soitinta tai tekemällä mitä tahansa muuta.

1. Tallennus päättyy viiden sekunnin kuluttua. Toista ääni suorittamalla seuraava komento:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Tallennettu ääni toistetaan kaiuttimista. Säädä kaiuttimen äänenvoimakkuutta tarvittaessa.

1. Jos haluat säätää sisäänrakennetun mikrofoniliitännän äänenvoimakkuutta tai mikrofonin vahvistusta, voit käyttää apuohjelmaa `alsamixer` . Voit lukea lisää tästä apuohjelmasta sivulta [Linuxin alsamixer-man-sivu](https://linux.die.net/man/1/alsamixer)

1. Jos äänen toistamisessa ilmenee virheitä, tarkista kortti, jonka määritit arvoksi `defaults.pcm.card` tiedostossa `alsa.conf` .‌

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->