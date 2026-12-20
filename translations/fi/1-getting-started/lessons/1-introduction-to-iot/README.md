# Johdanto esineiden internetiin

![Tämän oppitunnin yleiskatsaus sketchnote-muodossa](../../../../../translated_images/fi/lesson-1.2606670fa61ee904.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Suurenna kuva napsauttamalla sitä.

Tämä oppitunti pidettiin osana [Hello IoT -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) järjestäjänä [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Oppitunti opetettiin kahtena videona: tunnin mittaisena oppituntina ja tunnin mittaisena kyselytuntina, jossa perehdyttiin oppitunnin aiheisiin syvemmin ja vastattiin kysymyksiin.

[![Oppitunti 1: Johdanto esineiden internetiin](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Oppitunti 1: Johdanto esineiden internetiin – kyselytunti](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Katso videot napsauttamalla yllä olevia kuvia

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Johdanto

Tällä oppitunnilla käsitellään esineiden internetiin liittyviä perusteita ja aloitetaan laitteiston käyttöönotto.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Mitä esineiden internet tarkoittaa?](#what-is-the-internet-of-things)
* [IoT-laitteet](#iot-devices)
* [Laitteen käyttöönotto](#set-up-your-device)
* [IoT:n sovellukset](#applications-of-iot)
* [Esimerkkejä lähelläsi olevista IoT-laitteista](#examples-of-iot-devices-you-may-have-around-you)

## Mitä esineiden internet tarkoittaa?

Termin ”esineiden internet” keksi [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) vuonna 1999 kuvaamaan internetin yhdistämistä fyysiseen maailmaan antureiden avulla. Sittemmin termillä on kuvattu mitä tahansa laitetta, joka on vuorovaikutuksessa sitä ympäröivän fyysisen maailman kanssa joko keräämällä tietoa antureista tai tarjoamalla todellisia vuorovaikutuksia toimilaitteiden avulla (laitteita, jotka tekevät jotakin, kuten kytkevät kytkimen tai sytyttävät LED-valon), ja jotka ovat yleensä yhteydessä muihin laitteisiin tai internetiin.

> **Anturit** keräävät tietoa ympäristöstä esimerkiksi mittaamalla nopeutta, lämpötilaa tai sijaintia.
>
> **Toimilaitteet** muuntavat sähköisiä signaaleja todellisiksi toiminnoiksi, kuten kytkimen laukaisemiseksi, valojen sytyttämiseksi, äänten tuottamiseksi tai ohjaussignaalien lähettämiseksi muille laitteille, esimerkiksi pistorasian kytkemiseksi päälle.

IoT teknologiana tarkoittaa muutakin kuin laitteita: siihen kuuluvat pilvipalvelut, jotka voivat käsitellä anturidataa tai lähettää pyyntöjä IoT-laitteisiin liitetyille toimilaitteille. Siihen kuuluvat myös laitteet, joilla ei ole internetyhteyttä tai jotka eivät tarvitse sitä. Niitä kutsutaan usein reunalaitteiksi. Ne voivat käsitellä anturidataa ja reagoida siihen itse, yleensä pilvessä koulutettujen tekoälymallien avulla.

IoT on nopeasti kasvava teknologia-ala. Arvioiden mukaan vuoden 2020 loppuun mennessä internetiin oli otettu käyttöön ja yhdistetty 30 miljardia IoT-laitetta. Tulevaisuutta koskevien arvioiden mukaan IoT-laitteet keräävät vuoteen 2025 mennessä lähes 80 tsettatavua dataa eli 80 biljoonaa gigatavua. Se on valtava määrä dataa!

![Kaavio aktiivisten IoT-laitteiden määrän kehityksestä: määrä kasvaa alle viidestä miljardista vuonna 2015 yli 30 miljardiin vuonna 2025](../../../../../images/connected-iot-devices.svg)

✅ Tee hieman tutkimusta: Kuinka paljon IoT-laitteiden tuottamasta datasta todella käytetään ja kuinka paljon menee hukkaan? Miksi niin paljon dataa sivuutetaan?

Tämä data on IoT:n menestyksen avain. Menestyäksesi IoT-kehittäjänä sinun on ymmärrettävä, mitä dataa pitää kerätä ja miten sitä kerätään, miten sen perusteella tehdään päätöksiä ja miten päätösten avulla voidaan tarvittaessa vaikuttaa fyysiseen maailmaan.

## IoT-laitteet

IoT-termin **T** tarkoittaa sanaa **Things** eli asioita – laitteita, jotka ovat vuorovaikutuksessa ympäröivän fyysisen maailman kanssa joko keräämällä tietoa antureista tai tarjoamalla todellisia vuorovaikutuksia toimilaitteiden avulla.

Tuotantoon tai kaupalliseen käyttöön tarkoitetut laitteet, kuten kuluttajien aktiivisuusrannekkeet tai teollisuuskoneiden ohjaimet, ovat yleensä mittatilaustyönä tehtyjä. Niissä käytetään omia piirilevyjä ja ehkä jopa omia prosessoreita, jotka on suunniteltu tietyn tehtävän tarpeisiin. Laitteen on ehkä oltava niin pieni, että se mahtuu ranteeseen, tai niin kestävä, että se toimii kuumassa, kovassa rasituksessa tai voimakkaasti tärisevässä tehdasympäristössä.

Kun opiskelet IoT:tä tai kehität laitteen prototyyppiä, sinun kannattaa aloittaa kehitysalustasta. Nämä ovat yleiskäyttöisiä IoT-laitteita, jotka on suunniteltu kehittäjien käyttöön. Niissä on usein ominaisuuksia, joita tuotantolaitteessa ei olisi, kuten ulkoisia liitäntänastoja antureiden tai toimilaitteiden kytkemiseen, virheenjäljitystä tukevia laitteistoja tai lisäresursseja, jotka aiheuttaisivat turhia kustannuksia suuressa tuotantoerässä.

Kehitysalustat jaetaan yleensä kahteen luokkaan: mikro-ohjaimiin ja yksilevytietokoneisiin. Esittelemme ne tässä, ja seuraavalla oppitunnilla käsittelemme niitä tarkemmin.

> 💁 Puhelintakin voidaan pitää yleiskäyttöisenä IoT-laitteena, jossa on sisäänrakennettuja antureita ja toimilaitteita. Eri sovellukset käyttävät niitä eri tavoin erilaisten pilvipalveluiden kanssa. Löydät jopa IoT-opetusohjelmia, joissa puhelinsovellusta käytetään IoT-laitteena.

### Mikro-ohjaimet

Mikro-ohjain (josta käytetään myös lyhennettä MCU (microcontroller unit)) on pieni tietokone, jossa on:

🧠 yksi tai useampi keskusyksikkö (CPU) – mikro-ohjaimen ”aivot”, jotka suorittavat ohjelmaasi

💾 muistia (RAM-muisti ja ohjelmamuisti) – joissa säilytetään ohjelma, data ja muuttujat

🔌 ohjelmoitavia tulo-/ja lähtö- (I/O) liitäntöjä ulkoisiin oheislaitteisiin yhdistämistä varten (liitetyt laitteet) kuten anturit ja toimilaitteet

Mikro-ohjaimet ovat yleensä edullisia laskentalaitteita. Mukautetuissa laitteissa käytettävien mikro-ohjainten keskihinnat ovat laskeneet noin Yhdysvaltain dollariin$0.50, ja jotkin laitteet maksavat vain Yhdysvaltain dollaria$0.03. Kehitysalustojen hinnat alkavat noin Yhdysvaltain dollarista$4, ja hinta nousee ominaisuuksia lisättäessä. Esimerkiksi [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), Seeed studiosin mikro-ohjainten kehitysalusta, jossa on antureita, toimilaitteita, WiFi ja näyttö, maksaa noin Yhdysvaltain dollaria [Seeed studios](https://www.seeedstudio.com) sisältävä$30.

![Wio Terminal](../../../../../translated_images/fi/wio-terminal.b8299ee16587db9a.webp)

> 💁 Kun etsit tietoa mikro-ohjaimista internetistä, varo hakemasta termillä **MCU** , sillä tuloksissa näkyy paljon Marvel Cinematic Universeen liittyvää sisältöä mikro-ohjainten sijaan.

Mikro-ohjaimet on suunniteltu ohjelmoitaviksi rajalliseen määrään hyvin tarkasti määriteltyjä tehtäviä, eikä niitä ole tarkoitettu yleiskäyttöisiksi tietokoneiksi kuten PC- tai Mac-tietokoneet. Muutamia hyvin erityisiä tilanteita lukuun ottamatta niihin ei voi kytkeä näyttöä, näppäimistöä ja hiirtä ja käyttää niitä yleisiin tehtäviin.

Mikro-ohjainten kehitysalustoissa on yleensä valmiiksi asennettuja lisäantureita ja -toimilaitteita. Useimmissa levyissä on vähintään yksi ohjelmoitava LED-valo sekä muita laitteita, kuten tavallisia liittimiä, joihin voi lisätä antureita tai toimilaitteita eri valmistajien ekosysteemeistä, tai sisäänrakennettuja antureita (yleensä suosituimpia, kuten lämpötila-antureita). Joissakin mikro-ohjaimissa on sisäänrakennettu langaton yhteys, kuten Bluetooth tai WiFi, tai levylle on lisätty mikro-ohjaimia yhteyden mahdollistamiseksi.

> 💁 Mikro-ohjaimet ohjelmoidaan yleensä C-/C++-kielillä.

### Yksilevytietokoneet

Yksilevytietokone on pieni laskentalaite, jossa kaikki kokonaisen tietokoneen osat sijaitsevat yhdellä pienellä piirilevyllä. Niiden tekniset ominaisuudet vastaavat pitkälti pöytätietokoneiden tai kannettavien PC- tai Mac-tietokoneiden ominaisuuksia. Ne käyttävät täyttä käyttöjärjestelmää, mutta ovat pienempiä, kuluttavat vähemmän virtaa ja ovat huomattavasti edullisempia.

![Raspberry Pi 4](../../../../../translated_images/fi/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi on yksi suosituimmista yksilevytietokoneista.

Mikro-ohjainten tavoin yksilevytietokoneissa on suoritin, muisti sekä tulo-/ja lähtönastoja. Niissä on kuitenkin myös lisäominaisuuksia, kuten grafiikkapiiri näyttöjen liittämiseen, äänilähdöt sekä USB-portteja näppäimistöjen, hiirien ja muiden tavallisten USB-laitteiden, kuten verkkokameroiden tai ulkoisten tallennuslaitteiden, liittämiseen. Ohjelmat tallennetaan SD-korteille tai kiintolevyille yhdessä käyttöjärjestelmän kanssa, ei levylle sisäänrakennetulle muistisirulle.

> 🎓 Yksilevytietokonetta voi ajatella pienempänä ja edullisempana versiona siitä PC- tai Mac-tietokoneesta, jolla luet tätä. Lisäksi siinä on GPIO- (yleiskäyttöisiä tulo-/ja lähtö-) nastat antureiden ja toimilaitteiden käyttöön.

Yksilevytietokoneet ovat täysiverisiä tietokoneita, joten niitä voi ohjelmoida millä tahansa kielellä. IoT-laitteet ohjelmoidaan yleensä Pythonilla.

### Laitteistovaihtoehdot oppituntien loppuosaa varten

Kaikissa seuraavissa oppitunneissa on tehtäviä, joissa IoT-laitetta käytetään vuorovaikutukseen fyysisen maailman kanssa ja yhteydenpitoon pilvipalveluun. Kullakin oppitunnilla voi valita kolmesta laitevaihtoehdosta: Arduino (käyttäen Seeed Studiosin Wio Terminalia)tai yksilevytietokone, joko fyysinen laite (Raspberry Pi 4) tai virtuaalinen yksilevytietokone, joka toimii PC- tai Mac-tietokoneellasi.

Kaikkien tehtävien suorittamiseen tarvittavasta laitteistosta kerrotaan [laitteisto-oppaassa](../../../hardware.md).

> 💁 Tehtävien suorittamiseen ei tarvitse ostaa IoT-laitteistoa, sillä kaiken voi tehdä virtuaalisella yksilevytietokoneella.

Laitteistovaihtoehdon voit valita itse sen mukaan, mitä sinulla on kotona tai koulussa käytettävissä ja mitä ohjelmointikieltä osaat tai aiot opetella. Molemmissa laitevaihtoehdoissa käytetään samaa anturiekosysteemiä, joten voit vaihtaa polulta toiselle ilman, että suurin osa laitteistosta täytyy korvata. Virtuaalisen yksilevytietokoneen avulla opit käyttämään Raspberry Pi:tä vastaavaa laitetta, ja suurimman osan koodista voi siirtää Pi:lle, jos hankit myöhemmin laitteen ja anturit.

### Arduino-kehitysalusta

Jos haluat oppia kehittämään mikro-ohjaimille, voit tehdä tehtävät Arduino-laitteella. Tarvitset perustiedot C-/ja C++-ohjelmoinnista, sillä oppitunneilla opetetaan vain Arduino-kehykseen, käytettäviin antureihin ja toimilaitteisiin sekä pilvipalveluun yhteyttä pitäviin kirjastoihin liittyvää koodia.

Tehtävissä käytetään [Visual Studio Codea](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) ja sen [PlatformIO-laajennusta mikro-ohjainten kehitykseen](https://platformio.org). Voit käyttää myös Arduino IDE:tä, jos olet tottunut siihen, mutta sen käyttöön ei anneta ohjeita.

### Yksilevytietokoneen kehitysalusta

Jos haluat oppia IoT-kehitystä yksilevytietokoneilla, voit tehdä tehtävät Raspberry Pi:llä tai PC- tai Mac-tietokoneellasi toimivalla virtuaalilaitteella.

Tarvitset Python-ohjelmoinnin perustiedot, sillä oppitunneilla opetetaan vain käytettäviin antureihin ja toimilaitteisiin sekä pilvipalveluun yhteyttä pitäviin kirjastoihin liittyvää koodia.

> 💁 Jos haluat oppia ohjelmoimaan Pythonilla, tutustu näihin kahteen videosarjaan:
>
> * [Pythonia aloittelijoille](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Lisää Pythonia aloittelijoille](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Tehtävissä käytetään [Visual Studio Codea](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Jos käytät Raspberry Pi:tä, voit joko käyttää Pi:tä Raspberry Pi OS:n täydellä työpöytäversiolla ja kirjoittaa kaiken koodin suoraan Pi:llä käyttäen [Raspberry Pi OS:n VS Code -versiota](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), tai käyttää Pi:tä näytöttömänä laitteena ja kirjoittaa koodia PC- tai Mac-tietokoneellasi VS Codella ja [Remote SSH -laajennuksella](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , jonka avulla voit muodostaa yhteyden Pi:hin sekä muokata, virheenjäljittää ja suorittaa koodia aivan kuin kirjoittaisit sitä suoraan Pi:llä.

Jos valitset virtuaalilaitteen, kirjoitat koodia suoraan tietokoneellasi. Antureiden ja toimilaitteiden käyttämisen sijaan simuloit laitteistoa työkalulla, joka tuottaa määrittelemiäsi anturiarvoja ja näyttää toimilaitteiden tulokset näytöllä.

## Laitteen käyttöönotto

Ennen IoT-laitteen ohjelmoinnin aloittamista sinun on tehtävä hieman valmisteluja. Noudata alla olevia ohjeita sen mukaan, mitä laitetta käytät.

> 💁 Jos sinulla ei vielä ole laitetta, tutustu [laitteisto-oppaaseen](../../../hardware.md) ja päätä sen avulla, mitä laitetta käytät ja mitä lisälaitteita sinun on hankittava. Laitteistoa ei tarvitse ostaa, sillä kaikki projektit voi suorittaa virtuaalisella laitteistolla.

Ohjeissa on linkkejä kolmansien osapuolten verkkosivustoille, jotka ovat käyttämiisi laitteisiin tai työkaluihin liittyvien valmistajien ylläpitämiä. Näin varmistetaan, että käytössäsi on aina uusimmat ohjeet eri työkaluille ja laitteille.

Käy läpi sopiva opas, ota laite käyttöön ja tee ”Hello World” -projekti. Tämä on ensimmäinen vaihe IoT-yövalon rakentamisessa tämän aloitusosan neljän oppitunnin aikana.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Yksilevytietokone – Raspberry Pi](pi.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device.md)

✅ Käytät VS Codea sekä Arduinon että yksilevytietokoneiden kanssa. Jos et ole käyttänyt sitä aiemmin, lue siitä lisää [VS Code -sivustolta](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## IoT:n sovellukset

IoT:llä on valtava määrä käyttötarkoituksia, jotka voidaan jakaa muutamaan laajaan ryhmään:

* Kuluttaja-IoT
* Kaupallinen IoT
* Teollinen IoT
* Infrastruktuuri-IoT

✅ Tee hieman tutkimusta: Etsi jokaiselta alla kuvatulta alueelta yksi konkreettinen esimerkki, jota tekstissä ei mainita.

### Kuluttajien esineiden internet

Kuluttajien esineiden internetillä tarkoitetaan esineiden internetiin liitettyjä laitteita, joita kuluttajat ostavat ja käyttävät kotona. Jotkin näistä laitteista ovat erittäin hyödyllisiä, kuten älykaiuttimet, älylämmitysjärjestelmät ja robotti-imurit. Toisten hyödyllisyys on kyseenalainen, kuten ääniohjattavien hanojen: niitä ei voi sulkea, koska ääniohjaus ei kuule puhetta juoksevan veden äänen yli.

Kuluttajien esineiden internetiin kuuluvat laitteet auttavat ihmisiä saamaan enemmän aikaan ympäristössään, erityisesti niitä miljardia ihmistä, joilla on jokin vamma. Robotti-imurit voivat pitää lattiat puhtaina sellaisille liikuntarajoitteisille, jotka eivät pysty imuroimaan itse. Ääniohjattavien uunien avulla heikkonäköiset tai motoriikaltaan rajoittuneet ihmiset voivat lämmittää uunin pelkällä äänellään. Terveysmittarit puolestaan voivat auttaa potilaita seuraamaan kroonisia sairauksiaan itse ja saamaan niistä säännöllisempiä ja yksityiskohtaisempia tietoja. Näistä laitteista on tulossa niin yleisiä, että jopa pienet lapset käyttävät niitä osana jokapäiväistä elämäänsä. Esimerkiksi COVID-pandemian aikana etäopetuksessa olleet oppilaat asettivat älykotilaitteisiin ajastimia koulutehtäviensä seuraamiseksi tai hälytyksiä muistuttamaan tulevista oppitunneista.

✅ Mitä kuluttajien esineiden internetiin kuuluvia laitteita sinulla on mukanasi tai kotonasi?

### Kaupallinen esineiden internet

Kaupallisella esineiden internetillä tarkoitetaan esineiden internetin käyttöä työpaikoilla. Toimistossa voi olla läsnäolotunnistimia ja liiketunnistimia, joiden avulla valaistusta ja lämmitystä ohjataan niin, että valot ja lämmitys ovat päällä vain tarvittaessa. Näin vähennetään kustannuksia ja hiilidioksidipäästöjä. Tehtaassa esineiden internetiin kuuluvat laitteet voivat valvoa turvallisuusriskejä, kuten sitä, etteivät työntekijät käytä suojakypärää, tai sitä, että melutaso on noussut vaaralliseksi. Vähittäiskaupassa laitteet voivat mitata kylmävarastojen lämpötilaa ja ilmoittaa kauppiaalle, jos jääkaapin tai pakastimen lämpötila ei ole vaaditulla tasolla. Ne voivat myös valvoa hyllyillä olevia tuotteita ja ohjata työntekijöitä täydentämään loppuun myytyjä tuotteita. Kuljetusalalla esineiden internetiä hyödynnetään yhä enemmän ajoneuvojen sijainnin ja maantieajon kilometrien seuraamiseen tiemaksuja varten, kuljettajien työaikojen ja taukojen valvontaan sekä henkilökunnan ilmoittamiseen, kun ajoneuvo lähestyy varikkoa ja sen lastaukseen tai purkamiseen on valmistauduttava.

✅ Mitä esineiden internetiin kuuluvia kaupallisia laitteita koulussasi tai työpaikallasi on?

### Teollinen esineiden internet (IIoT)

Teollisella esineiden internetillä eli IIoT:llä tarkoitetaan esineiden internetiin kuuluvien laitteiden käyttöä koneiden ohjaamiseen ja hallintaan suuressa mittakaavassa. Käyttökohteita on paljon tehtaista digitaaliseen maatalouteen.

Tehtaissa esineiden internetiin kuuluvia laitteita käytetään monin eri tavoin. Koneita voidaan valvoa useilla antureilla, joilla seurataan esimerkiksi lämpötilaa, tärinää ja pyörimisnopeutta. Näitä tietoja voidaan valvoa, jotta kone voidaan pysäyttää, jos sen toiminta ylittää tietyt rajat – esimerkiksi jos se käy liian kuumana. Tietoja voidaan myös kerätä ja analysoida ajan mittaan ennakoivaa kunnossapitoa varten. Tällöin tekoälymallit tarkastelevat vikaa edeltäviä tietoja ja ennustavat niiden perusteella muita vikoja ennen niiden tapahtumista.

Digitaalinen maatalous on tärkeää, jotta planeetta pystyy ruokkimaan kasvavan väestön, erityisesti 2 miljardia ihmistä 500 miljoonassa kotitaloudessa, joiden toimeentulo perustuu [omavaraiseen viljelyyn](https://wikipedia.org/wiki/Subsistence_agriculture). Digitaalinen maatalous voi tarkoittaa muutamaa muutaman dollarin hintaista anturia tai valtavia kaupallisia järjestelmiä. Viljelijä voi aloittaa seuraamalla lämpötiloja ja käyttämällä [kasvukauden lämpösummaa](https://wikipedia.org/wiki/Growing_degree-day) ennustaakseen, milloin sato on valmis korjattavaksi. Viljelijä voi yhdistää maaperän kosteuden seurannan automaattisiin kastelujärjestelmiin, jotta kasvit saavat tarvitsemansa määrän vettä – ei enempää – ja sato ei kuivu vettä tuhlaamatta. Viljelijät vievät tätä vielä pidemmälle ja käyttävät drooneja, satelliittitietoja ja tekoälyä viljelykasvien kasvun, tautien ja maaperän laadun seuraamiseen valtavilla viljelyalueilla.

✅ Mitkä muut esineiden internetiin kuuluvat laitteet voisivat auttaa viljelijöitä?

### Infrastruktuurin esineiden internet

Infrastruktuurin esineiden internetillä seurataan ja ohjataan paikallista ja maailmanlaajuista infrastruktuuria, jota ihmiset käyttävät päivittäin.

[Älykaupungit](https://wikipedia.org/wiki/Smart_city) ovat kaupunkialueita, joissa esineiden internetiin kuuluvilla laitteilla kerätään tietoa kaupungista ja parannetaan sen toimintaa. Näitä kaupunkeja kehitetään yleensä paikallishallinnon, tiedeyhteisön ja paikallisten yritysten yhteistyönä. Seurannan ja hallinnan kohteita ovat esimerkiksi liikenne, pysäköinti ja saasteet. Esimerkiksi Kööpenhaminassa Tanskassa ilman saasteet ovat paikallisille asukkaille tärkeä asia, joten niitä mitataan ja tietojen avulla kerrotaan puhtaimmat pyöräily- ja lenkkeilyreitit.

[Älykkäät sähköverkot](https://wikipedia.org/wiki/Smart_grid) mahdollistavat sähkön kysynnän paremman analysoinnin keräämällä käyttötietoja yksittäisten kotien tasolla. Tietojen avulla voidaan tehdä päätöksiä maan tasolla, esimerkiksi siitä, minne uusia voimaloita rakennetaan. Yksittäiset käyttäjät taas saavat tietoa siitä, kuinka paljon sähköä he käyttävät ja milloin, sekä ehdotuksia kustannusten pienentämiseksi, kuten sähköauton lataamisesta yöllä.

✅ Jos voisit lisätä asuinpaikallesi esineiden internetiin kuuluvia laitteita mittaamaan mitä tahansa, mitä ne mittaisivat?

## Esimerkkejä esineiden internetiin kuuluvista laitteista ympärilläsi

Yllättyisit siitä, kuinka paljon esineiden internetiin kuuluvia laitteita ympärilläsi on. Kirjoitan tätä kotoa käsin, ja minulla on seuraavat internetiin yhdistetyt laitteet, joissa on älyominaisuuksia, kuten sovellus- tai ääniohjaus tai mahdollisuus lähettää tietoja puhelimeeni:

* Useita älykaiuttimia
* Jääkaappi, astianpesukone, uuni ja mikroaaltouuni
* Aurinkopaneelien sähköntuotannon mittari
* Älypistorasioita
* Videolla varustettu ovikello ja valvontakameroita
* Älytermostaatti ja useita älykkäitä huoneantureita
* Autotallin oven avaaja
* Kodin viihdejärjestelmät ja ääniohjattavat televisiot
* Valot
* Kunto- ja terveysmittarit

Kaikissa tällaisissa laitteissa on antureita ja/tai toimilaitteita, ja ne ovat yhteydessä internetiin. Näen puhelimestani, onko autotallin ovi auki, ja voin pyytää älykaiutinta sulkemaan sen. Voin myös asettaa ajastimen niin, että ovi sulkeutuu automaattisesti, jos se on vielä yöllä auki. Kun ovikello soi, näen puhelimestani, kuka ovella on, missä päin maailmaa sitten olenkin, ja voin puhua hänen kanssaan ovikelloon sisäänrakennetun kaiuttimen ja mikrofonin kautta. Voin seurata verensokeriani, sykettäni ja unirytmiäni sekä etsiä tiedoista kaavoja terveyteni parantamiseksi. Voin ohjata valojani pilvipalvelun kautta ja istua pimeässä, kun internetyhteyteni katkeaa.

---

## 🚀 Haaste

Listaa niin monta esineiden internetiin kuuluvaa laitetta kuin keksit kodistasi, koulustasi tai työpaikaltasi – niitä voi olla enemmän kuin arvaatkaan!

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Kertaus ja itsenäinen opiskelu

Tutustu kuluttajien esineiden internetiin liittyvien hankkeiden hyötyihin ja epäonnistumisiin. Etsi uutissivustoilta artikkeleita tilanteista, joissa jokin on mennyt pieleen, kuten tietosuojaongelmista, laitteisto-ongelmista tai yhteyden puutteesta johtuvista ongelmista.

Muutamia esimerkkejä:

* Tutustu Twitter-tiliin **[Internet of Sh*t](https://twitter.com/internetofshit)** *(varoitus kiroilusta)* hyviä esimerkkejä kuluttajien esineiden internetin epäonnistumisista.
* [c|net - Apple Watch pelasti henkeni: viisi ihmistä kertoo kokemuksistaan](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - ADT:n teknikko myöntää syyllisyytensä asiakkaiden kamerasyötteiden vakoilemiseen vuosien ajan](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(sisältövaroitus – luvaton tirkistely)*

## Tehtävä

[Tutki esineiden internetiin liittyvää hanketta](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->