# Maaperän kosteuden tunnistaminen

![Tämän oppitunnin yleiskatsaus sketchnote-kuvana](../../../../../translated_images/fi/lesson-6.3e493b60eee85adc.webp)

> Sketchnote-kuvan teki [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti pidettiin osana [IoT for Beginners Project 2 - Digital Agriculture -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx), jonka järjesti [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Maaperän kosteusanturit ja digitaalinen maatalous](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Johdanto

Edellisessä oppitunnissa tarkastelimme ympäristön ominaisuuden mittaamista ja sen käyttämistä kasvien kasvun ennustamiseen. Lämpötilaa voidaan säädellä, mutta se on kallista ja edellyttää hallittuja olosuhteita. Kasvien helpoimmin säädeltävä ympäristön ominaisuus on vesi – sen saannista huolehditaan päivittäin niin suurilla kastelujärjestelmillä kuin pienillä lapsilla, jotka kastelevat puutarhojaan kastelukannuilla.

![Lapsi kastelee puutarhaa](../../../../../translated_images/fi/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Tässä oppitunnissa opit mittaamaan maaperän kosteutta, ja seuraavassa oppitunnissa opit ohjaamaan automaattista kastelujärjestelmää. Tässä oppitunnissa esitellään kolmas anturi. Olet jo käyttänyt valoanturia ja lämpötila-anturia, joten tällä oppitunnilla opit myös lisää siitä, miten anturit ja toimilaitteet viestivät IoT-laitteiden kanssa. Näin ymmärrät paremmin, miten maaperän kosteusanturi voi lähettää tietoja IoT-laitteelle.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Maaperän kosteus](#soil-moisture)
* [Anturien viestintä IoT-laitteiden kanssa](#how-sensors-communicate-with-iot-devices)
* [Maaperän kosteustason mittaaminen](#measure-the-moisture-levels-in-soil)
* [Anturin kalibrointi](#sensor-calibration)

## Maaperän kosteus

Kasvit tarvitsevat vettä kasvaakseen. Ne imevät vettä kaikkialta kasvin alueelta, mutta suurin osa vedestä imeytyy juuriston kautta. Kasvi käyttää vettä kolmeen tarkoitukseen:

* [Fotosynteesi](https://wikipedia.org/wiki/Photosynthesis) – kasvit tuottavat veden, hiilidioksidin ja valon avulla kemiallisen reaktion, jossa syntyy hiilihydraatteja ja happea.
* [Transpiraatio](https://wikipedia.org/wiki/Transpiration) – kasvit käyttävät vettä hiilidioksidin siirtämiseen ilmasta kasviin lehtien huokosten kautta. Tämä prosessi myös kuljettaa ravinteita kasvissa ja viilentää sitä samaan tapaan kuin hikoilu viilentää ihmistä.
* Rakenne – kasvit tarvitsevat vettä myös rakenteensa ylläpitämiseen. Ne koostuvat 90-prosenttisesti vedestä (ihmisistä poiketen, joiden vesipitoisuus on vain 60 %), ja tämä vesi pitää solut jäykkinä. Jos kasvi ei saa tarpeeksi vettä, se nuutuu ja lopulta kuolee.

![Vesi imeytyy kasvien juuriin ja kulkeutuu sitten kasvin eri osiin, joissa sitä käytetään fotosynteesiin ja kasvin rakenteen ylläpitämiseen](../../../../../translated_images/fi/transpiration.b735aa34e4372e65.webp)

✅ Selvitä, kuinka paljon vettä häviää transpiraation kautta.

Juuristo saa vettä kasvin kasvupaikan maaperän kosteudesta. Jos maaperässä on liian vähän vettä, kasvi ei pysty imemään tarpeeksi vettä kasvaakseen. Jos vettä on liikaa, juuret eivät pysty imemään tarpeeksi happea toimiakseen. Tällöin juuret kuolevat, eikä kasvi saa riittävästi ravinteita selviytyäkseen.

Jotta viljelijä saisi kasvit kasvamaan mahdollisimman hyvin, maaperä ei saa olla liian märkää eikä liian kuivaa. IoT-laitteet voivat auttaa tässä mittaamalla maaperän kosteutta. Näin viljelijä voi kastella vain tarvittaessa.

### Maaperän kosteuden mittaustavat

Maaperän kosteuden mittaamiseen voi käyttää monenlaisia antureita:

* Resistanssiin perustuva – resistanssianturissa on kaksi maaperään työnnettävää anturia. Yhteen anturiin syötetään sähkövirta, ja toinen vastaanottaa sen. Anturi mittaa sitten maaperän resistanssin eli sen, kuinka paljon virta heikkenee toisessa anturissa. Vesi johtaa sähköä hyvin, joten mitä suurempi maaperän vesipitoisuus on, sitä pienempi sen resistanssi on.

    ![Resistanssiin perustuva maaperän kosteusanturi](../../../../../translated_images/fi/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Voit rakentaa resistanssiin perustuvan maaperän kosteusanturin kahdesta metallikappaleesta, kuten nauloista, jotka ovat muutaman senttimetrin päässä toisistaan. Mittaa niiden välinen resistanssi yleismittarilla.

* Kapasitiivinen – kapasitiivinen kosteusanturi mittaa positiivisen ja negatiivisen sähkölevyn välille varastoituvan sähkövarauksen määrän eli [kapasitanssin](https://wikipedia.org/wiki/Capacitance). Maaperän kapasitanssi muuttuu kosteustason muuttuessa. Tämä voidaan muuntaa jännitteeksi, jonka IoT-laite voi mitata. Mitä kosteampaa maaperä on, sitä pienempi ulostuleva jännite on.

    ![Kapasitiivinen maaperän kosteusanturi](../../../../../translated_images/fi/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Nämä ovat molemmat analogisia antureita, jotka ilmoittavat maaperän kosteudesta jännitteen avulla. Miten tämä jännite siis välittyy koodiisi? Ennen kuin jatkamme näiden antureiden käsittelyä, tarkastellaan, miten anturit ja toimilaitteet viestivät IoT-laitteiden kanssa.

## Anturien viestintä IoT-laitteiden kanssa

Olet tähän mennessä tutustunut näillä oppitunneilla useisiin antureihin ja toimilaitteisiin, jotka ovat olleet yhteydessä IoT-kehityssarjaasi, jos olet tehnyt fyysiset laitteistoharjoitukset. Mutta miten tämä viestintä toimii? Miten maaperän kosteusanturin mittaama resistanssi muuttuu luvuksi, jota voit käyttää koodissa?

Useimpien antureiden ja toimilaitteiden kanssa viestimiseen tarvitaan laitteistoa ja tiedonsiirtoprotokolla – tarkasti määritelty tapa lähettää ja vastaanottaa tietoja. Otetaan esimerkiksi kapasitiivinen maaperän kosteusanturi:

* Miten tämä anturi yhdistetään IoT-laitteeseen?
* Jos se mittaa jännitettä eli analogista signaalia, se tarvitsee ADC-muuntimen, joka muuntaa arvon digitaaliseksi esitykseksi. Tämä arvo lähetetään vaihtelevana jännitteenä nollien ja ykkösten lähettämiseksi – mutta kuinka kauan kutakin bittiä lähetetään?
* Jos anturi palauttaa digitaalisen arvon, tuloksena on nollien ja ykkösten jono. Kuinka kauan kutakin bittiä lähetetään?
* Jos jännite on korkea 0,1 sekunnin ajan, tarkoittaako se yhtä ykkösbittiä, kahta peräkkäistä ykkösbittiä vai kymmentä?
* Mistä kohdasta luku alkaa? Onko `00001101` 25 vai ovatko viisi ensimmäistä bittiä edellisen arvon loppuosa?

Laitteisto tarjoaa fyysisen yhteyden, jonka kautta tiedot lähetetään. Eri tiedonsiirtoprotokollat varmistavat, että tiedot lähetetään tai vastaanotetaan oikealla tavalla, jotta ne voidaan tulkita.

### GPIO-nastat (General Purpose Input Output)

GPIO on joukko nastoja, joilla voit liittää laitteistoa IoT-laitteeseesi. Niitä on usein IoT-kehityssarjoissa, kuten Raspberry Pi- tai Wio Terminal -laitteissa. Voit käyttää tässä osiossa käsiteltäviä eri tiedonsiirtoprotokollia GPIO-nastojen kautta. Jotkin GPIO-nastat syöttävät jännitettä, yleensä 3,3 V tai 5 V, jotkin nastat ovat maadoitettuja, ja jotkin voidaan asettaa ohjelmallisesti joko lähettämään jännitettä (lähtö) tai vastaanottamaan jännitettä (tulo).

> 💁 Sähköpiirissä jännite täytyy kytkeä maahan käyttämäsi piiristön kautta. Voit ajatella jännitettä pariston positiivisena (+) napana ja maata negatiivisena (-) napana.

GPIO-nastoja voi käyttää suoraan joidenkin digitaalisten antureiden ja toimilaitteiden kanssa, kun tarvitset vain päällä- tai pois päältä -arvoja – päällä-tilaa kutsutaan korkeaksi ja pois päältä -tilaa matalaksi. Esimerkkejä:

* Painike. Voit liittää painikkeen 5 V:n nastan ja tuloksi asetetun nastan väliin. Kun painat painiketta, se muodostaa virtapiirin 5 V:n nastasta painikkeen kautta tulonastaan. Koodissa voit lukea tulo nastan jännitteen. Jos se on korkea (5 V), painiketta on painettu. Jos se on matala (0 V), painiketta ei ole painettu. Muista, että itse jännitettä ei lueta, vaan saat digitaalisen signaalin, joka on 1 tai 0 sen mukaan, ylittääkö jännite kynnysarvon.

    ![Painikkeeseen syötetään 5 volttia. Kun painiketta ei paineta, se palauttaa 0 volttia eli arvon 0. Kun painiketta painetaan, se palauttaa 5 volttia eli arvon 1](../../../../../translated_images/fi/button-with-digital.3749edea8eb885af.webp)

* LED. Voit liittää LEDin lähtönastan ja maadoitusnastan väliin (käytä vastusta, jotta LED ei pala). Koodissa voit asettaa lähtönastan korkeaksi, jolloin se lähettää 3,3 V:n jännitteen. Tällöin muodostuu virtapiiri 3,3 V:n nastasta LEDin kautta maadoitusnastaan. Tämä sytyttää LEDin.

    ![LEDille lähetetään signaali 0 (3,3 V), jolloin LED syttyy. Jos sille lähetetään 0 (0 V), LED ei pala.](../../../../../translated_images/fi/led-digital-control.13b9be14077ea49f.webp)

Edistyneempien antureiden kanssa GPIO-nastoilla voi lähettää ja vastaanottaa digitaalista tietoa suoraan digitaalisilta antureilta ja toimilaitteilta tai ohjainkorttien kautta. Ohjainkorteissa on ADC- ja DAC-muuntimet, joiden avulla voidaan viestiä analogisten antureiden ja toimilaitteiden kanssa.

> 💁 Jos käytät Raspberry Pi -laitetta näissä harjoituksissa, Grove Base Hat sisältää laitteiston, joka muuntaa analogiset anturisignaalit digitaalisiksi GPIO-nastojen kautta lähetettäviksi signaaleiksi.

✅ Jos IoT-laitteessasi on GPIO-nastoja, etsi ne ja etsi kaavio, josta näet, mitkä nastat syöttävät jännitettä, mitkä ovat maadoitettuja ja mitkä ovat ohjelmoitavia.

### Analogiset nastat

Joissakin laitteissa, kuten Arduino-laitteissa, on analogisia nastoja. Ne vastaavat GPIO-nastoja, mutta digitaalisen signaalin tukemisen lisäksi niissä on ADC-muunnin, joka muuntaa jännitealueet lukuarvoiksi. ADC-muuntimen tarkkuus on yleensä 10 bittiä, eli se muuntaa jännitteet arvoiksi välillä 0–1 023.

Esimerkiksi 3,3 V:n piirilevyllä anturin palauttaessa 3,3 V arvoksi saadaan 1 023. Jos palautettu jännite on 1,65 V, arvoksi saadaan 511.

![Maaperän kosteusanturi lähettää 3,3 V:n jännitteen ja palauttaa 1,65 V eli lukeman 511](../../../../../translated_images/fi/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Muistatko yövalon oppitunnin 3? Valoanturi palautti silloin arvon välillä 0–1 023. Jos käytät Wio Terminal -laitetta, anturi oli liitetty analogiseen nastaan. Jos käytät Raspberry Pi -laitetta, anturi oli liitetty Base Hat -kortin analogiseen nastaan. Kortissa on integroitu ADC-muunnin, jonka avulla se viestii GPIO-nastojen kautta. Virtuaalilaite oli määritetty lähettämään arvoja välillä 0–1 023 analogisen nastan toiminnan simuloimiseksi.

Maaperän kosteusanturit perustuvat jännitteeseen, joten ne käyttävät analogisia nastoja ja palauttavat arvoja välillä 0–1 023.

### Inter Integrated Circuit (I<sup>2</sup>C)

I<sup>2</sup>C, lausutaan *I-squared-C*, on moniohjain- ja monioheislaitteistoprotokolla. Jokainen siihen liitetty laite voi toimia ohjaimena tai oheislaitteena ja viestiä I<sup>2</sup>C-väylän kautta. (Väylä on tiedonsiirtojärjestelmä, joka siirtää tietoja.) Tiedot lähetetään osoitteellisina paketteina, joista jokaisessa on sen yhdistetyn laitteen osoite, jolle paketti on tarkoitettu.

> 💁 Tästä mallista käytettiin aiemmin nimityksiä isäntä/orja, mutta näistä termeistä luovutaan niiden orjuuteen liittyvien mielleyhtymien vuoksi. [Open Source Hardware Association on ottanut käyttöön termit ohjain/oheislaite](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), mutta voit yhä nähdä viittauksia vanhoihin termeihin.

Laitteilla on osoite, jota käytetään niiden liittyessä I<sup>2</sup>C-väylään. Osoite on yleensä määritetty kiinteästi laitteeseen. Esimerkiksi kaikilla Seeedin Grove-antureilla on sama osoite tyypin mukaan: kaikilla valoantureilla on sama osoite, ja kaikilla painikkeilla on sama keskenään yhteinen osoite, joka eroaa valoanturin osoitteesta. Joidenkin laitteiden osoitetta voi muuttaa muuttamalla hyppyjohtimien asetuksia tai juottamalla nastoja yhteen.

I<sup>2</sup>C-väylä koostuu kahdesta pääjohdosta ja kahdesta virtajohdosta:

| Johto | Nimi | Kuvaus |
| ---- | --------- | ----------- |
| SDA | Sarjadata | Tätä johtoa käytetään tietojen lähettämiseen laitteiden välillä. |
| SCL | Sarjakello | Tämä johto lähettää ohjaimen määrittämällä nopeudella kellosignaalin. |
| VCC | Jännitesyöttö | Laitteiden virtalähde. Tämä kytketään SDA- ja SCL-johtoihin, jotta niihin saadaan syötettyä virtaa ylösvedon vastuksen kautta. Vastus kytkee signaalin pois päältä, kun mikään laite ei toimi ohjaimena. |
| GND | Maa | Tämä tarjoaa sähköpiirille yhteisen maadoituksen. |

![I2C-väylään on kytketty kolme laitetta SDA- ja SCL-johtojen kautta, ja ne jakavat yhteisen maadoitusjohdon](../../../../../translated_images/fi/i2c.83da845dde02256b.webp)

Tietojen lähettämistä varten yksi laite lähettää aloitusehdon osoittaakseen olevansa valmis lähettämään tietoja. Tällöin siitä tulee ohjain. Ohjain lähettää sitten sen laitteen osoitteen, jonka kanssa se haluaa viestiä, sekä tiedon siitä, haluaako se lukea vai kirjoittaa tietoja. Kun tiedot on lähetetty, ohjain lähettää lopetusehdon ilmoittaakseen, että se on valmis. Tämän jälkeen toinen laite voi ryhtyä ohjaimeksi ja lähettää tai vastaanottaa tietoja.

I<sup>2</sup>C:n nopeus on rajallinen, ja siinä on kolme eri tilaa, joiden nopeus on kiinteä. Nopein niistä on High Speed -tila, jonka enimmäisnopeus on 3,4 Mbps (megabittiä sekunnissa), vaikka vain harvat laitteet tukevat tätä nopeutta. Esimerkiksi Raspberry Pi tukee vain Fast Mode -tilaa, jonka nopeus on 400 Kbps (kilobittiä sekunnissa). Standard Mode -tilan nopeus on 100 Kbps.

> 💁 Jos käytät IoT-laitteistonasi Raspberry Pi -laitetta, jossa on Grove Base -hattu, näet piirilevyllä useita I<sup>2</sup>C-liitäntöjä, joiden avulla voit viestiä I<sup>2</sup>C-antureiden kanssa. Analogiset Grove-anturit käyttävät myös I<sup>2</sup>C:tä ADC:n kanssa analogisten arvojen lähettämiseen digitaalisena datana. Siksi käyttämäsi valoanturi simuloi analogista nastaa, jonka arvo lähetettiin I<sup>2</sup>C:n kautta, koska Raspberry Pi tukee vain digitaalisia nastoja.

### Asynkroninen yleislähetin-vastaanotin (UART)

UART sisältää fyysisen piirin, jonka avulla kaksi laitetta voi viestiä keskenään. Kummassakin laitteessa on 2 tiedonsiirtonastaa – lähetys (Tx) ja vastaanotto (Rx). Ensimmäisen laitteen Tx-nasta on kytketty toisen laitteen Rx-nastaan, ja toisen laitteen Tx-nasta on kytketty ensimmäisen laitteen Rx-nastaan. Näin dataa voidaan lähettää molempiin suuntiin.

* Laite 1 lähettää dataa Tx-nastastaan, ja laite 2 vastaanottaa sen Rx-nastassaan
* Laite 1 vastaanottaa Rx-nastaansa dataa, jonka laite 2 lähettää Tx-nastastaan

![UART, jossa yhden sirun Tx-nasta on kytketty toisen sirun Rx-nastaan ja päinvastoin](../../../../../translated_images/fi/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data lähetetään yksi bitti kerrallaan, ja tätä kutsutaan *sarjaliikenteeksi*. Useimmissa käyttöjärjestelmissä ja mikro-ohjaimissa on *sarjaportteja* eli liitäntöjä, jotka voivat lähettää ja vastaanottaa sarjamuotoista dataa ja joita koodisi voi käyttää.

UART-laitteilla on [siirtonopeus](https://wikipedia.org/wiki/Symbol_rate) (tunnetaan myös symbolinopeutena), joka ilmoittaa datan lähetys- ja vastaanottonopeuden bitteinä sekunnissa. Yleinen siirtonopeus on 9 600, mikä tarkoittaa, että joka sekunti lähetetään 9 600 databittiä (nollaa ja ykköstä).

UART käyttää aloitus- ja lopetusbittejä: se lähettää aloitusbitin ilmoittaakseen, että se aikoo lähettää datatavun (8 bittiä), ja lähettää sitten lopetusbitin 8 bitin lähettämisen jälkeen.

UARTin nopeus riippuu laitteistosta, mutta nopeimmatkin toteutukset jäävät alle 6,5 Mbps:n (megabittiä sekunnissa eli miljoonaa sekunnissa lähetettyä bittiä, nollaa tai ykköstä).

Voit käyttää UARTia GPIO-nastojen kautta: voit määrittää yhden nastan Tx-nastaksi ja toisen Rx-nastaksi ja kytkeä ne sitten toiseen laitteeseen.

> 💁 Jos käytät IoT-laitteistonasi Raspberry Pi -laitetta, jossa on Grove Base -hattu, näet piirilevyllä UART-liitännän, jonka avulla voit viestiä UART-protokollaa käyttävien antureiden kanssa.

### Sarjaliitäntä (SPI)

SPI on suunniteltu lyhyen matkan viestintään, esimerkiksi mikro-ohjaimen ja flash-muistin kaltaisen tallennuslaitteen väliseen viestintään. Se perustuu ohjain-/oheislaitemalliin, jossa yksi ohjain (yleensä IoT-laitteen suoritin) viestii useiden oheislaitteiden kanssa. Ohjain hallitsee kaikkea valitsemalla oheislaitteen ja lähettämällä sille dataa tai pyytämällä sitä.

> 💁 Kuten I<sup>2</sup>C:n kohdalla, termit ohjain ja oheislaite ovat hiljattain käyttöön otettuja muutoksia, joten saatat nähdä edelleen käytössä vanhemmat termit.

SPI-ohjaimet käyttävät 3 johtoa sekä yhtä lisäjohtoa jokaista oheislaitetta kohden. Oheislaitteet käyttävät 4 johtoa. Nämä johdot ovat:

| Johto | Nimi | Kuvaus |
| ---- | --------- | ----------- |
| COPI | Ohjaimen lähtö, oheislaitteen tulo | Tätä johtoa pitkin dataa lähetetään ohjaimelta oheislaitteelle. |
| CIPO | Ohjaimen tulo, oheislaitteen lähtö | Tätä johtoa pitkin dataa lähetetään oheislaitteelta ohjaimelle. |
| SCLK | Sarjakello | Tätä johtoa pitkin lähetetään ohjaimen määrittämällä nopeudella kellosignaali. |
| CS   | Sirun valinta | Ohjaimessa on useita johtoja, yksi kutakin oheislaitetta kohden, ja jokainen johto on yhdistetty vastaavan oheislaitteen CS-johtoon. |

![SPI, jossa on yksi ohjain ja kaksi oheislaitetta](../../../../../translated_images/fi/spi.297431d6f98b386b.webp)

CS-johtoa käytetään yhden oheislaitteen aktivoimiseen kerrallaan, ja viestintä tapahtuu COPI- ja CIPO-johtojen kautta. Kun ohjaimen täytyy vaihtaa oheislaitetta, se deaktivoi parhaillaan käytössä olevaan oheislaitteeseen yhdistetyn CS-johdon ja aktivoi sitten seuraavaksi käyttämänsä oheislaitteen johtoon yhdistetyn CS-johdon.

SPI on *täysdupleksi*, eli ohjain voi lähettää ja vastaanottaa dataa samanaikaisesti samalta oheislaitteelta COPI- ja CIPO-johtojen kautta. SPI käyttää SCLK-johdon kellosignaalia laitteiden synkronointiin, joten toisin kuin UARTin kautta suoraan lähetettäessä, aloitus- ja lopetusbittejä ei tarvita.

SPI:lle ei ole määritelty nopeusrajoituksia, ja toteutukset pystyvät usein lähettämään useita megatavuja dataa sekunnissa.

IoT-kehittäjäpaketit tukevat usein SPI:tä joillakin GPIO-nastoilla. Esimerkiksi Raspberry Pi -laitteessa voit käyttää SPI:tä GPIO-nastoilla 19, 21, 23, 24 ja 26.

### Langaton tiedonsiirto

Jotkin anturit voivat viestiä tavallisten langattomien protokollien, kuten Bluetoothin (lähinnä Bluetooth Low Energy eli BLE), LoRaWANin (**Lo**ng **Ra**nge -nimisen pienitehoisen verkkoprotokollan) tai WiFin, kautta. Näiden ansiosta antureita voidaan sijoittaa etäälle IoT-laitteesta ilman fyysistä yhteyttä siihen.

Yksi esimerkki tällaisista ovat kaupalliset maaperän kosteusanturit. Ne mittaavat pellon maaperän kosteutta ja lähettävät sitten datan LoRaWanin kautta yhdyslaitteelle, joka käsittelee datan tai lähettää sen Internetiin. Näin anturi voi sijaita etäällä IoT-laitteesta, joka hallinnoi dataa, mikä vähentää virrankulutusta ja suurten WiFi-verkkojen tai pitkien kaapeleiden tarvetta.

BLE on suosittu edistyneissä antureissa, kuten ranteessa käytettävissä aktiivisuusrannekkeissa. Niissä yhdistetään useita antureita, ja anturidata lähetetään BLE:n kautta IoT-laitteeseen, esimerkiksi puhelimeesi.

✅ Onko sinulla mukanasi, kotonasi tai koulussasi Bluetooth-antureita? Niitä voivat olla esimerkiksi lämpötila-anturit, läsnäoloanturit, laitteiden paikantimet ja aktiivisuuslaitteet.

Yksi suosittu kaupallisten laitteiden yhdistämistapa on Zigbee. Zigbee käyttää WiFiä laitteiden välisten mesh-verkkojen muodostamiseen. Kukin laite yhdistyy mahdollisimman moneen lähellä olevaan laitteeseen, jolloin syntyy suuri määrä yhteyksiä kuin hämähäkinseitti. Kun laite haluaa lähettää viestin Internetiin, se voi lähettää sen lähimmille laitteille. Ne välittävät viestin edelleen muille lähellä oleville laitteille ja niin edelleen, kunnes viesti saavuttaa koordinaattorin ja se voidaan lähettää Internetiin.

> 🐝 Nimi Zigbee viittaa hunajamehiläisten pesään paluun jälkeiseen heiluritanssiin.

## Mittaa maaperän kosteutta

Voit mitata maaperän kosteutta kosteusanturin, IoT-laitteen ja huonekasvin tai läheisen maapalstan avulla.

### Tehtävä – mittaa maaperän kosteutta

Mittaa maaperän kosteus IoT-laitteellasi soveltuvan oppaan ohjeiden mukaan:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Yksilevytietokone - Raspberry Pi](pi-soil-moisture.md)
* [Yksilevytietokone - Virtuaalilaite](virtual-device-soil-moisture.md)

## Anturin kalibrointi

Anturit perustuvat sähköisten ominaisuuksien, kuten resistanssin tai kapasitanssin, mittaamiseen.

> 🎓 Resistanssi, jota mitataan ohmeina (Ω), kuvaa sitä, kuinka paljon jokin vastustaa sen läpi kulkevaa sähkövirtaa. Kun materiaaliin kohdistetaan jännite, sen läpi kulkevan virran määrä riippuu materiaalin resistanssista. Voit lukea lisää [resistanssista Wikipediasta](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapasitanssi, jota mitataan faradeina (F), tarkoittaa komponentin tai piirin kykyä kerätä ja varastoida sähköenergiaa. Voit lukea lisää kapasitanssista [kapasitanssia käsittelevältä Wikipedian sivulta](https://wikipedia.org/wiki/Capacitance).

Nämä mittaustulokset eivät aina ole hyödyllisiä – kuvittele lämpötila-anturi, joka ilmoittaa tulokseksi 22.5KΩ! Sen sijaan mitattu arvo täytyy muuntaa hyödylliseksi yksiköksi kalibroinnin avulla eli sovittamalla mitatut arvot mitattavaan suureeseen, jotta uudet mittaustulokset voidaan muuntaa oikeaan yksikköön.

Jotkin anturit toimitetaan valmiiksi kalibroituina. Esimerkiksi edellisellä oppitunnilla käyttämäsi lämpötila-anturi oli jo kalibroitu siten, että se voi palauttaa lämpötilan °C-yksikköinä. Tehtaalla ensimmäinen valmistettu anturi altistetaan useille tunnetuille lämpötiloille, ja sen resistanssi mitataan. Näiden tietojen avulla laaditaan laskukaava, jolla mitattu arvo voidaan muuntaa Ω-yksiköstä (resistanssin yksikkö) °C-yksikköön.

> 💁 Lämpötilan perusteella tehtävää resistanssin laskentakaavaa kutsutaan [Steinhart–Hartin yhtälöksi](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Maaperän kosteusanturin kalibrointi

Maaperän kosteutta mitataan gravimetrisenä tai volumetrisena vesipitoisuutena.

* Gravimetrinen vesipitoisuus tarkoittaa veden painoa mitatussa maaperän yksikköpainossa; se ilmoitetaan veden kilogrammoina kuivaa maaperäkiloa kohden
* Volumetrinen vesipitoisuus tarkoittaa veden tilavuutta mitatussa maaperän yksikkötilavuudessa; se ilmoitetaan veden kuutiometreinä kuivaa maaperäkuutiometriä kohden

> 🇺🇸 Yhdysvalloissa mittayksiköiden yhdenmukaisuuden vuoksi nämä voidaan ilmaista kilogrammojen sijaan paunoina tai kuutiometrien sijaan kuutiojalkoina.

Maaperän kosteusanturit mittaavat sähköistä resistanssia tai kapasitanssia. Nämä ominaisuudet eivät riipu ainoastaan maaperän kosteudesta vaan myös maaperän tyypistä, sillä sen koostumus voi muuttaa sähköisiä ominaisuuksia. Ihannetapauksessa anturit kalibroidaan eli anturin lukemia verrataan mittauksiin, jotka on saatu tieteellisemmällä menetelmällä. Laboratorio voi esimerkiksi laskea gravimetrisen maaperän kosteuden käyttämällä pellolta muutaman kerran vuodessa otettuja näytteitä. Näitä lukemia voidaan käyttää anturin kalibrointiin siten, että anturin lukema vastaa gravimetristä maaperän kosteutta.

![Kaavio jännitteestä maaperän kosteuspitoisuuden funktiona](../../../../../translated_images/fi/soil-moisture-to-voltage.df86d80cda158700.webp)

Yllä oleva kaavio näyttää, miten anturi kalibroidaan. Jännite mitataan maaperänäytteestä, joka analysoidaan sitten laboratoriossa vertaamalla kosteaa painoa kuivaan painoon (näyte punnitaan kosteana, kuivataan sitten uunissa ja punnitaan kuivana). Kun mittaustuloksia on saatu muutama, ne voidaan piirtää kaavioon ja niihin voidaan sovittaa suora. Tämän suoran avulla IoT-laitteen mittaamat maaperän kosteusanturin lukemat voidaan muuntaa todellisiksi maaperän kosteusmittauksiksi.

💁 Resistanssiin perustuvissa maaperän kosteusantureissa jännite kasvaa maaperän kosteuden lisääntyessä. Kapasitanssiin perustuvissa maaperän kosteusantureissa jännite puolestaan pienenee maaperän kosteuden lisääntyessä, joten niiden kaaviot viettäisivät alaspäin eivätkä ylöspäin.

![Kaaviosta interpoloitu maaperän kosteusarvo](../../../../../translated_images/fi/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Yllä olevassa kaaviossa näkyy maaperän kosteusanturin jännitelukema. Kun tätä lukemaa seuraa kaaviossa olevalle suoralle, todellinen maaperän kosteus voidaan laskea.

Tämän menetelmän ansiosta viljelijän tarvitsee hankkia pellolta vain muutama laboratoriomittaustulos. Sen jälkeen hän voi käyttää IoT-laitteita maaperän kosteuden mittaamiseen, mikä nopeuttaa mittausten tekemistä huomattavasti.

---

## 🚀 Haaste

Resistanssiin ja kapasitanssiin perustuvissa maaperän kosteusantureissa on useita eroja. Mitä eroja niillä on, ja kumpi tyyppi (jos kumpikaan) sopii viljelijän käyttöön parhaiten? Muuttuuko vastaus kehittyneiden ja kehitysmaiden välillä?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Kertaus ja itsenäinen opiskelu

Tutustu antureissa ja toimilaitteissa käytettäviin laitteisiin ja protokolliin:

* [GPIO Wikipediassa](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Wikipediassa](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Wikipediassa](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Wikipediassa](https://wikipedia.org/wiki/I²C)
* [Zigbee Wikipediassa](https://wikipedia.org/wiki/Zigbee)

## Tehtävä

[Kalibroi anturisi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->