# Sijainnin seuranta

![Tämän oppitunnin yleiskuva sketchnote-muodossa](../../../../../translated_images/fi/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnoten tekijä: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Johdanto

Ruoan kuljettaminen viljelijältä kuluttajalle edellyttää, että tuoretuotteita sisältävät laatikot lastataan kuorma-autoihin, laivoihin, lentokoneisiin tai muihin kaupallisiin kuljetusvälineisiin ja toimitetaan johonkin – joko suoraan asiakkaalle tai käsittelyä varten keskitettyyn noutopaikkaan tai varastoon. Koko päästä päähän ulottuvaa prosessia maatilalta kuluttajalle kutsutaan *toimitusketjuksi*. Alla olevassa videossa Arizona State Universityn W. P. Carey School of Business käsittelee toimitusketjun ideaa ja sen hallintaa tarkemmin.

[![Mitä toimitusketjun hallinta on? Video Arizona State Universityn W. P. Carey School of Businessilta](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

IoT-laitteiden lisääminen voi parantaa toimitusketjuasi huomattavasti. Niiden avulla voit seurata tavaroiden sijaintia, suunnitella kuljetuksia ja tavaroiden käsittelyä paremmin sekä reagoida ongelmiin nopeammin.

Ajoneuvokalustoa, kuten kuorma-autoja, hallinnoitaessa on hyödyllistä tietää, missä kukin ajoneuvo kulloinkin on. Ajoneuvoihin voidaan asentaa GPS-anturit, jotka lähettävät sijaintitietonsa IoT-järjestelmiin. Näin omistajat voivat määrittää ajoneuvon sijainnin, nähdä sen kulkeman reitin ja tietää, milloin se saapuu määränpäähänsä. Useimmat ajoneuvot liikkuvat Wi-Fi-verkon kuuluvuusalueen ulkopuolella, joten ne käyttävät mobiiliverkkoja tällaisten tietojen lähettämiseen. Joskus GPS-anturi on osa monimutkaisempaa IoT-laitetta, kuten sähköistä ajopäiväkirjaa. Tällaiset laitteet seuraavat, kuinka kauan kuorma-auto on ollut matkalla, jotta voidaan varmistaa, että kuljettajat noudattavat paikallisia työaikalakeja.

Tällä oppitunnilla opit seuraamaan ajoneuvon sijaintia maailmanlaajuisen paikannusjärjestelmän (GPS) anturin avulla.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Verkkoon liitetyt ajoneuvot](#connected-vehicles)
* [Geospatiaaliset koordinaatit](#geospatial-coordinates)
* [Maailmanlaajuiset paikannusjärjestelmät (GPS)](#global-positioning-systems-gps)
* [GPS-anturin tietojen lukeminen](#read-gps-sensor-data)
* [NMEA GPS -data](#nmea-gps-data)
* [GPS-anturin tietojen dekoodaus](#decode-gps-sensor-data)

## Verkkoon liitetyt ajoneuvot

IoT mullistaa tavaroiden kuljetuksen muodostamalla ajoneuvokalustoja, jotka koostuvat *verkkoon liitetyistä ajoneuvoista*. Nämä ajoneuvot ovat yhteydessä keskitettyihin IT-järjestelmiin ja välittävät niille sijaintitietojaan sekä muita anturitietoja. Verkkoon liitetyistä ajoneuvoista koostuvalla kalustolla on monia etuja:

* Sijainnin seuranta – voit paikantaa ajoneuvon milloin tahansa, jolloin voit:

  * saada ilmoituksen ajoneuvon lähestyessä määränpäätä ja valmistella purkuryhmän
  * paikantaa varastetut ajoneuvot
  * yhdistää sijainti- ja reittitiedot liikennetilanteeseen ja ohjata ajoneuvot tarvittaessa uudelle reitille kesken matkan
  * noudattaa vero- ja maksuvelvoitteita. Joissakin maissa ajoneuvoilta peritään maksu julkisilla teillä ajetun matkan perusteella, (kuten [Uuden-Seelannin RUC-maksussa](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)). Kun tiedetään, milloin ajoneuvo liikkuu julkisilla teillä ja milloin yksityisillä teillä, maksettavan veron laskeminen on helpompaa.
  * tietää, minne huoltoryhmä tulee lähettää rikkoutumistilanteessa

* Kuljettajan telemetria – voidaan varmistaa, että kuljettajat noudattavat nopeusrajoituksia, ajavat kaarteissa sopivalla nopeudella, jarruttavat ajoissa ja tehokkaasti sekä ajavat turvallisesti. Verkkoon liitetyissä ajoneuvoissa voi olla myös kameroita, jotka tallentavat vaaratilanteita. Tiedot voidaan yhdistää vakuutukseen, jolloin hyville kuljettajille voidaan tarjota edullisempia hintoja.

* Kuljettajan työaikojen noudattaminen – voidaan varmistaa, että kuljettajat ajavat vain lain sallimat tunnit moottorin käynnistys- ja sammutusaikojen perusteella.

Näitä etuja voidaan yhdistellä. Esimerkiksi työaikojen noudattaminen voidaan yhdistää sijainnin seurantaan, jolloin kuljettaja voidaan ohjata uudelle reitille, jos hän ei ehdi määränpäähän sallitun ajoajan puitteissa. Näitä tietoja voidaan yhdistää myös muihin ajoneuvokohtaisiin telemetriatietoihin, kuten lämpötilasäädeltyjen kuorma-autojen lämpötilatietoihin. Näin ajoneuvot voidaan ohjata uudelle reitille, jos nykyisellä reitillä tavaroita ei pystyttäisi pitämään oikeassa lämpötilassa.

> 🎓 Logistiikka tarkoittaa tavaroiden kuljettamista paikasta toiseen, esimerkiksi maatilalta supermarkettiin yhden tai useamman varaston kautta. Viljelijä pakkaa tomaatit laatikoihin, jotka lastataan kuorma-autoon ja toimitetaan keskitettyyn varastoon. Siellä ne siirretään toiseen kuorma-autoon, jossa voi olla monenlaisia tuoretuotteita. Kuorma-auto toimittaa ne sitten supermarkettiin.

Ajoneuvojen seurannan keskeinen osa on GPS: anturit, jotka voivat paikantaa sijaintinsa missä tahansa maapallolla. Tällä oppitunnilla opit käyttämään GPS-anturia. Aloitamme tutustumalla siihen, miten sijainti maapallolla määritellään.

## Geospatiaaliset koordinaatit

Geospatiaalisilla koordinaateilla määritetään pisteitä maapallon pinnalla. Koordinaatteja voidaan käyttää samalla tavoin kuin tietokoneen näytöllä piirrettävän pikselin tai ristipistotyön ompeleen sijainnin määrittämiseen. Yksi piste määritellään koordinaattiparilla. Esimerkiksi Microsoftin kampus Redmondissa Washingtonin osavaltiossa Yhdysvalloissa sijaitsee koordinaateissa 47.6423109, -122.1390293.

### Leveys- ja pituusasteet

Maapallo on pallo eli kolmiulotteinen ympyrä. Siksi pisteet määritellään jakamalla se 360 asteeseen ympyröiden geometrian mukaisesti. Leveysaste kertoo asteiden määrän pohjoiseen tai etelään, pituusaste taas asteiden määrän itään tai länteen.

> 💁 Kukaan ei oikeastaan tiedä, miksi ympyrät alun perin jaettiin 360 asteeseen. Wikipedian [asteen (kulmaa käsittelevällä) sivulla](https://wikipedia.org/wiki/Degree_(angle)) kuvataan joitakin mahdollisia syitä.

![Leveysasteviivat: 90° pohjoisnavalla, 45° pohjoisnavan ja päiväntasaajan puolivälissä, 0° päiväntasaajalla, -45° päiväntasaajan ja etelänavan puolivälissä sekä -90° etelänavalla](../../../../../translated_images/fi/latitude-lines.11d8d91dfb2014a5.webp)

Leveysaste mitataan päiväntasaajan suuntaisilla viivoilla, jotka kiertävät maapallon ja jakavat pohjoisen ja eteläisen pallonpuoliskon kumpikin 90 asteeseen. Päiväntasaaja on kohdassa 0°, pohjoisnapa kohdassa 90° eli 90° pohjoista leveyttä, ja etelänapa kohdassa -90° eli 90° eteläistä leveyttä.

Pituusaste mitataan itään ja länteen kuljettujen asteiden määränä. Pituusasteen nollakohtaa kutsutaan nimellä *alkumeridiaani*, ja se määriteltiin vuonna 1884 pohjoisnavalta etelänavalle kulkevaksi linjaksi, joka kulkee [Englannin Greenwichissä sijaitsevan kuninkaallisen observatorion kautta](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Pituusasteviivat kulkevat -180°:sta alkumeridiaanin länsipuolelta, 0°:sta alkumeridiaanilla, 180°:een alkumeridiaanin itäpuolella](../../../../../translated_images/fi/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridiaani on kuvitteellinen suora viiva, joka kulkee pohjoisnavalta etelänavalle ja muodostaa puoliympyrän.

Pisteen pituusaste mitataan laskemalla asteet päiväntasaajaa pitkin alkumeridiaanilta kyseisen pisteen kautta kulkevalle meridiaanille. Pituusaste ulottuu -180°:sta eli 180° läntisestä pituusasteesta alkumeridiaanin 0°:n kautta 180°:een eli 180° itäiseen pituusasteeseen. 180° ja -180° tarkoittavat samaa pistettä, vastameridiaania eli 180. meridiaania. Se sijaitsee maapallon vastakkaisella puolella alkumeridiaaniin nähden.

> 💁 Vastameridiaania ei pidä sekoittaa kansainväliseen päivämäärärajaan. Se sijaitsee suunnilleen samalla alueella, mutta ei ole suora viiva, vaan sen reitti mutkittelee geopoliittisten rajojen mukaan.

✅ Tee hieman tutkimusta: yritä selvittää nykyisen sijaintisi leveys- ja pituusasteet.

### Asteet, minuutit ja sekunnit vs. desimaaliasteet

Perinteisesti leveys- ja pituusasteet mitattiin kuusikymmenjärjestelmällä eli 60-kantaisella lukujärjestelmällä. Sitä käyttivät muinaiset babylonialaiset, jotka tekivät ensimmäiset ajan ja etäisyyden mittaukset ja kirjaukset. Käytät kuusikymmenjärjestelmää luultavasti joka päivä huomaamattasi jakamalla tunnit 60 minuuttiin ja minuutit 60 sekuntiin.

Pituus- ja leveysasteet ilmoitetaan asteina, minuutteina ja sekunteina. Yksi minuutti on 1/60 astetta, ja yksi sekunti on 1/60 minuutista.

Esimerkiksi päiväntasaajalla:

* 1° leveysastetta on **111,3 kilometriä**
* 1 leveysasteminuutti on 111,3/60 = **1,855 kilometriä**
* 1 leveysasteen sekunti on 1,855/60 = **0,031 kilometriä**

Minuuttia merkitään yhdellä heittomerkillä ja sekuntia kahdella heittomerkillä. Esimerkiksi 2 astetta, 17 minuuttia ja 43 sekuntia kirjoitetaan 2°17'43". Sekunnin murto-osat ilmoitetaan desimaalilukuina. Esimerkiksi puoli sekuntia on 0°0'0.5".

Tietokoneet eivät käytä 60-kantaista lukujärjestelmää, joten GPS-tietoja käsittelevissä tietokonejärjestelmissä koordinaatit ilmoitetaan desimaaliasteina. Esimerkiksi 2°17'43" on 2.295277. Asteen symboli jätetään yleensä pois.

Pisteen koordinaatit ilmoitetaan aina muodossa `latitude, longitude`, joten aiemmin mainitun Microsoftin kampuksen koordinaatit 47.6423109,-122.117198 tarkoittavat seuraavaa:

* Leveysaste on 47.6423109 (47.6423109 astetta päiväntasaajasta pohjoiseen)
* Pituusaste on -122.1390293 (122.1390293 astetta alkumeridiaanista länteen).

![Microsoftin kampus koordinaateissa 47.6423109,-122.117198](../../../../../translated_images/fi/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Maailmanlaajuiset paikannusjärjestelmät (GPS)

GPS-järjestelmät käyttävät maapalloa kiertäviä satelliitteja sijaintisi määrittämiseen. Olet luultavasti käyttänyt GPS-järjestelmiä sitä huomaamattasi – esimerkiksi etsiessäsi sijaintiasi puhelimen karttasovelluksella, kuten Apple Mapsilla tai Google Mapsilla, nähdäksesi kyytipalvelusovelluksessa, kuten Uberissa tai Lyftissä, missä kyytisi on, tai käyttäessäsi auton satelliittinavigointia (eli navigaattoria) .

> 🎓 Satelliittinavigoinnissa käytetään GPS-satelliitteja!

GPS-järjestelmässä useat satelliitit lähettävät signaalin, joka sisältää kunkin satelliitin nykyisen sijainnin ja tarkan aikaleiman. Signaalit lähetetään radioaaltoina, ja GPS-anturin antenni vastaanottaa ne. GPS-anturi havaitsee signaalit ja mittaa nykyisen ajan avulla, kuinka kauan signaalilta kesti kulkea satelliitista anturiin. Koska radioaaltojen nopeus on vakio, GPS-anturi voi lähetykseen sisältyvän aikaleiman avulla laskea, kuinka kaukana anturi on satelliitista. Yhdistämällä vähintään kolmen satelliitin tiedot niiden lähettämiin sijainteihin GPS-anturi pystyy paikantamaan sijaintinsa maapallolla.

> 💁 GPS-anturit tarvitsevat antenneja radioaaltojen havaitsemiseen. Kuorma-autoihin ja autoihin, joissa on sisäänrakennettu GPS, asennetut antennit sijoitetaan hyvän signaalin saamiseksi, yleensä tuulilasille tai katolle. Jos käytät erillistä GPS-järjestelmää, kuten älypuhelinta tai IoT-laitetta, varmista, että GPS-järjestelmään tai puhelimeen sisäänrakennetulla antennilla on esteetön näkymä taivaalle. Voit esimerkiksi kiinnittää laitteen tuulilasiin.

![Kun anturin etäisyys useista satelliiteista tunnetaan, sijainti voidaan laskea](../../../../../translated_images/fi/gps-satellites.04acf1148fe25fbf.webp)

GPS-satelliitit kiertävät maapalloa eivätkä pysy anturin yläpuolella samassa kohdassa. Siksi sijaintitietoihin sisältyvät leveys- ja pituusasteiden lisäksi korkeus merenpinnasta.

Yhdysvaltain armeija rajoitti aiemmin GPS:n tarkkuutta noin viiteen metriin. Rajoitus poistettiin vuonna 2000, jolloin tarkkuus parani 30 senttimetriin. Tällaista tarkkuutta ei aina saavuteta signaalien häiriöiden vuoksi.

✅ Jos sinulla on älypuhelin, avaa karttasovellus ja tarkista sijaintisi tarkkuus. Puhelimelta voi kestää hetken havaita useita satelliitteja ja määrittää sijainti tarkemmin.

> 💁 Satelliiteissa on erittäin tarkat atomikellot, mutta ne jätättävät 38 mikrosekuntia (0,0000038 sekuntia) vuorokaudessa maapallolla oleviin atomikelloihin verrattuna. Tämä johtuu ajan hidastumisesta nopeuden kasvaessa Einsteinin erityisen ja yleisen suhteellisuusteorian ennustamalla tavalla: satelliitit liikkuvat nopeammin kuin maapallo pyörii. Tätä jätättämistä on käytetty erityisen ja yleisen suhteellisuusteorian ennusteiden todistamiseen, ja se on huomioitava GPS-järjestelmien suunnittelussa. GPS-satelliitissa aika todella kulkee hitaammin.

Useat maat ja poliittiset liitot, kuten Yhdysvallat, Venäjä, Japani, Intia, EU ja Kiina, ovat kehittäneet ja ottaneet käyttöön GPS-järjestelmiä. Nykyajan GPS-anturi voi muodostaa yhteyden useimpiin näistä järjestelmistä, jolloin sijainti saadaan määritettyä nopeammin ja tarkemmin.

> 🎓 Kunkin järjestelmän satelliittiryhmää kutsutaan satelliittikonstellaatioksi.

## GPS-anturin tietojen lukeminen

Useimmat GPS-anturit lähettävät GPS-dataa UART-yhteyden kautta.

> ⚠️ UART käsiteltiin [projektin 2 oppitunnilla 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Palaa tarvittaessa kyseiseen oppituntiin.

Voit käyttää IoT-laitteessasi GPS-anturia GPS-datan saamiseen.

### Tehtävä – yhdistä GPS-anturi ja lue GPS-dataa

Lue GPS-dataa IoT-laitteellasi seuraavan soveltuvan oppaan avulla:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Yksilevytietokone – Raspberry Pi](pi-gps-sensor.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-gps-sensor.md)

## NMEA-GPS-data

Kun suoritit koodisi, tulosteessa näkyi jotakin, joka saattoi vaikuttaa siansaksalta. Kyseessä on kuitenkin tavallista GPS-dataa, ja kaikella sillä on merkityksensä.

GPS-anturit tuottavat dataa NMEA-viesteinä NMEA 0183 -standardin mukaisesti. NMEA on lyhenne sanoista [National Marine Electronics Association](https://www.nmea.org), yhdysvaltalainen ammattijärjestö, joka määrittelee merielektroniikan välisiä tiedonsiirtostandardeja.

> 💁 Tämä standardi on omisteinen, ja se maksaa vähintään$2 000, mutta siitä on riittävästi tietoa julkisesti saatavilla, jotta suurin osa standardista on pystytty selvittämään käänteisesti ja sitä voidaan käyttää avoimen lähdekoodin ja muun ei-kaupallisen koodin yhteydessä.

Nämä viestit ovat tekstipohjaisia. Kukin viesti koostuu *lauseesta* joka alkaa `$` merkillä, jota seuraa kaksi viestin lähteen ilmaisevaa merkkiä (esim. GP Yhdysvaltain GPS-järjestelmälle ja GN GLONASSille eli Venäjän GPS-järjestelmälle), ja kolmesta viestin tyypin ilmaisevasta merkistä. Viestin loppu koostuu pilkuilla erotetuista kentistä, ja viesti päättyy rivinvaihtomerkkiin.

Vastaanotettavia viestityyppejä ovat esimerkiksi:

| Tyyppi | Kuvaus |
| ---- | ----------- |
| GGA | GPS-paikkatiedot, kuten GPS-anturin leveysaste, pituusaste ja korkeus sekä näkyvissä olevien satelliittien määrä, jonka perusteella sijainti määritetään. |
| ZDA | Nykyinen päivämäärä ja kellonaika sekä paikallinen aikavyöhyke |
| GSV | Näkyvissä olevien satelliittien tiedot – näkyvissä ovat satelliitit, joiden signaaleja GPS-anturi pystyy havaitsemaan |

> 💁 GPS-data sisältää aikaleimoja, joten IoT-laite voi tarvittaessa saada ajan GPS-anturilta NTP-palvelimeen tai sisäiseen reaaliaikakelloon luottamisen sijaan.

GGA-viesti sisältää nykyisen sijainnin muodossa `(dd)dmm.mmmm` sekä suunnan ilmaisevan yksittäisen merkin. Muodossa `d` tarkoittaa asteita, ja `m` tarkoittaa minuutteja, joiden desimaaliosina sekunnit ilmaistaan. Esimerkiksi 2°17'43" olisi 217.716666667 eli 2 astetta ja 17.716666667 minuuttia.

Suuntamerkki voi olla `N` tai `S` leveysasteella pohjoisen tai etelän ilmaisemiseksi, ja `E` tai `W` pituusasteella idän tai lännen ilmaisemiseksi. Esimerkiksi leveysasteella 2°17'43" suuntamerkki olisi `N`, ja leveysasteella -2°17'43" suuntamerkki olisi `S`.

Esimerkiksi NMEA-lause `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Leveysasteen osa on `4738.538654,N`, joka muunnettuna on 47.6423109 desimaaliasteina. `4738.538654` on 47.6423109, ja suunta on `N` (pohjoinen), joten leveysaste on positiivinen.

* Pituusasteen osa on `12208.341758,W`, joka muunnettuna on -122.1390293 desimaaliasteina. `12208.341758` on 122.1390293°, ja suunta on `W` (länsi), joten pituusaste on negatiivinen.

## GPS-anturin datan purkaminen

Raakojen NMEA-tietojen käyttämisen sijaan ne kannattaa purkaa hyödyllisempään muotoon. Saatavilla on useita avoimen lähdekoodin kirjastoja, joiden avulla voit poimia hyödyllisiä tietoja raaoista NMEA-viesteistä.

### Tehtävä – pura GPS-anturin data

Käy läpi aiheeseen liittyvä opas, jossa GPS-anturin data puretaan IoT-laitteellasi:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Yksilevytietokone/virtuaalinen IoT-laite](single-board-computer-gps-decode.md)

---

## 🚀 Haaste

Kirjoita oma NMEA-jäsennin! Sen sijaan, että käyttäisit kolmannen osapuolen kirjastoja NMEA-lauseiden purkamiseen, voisitko kirjoittaa oman jäsentimen, joka poimii NMEA-lauseista leveys- ja pituusasteen?

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Kertaus ja itsenäinen opiskelu

* Lue lisää geospatiaalisista koordinaateista [Wikipedian maantieteellisten koordinaattien järjestelmää käsittelevältä sivulta](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Tutustu Maan ulkopuolisten taivaankappaleiden alkumeridiaaneihin [Wikipedian alkumeridiaaneja käsittelevällä sivulla](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Tutki eri maiden ja poliittisten liittojen GPS-järjestelmiä, kuten EU:n, Japanin, Venäjän, Intian ja Yhdysvaltojen järjestelmiä.

## Tehtävä

[Tutki muita GPS-tietoja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->