# Hedelmien laadun tunnistuksen käynnistäminen anturilla

![Tämän oppitunnin havainnollistava yhteenveto](../../../../../translated_images/fi/lesson-18.92c32ed1d354caa5.webp)

> Havainnekuva: [Nitya Narasimhan](https://github.com/nitya). Avaa kuva suurempana napsauttamalla sitä.

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Johdanto

IoT-sovellus ei ole vain yksittäinen laite, joka kerää tietoja ja lähettää ne pilveen. Useimmiten kyseessä on useiden laitteiden kokonaisuus: ne keräävät antureiden avulla tietoja fyysisestä maailmasta, tekevät niiden perusteella päätöksiä ja vaikuttavat takaisin fyysiseen maailmaan toimilaitteiden tai visualisointien avulla.

Tällä oppitunnilla opit lisää monimutkaisten IoT-sovellusten arkkitehtuurin suunnittelusta, useiden antureiden ja pilvipalveluiden käyttämisestä tietojen analysointiin ja tallentamiseen sekä reagoinnin toteuttamisesta toimilaitteen avulla. Opit suunnittelemaan hedelmien laadunvalvontajärjestelmän prototyypin, käyttämään lähestymisantureita IoT-sovelluksen käynnistämiseen ja hahmottamaan tämän prototyypin arkkitehtuurin.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Monimutkaisten IoT-sovellusten arkkitehtuurin suunnittelu](#architect-complex-iot-applications)
* [Hedelmien laadunvalvontajärjestelmän suunnittelu](#design-a-fruit-quality-control-system)
* [Hedelmien laaduntarkistuksen käynnistäminen anturilla](#trigger-fruit-quality-checking-from-a-sensor)
* [Hedelmien laaduntunnistimessa käytettävät tiedot](#data-used-for-a-fruit-quality-detector)
* [Kehittäjälaitteiden käyttäminen useiden IoT-laitteiden simulointiin](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Siirtyminen tuotantoon](#moving-to-production)

> 🗑 Tämä on projektin viimeinen oppitunti. Kun olet suorittanut tämän oppitunnin ja tehtävän, muista siivota pilvipalvelusi. Tarvitset palveluita tehtävän tekemiseen, joten varmista, että teet sen ensin.
>
> Katso tarvittaessa [projektin siivousoppaasta](../../../clean-up.md) ohjeet tämän tekemiseen.

## Monimutkaisten IoT-sovellusten arkkitehtuurin suunnittelu

IoT-sovellukset koostuvat monista osista. Niihin kuuluu monenlaisia laitteita ja monenlaisia internetpalveluita.

IoT-sovelluksia voidaan kuvata seuraavasti: *asioina* (laitteina) jotka lähettävät tietoja ja tuottavat *oivalluksia*. Nämä *oivallukset* tuottavat *toimintoja* liiketoiminnan tai prosessin parantamiseksi. Esimerkkinä on moottori (laite) joka lähettää lämpötilatietoja. Näiden tietojen avulla arvioidaan, toimiiko moottori odotetusti (oivallus). Oivalluksen avulla moottorin huoltoaikataulu voidaan priorisoida ennakoivasti (toiminto).

* Eri laitteet keräävät erilaisia tietoja.
* IoT-palvelut tuottavat näistä tiedoista oivalluksia ja täydentävät niitä joskus muista lähteistä saaduilla tiedoilla.
* Nämä oivallukset ohjaavat toimintoja, kuten laitteiden toimilaitteiden ohjaamista tai tietojen visualisointia.

### IoT:n viitearkkitehtuuri

![IoT:n viitearkkitehtuuri](../../../../../translated_images/fi/iot-reference-architecture.2278b98b55c6d4e8.webp)

Yllä olevassa kaaviossa esitetään IoT:n viitearkkitehtuuri.

> 🎓 *Viitearkkitehtuuri* on esimerkkiarkkitehtuuri, jota voit käyttää apuna uusia järjestelmiä suunnitellessasi. Jos siis rakentaisit uutta IoT-järjestelmää, voisit seurata viitearkkitehtuuria ja korvata laitteet ja palvelut tarvittaessa omillasi.

* **Laitteet** keräävät tietoja antureista ja voivat olla vuorovaikutuksessa reunapalveluiden kanssa tietojen tulkitsemiseksi, esimerkiksi kuvaluokittelijoiden kanssa kuvatietojen tulkitsemiseksi. Laitteiden tiedot lähetetään IoT-palveluun.
* **Oivallukset** saadaan palvelimettomista sovelluksista tai tallennettuihin tietoihin kohdistuvasta analytiikasta.
* **Toiminnot** voivat olla laitteille lähetettäviä komentoja tai tietojen visualisointia, jonka avulla ihmiset voivat tehdä päätöksiä.

![IoT:n viitearkkitehtuuri](../../../../../translated_images/fi/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Yllä olevassa kaaviossa esitetään joillakin näillä oppitunneilla käsiteltyjä komponentteja ja palveluita sekä niiden kytkeytyminen toisiinsa IoT:n viitearkkitehtuurissa.

* **Laitteet** – olet kirjoittanut laitekoodia antureiden tietojen keräämiseen ja kuvien analysointiin Custom Visionin avulla sekä pilvessä että reunalaitteessa. Nämä tiedot lähetettiin IoT Hubiin.
* **Oivallukset** – olet käyttänyt Azure Functionsia IoT Hubiin lähetettyihin viesteihin reagoimiseen ja tallentanut tietoja myöhempää analysointia varten Azure Storageen.
* **Toiminnot** – olet ohjannut toimilaitteita pilvessä tehtyjen päätösten ja laitteille lähetettyjen komentojen perusteella sekä visualisoinut tietoja Azure Mapsin avulla.


✅ Mieti muita käyttämiäsi IoT-laitteita, kuten älykodin kodinkoneita. Mitä laitteita, oivalluksia ja toimintoja kyseiseen laitteeseen ja sen ohjelmistoon liittyy?

Tätä mallia voi skaalata tarpeen mukaan suuremmaksi tai pienemmäksi lisäämällä laitteita ja palveluita.

### Tiedot ja tietoturva

Kun määrittelet järjestelmäsi arkkitehtuuria, sinun on otettava jatkuvasti huomioon tiedot ja tietoturva.

* Mitä tietoja laitteesi lähettää ja vastaanottaa?
* Miten kyseiset tiedot tulisi suojata?
* Miten laitteen ja pilvipalvelun käyttöä tulisi hallita?

✅ Mieti omistamiesi IoT-laitteiden tietoturvaa. Kuinka suuri osa niiden tiedoista on henkilötietoja, jotka tulisi pitää yksityisinä sekä siirron aikana että tallennettuina? Mitä tietoja ei tulisi tallentaa?

## Hedelmien laadunvalvontajärjestelmän suunnittelu

Sovelletaan nyt laitteiden, oivallusten ja toimintojen ideaa hedelmien laaduntunnistimeen, jotta voimme suunnitella laajemman päästä päähän -sovelluksen.

Kuvittele, että tehtäväksesi on annettu hedelmien laaduntunnistimen rakentaminen tuotantolaitosta varten. Hedelmät kulkevat kuljetinhihnalla, ja työntekijät tarkistavat ne tällä hetkellä käsin ja poistavat kypsymättömät hedelmät hihnalta. Kustannusten vähentämiseksi laitoksen omistaja haluaa automatisoidun järjestelmän.

✅ Yksi IoT:n yleistymiseen liittyvistä suuntauksista (ja teknologian yleisestä kehityksestä) on, että koneet korvaavat manuaalisia työtehtäviä. Selvitä asiaa: Kuinka monen työpaikan arvioidaan katoavan IoT:n vuoksi? Kuinka monta uutta työpaikkaa syntyy IoT-laitteiden rakentamisesta?

Sinun on rakennettava järjestelmä, joka tunnistaa hedelmän sen saapuessa kuljetinhihnalle, ottaa siitä kuvan ja tarkistaa sen reunalaitteessa toimivalla tekoälymallilla. Tulokset lähetetään pilveen tallennettaviksi. Jos hedelmä on raaka, lähetetään ilmoitus, jotta se voidaan poistaa.

|   |   |
| - | - |
| **Laitteet** | Kuljetinhihnalle saapuvien hedelmien tunnistin<br>Kamera hedelmien kuvaamiseen ja luokitteluun<br>Luokittelijaa käyttävä reunalaite<br>Laite, joka ilmoittaa raaoista hedelmistä |
| **Oivallukset** | Päätös hedelmän kypsyyden tarkistamisesta<br>Kypsyysluokittelun tulosten tallentaminen<br>Sen määrittäminen, pitääkö raaoista hedelmistä ilmoittaa |
| **Toiminnot** | Komennon lähettäminen laitteelle hedelmän kuvaamiseksi ja kuvan tarkistamiseksi kuvaluokittelijalla<br>Komennon lähettäminen laitteelle ilmoittamaan, että hedelmä on raaka |

### Sovelluksen prototyypin tekeminen

![Hedelmien laaduntarkistuksen IoT-viitearkkitehtuuri](../../../../../translated_images/fi/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Yllä olevassa kaaviossa esitetään tämän prototyyppisovelluksen viitearkkitehtuuri.

* Lähestymisanturilla varustettu IoT-laite havaitsee hedelmän saapumisen. Se lähettää pilveen viestin, jossa kerrotaan hedelmän havaitsemisesta.
* Pilvessä toimiva palvelimeton sovellus lähettää toiselle laitteelle komennon ottaa kuva ja luokitella se.
* Kameralla varustettu IoT-laite ottaa kuvan ja lähettää sen reunalaitteessa toimivalle kuvaluokittelijalle. Tulokset lähetetään sitten pilveen.
* Pilvessä toimiva palvelimeton sovellus tallentaa nämä tiedot myöhempää analysointia varten, jotta voidaan selvittää, kuinka suuri osa hedelmistä on raakoja. Jos hedelmä on raaka, sovellus lähettää toiselle IoT-laitteelle komennon ilmoittaa tehtaan työntekijöille raaoista hedelmistä LED-valolla.

> 💁 Koko tämän IoT-sovelluksen voisi toteuttaa yhdellä laitteella, johon on rakennettu kaikki kuvaluokittelun käynnistämiseen ja LED-valon ohjaamiseen tarvittava logiikka. IoT Hubia voisi käyttää vain havaittujen raakojen hedelmien määrän seurantaan ja laitteen määrittämiseen. Tässä oppitunnissa sovellusta laajennetaan suurten IoT-sovellusten käsitteiden havainnollistamiseksi.

Prototyypissä toteutat kaiken tämän yhdellä laitteella. Jos käytät mikro-ohjainta, käytät erillistä reunalaitetta kuvaluokittelijan suorittamiseen. Olet jo oppinut suurimman osan siitä, mitä tämän rakentamiseen tarvitaan.

## Hedelmien laaduntarkistuksen käynnistäminen anturilla

IoT-laite tarvitsee jonkinlaisen käynnistimen, joka ilmoittaa, milloin hedelmä on valmis luokiteltavaksi. Yksi vaihtoehto on mitata, milloin hedelmä on oikeassa kohdassa kuljetinhihnalla, mittaamalla etäisyys anturiin.

![Lähestymisanturit lähettävät lasersäteitä esimerkiksi banaaneihin ja mittaavat, kuinka kauan kestää, ennen kuin säde heijastuu takaisin](../../../../../translated_images/fi/proximity-sensor.f5cd752c77fb62fe.webp)

Lähestymisantureilla voidaan mitata anturin ja kohteen välinen etäisyys. Ne lähettävät yleensä sähkömagneettista säteilyä, kuten lasersäteen tai infrapunavaloa, ja havaitsevat sitten kohteesta heijastuvan säteilyn. Lasersäteen lähettämisen ja signaalin takaisin heijastumisen välistä aikaa voidaan käyttää etäisyyden laskemiseen.

> 💁 Olet luultavasti käyttänyt lähestymisantureita tietämättäsi. Useimpien älypuhelimien näyttö sammuu, kun pidät puhelinta korvallasi, jotta et katkaise puhelua vahingossa korvalehdelläsi. Tämä toimii lähestymisanturin avulla: se havaitsee puhelun aikana näytön lähellä olevan kohteen ja poistaa kosketustoiminnot käytöstä, kunnes puhelin on riittävän kaukana.

### Tehtävä – hedelmien laaduntunnistuksen käynnistäminen etäisyysanturilla

Suorita sopivan oppaan ohjeet ja käytä lähestymisanturia kohteen havaitsemiseen IoT-laitteellasi:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Yksilevytietokone – Raspberry Pi](pi-proximity.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-proximity.md)

## Hedelmien laaduntunnistimessa käytettävät tiedot

Hedelmien laaduntunnistimen prototyyppi koostuu useista keskenään viestivistä komponenteista.

![Keskenään viestivät komponentit](../../../../../translated_images/fi/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Lähestymisanturi mittaa hedelmän etäisyyden ja lähettää tiedon IoT Hubiin
* IoT Hubista kameralaitteelle tuleva kameran ohjauskomento
* IoT Hubiin lähetettävät kuvaluokittelun tulokset
* IoT Hubista LED-laitteelle lähetettävä komento, jolla ohjataan LED-valoa ilmoittamaan raa'asta hedelmästä

Näiden viestien rakenne kannattaa määritellä etukäteen, ennen sovelluksen rakentamista.

> 💁 Lähes jokainen kokenut kehittäjä on jossain vaiheessa uraansa käyttänyt tunteja, päiviä tai jopa viikkoja virheiden jäljittämiseen. Virheet ovat johtuneet siitä, että lähetetyt tiedot ovat poikenneet odotetuista tiedoista.

Jos esimerkiksi lähetät lämpötilatietoja, miten määrittelisit JSON-rakenteen? Voisit käyttää kenttää nimeltä `temperature`tai yleistä lyhennettä `temp`.

```json
{
    "temperature": 20.7
}
```

vertailuna:

```json
{
    "temp": 20.7
}
```

Sinun on otettava huomioon myös yksiköt – ilmoitetaanko lämpötila °C- vai °F-asteina? Jos mittaat lämpötilaa kuluttajalaitteella ja vaihdat sen näyttöyksiköitä, sinun on varmistettava, että pilveen lähetettävät yksiköt pysyvät yhdenmukaisina.

✅ Selvitä asiaa: miten yksikköihin liittyvät ongelmat johtivat siihen, että $125 miljoonan dollarin Mars Climate Orbiter syöksyi maahan?

Mieti, mitä tietoja hedelmien laaduntunnistin lähettää. Miten määrittelisit kunkin viestin? Missä analysoisit tiedot ja päättäisit, mitä tietoja lähetetään?

Esimerkiksi kuvaluokittelun käynnistäminen lähestymisanturin avulla. IoT-laite mittaa etäisyyden, mutta missä päätös tehdään? Päättääkö laite, että hedelmä on riittävän lähellä, ja lähettää IoT Hubille viestin luokittelun käynnistämiseksi? Vai lähettääkö se etäisyysmittaukset ja antaa IoT Hubin tehdä päätöksen?

Tällaisten kysymysten vastaus riippuu tilanteesta. Jokainen käyttötapaus on erilainen. Siksi IoT-kehittäjänä sinun on ymmärrettävä rakentamasi järjestelmä, sen käyttötapa ja siinä havaittavat tiedot.

* Jos päätös tehdään IoT Hubissa, sinun on lähetettävä useita etäisyysmittauksia.
* Liian monien viestien lähettäminen kasvattaa IoT Hubin käyttökustannuksia ja IoT-laitteiden tarvitsemaa kaistanleveyttä (varsinkin tehtaassa, jossa on miljoonia laitteita). Se voi myös hidastaa laitettasi.
* Jos päätös tehdään laitteessa, sinun on tarjottava tapa määrittää laitteen asetukset koneen hienosäätöä varten.

## Kehittäjälaitteiden käyttäminen useiden IoT-laitteiden simulointiin

Prototyypin rakentamiseen tarvitset IoT-kehityssarjan, joka toimii useina laitteina, lähettää telemetriatietoja ja vastaa komentoihin.

### Useiden IoT-laitteiden simulointi Raspberry Piillä tai virtuaalisella IoT-laitteistolla

Kun käytät Raspberry Piin kaltaista yksilevytietokonetta, voit suorittaa useita sovelluksia samanaikaisesti. Näin voit simuloida useita IoT-laitteita luomalla jokaiselle oman sovelluksen. Voit esimerkiksi toteuttaa kunkin laitteen erillisenä Python-tiedostona ja suorittaa niitä eri pääteistunnoissa.

> 💁 Huomaa, että jotkin laitteet eivät toimi, jos useat sovellukset käyttävät niitä samanaikaisesti.

### Useiden laitteiden simulointi mikro-ohjaimella

Useiden laitteiden simulointi mikro-ohjaimella on monimutkaisempaa. Toisin kuin yksilevytietokoneissa, mikro-ohjaimissa ei voi suorittaa useita sovelluksia samanaikaisesti. Kaikkien erillisten IoT-laitteiden logiikka on sisällytettävä yhteen sovellukseen.

Seuraavat ehdotukset helpottavat tätä:

* Luo kullekin IoT-laitteelle yksi tai useampi luokka – esimerkiksi luokat nimeltä `DistanceSensor`, `ClassifierCamera`, `LEDController`. Kullakin voi olla oma `setup` ja `loop` menetelmät, joita pääohjelman `setup` ja `loop` funktiot kutsuvat.
* Käsittele komennot yhdessä paikassa ja ohjaa ne tarvittaessa niitä vastaavalle laiteluokalle.
* Pääohjelman `loop` funktiossa sinun on otettava huomioon eri laitteiden ajoitus. Jos esimerkiksi yksi laiteluokka on käsiteltävä 10 sekunnin välein ja toinen 1 sekunnin välein, pääohjelman `loop` funktiossa kannattaa käyttää 1 sekunnin viivettä. Jokainen `loop` kutsu käynnistää kyseisen sekunnin välein käsiteltävän laitteen koodin. Käytä laskuria silmukoiden laskemiseen ja käsittele toista laitetta, kun laskuri saavuttaa arvon 10 (ja nollaa laskuri sen jälkeen).

## Siirtyminen tuotantoon

Prototyyppi muodostaa perustan lopulliselle tuotantojärjestelmälle. Tuotantoon siirryttäessä on otettava huomioon muun muassa seuraavat erot:

* Kestävät komponentit – käytä laitteistoa, joka on suunniteltu kestämään tehtaan häiriöitä, kuumuutta, tärinää ja rasitusta.
* Sisäisen viestinnän käyttäminen – osa komponenteista viestii suoraan ja ohittaa pilven; pilveen lähetetään vain tallennettavat tiedot. Toteutustapa riippuu tehtaan kokoonpanosta: viestintä voi olla suoraa tai osa IoT-palvelusta voidaan suorittaa reunalla yhdyskäytävälaitteen avulla.
* Määritysasetukset – jokainen tehdas ja käyttötapaus on erilainen, joten laitteiston asetuksia on voitava muuttaa. Esimerkiksi lähestymisanturin on ehkä tunnistettava eri hedelmiä eri etäisyyksiltä. Sen sijaan, että luokittelun käynnistävä etäisyys määriteltäisiin suoraan koodiin, sen tulisi olla määritettävissä esimerkiksi pilven kautta device twin -ominaisuuden avulla.
* Hedelmien automaattinen poistaminen – LED-valon sijaan kypsymättömien hedelmien poistamisesta huolehtisivat automaattiset laitteet.

✅ Tee hieman taustatutkimusta: Millä muilla tavoilla tuotantolaitteet eroaisivat kehittäjäsarjoista?

---

## 🚀 Haaste

Tällä oppitunnilla olet oppinut joitakin IoT-järjestelmän arkkitehtuurin suunnittelussa tarvittavia käsitteitä. Mieti aiempia projekteja. Miten ne sopisivat yllä esitettyyn viitearkkitehtuuriin?

Valitse yksi tähänastisista projekteista ja pohdi monimutkaisemman ratkaisun suunnittelua. Yhdistä siinä useita ominaisuuksia, jotka ylittävät projekteissa käsitellyt asiat. Piirrä arkkitehtuuri ja mieti, mitä laitteita ja palveluita tarvitsisit.

Esimerkiksi ajoneuvon seurantalaite, jossa GPS yhdistyy antureihin, jotka valvovat esimerkiksi kylmäkuljetusauton lämpötiloja, moottorin käynti- ja pysäytysaikoja sekä kuljettajan henkilöllisyyttä. Mitä laitteita ja palveluita ratkaisuun kuuluu, mitä tietoja siirretään ja mitä turvallisuuteen ja yksityisyyteen liittyviä näkökohtia on otettava huomioon?

## Luentojälkeinen tietovisa

[Luentojälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Kertaus ja itsenäinen opiskelu

* Lue lisää IoT-arkkitehtuurista [Microsoft Learnin Azure IoT -viitearkkitehtuurin dokumentaatiosta](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Lue lisää laitekaksosista [Microsoft Learnin IoT Hubin laitekaksosten ymmärtämistä ja käyttöä käsittelevästä dokumentaatiosta](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Lue teollisuusautomaatiossa käytettävästä OPC-UA-laitteiden välisestä viestintäprotokollasta [Wikipedian OPC-UA-sivulta](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Tehtävä

[Rakenna hedelmien laadun tunnistin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->