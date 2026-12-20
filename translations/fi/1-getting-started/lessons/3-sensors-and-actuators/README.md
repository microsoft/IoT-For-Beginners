# Vuorovaikutus fyysisen maailman kanssa antureiden ja toimilaitteiden avulla

![Piirrosmuistiinpanot tämän oppitunnin aiheista](../../../../../translated_images/fi/lesson-3.cc3b7b4cd646de59.webp)

> Piirrosmuistiinpanot: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti pidettiin osana [Hello IoT -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) Microsoft Reactorin [tilaisuuksia](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Oppitunti opetettiin kahtena videona: tunnin mittainen oppitunti ja tunnin mittainen kyselytunti, jossa käsiteltiin oppitunnin aiheita syvemmin ja vastattiin kysymyksiin.

[![Oppitunti 3: Vuorovaikutus fyysisen maailman kanssa antureiden ja toimilaitteiden avulla](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Oppitunti 3: Vuorovaikutus fyysisen maailman kanssa antureiden ja toimilaitteiden avulla – kyselytunti](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klikkaa yllä olevia kuvia katsoaksesi videot

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Johdanto

Tässä oppitunnissa esitellään kaksi IoT-laitteiden tärkeää käsitettä: anturit ja toimilaitteet. Pääset myös kokeilemaan molempia käytännössä lisäämällä IoT-projektiisi valoanturin ja sen jälkeen valon määrän mukaan ohjattavan LED-valon, jolloin rakennat käytännössä yövalon.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Mitä anturit ovat?](#what-are-sensors)
* [Anturin käyttäminen](#use-a-sensor)
* [Anturityypit](#sensor-types)
* [Mitä toimilaitteet ovat?](#what-are-actuators)
* [Toimilaitteen käyttäminen](#use-an-actuator)
* [Toimilaitetyypit](#actuator-types)

## Mitä anturit ovat?

Anturit ovat laitteita, jotka havainnoivat fyysistä maailmaa eli mittaavat yhtä tai useampaa ympäristöön liittyvää ominaisuutta ja lähettävät tiedot IoT-laitteelle. Antureita on valtavan laaja valikoima, sillä mitattavia asioita on paljon: luonnonilmiöistä, kuten ilman lämpötilasta, fyysisiin vuorovaikutuksiin, kuten liikkeeseen.

Yleisiä antureita ovat esimerkiksi:

* Lämpötila-anturit – ne mittaavat ilman tai sen aineen lämpötilaa, johon ne on upotettu. Harrastajille ja kehittäjille suunnatuissa laitteissa lämpötila-anturi yhdistetään usein samaan anturiin ilmanpaineen ja kosteuden mittauksen kanssa.
* Painikkeet – ne tunnistavat, kun niitä painetaan.
* Valoanturit – ne tunnistavat valon määrän, ja ne voivat olla tarkoitettu tietyn väriselle valolle, UV-valolle, IR-valolle tai yleisesti näkyvälle valolle.
* Kamerat – ne havainnoivat maailmaa visuaalisesti ottamalla valokuvia tai suoratoistamalla videota.
* Kiihtyvyysanturit – ne tunnistavat liikkeen useissa suunnissa.
* Mikrofonit – ne tunnistavat äänen joko yleisenä äänenvoimakkuutena tai suunnattuna äänenä.

✅ Ota selvää: mitä antureita puhelimessasi on?

Kaikilla antureilla on yksi yhteinen ominaisuus: ne muuntavat havaitsemansa asian sähköiseksi signaaliksi, jonka IoT-laite voi tulkita. Sähköisen signaalin tulkinta riippuu anturista sekä tiedonsiirtoprotokollasta, jota käytetään viestintään IoT-laitteen kanssa.

## Anturin käyttäminen

Lisää anturi IoT-laitteeseesi alla olevan ohjeen avulla:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Yksilevytietokone – Raspberry Pi](pi-sensor.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-sensor.md)

## Anturityypit

Anturit ovat joko analogisia tai digitaalisia.

### Analogiset anturit

Jotkin yksinkertaisimmista antureista ovat analogisia. IoT-laite syöttää anturiin jännitteen, anturin osat muuttavat sitä, ja anturista palaava jännite mitataan anturin arvon määrittämiseksi.

> 🎓 Jännite ilmaisee, kuinka voimakkaasti sähköä pyritään siirtämään paikasta toiseen, esimerkiksi akun positiivisesta navasta negatiiviseen napaan. Tavallisen AA-pariston jännite on esimerkiksi 1,5 V (V on voltin tunnus) ja se voi siirtää sähköä 1,5 voltin voimalla positiivisesta navasta negatiiviseen napaan. Erilaiset sähkölaitteet tarvitsevat toimiakseen eri jännitteitä. Esimerkiksi LED-valo voi syttyä 2–3 voltilla, mutta 100 W:n hehkulamppu tarvitsee 240 V. Voit lukea lisää jännitteestä [Wikipedian jännitesivulta](https://wikipedia.org/wiki/Voltage).

Esimerkki tästä on potentiometri. Se on säädin, jota voi kääntää kahden asennon välillä, ja anturi mittaa kääntymisen.

![Potentiometri keskiasennossa: siihen syötetään 5 volttia ja siitä saadaan 3,8 volttia](../../../../../translated_images/fi/potentiometer.35a348b9ce22f6ec.webp)

IoT-laite lähettää potentiometriin sähköisen signaalin tietyllä jännitteellä, esimerkiksi (5 V). Potentiometrin säätäminen muuttaa toiselta puolelta tulevaa jännitettä. Kuvittele potentiometri, jonka asteikko ulottuu nollasta [11](https://wikipedia.org/wiki/Up_to_eleven), kuten vahvistimen äänenvoimakkuuden säädin. Kun potentiometri on kokonaan pois päältä, (0) tällöin 0 V ((0 volttia)) tulee ulos. Kun se on kokonaan päällä, (11), 5 V ((5 volttia)) tulee ulos.

> 🎓 Tämä on yksinkertaistus. Voit lukea lisää potentiometreistä ja säädettävistä vastuksista [Wikipedian potentiometrejä käsittelevältä sivulta](https://wikipedia.org/wiki/Potentiometer).

Anturista tuleva jännite luetaan sitten IoT-laitteella, joka voi reagoida siihen. Anturista riippuen jännite voi olla mielivaltainen arvo tai vastata jotakin yleisesti käytettyä yksikköä. Esimerkiksi [termistoriin](https://wikipedia.org/wiki/Thermistor) perustuva analoginen lämpötila-anturi muuttaa resistanssiaan lämpötilan mukaan. Lähtöjännite voidaan muuntaa koodissa tehtävillä laskutoimituksilla lämpötilaksi kelvineinä ja vastaavasti celsius- tai fahrenheitasteina.

✅ Mitä arvelet tapahtuvan, jos anturista tulee suurempi jännite kuin siihen syötettiin (esimerkiksi ulkoisesta virtalähteestä)? ⛔️ ÄLÄ kokeile tätä.

#### Analogisesta digitaaliseen muunnos

IoT-laitteet ovat digitaalisia: ne eivät pysty käsittelemään analogisia arvoja, vaan toimivat vain nollilla ja ykkösillä. Siksi analogiset anturiarvot on muunnettava digitaaliseksi signaaliksi ennen niiden käsittelyä. Monissa IoT-laitteissa on analogia-digitaalimuuntimia (ADC-muuntimia) analogisten tulojen muuntamiseen digitaalisiksi arvoiksi. Anturit voivat käyttää ADC-muuntimia myös liitäntäkortin kautta. Esimerkiksi Raspberry Pi -laitteen kanssa käytettävässä Seeed Grove -ekosysteemissä analogiset anturit kytketään tiettyihin portteihin Pi:n päälle asetettavassa hat-laajennuskortissa, joka liitetään Pi:n GPIO-nastoihin. Kortissa on ADC-muunnin, joka muuntaa jännitteen digitaaliseksi signaaliksi, joka voidaan lähettää Pi:n GPIO-nastojen kautta.

Kuvittele, että IoT-laitteeseen on kytketty analoginen valoanturi, joka käyttää 3,3 V:n jännitettä ja jonka antama arvo on 1 V. Tällä 1 V:n arvolla ei ole digitaalimaailmassa merkitystä, joten se täytyy muuntaa. Jännite muunnetaan analogiseksi arvoksi laitteen ja anturin mukaan määräytyvällä asteikolla. Esimerkiksi Seeed Grove -valoanturi antaa arvoja väliltä 0–1 023. Kun tämä anturi toimii 3,3 V:n jännitteellä, 1 V:n lähtö vastaa arvoa 300. IoT-laite ei pysty käsittelemään arvoa 300 analogisena arvona, joten Grove-hat-laajennuskortti muuntaisi arvon `0000000100101100`arvon 300 binääriesitykseksi. IoT-laite käsittelisi tämän sitten.

✅ Jos binäärijärjestelmä ei ole sinulle tuttu, selvitä hieman, miten luvut esitetään nollilla ja ykkösillä. Hyvä paikka aloittaa on [BBC Bitesizen binäärilukujärjestelmää käsittelevä johdanto](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Ohjelmoinnissa tämän kaiken hoitavat yleensä anturien mukana tulevat kirjastot, joten sinun ei tarvitse huolehtia tästä muunnoksesta itse. Grove-valoanturin kanssa käyttäisit Python-kirjastoa ja kutsuisit `light` -ominaisuutta tai käyttäisit Arduino-kirjastoa ja kutsuisit `analogRead` saadaksesi arvon 300.

### Digitaaliset anturit

Digitaaliset anturit havainnoivat ympäristöä analogisten anturien tavoin sähköjännitteen muutosten avulla. Erona on, että ne lähettävät digitaalisen signaalin joko mittaamalla vain kahta tilaa tai käyttämällä sisäänrakennettua ADC-muunninta. Digitaaliset anturit yleistyvät jatkuvasti, sillä niiden avulla voidaan välttää ADC-muuntimen käyttö liitäntäkortissa tai itse IoT-laitteessa.

Yksinkertaisin digitaalinen anturi on painike tai kytkin. Tällaisella anturilla on kaksi tilaa: päällä tai pois päältä.

![Painikkeeseen syötetään 5 volttia. Kun sitä ei paineta, siitä tulee ulos 0 volttia, ja kun sitä painetaan, siitä tulee ulos 5 volttia](../../../../../translated_images/fi/button.eadb560b77ac45e5.webp)

IoT-laitteen nastat, kuten GPIO-nastat, voivat mitata tämän signaalin suoraan nollana tai ykkösenä. Jos syötetty ja palautuva jännite ovat samat, luettu arvo on 1. Muussa tapauksessa luettu arvo on 0. Signaalia ei tarvitse muuntaa, sillä se voi olla vain 1 tai 0.

> 💁 Jännitteet eivät ole koskaan täysin tarkkoja, varsinkaan koska anturin osissa on jonkin verran vastusta, joten niissä on yleensä toleranssi. Esimerkiksi Raspberry Pi:n GPIO-nastat toimivat 3,3 V:n jännitteellä ja tulkitsevat yli 1,8 V:n paluusignaalin ykköseksi ja alle 1,8 V:n signaalin nollaksi.

* Painikkeeseen syötetään 3,3 V. Painike on pois päältä, joten siitä tulee ulos 0 V ja arvoksi saadaan 0
* Painikkeeseen syötetään 3,3 V. Painike on päällä, joten siitä tulee ulos 3,3 V ja arvoksi saadaan 1

Kehittyneemmät digitaaliset anturit lukevat analogisia arvoja ja muuntavat ne sitten sisäisillä ADC-muuntimilla digitaalisiksi signaaleiksi. Esimerkiksi digitaalinen lämpötila-anturi käyttää edelleen termoparia analogisen anturin tavoin ja mittaa yhä lämpötilan vaikutuksesta termoparin resistanssiin aiheutuvan jännitteen muutoksen. Sen sijaan, että anturi palauttaisi analogisen arvon ja jättäisi digitaaliseen signaaliin muuntamisen laitteen tai liitäntäkortin tehtäväksi, anturiin sisäänrakennettu ADC-muunnin muuntaa arvon ja lähettää sen IoT-laitteelle nollien ja ykkösten sarjana. Nämä nollat ja ykköset lähetetään samalla tavalla kuin painikkeen digitaalinen signaali: 1 vastaa täyttä jännitettä ja 0 vastaa 0 V:ta.

![Digitaalinen lämpötila-anturi muuntaa analogisen lukeman binääridataksi, jossa 0 vastaa 0 volttia ja 1 vastaa 5 volttia, ennen tiedon lähettämistä IoT-laitteelle](../../../../../translated_images/fi/temperature-as-digital.85004491b977bae1.webp)

Digitaalisen datan lähettäminen mahdollistaa monimutkaisempien anturien käytön ja yksityiskohtaisemman tiedon lähettämisen. Tiedot voivat olla jopa salattuja turvallisuuden parantamiseksi. Yksi esimerkki on kamera. Se on anturi, joka tallentaa kuvan ja lähettää sen IoT-laitteelle digitaalisena datana, joka sisältää kuvan yleensä JPEG:n kaltaisessa pakatussa muodossa. Kamera voi myös suoratoistaa videota tallentamalla kuvia ja lähettämällä joko kokonaiset kuvat ruutu kerrallaan tai pakatun videovirran.

## Mitä toimilaitteet ovat?

Toimilaitteet ovat antureiden vastakohta: ne muuntavat IoT-laitteelta tulevan sähköisen signaalin vuorovaikutukseksi fyysisen maailman kanssa, esimerkiksi valon tai äänen tuottamiseksi tai moottorin liikuttamiseksi.

Yleisiä toimilaitteita ovat esimerkiksi:

* LED-valot – ne tuottavat valoa, kun ne kytketään päälle
* Kaiuttimet – ne tuottavat niille lähetetyn signaalin mukaista ääntä yksinkertaisesta summerista musiikkia toistavaan kaiuttimeen
* Askelmoottorit – ne muuntavat signaalin määritellyksi kiertymäksi, esimerkiksi säätimen kääntämiseksi 90°
* Releet – ne ovat kytkimiä, jotka voidaan kytkeä päälle tai pois päältä sähköisellä signaalilla. Niiden avulla IoT-laitteen pieni jännite voi kytkeä suuremman jännitteen päälle.
* Näytöt – ne ovat monimutkaisempia toimilaitteita, jotka esittävät tietoa moniosaisella näytöllä. Näyttöjä on yksinkertaisista LED-näytöistä tarkkoihin videonäyttöihin.

✅ Ota selvää: mitä toimilaitteita puhelimessasi on?

## Toimilaitteen käyttäminen

Lisää toimilaite IoT-laitteeseesi alla olevan ohjeen avulla ja ohjaa sitä anturin avulla, jotta voit rakentaa IoT-yövalon. Se mittaa valoanturin avulla valon määrää ja käyttää toimilaitteena LED-valoa, joka tuottaa valoa, kun havaittu valon määrä on liian pieni.

![Vuokaavio tehtävästä: valon määrä luetaan ja tarkistetaan, minkä jälkeen LED sytytetään](../../../../../translated_images/fi/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Yksilevytietokone – Raspberry Pi](pi-actuator.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-actuator.md)

## Toimilaitetyypit

Antureiden tavoin toimilaitteet ovat joko analogisia tai digitaalisia.

### Analogiset toimilaitteet

Analogiset toimilaitteet vastaanottavat analogisen signaalin ja muuntavat sen jonkinlaiseksi toiminnaksi, jonka voimakkuus muuttuu syötetyn jännitteen mukaan.

Esimerkki tästä on himmennettävä valo, jollainen saattaa olla kotonasi. Valolle syötetty jännite määrää, kuinka kirkkaasti se palaa.

![Valo himmennettynä pienellä jännitteellä ja kirkkaampana suuremmalla jännitteellä](../../../../../translated_images/fi/dimmable-light.9ceffeb195dec1a8.webp)

Kuten antureidenkin kohdalla, varsinainen IoT-laite käsittelee digitaalisia signaaleja, ei analogisia. Tämä tarkoittaa, että analogisen signaalin lähettämiseen IoT-laite tarvitsee digitaali-analogiamuuntimen (DAC), joko suoraan IoT-laitteessa tai liitinkortilla. Se muuntaa IoT-laitteen nollat ja ykköset analogiseksi jännitteeksi, jota toimilaite voi käyttää.

✅ Mitä luulet tapahtuvan, jos IoT-laite lähettää korkeamman jännitteen kuin toimilaite kestää?
⛔️ ÄLÄ kokeile tätä.

#### Pulssinleveysmodulaatio

Toinen tapa muuntaa IoT-laitteen digitaaliset signaalit analogiseksi signaaliksi on pulssinleveysmodulaatio. Siinä lähetetään useita lyhyitä digitaalisia pulsseja, jotka toimivat ikään kuin ne olisivat analoginen signaali.

Voit esimerkiksi ohjata moottorin nopeutta PWM:n avulla.

Kuvittele, että ohjaat moottoria 5 V:n syöttöjännitteellä. Lähetät moottorille lyhyen pulssin ja kytket jännitteen korkeaksi (5V) kahdeksi sadasosasekunniksi (0.02s). Tuona aikana moottorisi voi pyörähtää kymmenesosan kierroksesta eli 36°. Signaali keskeytyy sitten kahdeksi sadasosasekunniksi (0.02s), jolloin lähetetään matala signaali (0V). Jokainen päälle- ja poiskytkennän jakso kestää 0,04 s. Jakso toistuu sitten.

![Pulssinleveysmodulaatio moottorin pyörimisessä nopeudella 150 kierrosta minuutissa](../../../../../translated_images/fi/pwm-motor-150rpm.83347ac04ca38482.webp)

Tämä tarkoittaa, että yhden sekunnin aikana lähetetään 25 5 V:n pulssia, joista kukin kestää 0,02 s ja saa moottorin pyörimään. Jokaisen pulssin jälkeen moottori on 0,02 sekuntia pysähdyksissä, kun signaali on 0 V. Kukin pulssi pyöräyttää moottoria kymmenesosan kierroksesta, joten moottori pyörähtää 2,5 kierrosta sekunnissa eli 150 [kierrosta minuutissa](https://wikipedia.org/wiki/Revolutions_per_minute) (pyörimisnopeuden epästandardi mittayksikkö).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Kun PWM-signaali on päällä puolet ajasta ja pois päältä puolet ajasta, sitä kutsutaan [50 %:n käyttöasteeksi](https://wikipedia.org/wiki/Duty_cycle). Käyttöaste ilmaistaan prosenttiosuutena ajasta, jonka signaali on päällä suhteessa aikaan, jonka se on pois päältä.

![Pulssinleveysmodulaatio moottorin pyörimisessä nopeudella 75 kierrosta minuutissa](../../../../../translated_images/fi/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Voit muuttaa moottorin nopeutta muuttamalla pulssien pituutta. Voit esimerkiksi pitää samalla moottorilla jakson keston samana, 0,04 sekunnissa, mutta puolittaa päälläolopulssin 0,01 sekuntiin ja pidentää pois päältä -pulssin 0,03 sekuntiin. Pulssien määrä sekunnissa pysyy samana (25), mutta kukin päälläolopulssi on puolet lyhyempi. Puolipitkä pulssi pyöräyttää moottoria vain kahdeskymmenesosan kierroksesta, joten 25 pulssia sekunnissa saa sen pyörähtämään 1,25 kierrosta sekunnissa eli 75 kierrosta minuutissa. Muuttamalla digitaalisen signaalin pulssinopeutta olet puolittanut analogisen moottorin nopeuden.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Miten pitäisit moottorin pyörimisen tasaisena etenkin alhaisilla nopeuksilla? Käyttäisitkö pientä määrää pitkiä pulsseja ja pitkiä taukoja vai paljon hyvin lyhyitä pulsseja ja hyvin lyhyitä taukoja?

> 💁 Jotkin anturit käyttävät myös PWM:ää analogisten signaalien muuntamiseen digitaalisiksi signaaleiksi.

> 🎓 Voit lukea lisää pulssinleveysmodulaatiosta [Wikipedian pulssinleveysmodulaatiosivulta](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitaaliset toimilaitteet

Digitaalisissa toimilaitteissa on digitaalisten antureiden tapaan joko kaksi tilaa, joita ohjataan korkealla tai matalalla jännitteellä, tai niissä on sisäänrakennettu DAC, joka voi muuntaa digitaalisen signaalin analogiseksi.

Yksi yksinkertainen digitaalinen toimilaite on LED. Kun laite lähettää digitaalisen signaalin 1, lähetetään korkea jännite, joka sytyttää LEDin. Kun lähetetään digitaalinen signaali 0, jännite laskee 0 volttiin ja LED sammuu.

![LED ei pala 0 voltin jännitteellä, mutta palaa 5 V:n jännitteellä](../../../../../translated_images/fi/led.ec6d94f66676a174.webp)

✅ Mitä muita yksinkertaisia, kaksitilaisia toimilaitteita tulee mieleesi? Yksi esimerkki on solenoidi eli sähkömagneetti, joka voidaan aktivoida tekemään esimerkiksi liikuttamaan oven salpaa oven lukitsemiseksi/tai lukituksen avaamiseksi.

Kehittyneemmät digitaaliset toimilaitteet, kuten näytöt, edellyttävät, että digitaaliset tiedot lähetetään tietyissä muodoissa. Niiden mukana toimitetaan yleensä kirjastoja, jotka helpottavat oikean tiedon lähettämistä niiden ohjaamiseksi.

---

## 🚀 Haaste

Kahden edellisen oppitunnin haasteena oli luetella mahdollisimman monta kotona, koulussa tai työpaikalla olevaa IoT-laitetta ja päätellä, perustuvatko ne mikrokontrollereihin, yksilevytietokoneisiin vai kenties molempien yhdistelmään.

Mihin antureihin ja toimilaitteisiin kukin luettelemasi laite on kytketty? Mikä on kuhunkin laitteeseen kytketyn anturin ja toimilaitteen tarkoitus?

## Luennon jälkeinen tietovisa

[Luennon jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Kertaus ja itsenäinen opiskelu

* Lue sähköstä ja virtapiireistä [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Lue erityyppisistä lämpötila-antureista [Seeed Studiosin lämpötila-antureiden oppaasta](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lue LEDeistä [Wikipedian LED-sivulta](https://wikipedia.org/wiki/Light-emitting_diode)

## Tehtävä

[Tutki antureita ja toimilaitteita](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->