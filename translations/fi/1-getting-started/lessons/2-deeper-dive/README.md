# Syväsukellus IoT:hen

![Tämän oppitunnin yleiskatsaus sketchnotena](../../../../../translated_images/fi/lesson-2.324b0580d620c25e.webp)

> Sketchnoten laatinut [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

Tämä oppitunti pidettiin osana [Hello IoT -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) järjestäjänä [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Oppitunti koostui kahdesta videosta: tunnin mittaisesta oppitunnista ja tunnin mittaisesta vastaanotosta, jossa syvennyttiin oppitunnin aiheisiin ja vastattiin kysymyksiin.

[![Oppitunti 2: Syväsukellus IoT:hen](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Oppitunti 2: Syväsukellus IoT:hen – vastaanotto](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Napsauta yllä olevia kuvia katsoaksesi videot

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Johdanto

Tässä oppitunnissa syvennytään joihinkin edellisellä oppitunnilla käsiteltyihin käsitteisiin.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [IoT-sovelluksen osat](#components-of-an-iot-application)
* [Syväsukellus mikro-ohjaimiin](#deeper-dive-into-microcontrollers)
* [Syväsukellus yksilevytietokoneisiin](#deeper-dive-into-single-board-computers)

## IoT-sovelluksen osat

IoT-sovelluksen kaksi osaa ovat *Internet* ja *laite*. Tarkastellaan näitä kahta osaa hieman tarkemmin.

### Laite

![Raspberry Pi 4](../../../../../translated_images/fi/raspberry-pi-4.fd4590d308c3d456.webp)

IoT:n **laite** osalla tarkoitetaan fyysisen maailman kanssa vuorovaikutukseen kykenevää laitetta. Nämä laitteet ovat yleensä pieniä ja edullisia tietokoneita, jotka toimivat hitaasti ja kuluttavat vähän virtaa – esimerkiksi yksinkertaisia mikro-ohjaimia, joissa on kilotavuja RAM-muistia (toisin kuin PC:ssä, jossa sitä on gigatavuja) ja joiden toimintataajuus on vain muutamia satoja megahertsejä (toisin kuin PC:n gigahertsit), mutta jotka kuluttavat toisinaan niin vähän virtaa, että ne voivat toimia paristoilla viikkoja, kuukausia tai jopa vuosia.

Nämä laitteet ovat vuorovaikutuksessa fyysisen maailman kanssa joko keräämällä tietoa ympäristöstään antureiden avulla tai tekemällä fyysisiä muutoksia ohjaamalla lähtöjä tai toimilaitteita. Tyypillinen esimerkki on älykäs termostaatti: laitteessa on lämpötila-anturi, keino asettaa haluttu lämpötila esimerkiksi säätimellä tai kosketusnäytöllä sekä yhteys lämmitys- tai jäähdytysjärjestelmään, joka voidaan käynnistää, kun mitattu lämpötila on halutun vaihteluvälin ulkopuolella. Lämpötila-anturi havaitsee huoneen olevan liian kylmä, ja toimilaite käynnistää lämmityksen.

![Kaavio, jossa lämpötila ja säädin ovat IoT-laitteen syötteitä ja lämmittimen ohjaus sen lähtö](../../../../../translated_images/fi/basic-thermostat.a923217fd1f37e5a.webp)

IoT-laitteina voi toimia hyvin monenlaisia laitteita: yksittäistä asiaa mittaavasta tarkoitukseen suunnitellusta laitteistosta yleiskäyttöisiin laitteisiin ja jopa älypuhelimeesi! Älypuhelin voi tunnistaa ympäröivää maailmaa antureiden avulla ja olla vuorovaikutuksessa sen kanssa toimilaitteiden avulla – esimerkiksi GPS-anturin avulla se voi määrittää sijaintisi ja kaiuttimen avulla antaa navigointiohjeita määränpäähän.

✅ Mieti ympärilläsi olevia muita järjestelmiä, jotka lukevat anturin tietoja ja tekevät niiden perusteella päätöksiä. Yksi esimerkki on uunin termostaatti. Keksitkö lisää?

### Internet

IoT-sovelluksen **Internet-** puoli koostuu sovelluksista, joihin IoT-laite voi muodostaa yhteyden lähettääkseen ja vastaanottaakseen tietoja, sekä muista sovelluksista, jotka voivat käsitellä IoT-laitteen tietoja ja auttaa päättämään, mitä pyyntöjä IoT-laitteen toimilaitteille lähetetään.

Tyypillinen ratkaisu olisi jonkinlainen pilvipalvelu, johon IoT-laite muodostaa yhteyden. Pilvipalvelu huolehtii esimerkiksi tietoturvasta, vastaanottaa viestejä IoT-laitteelta ja lähettää viestejä takaisin laitteelle. Pilvipalvelu muodostaisi sitten yhteyden muihin sovelluksiin, jotka voivat käsitellä tai tallentaa anturitietoja tai käyttää niitä yhdessä muiden järjestelmien tietojen kanssa päätösten tekemiseen.

Laitteet eivät myöskään aina muodosta itse suoraa yhteyttä Internetiin Wi-Fi- tai langallisen yhteyden kautta. Jotkin laitteet käyttävät silmäverkkoyhteyttä viestiäkseen keskenään esimerkiksi Bluetoothin avulla ja muodostavat yhteyden Internetiin kytketyn keskuslaitteen kautta.

Älytermostaattiesimerkissä termostaatti muodostaisi kodin Wi-Fi-yhteyden avulla yhteyden pilvessä toimivaan pilvipalveluun. Se lähettäisi lämpötilatiedot tähän pilvipalveluun, josta ne tallennettaisiin tietokantaan. Näin kodin omistaja voisi tarkastella nykyisiä ja aiempia lämpötiloja puhelinsovelluksella. Toinen pilvipalvelu tietäisi, minkä lämpötilan kodin omistaja haluaa, ja lähettäisi pilvipalvelun kautta viestejä takaisin IoT-laitteelle kertoakseen lämmitysjärjestelmälle, milloin se käynnistetään tai sammutetaan.

![Kaavio, jossa lämpötila ja säädin ovat IoT-laitteen syötteitä, IoT-laite viestii kaksisuuntaisesti pilven kanssa ja pilvi puolestaan kaksisuuntaisesti puhelimen kanssa, ja IoT-laite ohjaa lähtönä lämmitintä](../../../../../translated_images/fi/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Vielä älykkäämpi versio voisi hyödyntää pilvessä tekoälyä ja muista IoT-laitteista kerättyjä tietoja, kuten huoneiden käyttöä tunnistavien läsnäoloantureiden tietoja, sekä säätietoja ja jopa kalenteriasi päättääkseen, miten lämpötila kannattaa asettaa älykkäästi. Se voisi esimerkiksi sammuttaa lämmityksen, jos kalenteristasi käy ilmi, että olet lomalla, tai sammuttaa lämmityksen huone kerrallaan sen mukaan, mitä huoneita käytät, ja oppia tiedoista yhä tarkemmaksi ajan mittaan.

![Kaavio, jossa useat lämpötila-anturit ja säädin ovat IoT-laitteen syötteitä, IoT-laite viestii kaksisuuntaisesti pilven kanssa ja pilvi puolestaan kaksisuuntaisesti puhelimen, kalenterin ja sääpalvelun kanssa, ja IoT-laite ohjaa lähtönä lämmitintä](../../../../../translated_images/fi/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Mitkä muut tiedot voisivat auttaa tekemään Internetiin yhdistetystä termostaatista älykkäämmän?

### IoT reunalla

Vaikka IoT:n I tarkoittaa Internetiä, näiden laitteiden ei tarvitse muodostaa yhteyttä Internetiin. Joissakin tapauksissa laitteet voivat muodostaa yhteyden reunalaitteisiin eli paikallisverkossa toimiviin yhdyskäytävälaitteisiin. Näin tietoja voidaan käsitellä muodostamatta yhteyttä Internetin kautta. Tämä voi olla nopeampaa, kun dataa on paljon tai Internet-yhteys on hidas. Se mahdollistaa myös toiminnan ilman verkkoyhteyttä paikoissa, joissa Internet-yhteyttä ei ole, kuten laivalla tai katastrofialueella humanitaarisen kriisin aikana, ja auttaa pitämään tiedot yksityisinä. Joissakin laitteissa on pilvipalvelutyökaluilla luotua käsittelykoodia, jota suoritetaan paikallisesti tietojen keräämiseksi ja niihin reagoimiseksi ilman Internet-yhteyttä tehtäviä päätöksiä varten.

Yksi esimerkki tästä on älykodin laite, kuten Apple HomePod, Amazon Alexa tai Google Home. Se kuuntelee ääntäsi pilvessä koulutettujen tekoälymallien avulla, mutta mallit toimivat paikallisesti laitteessa. Laitteet ”heräävät”, kun tietty sana tai lause lausutaan, ja lähettävät vasta sitten puheesi Internetiin käsiteltäväksi. Laite lopettaa puheen lähettämisen sopivassa kohdassa, esimerkiksi havaittuaan puheessasi tauon. Kaikkea, mitä sanot ennen laitteen herättämistä herätesanalla, ja kaikkea, mitä sanot sen lopetettua kuuntelun, ei lähetetä Internetin kautta laitteen tarjoajalle, joten nämä puheenvuorot pysyvät yksityisinä.

✅ Mieti muita tilanteita, joissa yksityisyys on tärkeää ja tietojen käsittely olisi siksi parempi tehdä reunalla pilven sijaan. Vinkki: mieti IoT-laitteita, joissa on kameroita tai muita kuvantamislaitteita.

### IoT:n tietoturva

Kaikissa Internet-yhteyksissä tietoturva on tärkeä huomioitava asia. Vanhan vitsin mukaan IoT:n S tarkoittaa tietoturvaa (Security) – IoT:ssä ei kuitenkaan ole S-kirjainta, eli se ei ole turvallinen.

IoT-laitteet muodostavat yhteyden pilvipalveluun, joten niiden tietoturva on vain yhtä hyvä kuin kyseisen pilvipalvelun. Jos pilvipalvelusi sallii minkä tahansa laitteen muodostaa yhteyden, sinne voidaan lähettää haitallista dataa tai tehdä virushyökkäyksiä. Tällä voi olla hyvin todellisia seurauksia, koska IoT-laitteet ovat vuorovaikutuksessa muiden laitteiden kanssa ja ohjaavat niitä. Esimerkiksi [Stuxnet-mato](https://wikipedia.org/wiki/Stuxnet) manipuloi sentrifugien venttiilejä vahingoittaakseen niitä. Hakkerit ovat myös hyödyntäneet [heikkoa tietoturvaa päästäkseen käsiksi itkuhälyttimiin](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) ja muihin kodin valvontalaitteisiin.

> 💁 Joskus IoT-laitteet ja reunalaitteet toimivat verkossa, joka on täysin eristetty Internetistä tietojen yksityisyyden ja tietoturvan varmistamiseksi. Tätä kutsutaan [fyysiseksi verkkoeristykseksi](https://wikipedia.org/wiki/Air_gap_(networking)).

## Syväsukellus mikro-ohjaimiin

Edellisessä oppitunnissa esittelimme mikro-ohjaimet. Tutustutaan niihin nyt tarkemmin.

### Suoritin

Suoritin on mikro-ohjaimen ”aivot”. Se suorittaa koodiasi sekä lähettää tietoja liitetyille laitteille ja vastaanottaa niitä niiltä. Suorittimessa voi olla yksi tai useampi ydin – käytännössä yksi tai useampi suoritin, jotka voivat toimia yhdessä koodisi suorittamiseksi.

Suorittimet käyttävät kellosignaalia, joka käy miljoonia tai miljardeja kertoja sekunnissa. Jokainen kellopulssi eli sykli tahdistaa suorittimen toimintoja. Jokaisella pulssilla suoritin voi suorittaa ohjelman käskyn, kuten noutaa tietoja ulkoisesta laitteesta tai tehdä matemaattisen laskutoimituksen. Tämän säännöllisen syklin ansiosta kaikki toiminnot saadaan suoritettua ennen seuraavan käskyn käsittelyä.

Mitä nopeammin kellosykli käy, sitä enemmän käskyjä voidaan käsitellä sekunnissa ja sitä nopeampi suoritin on. Suorittimen nopeus mitataan [hertseinä (Hz)](https://wikipedia.org/wiki/Hertz), joka on vakiintunut yksikkö: 1 Hz tarkoittaa yhtä sykliä eli kellopulssia sekunnissa.

> 🎓 Suorittimen nopeus ilmoitetaan usein megahertseinä tai gigahertseinä. 1 MHz on miljoona hertsiä ja 1 GHz miljardi hertsiä.

> 💁 Suorittimet suorittavat ohjelmia käyttämällä [nouda-pura-suorita-sykliä](https://wikipedia.org/wiki/Instruction_cycle). Jokaisella kellopulssilla suoritin noutaa seuraavan käskyn muistista, purkaa sen ja suorittaa sen, esimerkiksi laskenta- ja logiikkayksikön avulla (ALU) kahden luvun yhteenlaskemiseksi. Joidenkin käskyjen suorittaminen kestää useita kellopulsseja, joten seuraava sykli alkaa vasta käskyn valmistuttua ja seuraavalla kellopulssilla.

![Nouto-, purku- ja suoritusvaiheet: noutovaiheessa käsky haetaan RAM-muistiin tallennetusta ohjelmasta, minkä jälkeen se puretaan ja suoritetaan suorittimessa](../../../../../translated_images/fi/fetch-decode-execute.2fd6f150f6280392.webp)

Mikro-ohjainten kellotaajuudet ovat paljon matalampia kuin pöytä- ja kannettavissa tietokoneissa tai useimmissa älypuhelimissa. Esimerkiksi Wio Terminalin suoritin toimii 120 MHz:n taajuudella eli suorittaa 120 000 000 sykliä sekunnissa.

✅ Tavallisen PC:n tai Macin suorittimessa on useita ytimiä, jotka toimivat useiden gigahertsien taajuudella. Kellopulssi käy siis miljardeja kertoja sekunnissa. Selvitä tietokoneesi kellotaajuus ja vertaa, kuinka monta kertaa nopeampi se on kuin Wio Terminal.

Jokainen kellojakso kuluttaa virtaa ja tuottaa lämpöä. Mitä nopeammin kellopulssit käyvät, sitä enemmän virtaa kuluu ja lämpöä syntyy. PC-tietokoneissa on jäähdytyselementtejä ja tuulettimia, jotka poistavat lämpöä. Ilman niitä tietokone ylikuumenisi ja sammuisi muutamassa sekunnissa. Mikro-ohjaimissa ei usein ole kumpaakaan, koska ne toimivat paljon viileämpinä ja siten hitaammin. PC-tietokoneet toimivat verkkovirralla tai suurilla akuilla muutaman tunnin ajan, kun taas mikro-ohjaimet voivat toimia pienillä paristoilla päiviä, kuukausia tai jopa vuosia. Mikro-ohjaimissa voi myös olla eri nopeuksilla toimivia ytimiä. Kun suorittimen kuormitus on pieni, ne voivat siirtyä hitaampiin ja vähemmän virtaa kuluttaviin ytimiin virrankulutuksen vähentämiseksi.

> 💁 Joissakin PC- ja Mac-tietokoneissa otetaan käyttöön sama yhdistelmä tehokkaita ja vähän virtaa kuluttavia ytimiä, joiden välillä vaihdetaan akun säästämiseksi. Esimerkiksi uusimpien Apple-kannettavien M1-siru voi vaihtaa neljän suorituskykyytimen ja neljän energiatehokkaan ytimen välillä optimoidakseen akunkeston tai nopeuden suoritettavan tehtävän mukaan.

✅ Tee hieman tutkimusta: tutustu suorittimiin [Wikipedian suoritinta käsittelevässä artikkelissa](https://wikipedia.org/wiki/Central_processing_unit)

#### Tehtävä

Tutustu Wio Terminaliin.

Jos käytät näillä oppitunneilla Wio Terminalia, yritä löytää sen suoritin. Etsi *Laitteiston yleiskatsaus* -osio [Wio Terminal -tuotesivulta](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) kuva laitteen sisäosista ja yritä nähdä suoritin takana olevan läpinäkyvän muovi-ikkunan läpi.

### Muisti

Mikro-ohjaimissa on yleensä kahdenlaista muistia: ohjelmamuistia ja keskusmuistia (RAM).

Ohjelmamuisti ei ole haihtuvaa, eli siihen kirjoitetut tiedot säilyvät, vaikka laitteessa ei olisi virtaa. Tähän muistiin tallennetaan ohjelmakoodi.

RAM-muisti on ohjelman suorittamiseen käytettävää muistia. Se sisältää ohjelman varaamat muuttujat ja oheislaitteilta kerätyt tiedot. RAM-muisti on haihtuvaa: kun virta katkeaa, sen sisältö katoaa ja ohjelma nollautuu.

> 🎓 Ohjelmamuistiin tallennetaan koodisi, ja tiedot säilyvät, vaikka virta katkeaa.

> 🎓 RAM-muistia käytetään ohjelman suorittamiseen, ja sen sisältö nollautuu, kun virta katkeaa.

Kuten suorittimenkin, mikro-ohjaimen muisti on useita kertaluokkia pienempi kuin PC:n tai Macin. Tyypillisessä PC:ssä voi olla 8 gigatavua (GB) RAM-muistia eli 8 000 000 000 tavua. Yhteen tavuun mahtuu yksi kirjain tai luku väliltä 0–255. Mikro-ohjaimessa voi olla vain kilotavuja (KB) RAM-muistia, ja kilotavussa on 1 000 tavua. Edellä mainitussa Wio Terminalissa on 192 KB RAM-muistia eli 192 000 tavua – yli 40 000 kertaa vähemmän kuin tavallisessa PC:ssä!

Alla oleva kaavio havainnollistaa 192 KB:n ja 8 GB:n suhteellista kokoeroa – keskellä oleva pieni piste vastaa 192 KB:ta.

![Vertailu: 192 KB ja 8 GB – jälkimmäinen on yli 40 000 kertaa suurempi](../../../../../translated_images/fi/ram-comparison.6beb73541b42ac6f.webp)

Ohjelmien tallennustila on myös PC:tä pienempi. Tyypillisessä PC:ssä voi olla ohjelmien tallennusta varten 500 GB:n kiintolevy, kun taas mikro-ohjaimessa voi olla vain kilotavuja tai ehkä muutama megatavu (MB) tallennustilaa (1 MB on 1 000 KB eli 1 000 000 tavua). Wio Terminalissa on 4 MB ohjelmien tallennustilaa.

✅ Selvitä hieman: Kuinka paljon RAM-muistia ja tallennustilaa on tietokoneessasi, jolla luet tätä? Miten se vertautuu mikro-ohjaimeen?

### Syöte/Tuloste

Mikro-ohjaimet tarvitsevat syöte- ja tuloste (I/O) liitäntöjä, jotta ne voivat lukea tietoja antureista ja lähettää ohjaussignaaleja toimilaitteille. Niissä on yleensä useita yleiskäyttöisiä syöte-/tuloste- (GPIO) nastoja. Nämä nastat voidaan määrittää ohjelmistossa syöttö (eli signaalin vastaanottamiseen)tai tulosteen (eli signaalin lähettämiseen).

🧠⬅️ Syöttönastoilla luetaan antureiden arvoja

🧠➡️ Tulostusnastat lähettävät ohjeita toimilaitteille

✅ Opit tästä lisää seuraavalla oppitunnilla.

#### Tehtävä

Tutustu Wio Terminaliin.

Jos käytät näillä oppitunneilla Wio Terminalia, etsi GPIO-nastat. Tutustu *nastajärjestyskaavio* -osioon [Wio Terminalin tuotesivulla](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) nähdäksesi, mitkä nastat ovat kyseessä. Wio Terminalin mukana tulee tarra, jonka voi kiinnittää laitteen taakse nastanumeroiden kohdalle. Kiinnitä se nyt, jos et ole vielä tehnyt niin.

### Fyysinen koko

Mikro-ohjaimet ovat yleensä pienikokoisia. Pienin, [Freescale Kinetis KL03 -mikro-ohjain, mahtuu golfpallon kuoppaan](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Pelkän PC:n suorittimen koko voi olla 40 mm × 40 mm, eivätkä tähän sisälly jäähdytyselementit ja tuulettimet, joita tarvitaan estämään suorittimen ylikuumeneminen muutamassa sekunnissa. Se on siis huomattavasti suurempi kuin kokonainen mikro-ohjain. Wio Terminal -kehityspaketti, johon kuuluvat mikro-ohjain, kotelo, näyttö sekä useita liitäntöjä ja komponentteja, ei ole juuri paljasta Intel i9 -suoritinta suurempi, ja se on huomattavasti pienempi kuin jäähdytyselementillä ja tuulettimella varustettu suoritin!

| Laite                          | Koko                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| Intel i9 -suoritin, jäähdytyselementti ja tuuletin | 136 mm × 145 mm × 103 mm |

### Ohjelmistokehykset ja käyttöjärjestelmät

Hitaan toimintansa ja vähäisen muistinsa vuoksi mikro-ohjaimissa ei käytetä käyttöjärjestelmää (OS) sanan tavanomaisessa työpöytämerkityksessä. Tietokoneesi toimintaa ohjaava käyttöjärjestelmä (Windows, Linux tai macOS) vaatii paljon muistia ja laskentatehoa sellaisten tehtävien suorittamiseen, jotka ovat mikro-ohjaimelle täysin tarpeettomia. Muista, että mikro-ohjaimet ohjelmoidaan yleensä suorittamaan yksi tai useampi hyvin tarkasti määritelty tehtävä. Tämä poikkeaa yleiskäyttöisestä tietokoneesta, kuten PC:stä tai Macista, jonka on tuettava käyttöliittymää, musiikin ja elokuvien toistoa, asiakirjojen tai koodin kirjoittamiseen tarvittavia työkaluja, pelaamista ja internetin selaamista.

Mikro-ohjaimen ohjelmoimiseen ilman käyttöjärjestelmää tarvitaan työkaluja, joiden avulla koodi voidaan rakentaa mikro-ohjaimen suoritettavaan muotoon ja käyttää ohjelmointirajapintoja, joilla voidaan viestiä oheislaitteiden kanssa. Mikro-ohjaimet ovat erilaisia, joten valmistajat tukevat yleensä vakiomuotoisia ohjelmistokehyksiä. Niiden avulla voit noudattaa vakio-ohjetta koodin rakentamiseen ja suorittaa sen kaikissa kyseistä ohjelmistokehystä tukevissa mikro-ohjaimissa.

Mikro-ohjaimia voi ohjelmoida myös käyttöjärjestelmää käyttäen. Usein kyseessä on reaaliaikainen käyttöjärjestelmä (RTOS), sillä ne on suunniteltu käsittelemään tietojen lähettämistä oheislaitteille ja niiden vastaanottamista niiltä reaaliajassa. Nämä käyttöjärjestelmät ovat hyvin kevyitä ja tarjoavat esimerkiksi seuraavia ominaisuuksia:

* Monisäikeisyys, jonka ansiosta koodisi voi suorittaa useampaa koodilohkoa samanaikaisesti joko useilla ytimillä tai vuorottelemalla yhdellä ytimellä
* Verkkoyhteydet, joiden avulla voidaan viestiä turvallisesti internetin kautta
* Graafisen käyttöliittymän (GUI) komponentit käyttöliittymien rakentamiseen (UI) näytöllisissä laitteissa.

✅ Tutustu joihinkin reaaliaikaisiin käyttöjärjestelmiin: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino-logo](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) on luultavasti suosituin mikro-ohjainten ohjelmistokehys, etenkin opiskelijoiden, harrastelijoiden ja tekijöiden keskuudessa. Arduino on avoimen lähdekoodin elektroniikka-alusta, jossa yhdistyvät ohjelmisto ja laitteisto. Voit ostaa Arduino-yhteensopivia levyjä Arduinolta tai muilta valmistajilta ja kirjoittaa niille koodia Arduino-ohjelmistokehyksen avulla.

Arduino-levyjen ohjelmat kirjoitetaan C- tai C++-kielellä. C:n käyttäminen/C++ mahdollistaa koodin kääntämisen hyvin pienikokoiseksi ja sen suorittamisen nopeasti, mikä on tarpeen rajallisilla resursseilla toimivissa laitteissa, kuten mikro-ohjaimissa. Arduino-sovelluksen ydintä kutsutaan sketsiksi, ja se on C-/C++-koodia, jossa on kaksi funktiota: `setup` ja `loop`. Kun levy käynnistyy, Arduino-ohjelmistokehyksen koodi suorittaa ensin `setup` funktion kerran ja suorittaa sen jälkeen `loop` funktion yhä uudelleen. Suoritus jatkuu, kunnes virta katkaistaan.

Kirjoitat alustuskoodin `setup` funktioon. Siinä voit esimerkiksi muodostaa yhteyden WiFi- ja pilvipalveluihin tai alustaa syöttö- ja tulostusnastat. Silmukkakoodi sisältää sitten käsittelykoodia, kuten anturista lukemisen ja arvon lähettämisen pilveen. Tavallisesti lisäät kuhunkin silmukkaan viiveen. Jos haluat esimerkiksi lähettää anturin tietoja vain 10 sekunnin välein, lisää silmukan loppuun 10 sekunnin viive. Tällöin mikro-ohjain voi säästää virtaa siirtymällä lepotilaan ja suorittaa silmukan uudelleen 10 sekunnin kuluttua.

![Arduino-sketsi suorittaa ensin setup-funktion ja sen jälkeen loop-funktiota toistuvasti](../../../../../translated_images/fi/arduino-sketch.79590cb837ff7a7c.webp)

✅ Tätä ohjelma-arkkitehtuuria kutsutaan *tapahtumasilmukaksi* tai *viestien käsittelysilmukaksi*. Monet sovellukset käyttävät tätä toimintamallia taustalla, ja se on tavallinen useimmissa työpöytäsovelluksissa, jotka toimivat esimerkiksi Windowsin, macOS:n tai Linuxin kaltaisissa käyttöjärjestelmissä. Silmukka `loop` kuuntelee käyttöliittymän komponenttien, kuten painikkeiden, tai näppäimistön kaltaisten laitteiden viestejä ja vastaa niihin. Voit lukea lisää tästä [tapahtumasilmukkaa käsittelevästä artikkelista](https://wikipedia.org/wiki/Event_loop).

Arduino tarjoaa vakiokirjastoja mikro-ohjainten ja niiden syöttö- ja/tulostusnastojen kanssa toimimiseen. Kirjastojen taustalla on eri toteutuksia eri mikro-ohjaimille. Esimerkiksi [`delay` funktio](https://www.arduino.cc/reference/en/language/functions/time/delay/) pysäyttää ohjelman määräajaksi, ja [`digitalRead` funktio](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) lukee arvon `HIGH` tai `LOW` annetusta nastasta riippumatta siitä, millä levyllä koodi suoritetaan. Näiden vakiokirjastojen ansiosta yhdelle levylle kirjoitetun Arduino-koodin voi kääntää uudelleen mille tahansa muulle Arduino-levylle ja suorittaa siinä, jos nastat ovat samat ja levyt tukevat samoja ominaisuuksia.

Arduinoon on saatavilla laaja kolmansien osapuolten kirjastojen ekosysteemi, jonka avulla voit lisätä Arduino-projekteihisi ominaisuuksia, kuten antureiden ja toimilaitteiden käyttöä tai yhteyden muodostamisen pilvipohjaisiin IoT-palveluihin.

##### Tehtävä

Tutustu Wio Terminaliin.

Jos käytät näillä oppitunneilla Wio Terminalia, lue edellisellä oppitunnilla kirjoittamasi koodi uudelleen. Etsi `setup` - ja `loop` funktiot. Tarkkaile sarjaportin tulostetta ja varmista, että loop-funktiota kutsutaan toistuvasti. Lisää koodia `setup` funktioon, jotta se kirjoittaa sarjaporttiin, ja huomaa, että koodi suoritetaan vain kerran kullakin uudelleenkäynnistyskerralla. Käynnistä laite uudelleen sivussa olevalla virtakytkimellä nähdäksesi, että koodi suoritetaan aina laitteen käynnistyessä uudelleen.

## Syväsukellus yhden piirilevyn tietokoneisiin

Edellisellä oppitunnilla esittelimme yhden piirilevyn tietokoneet. Tutustutaan niihin nyt tarkemmin.

### Raspberry Pi

![Raspberry Pi -logo](../../../../../translated_images/fi/raspberry-pi-logo.4efaa16605cee054.webp)

Säätiö [Raspberry Pi Foundation](https://www.raspberrypi.org) on vuonna 2009 perustettu brittiläinen hyväntekeväisyysjärjestö, jonka tavoitteena on edistää tietojenkäsittelytieteen opiskelua erityisesti kouluissa. Osana tätä tehtävää se kehitti yhden piirilevyn tietokoneen, jonka nimeksi tuli Raspberry Pi. Raspberry Pi -tietokoneita on tällä hetkellä saatavilla kolmena versiona: täysikokoisena mallina, pienempänä Pi Zerona sekä laskentamoduulina, jonka voi integroida valmiiseen IoT-laitteeseen.

![Raspberry Pi 4](../../../../../translated_images/fi/raspberry-pi-4.fd4590d308c3d456.webp)

Täysikokoisen Raspberry Pi -tietokoneen uusin versio on Raspberry Pi 4B. Siinä on neliytiminen (4-ytiminen) 1,5 GHz:n suoritin, 2, 4 tai 8 GB RAM-muistia, gigabitin Ethernet, WiFi, kaksi 4K-näyttöjä tukevaa HDMI-porttia, ääni- ja komposiittivideolähtö, USB-portteja (2 USB 2.0- ja 2 USB 3.0 -porttia), 40 GPIO-nastaa, Raspberry Pi -kameramoduulin liitäntä ja SD-korttipaikka. Kaikki tämä on 88 mm × 58 mm × 19,5 mm:n piirilevyllä, joka saa virtansa 3 A:n USB-C-virtalähteestä. Hinnat alkavat Yhdysvalloissa$35 dollarista, mikä on paljon vähemmän kuin PC:n tai Macin hinta.

> 💁 Saatavilla on myös Pi400-all-in-one-tietokone, jossa Pi4 on rakennettu näppäimistön sisään.

![Raspberry Pi Zero](../../../../../translated_images/fi/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero on paljon pienempi ja vähävirtaisempi. Siinä on yksiytiminen 1 GHz:n suoritin, 512 MB RAM-muistia ja WiFi (Zero W -mallissa), yksi HDMI-portti, mikro-USB-portti, 40 GPIO-nastaa, Raspberry Pi -kameramoduulin liitäntä ja SD-korttipaikka. Sen mitat ovat 65 mm × 30 mm × 5 mm, ja se kuluttaa hyvin vähän virtaa. Zero maksaa Yhdysvalloissa$5 dollaria, ja WiFi-yhteydellä varustettu W-versio maksaa Yhdysvalloissa$10.

> 🎓 Molempien näiden laitteiden suorittimet perustuvat ARM-arkkitehtuuriin, toisin kuin Intelin/tai AMD:n x86- tai x64-suorittimet, joita useimmissa PC:issä ja Maceissa käytetään. Ne muistuttavat joidenkin mikro-ohjainten sekä lähes kaikkien matkapuhelinten, Microsoft Surface X:n ja uusien Apple Silicon -pohjaisten Mac-tietokoneiden suorittimia.

Kaikissa Raspberry Pi -versioissa käytetään Debian Linuxin versiota nimeltä Raspberry Pi OS. Siitä on saatavilla kevyt versio ilman työpöytää, joka sopii erinomaisesti näytöttömiin projekteihin, sekä täysversio, jossa on täydellinen työpöytäympäristö, verkkoselain, toimistosovelluksia, ohjelmointityökaluja ja pelejä. Koska käyttöjärjestelmä on Debian Linuxin versio, voit asentaa minkä tahansa Debianissa toimivan ja Pi:n ARM-suorittimelle rakennetun sovelluksen tai työkalun.

#### Tehtävä

Tutustu Raspberry Pi -tietokoneeseen.

Jos käytät näillä oppitunneilla Raspberry Pi -tietokonetta, tutustu piirilevyn erilaisiin laitteistokomponentteihin.

* Lisätietoja käytetyistä suorittimista löydät [Raspberry Pi -laitteiston dokumentaatiosivulta](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Tutustu käyttämäsi Pi-mallin suorittimeen.
* Etsi GPIO-nastat. Lue niistä lisää [Raspberry Pi GPIO -dokumentaatiosta](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Käytä [GPIO-nastojen käyttöopasta](https://www.raspberrypi.org/documentation/usage/gpio/README.md) tunnistaaksesi Pi:si eri nastat.

### Yhden piirilevyn tietokoneiden ohjelmointi

Yhden piirilevyn tietokoneet ovat täysiverisiä tietokoneita, joissa käytetään täysimittaista käyttöjärjestelmää. Siksi niiden ohjelmoimiseen voi käyttää monenlaisia ohjelmointikieliä, ohjelmistokehyksiä ja työkaluja. Tämä poikkeaa mikro-ohjaimista, joiden ohjelmistokehysten, kuten Arduinon, on tuettava kyseistä piirilevyä. Useimmille ohjelmointikielille on kirjastoja, joilla voi käyttää GPIO-nastoja ja lähettää tietoja antureille ja toimilaitteille sekä vastaanottaa niitä niiltä.

✅ Mitä ohjelmointikieliä osaat käyttää? Tuetaanko niitä Linuxissa?

Raspberry Pi -tietokoneella tehtävien IoT-sovellusten yleisin ohjelmointikieli on Python. Pi:lle suunniteltuja laitteita on valtava valikoima, ja lähes kaikkiin niistä sisältyy tarvittava koodi, jota voi käyttää Python-kirjastoina. Osa näistä laitteista perustuu hat-lisäkortteihin, joita kutsutaan hatteiksi siksi, että ne asetetaan Pi:n päälle hatun tapaan ja liitetään suurella liittimellä 40 GPIO-nastaan. Hatit tarjoavat lisäominaisuuksia, kuten näyttöjä, antureita, kauko-ohjattavia autoja tai sovittimia, joiden avulla anturit voi liittää standardoiduilla kaapeleilla

### Yhden piirilevyn tietokoneiden käyttö ammattimaisissa IoT-käyttöönottohankkeissa

Yksilevyisiä tietokoneita käytetään ammattimaisissa IoT-käyttöönottoissa, ei pelkästään kehittäjien kokeilualustoina. Niillä voidaan hallita laitteistoa tehokkaasti ja suorittaa monimutkaisia tehtäviä, kuten koneoppimismallien ajamista. Esimerkiksi on olemassa [Raspberry Pi 4 -laskentamoduuli](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) , joka tarjoaa kaiken Raspberry Pi 4:n tehon pienikokoisemmassa ja edullisemmassa muodossa ilman useimpia portteja ja joka on suunniteltu asennettavaksi mukautettuun laitteistoon.

---

## 🚀 Haaste

Edellisen oppitunnin haasteena oli luetella mahdollisimman monta IoT-laitetta, joita on kotonasi, koulussasi tai työpaikallasi. Mitä ajattelet listan jokaisesta laitteesta: perustuuko se mikrokontrolleriin tai yksilevyiseen tietokoneeseen, vai kenties molempien yhdistelmään?

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Kertaus ja itsenäinen opiskelu

* Lue [Arduinon aloitusopas](https://www.arduino.cc/en/Guide/Introduction) saadaksesi lisätietoja Arduino-alustasta.
* Lue [Raspberry Pi 4:n esittely](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) saadaksesi lisätietoja Raspberry Pi -tietokoneista.
* Lue lisää joistakin käsitteistä ja lyhenteistä artikkelista [Mitä ihmettä ovat CPU:t, MPU:t, MCU:t ja GPU:t? (Electrical Engineering Journal)](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Käytä näitä oppaita sekä kustannustietoja, jotka saat seuraamalla linkkejä [laitteisto-oppaassa](../../../hardware.md) päättääksesi, mitä laitteistoalustaa haluat käyttää tai haluatko mieluummin käyttää virtuaalilaitetta.

## Tehtävä

[Vertaile mikrokontrollereita ja yksilevyisiä tietokoneita](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->