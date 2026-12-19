# Tarkista hedelmien laatu IoT-laitteella

![Tämän oppitunnin luonnosmuotoinen yhteenveto](../../../../../translated_images/fi/lesson-16.215daf18b00631fb.webp)

> Luonnoskuva: [Nitya Narasimhan](https://github.com/nitya). Avaa kuva suurempana napsauttamalla sitä.

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Johdanto

Edellisessä oppitunnissa opit kuvien luokittelijoista ja siitä, miten ne koulutetaan tunnistamaan hyvät ja huonot hedelmät. Jotta voit käyttää tätä kuvien luokittelijaa IoT-sovelluksessa, sinun on pystyttävä ottamaan kuva jonkinlaisella kameralla ja lähettämään se pilveen luokiteltavaksi.

Tässä oppitunnissa tutustut kameran antureihin ja opit käyttämään niitä IoT-laitteen kanssa kuvan ottamiseen. Opit myös kutsumaan kuvien luokittelijaa IoT-laitteeltasi.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Kameran anturit](#camera-sensors)
* [Kuvan ottaminen IoT-laitteella](#capture-an-image-using-an-iot-device)
* [Kuvien luokittelijan julkaiseminen](#publish-your-image-classifier)
* [Kuvien luokittelu IoT-laitteelta](#classify-images-from-your-iot-device)
* [Mallin parantaminen](#Improve-the-model)

## Kameran anturit

Kameran anturit ovat nimensä mukaisesti kameroita, jotka voi liittää IoT-laitteeseen. Niillä voi ottaa yksittäisiä kuvia tai tallentaa suoratoistovideota. Jotkin tuottavat raakaa kuvatietoa, kun taas toiset pakkaavat kuvatiedot kuvatiedostoksi, kuten JPEG- tai PNG-tiedostoksi. IoT-laitteiden kanssa käytettävät kamerat ovat yleensä paljon pienempiä ja niiden tarkkuus on alhaisempi kuin mihin olet ehkä tottunut. Saatavilla on kuitenkin myös huipputason puhelinten kameroiden kanssa kilpailevia tarkkoja kameroita. Voit hankkia monenlaisia vaihdettavia objektiiveja, useita kameroita sisältäviä kokoonpanoja, infrapuna- ja lämpökameroita tai UV-kameroita.

![Kuvauskohteesta tuleva valo kulkee objektiivin läpi ja tarkentuu CMOS-anturille](../../../../../translated_images/fi/cmos-sensor.75f9cd74decb1371.webp)

Useimmissa kameran antureissa jokainen pikseli on fotodiodi. Objektiivi tarkentaa kuvan kuvakennolle, ja tuhannet tai miljoonat fotodiodit tunnistavat kullekin osuvan valon ja tallentavat sen pikselitietona.

> 💁 Objektiivit kääntävät kuvan ylösalaisin, minkä jälkeen kameran anturi kääntää kuvan oikein päin. Sama tapahtuu silmissäsi: näkemäsi kuva havaitaan silmän takaosassa ylösalaisin, ja aivosi korjaavat sen.

> 🎓 Kuvakennoa kutsutaan aktiivipikselianturiksi (APS), ja suosituin APS-tyyppi on komplementaarinen metallioksidipuolijohdeanturi eli CMOS-anturi. Olet ehkä kuullut CMOS-anturista puhuttavan kameroiden yhteydessä.

Kameran anturit ovat digitaalisia antureita, jotka lähettävät kuvadataa digitaalisessa muodossa yleensä sellaisen kirjaston avulla, joka huolehtii tiedonsiirrosta. Kamerat käyttävät esimerkiksi SPI-protokollia voidakseen lähettää suuria tietomääriä – kuvat ovat huomattavasti suurempia kuin yksittäiset lukuarvot, joita esimerkiksi lämpötila-anturi tuottaa.

✅ Mitä rajoituksia kuvakoolle IoT-laitteissa on? Pohdi erityisesti mikrokontrollerilaitteiston asettamia rajoituksia.

## Kuvan ottaminen IoT-laitteella

Voit ottaa IoT-laitteellasi kuvan luokiteltavaksi.

### Tehtävä – kuvan ottaminen IoT-laitteella

Noudata laitteellesi sopivan oppaan ohjeita kuvan ottamiseen IoT-laitteella:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Yhden piirilevyn tietokone – Raspberry Pi](pi-camera.md)
* [Yhden piirilevyn tietokone – virtuaalilaite](virtual-device-camera.md)

## Kuvien luokittelijan julkaiseminen

Koulutit kuvien luokittelijan edellisessä oppitunnissa. Ennen kuin voit käyttää sitä IoT-laitteeltasi, sinun on julkaistava malli.

### Malliversiot

Kun koulutit mallia edellisessä oppitunnissa, saatat huomata, että **Suorituskyky** -välilehdellä näkyvät malliversiot sivun reunassa. Kun koulutit mallin ensimmäisen kerran, näit koulutuksessa version *Iteration 1* . Kun paransit mallia ennustuskuvien avulla, näit koulutuksessa version *Iteration 2* .

Aina kun koulutat mallin, saat uuden version. Näin voit seurata mallin eri versioita, jotka on koulutettu eri tietojoukoilla. Kun teet **pikatestin**, , avattavasta valikosta voi valita version, jotta voit vertailla useiden versioiden tuloksia.

Kun olet tyytyväinen versioon, voit julkaista sen, jotta ulkoiset sovellukset voivat käyttää sitä. Näin laitteesi voivat käyttää julkaistua versiota samalla, kun työstät uutta versiota useiden koulutuskertojen aikana. Kun olet tyytyväinen uuteen versioon, voit julkaista sen.

### Tehtävä – version julkaiseminen

Versiot julkaistaan Custom Vision -portaalissa.

1. Avaa Custom Vision -portaali osoitteessa [CustomVision.ai](https://customvision.ai) ja kirjaudu sisään, jos portaali ei ole jo avoinna. Avaa sitten `fruit-quality-detector` projektisi.

1. Valitse yläreunan vaihtoehdoista välilehti **Suorituskyky** .

1. Valitse sivun reunassa olevasta luettelosta uusin versio *Versiot* .

1. Valitse kyseisen version **Julkaise** -painike.

    ![Julkaisupainike](../../../../../translated_images/fi/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Valitse *Mallin julkaisu* -valintaikkunassa *ennustusresurssiksi* se `fruit-quality-detector-prediction` resurssi, jonka loit edellisessä oppitunnissa. Jätä nimi ennalleen `Iteration2`, ja valitse **Julkaise** -painike.

1. Kun versio on julkaistu, valitse painike **Ennustus-URL** . Näet ennustusrajapinnan tiedot, joita tarvitset mallin kutsumiseen IoT-laitteeltasi. Alemmassa osiossa lukee *Jos sinulla on kuvatiedosto*, , ja juuri nämä tiedot tarvitset. Kopioi näkyvissä oleva URL-osoite. Se näyttää esimerkiksi tältä:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    jossa `<location>` on sijainti, jota käytit mukautetun vision resurssia luodessasi, ja `<id>` on pitkä kirjaimista ja numeroista koostuva tunnus.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/fi/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Uudella julkaistulla versiolla on eri nimi. Miten voisit vaihtaa IoT-laitteen käyttämän version?

## Kuvien luokittelu IoT-laitteelta

Voit nyt käyttää näitä yhteystietoja ja kutsua kuvien luokittelijaa IoT-laitteeltasi.

### Tehtävä – kuvien luokittelu IoT-laitteelta

Noudata laitteellesi sopivan oppaan ohjeita kuvien luokitteluun IoT-laitteella:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Yhden piirilevyn tietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-classify-image.md)

## Mallin parantaminen

Saatat huomata, etteivät IoT-laitteeseesi liitetyn kameran avulla saadut tulokset vastaa odotuksiasi. Ennusteet eivät aina ole yhtä tarkkoja kuin tietokoneelta ladattujen kuvien avulla. Tämä johtuu siitä, että malli koulutettiin eri aineistolla kuin mitä ennusteissa käytetään.

Parhaiden tulosten saamiseksi kuvien luokittelijalla malli kannattaa kouluttaa mahdollisimman samankaltaisilla kuvilla kuin ne, joita käytetään ennusteissa. Jos esimerkiksi otit koulutuskuvat puhelimen kameralla, kuvanlaatu, terävyys ja värit poikkeavat IoT-laitteeseen liitetyn kameran kuvista.

![Kaksi banaanikuvaa: IoT-laitteella otettu matalaresoluutioinen ja huonosti valaistu kuva sekä puhelimella otettu korkearesoluutioinen ja hyvin valaistu kuva](../../../../../translated_images/fi/banana-picture-compare.174df164dc326a42.webp)

Yllä olevan kuvan vasemmanpuoleinen banaanikuva on otettu Raspberry Pi -kameralla. Oikeanpuoleinen kuva on otettu samasta banaanista samassa paikassa iPhonella. Laadussa on selvä ero: iPhonella otettu kuva on terävämpi, värit ovat kirkkaammat ja kontrastia on enemmän.

✅ Mikä muu voisi saada IoT-laitteella otetut kuvat johtamaan virheellisiin ennusteisiin? Pohdi, missä ympäristössä IoT-laitetta saatetaan käyttää ja mitkä tekijät voivat vaikuttaa otettavaan kuvaan.

Voit parantaa mallia kouluttamalla sen uudelleen IoT-laitteella otetuilla kuvilla.

### Tehtävä – mallin parantaminen

1. Luokittele IoT-laitteellasi useita kuvia kypsistä ja raaoista hedelmistä.

1. Kouluta malli Custom Vision -portaalissa uudelleen käyttämällä välilehden kuvia *Ennusteet* .

    > ⚠️ Voit tarvittaessa katsoa [oppitunnin 1 ohjeita luokittelijan uudelleenkoulutukseen](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Jos kuvasi näyttävät hyvin erilaisilta kuin mallin alkuperäiset koulutuskuvat, voit poistaa kaikki alkuperäiset kuvat valitsemalla ne välilehdellä *Koulutuskuvat* ja valitsemalla painikkeen **Poista** . Valitse kuva siirtämällä kohdistin sen päälle. Näkyviin tulee valintamerkki, jota napsauttamalla voit valita kuvan tai poistaa sen valinnan.

1. Kouluta mallista uusi versio ja julkaise se edellä kuvattujen ohjeiden mukaan.

1. Päivitä koodissa oleva päätepisteen URL-osoite ja suorita sovellus uudelleen.

1. Toista nämä vaiheet, kunnes olet tyytyväinen ennusteiden tuloksiin.

---

## 🚀 Haaste

Kuinka paljon kuvan tarkkuus tai valaistus vaikuttaa ennusteeseen?

Muuta laitteen koodissa kuvien tarkkuutta ja katso, vaikuttaako se kuvien laatuun. Kokeile myös valaistuksen muuttamista.

Jos valmistaisit myytävän laitteen maatiloille tai tehtaisiin, miten varmistaisit sen tuottavan aina yhdenmukaisia tuloksia?

## Lopputesti

[Lopputesti](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Kertaus ja itsenäinen opiskelu

Koulutit mukautetun vision mallin portaalissa. Tämä edellyttää, että kuvia on saatavilla. Todellisessa maailmassa et ehkä saa koulutusdataa, joka vastaa laitteesi kameran ottamia kuvia. Voit kiertää tämän kouluttamalla mallin suoraan laitteeltasi koulutusrajapinnan avulla ja käyttämällä IoT-laitteella otettuja kuvia.

* Tutustu koulutusrajapintaan oppaassa [Custom Vision SDK:n pika-aloitus](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Tehtävä

[Vastaa luokittelun tuloksiin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->