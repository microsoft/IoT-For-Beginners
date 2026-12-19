# Varaston tarkistaminen IoT-laitteella

![Yleiskatsaus oppituntiin sketchnote-muodossa](../../../../../translated_images/fi/lesson-20.0211df9551a8abb3.webp)

> Sketchnoten tekijä: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

## Ennakkotesti

[Ennakkotesti](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Johdanto

Edellisellä oppitunnilla opit objektintunnistuksen erilaisista käyttötavoista vähittäiskaupassa. Opit myös kouluttamaan objektintunnistimen tunnistamaan varastossa olevia tuotteita. Tällä oppitunnilla opit käyttämään objektintunnistinta IoT-laitteestasi käsin varaston laskemiseen.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Varaston laskeminen](#stock-counting)
* [Objektintunnistimen kutsuminen IoT-laitteesta](#call-your-object-detector-from-your-iot-device)
* [Rajauslaatikot](#bounding-boxes)
* [Mallin uudelleenkouluttaminen](#retrain-the-model)
* [Varaston laskeminen](#count-stock)

> 🗑 Tämä on projektin viimeinen oppitunti. Kun olet suorittanut oppitunnin ja tehtävän, älä unohda siivota pilvipalveluitasi. Tarvitset palveluita tehtävän suorittamiseen, joten muista tehdä se ensin.
>
> Katso tarvittaessa [projektin siivousoppaasta](../../../clean-up.md) ohjeet siihen, miten tämä tehdään.

## Varaston laskeminen

Objektintunnistimia voidaan käyttää varaston tarkistamiseen joko laskemalla tuotteita tai varmistamalla, että tuotteet ovat siellä, missä niiden kuuluukin olla. Kameroilla varustettuja IoT-laitteita voidaan sijoittaa eri puolille myymälää varaston valvontaa varten. Valvonta kannattaa aloittaa tärkeiltä alueilta, joissa tuotteiden täydentäminen on erityisen tärkeää, kuten paikoista, joissa on pieniä määriä arvokkaita tuotteita.

Jos kamera esimerkiksi kuvaa hyllyä, johon mahtuu 8 tomaattipyreetölkkiä, ja objektintunnistin havaitsee vain 7 tölkkiä, yksi puuttuu ja varastoa on täydennettävä.

![Hyllyllä on 7 tomaattipyreetölkkiä: ylärivillä 4 ja sen alapuolella 3](../../../../../translated_images/fi/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Yllä olevassa kuvassa objektintunnistin on havainnut 7 tomaattipyreetölkkiä hyllyllä, johon mahtuu 8 tölkkiä. IoT-laite voi ilmoittaa täydennystarpeesta ja jopa kertoa puuttuvan tuotteen sijainnin. Tämä on tärkeää tietoa, jos hyllyjen täydentämiseen käytetään robotteja.

> 💁 Myymälästä ja tuotteen suosiosta riippuen varastoa ei luultavasti täydennettäisi, jos puuttuisi vain yksi tölkki. Sinun pitäisi kehittää algoritmi, joka määrittää täydennystarpeen tuotteiden, asiakkaiden ja muiden kriteerien perusteella.

✅ Missä muissa tilanteissa objektintunnistusta ja robotteja voisi käyttää yhdessä?

Hyllyillä voi joskus olla vääriä tuotteita. Syynä voi olla ihmisen tekemä virhe varastoa täydennettäessä tai se, että asiakas muuttaa mielensä ostoksen suhteen ja palauttaa tuotteen ensimmäiseen vapaaseen paikkaan. Jos kyseessä on pilaantumaton tuote, kuten säilyke, tämä on lähinnä harmillista. Jos taas kyseessä on helposti pilaantuva tuote, kuten pakaste tai kylmätuote, tuotetta ei ehkä voida enää myydä, koska voi olla mahdotonta tietää, kuinka kauan se on ollut poissa pakastimesta.

Objektintunnistuksella voidaan havaita väärissä paikoissa olevia tuotteita ja ilmoittaa ihmiselle tai robotille, että tuote on palautettava oikeaan paikkaan heti, kun se havaitaan.

![Yksittäinen maissipurkki tomaattipyreehyllyllä](../../../../../translated_images/fi/stock-rogue-corn.be1f3ada8c457854.webp)

Yllä olevassa kuvassa maissipurkki on laitettu hyllylle tomaattipyreen viereen. Objektintunnistin on havainnut sen, joten IoT-laite voi ilmoittaa ihmiselle tai robotille, että purkki pitää palauttaa oikeaan paikkaansa.

## Objektintunnistimen kutsuminen IoT-laitteesta

Edellisellä oppitunnilla kouluttamaasi objektintunnistinta voi kutsua IoT-laitteestasi.

### Tehtävä – julkaise objektintunnistimen iteraatio

Iteraatiot julkaistaan Custom Vision -portaalissa.

1. Avaa Custom Vision -portaali osoitteessa [CustomVision.ai](https://customvision.ai) ja kirjaudu sisään, jos portaali ei ole jo avoinna. Avaa sitten `stock-detector` projektisi.

1. Valitse **Performance** -välilehti yläreunan vaihtoehdoista

1. Valitse uusin iteraatio *Iterations* -luettelosta sivupalkista

1. Valitse iteraation **Publish** -painike

    ![Publish-painike](../../../../../translated_images/fi/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Aseta *Publish Model* -valintaikkunassa *Prediction resource* -asetukseksi `stock-detector-prediction` edellisellä oppitunnilla luomasi resurssi. Jätä nimeksi `Iteration2`, ja valitse **Publish** -painike.

1. Kun julkaisu on valmis, valitse **Prediction URL** -painike. Näet ennuste-API:n tiedot, joita tarvitset kutsuaksesi mallia IoT-laitteestasi. Alemmassa osiossa lukee *If you have an image file*, , ja juuri näitä tietoja tarvitset. Kopioi näkyviin tuleva URL-osoite, joka näyttää suunnilleen tältä:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Jossa `<location>` on mukautettua Vision-resurssia luotaessa käyttämäsi sijainti, ja `<id>` on pitkä kirjaimista ja numeroista koostuva tunniste.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/fi/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kun uusi iteraatio julkaistaan, sillä on eri nimi. Miten IoT-laitteen käyttämän iteraation voisi mielestäsi vaihtaa?

### Tehtävä – kutsu objektintunnistinta IoT-laitteesta

Käytä objektintunnistinta IoT-laitteestasi seuraamalla alla olevaa sopivaa opasta:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Yksilevytietokone – Raspberry Pi/Virtuaalilaite](single-board-computer-object-detector.md)

## Rajauslaatikot

Kun käytät objektintunnistinta, saat havaittujen kohteiden tunnisteiden ja todennäköisyyksien lisäksi myös kohteiden rajauslaatikot. Ne määrittävät, mistä kohdasta objektintunnistin havaitsi kohteen annetulla todennäköisyydellä.

> 💁 Rajauslaatikko on laatikko, joka määrittää havaitun kohteen sisältävän alueen eli kohteen rajat.

Ennusteen tuloksissa Custom Visionin **Predictions** -välilehdellä kuvaan piirretään rajauslaatikot.

![Hyllyllä 4 tomaattipyreetölkkiä ja ennusteet niistä: havaintojen todennäköisyydet ovat 35,8 %, 33,5 %, 25,7 % ja 16,6 %](../../../../../translated_images/fi/custom-vision-stock-prediction.942266ab1bcca341.webp)

Yllä olevassa kuvassa havaittiin 4 tomaattipyreetölkkiä. Tuloksissa kunkin kuvasta havaitun kohteen ympärillä on punainen neliö, joka ilmaisee kohteen rajauslaatikon.

✅ Avaa ennusteet Custom Visionissa ja tutustu rajauslaatikoihin.

Rajauslaatikko määritetään neljällä arvolla: yläreuna, vasen reuna, korkeus ja leveys. Arvot ovat välillä 0–1, ja ne ilmaisevat sijainnit prosenttiosuutena kuvan koosta. Origo (eli sijainti 0,0) on kuvan vasemmassa yläkulmassa. Yläreunan arvo kertoo etäisyyden kuvan yläreunasta, ja rajauslaatikon alareuna saadaan lisäämällä yläreunan arvoon korkeus.

![Tomaattipyreetölkkiä ympäröivä rajauslaatikko](../../../../../translated_images/fi/bounding-box.1420a7ea0d3d15f7.webp)

Yllä olevan kuvan leveys on 600 pikseliä ja korkeus 800 pikseliä. Rajauslaatikon yläreuna alkaa 320 pikselin kohdalta, joten yläreunan koordinaatti on 0,4 (800 × 0,4 = 320). Vasemmalta mitattuna rajauslaatikko alkaa 240 pikselin kohdalta, joten vasemman reunan koordinaatti on 0,4 (600 × 0,4 = 240). Rajauslaatikon korkeus on 240 pikseliä, joten korkeuden arvo on 0,3 (800 × 0,3 = 240). Rajauslaatikon leveys on 120 pikseliä, joten leveyden arvo on 0,2 (600 × 0,2 = 120).

| Koordinaatti | Arvo |
| ---------- | ----: |
| Yläreuna        | 0.4   |
| Vasen reuna       | 0.4   |
| Korkeus     | 0.3   |
| Leveys      | 0.2   |

Kun käytetään arvoja välillä 0–1, rajauslaatikko alkaa 0,4 kuvan leveydestä ja korkeudesta riippumatta siitä, minkä kokoiseksi kuva skaalataan. Sen korkeus on 0,3 ja leveys 0,2 kuvan mitoista.

Rajauslaatikoita ja todennäköisyyksiä käyttämällä voidaan arvioida, kuinka tarkka havainto on. Objektintunnistin voi esimerkiksi havaita useita päällekkäisiä kohteita, kuten yhden tölkin toisen sisällä. Koodisi voi tarkastella rajauslaatikoita, päätellä, ettei tämä ole mahdollista, ja ohittaa kohteet, jotka ovat huomattavasti päällekkäin muiden kohteiden kanssa.

![Kaksi päällekkäistä rajauslaatikkoa tomaattipyreetölkin ympärillä](../../../../../translated_images/fi/overlap-object-detection.d431e03cae75072a.webp)

Yllä olevassa esimerkissä yksi rajauslaatikko osoitti tomaattipyreetölkin ennusteen todennäköisyydeksi 78,3 %. Toinen, hieman pienempi rajauslaatikko oli ensimmäisen sisällä, ja sen todennäköisyys oli 64,3 %. Koodisi voi tarkistaa rajauslaatikot, havaita niiden olevan täysin päällekkäin ja ohittaa pienemmän todennäköisyyden, sillä yksi tölkki ei voi olla toisen sisällä.

✅ Keksitkö tilanteen, jossa yhden kohteen havaitseminen toisen sisältä on oikein?

## Mallin uudelleenkouluttaminen

Kuten kuvien luokittelijan tapauksessa, voit kouluttaa mallisi uudelleen IoT-laitteellasi kerätyillä tiedoilla. Todellisista käyttötilanteista kerätty data varmistaa, että malli toimii hyvin IoT-laitteessasi.

Toisin kuin kuvien luokittelijan tapauksessa, et voi vain lisätä kuvaan tunnistetta. Sen sijaan sinun on tarkistettava jokainen mallin havaitsema rajauslaatikko. Jos laatikko on väärän kohteen ympärillä, se on poistettava. Jos se on väärässä kohdassa, sen sijaintia on korjattava.

### Tehtävä – kouluta malli uudelleen

1. Varmista, että olet ottanut IoT-laitteellasi useita erilaisia kuvia.

1. Valitse **Predictions** -välilehdellä kuva. Näet punaiset laatikot, jotka osoittavat havaittujen kohteiden rajauslaatikot.

1. Käy läpi jokainen rajauslaatikko. Valitse se ensin, niin näkyviin tulee ponnahdusikkuna, jossa näkyy tunniste. Säädä tarvittaessa kokoa rajauslaatikon kulmissa olevilla kahvoilla. Jos tunniste on väärä, poista se **X** -painikkeella ja lisää oikea tunniste. Jos rajauslaatikko ei sisällä kohdetta, poista se roskakoripainikkeella.

1. Kun olet valmis, sulje muokkausnäkymä. Kuva siirtyy **Predictions** -välilehdeltä **Training Images** -välilehdelle. Toista sama kaikille ennusteille.

1. Kouluta malli uudelleen valitsemalla **Train** -painike. Kun koulutus on valmis, julkaise iteraatio ja päivitä IoT-laitteesi käyttämään uuden iteraation URL-osoitetta.

1. Ota koodisi uudelleen käyttöön ja testaa IoT-laitteesi.

## Varaston laskeminen

Hyllyllä olevat tuotteet voi laskea yhdistämällä havaittujen kohteiden määrän ja rajauslaatikot.

### Tehtävä – laske varasto

Laske varasto IoT-laitteesi objektintunnistimen tulosten avulla seuraamalla alla olevaa sopivaa opasta:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Yksilevytietokone – Raspberry Pi/Virtuaalilaite](single-board-computer-count-stock.md)

---

## 🚀 Haaste

Pystytkö havaitsemaan väärät tuotteet? Kouluta mallisi useilla tuotteilla ja päivitä sitten sovelluksesi ilmoittamaan, jos se havaitsee väärän tuotteen.

Voit viedä tätä vielä pidemmälle ja havaita vierekkäin samalla hyllyllä olevat tuotteet. Selvitä, onko jokin tuote laitettu väärään paikkaan määrittämällä rajauslaatikoille rajoitukset.

## Lopputesti

[Lopputesti](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Kertaus ja itsenäinen opiskelu

* Lue lisää kokonaisvaltaisen varaston tunnistusjärjestelmän arkkitehtuurista oppaasta [Out of stock detection at the edge, joka on Microsoft Docsissa](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Tutustu muihin tapoihin rakentaa kokonaisvaltaisia vähittäiskaupan ratkaisuja yhdistelemällä erilaisia IoT- ja pilvipalveluita katsomalla tämän videon [Behind the scenes of a retail solution – Hands On! YouTubessa](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tehtävä

[Käytä objektintunnistinta reunalaitteessa](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->