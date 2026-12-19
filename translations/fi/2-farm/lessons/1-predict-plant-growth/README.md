# Ennusta kasvien kasvua IoT:n avulla

![Luonnosmuotoinen yleiskatsaus oppituntiin](../../../../../translated_images/fi/lesson-5.42b234299279d263.webp)

> Luonnosmuistiinpanot: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Johdanto

Kasvit tarvitsevat kasvaakseen tiettyjä asioita: vettä, hiilidioksidia, ravinteita, valoa ja lämpöä. Tässä oppitunnissa opit laskemaan kasvien kasvu- ja kypsymisnopeuden mittaamalla ilman lämpötilaa.

Tässä oppitunnissa käsitellään seuraavia aiheita:

* [Digitaalinen maatalous](#digital-agriculture)
* [Miksi lämpötila on tärkeä maataloudessa?](#why-is-temperature-important-when-farming)
* [Ympäristön lämpötilan mittaaminen](#measure-ambient-temperature)
* [Kasvupäiväasteet (GDD)](#growing-degree-days)
* [GDD:n laskeminen lämpötila-anturin tietojen avulla](#calculate-gdd-using-temperature-sensor-data)

## Digitaalinen maatalous

Digitaalinen maatalous muuttaa maataloutta hyödyntämällä työkaluja, joilla kerätään, tallennetaan ja analysoidaan maatalouden tietoja. Elämme parhaillaan aikaa, jota Maailman talousfoorumi kutsuu ”neljänneksi teolliseksi vallankumoukseksi”. Digitaalisen maatalouden yleistymistä on puolestaan kutsuttu ”neljänneksi maatalouden vallankumoukseksi” eli ”Maatalous 4.0:ksi”.

> 🎓 Digitaalinen maatalous kattaa myös koko ”maatalouden arvoketjun” eli matkan maatilalta ruokapöytään. Siihen kuuluu tuotteiden laadun seuranta ruoan kuljetuksen ja käsittelyn aikana, varasto- ja verkkokauppajärjestelmät sekä jopa traktorinvuokraussovellukset!

Näiden muutosten ansiosta viljelijät voivat kasvattaa satoja, käyttää vähemmän lannoitteita ja torjunta-aineita sekä hyödyntää vettä tehokkaammin. Vaikka antureita ja muita laitteita käytetään enimmäkseen vauraammissa maissa, niiden hinnat laskevat vähitellen, minkä ansiosta ne ovat yhä helpommin saatavilla myös kehitysmaissa.

Digitaalisen maatalouden mahdollistamia tekniikoita ovat esimerkiksi:

* Lämpötilan mittaaminen – lämpötilan mittaamisen avulla viljelijät voivat ennustaa kasvien kasvua ja kypsymistä.
* Automaattinen kastelu – maaperän kosteuden mittaaminen ja kastelujärjestelmän käynnistäminen, kun maa on liian kuivaa, ajastetun kastelun sijaan. Ajastettu kastelu voi johtaa siihen, että viljelykasvit saavat liian vähän vettä kuivan ja kuuman jakson aikana tai liikaa vettä sateella. Kun viljelijät kastelevat vain silloin, kun maaperä tarvitsee vettä, he voivat optimoida vedenkäyttönsä.
* Tuholaistorjunta – viljelijät voivat käyttää automaattisten robottien tai droonien kameroita tuholaisten havaitsemiseen ja levittää torjunta-aineita vain tarvittaviin paikkoihin. Näin torjunta-aineiden käyttö vähenee, samoin niiden valuminen paikallisiin vesistöihin.

✅ Tee tutkimusta. Millä muilla tekniikoilla voidaan parantaa maatalouden satoja?

> 🎓 Termillä ”täsmäviljely” tarkoitetaan viljelykasvien havainnointia, mittaamista ja niihin reagoimista peltokohtaisesti tai jopa pellon osissa. Tähän kuuluu veden, ravinteiden ja tuholaisten määrän mittaaminen sekä tilanteeseen tarkasti reagoiminen, esimerkiksi kastelemalla vain pientä osaa pellosta.

## Miksi lämpötila on tärkeä maataloudessa?

Kasveja opiskellessaan useimmille opetetaan, että ne tarvitsevat vettä, valoa, hiilidioksidia (CO<sub>2</sub>) ja ravinteita. Kasvit tarvitsevat kasvaakseen myös lämpöä – siksi ne kukkivat keväällä lämpötilan noustessa, lumikellot tai narsissit voivat puhjeta kasvuun lyhyen lämpimän jakson ansiosta ja kasvihuoneet ovat niin hyviä kasvien kasvattamisessa.

> 🎓 Lämpökasvihuoneet ja tavalliset kasvihuoneet toimivat samalla tavoin, mutta niiden välillä on tärkeä ero. Lämpökasvihuoneita lämmitetään keinotekoisesti, joten viljelijät voivat hallita lämpötilaa tarkemmin. Tavallisissa kasvihuoneissa lämpö tulee auringosta, ja lämpötilaa voidaan yleensä säädellä vain ikkunoilla tai muilla aukoilla, joista lämpöä pääsee ulos.

Kasveilla on perus- eli vähimmäislämpötila, optimaalinen lämpötila ja enimmäislämpötila, jotka kaikki perustuvat vuorokauden keskilämpötiloihin.

* Peruslämpötila – kasvin kasvuun tarvittava vuorokauden keskilämpötilan vähimmäisarvo.
* Optimaalinen lämpötila – vuorokauden keskilämpötila, jossa kasvu on suurinta.
* Enimmäislämpötila – korkein lämpötila, jonka kasvi kestää. Tätä korkeammassa lämpötilassa kasvi lopettaa kasvunsa yrittäessään säästää vettä ja pysyä hengissä.

> 💁 Nämä ovat keskilämpötiloja, jotka lasketaan vuorokauden päivä- ja yölämpötiloista. Kasvit tarvitsevat myös eri lämpötiloja päivällä ja yöllä, jotta ne voivat yhteyttää tehokkaammin ja säästää energiaa öisin.

Eri kasvilajeilla on erilaiset perus-, optimaaliset ja enimmäislämpötilat. Siksi jotkin kasvit viihtyvät kuumissa maissa ja toiset viileämmissä maissa.

✅ Tee tutkimusta. Selvitä, löydätkö puutarhassasi, koulussasi tai lähipuistossasi kasvaville kasveille niiden peruslämpötilan.

![Kaavio, jossa kasvunopeus kasvaa lämpötilan noustessa ja laskee sen noustessa liian korkeaksi](../../../../../translated_images/fi/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Yllä oleva kaavio näyttää esimerkin kasvunopeuden ja lämpötilan välisestä suhteesta. Peruslämpötilaan asti kasvua ei tapahdu. Kasvunopeus kasvaa optimaaliseen lämpötilaan asti ja laskee sitten huippunsa saavutettuaan. Enimmäislämpötilassa kasvu pysähtyy.

Kaavion muoto vaihtelee kasvilajeittain. Joidenkin kasvien kasvu hidastuu jyrkästi optimaalisen lämpötilan ylittyessä, kun taas toisten kasvu lisääntyy hitaammin peruslämpötilasta optimaaliseen lämpötilaan.

> 💁 Saadakseen parhaan kasvun viljelijän on tunnettava nämä kolme lämpötila-arvoa ja ymmärrettävä kasvattamiensa kasvien kuvaajien muoto.

Jos viljelijä voi hallita lämpötilaa esimerkiksi kaupallisessa lämpökasvihuoneessa, hän voi optimoida olosuhteet kasveilleen. Esimerkiksi tomaatteja kasvattavassa kaupallisessa lämpökasvihuoneessa lämpötila voidaan asettaa päivisin noin 25 °C:seen ja öisin 20 °C:seen, jotta kasvu olisi mahdollisimman nopeaa.

> 🍅 Kun näihin lämpötiloihin yhdistetään keinovalo, lannoitteet ja hallitut CO<sub>2</sub> -tasot, kaupalliset viljelijät voivat kasvattaa ja korjata satoa ympäri vuoden.

## Ympäristön lämpötilan mittaaminen

Lämpötila-antureita voidaan käyttää IoT-laitteiden kanssa ympäristön lämpötilan mittaamiseen.

### Tehtävä – mittaa lämpötila

Seuraa laitteellesi sopivaa ohjetta lämpötilan mittaamiseksi:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Yksilevytietokone – Raspberry Pi](pi-temp.md)
* [Yksilevytietokone – virtuaalilaite](virtual-device-temp.md)

## Kasvupäiväasteet

Kasvupäiväasteet (joista käytetään myös nimitystä kasvuyksiköt) ovat tapa mitata kasvien kasvua lämpötilan perusteella. Jos oletetaan, että kasvi saa riittävästi vettä ja ravinteita ja että se saa tarpeeksi CO<sub>2</sub>, lämpötila määrittää kasvunopeuden.

Kasvupäiväasteet eli GDD lasketaan kullekin päivälle vertaamalla päivän keskilämpötilaa celsiusasteina kasvin peruslämpötilaan. Jokainen kasvi tarvitsee tietyn määrän GDD-arvoja kasvaakseen, kukkiakseen tai tuottaakseen ja kypsyttääkseen sadon. Mitä enemmän GDD-arvoja kertyy päivässä, sitä nopeammin kasvi kasvaa.

> 🇺🇸 Yhdysvalloissa kasvupäiväasteet voidaan laskea myös fahrenheitasteina. 5 GDD<sup>C</sup> (celsiusasteina laskettua kasvupäiväastetta) vastaa 9 GDD<sup>F</sup> (fahrenheitasteina laskettua kasvupäiväastetta).

GDD:n koko kaava on hieman monimutkainen, mutta usein käytetään yksinkertaistettua yhtälöä, joka antaa hyvän likiarvon:

![GDD = T max + T min jaettuna kahdella, josta vähennetään T base](../../../../../translated_images/fi/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – kasvupäiväasteiden määrä
* **T<sub>max</sub>** – päivän enimmäislämpötila celsiusasteina
* **T<sub>min</sub>** – päivän vähimmäislämpötila celsiusasteina
* **T<sub>base</sub>** – kasvin peruslämpötila celsiusasteina

> 💁 On olemassa muunnelmia, joissa huomioidaan T<sub>max</sub> yli 30 °C tai T<sub>min</sub> alle T<sub>base</sub>, mutta jätämme ne nyt huomiotta.

### Esimerkki – maissi/Maissi 🌽

Lajikkeesta riippuen maissi (eli maissi) tarvitsee kypsyäkseen 800–2 700 GDD-arvoa, ja sen peruslämpötila on 10 °C.

Ensimmäisenä päivänä, jolloin lämpötila ylitti peruslämpötilan, mitattiin seuraavat lämpötilat:

| Mittaus | Lämpötila °C |
| :---------- | :-----: |
| Enimmäis     | 16      |
| Vähimmäis     | 12      |

Kun nämä luvut sijoitetaan laskukaavaan:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Saadaan seuraava laskutoimitus:

![GDD = 16 + 12 jaettuna kahdella, josta vähennetään 10; tulokseksi saadaan 4](../../../../../translated_images/fi/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Maissille kertyi tuona päivänä 4 GDD-arvoa. Jos kyseessä on maissilajike, joka tarvitsee kypsyäkseen 800 GDD-arvoa, se tarvitsee vielä 796 GDD-arvoa kypsyäkseen.

✅ Tee tutkimusta. Selvitä, löydätkö puutarhassasi, koulussasi tai lähipuistossasi kasvaville kasveille kypsymiseen tai sadon tuottamiseen tarvittavien GDD-arvojen määrän.

## GDD:n laskeminen lämpötila-anturin tietojen avulla

Kasvit eivät kasva kiinteiden aikataulujen mukaan – esimerkiksi et voi istuttaa siementä ja tietää, että kasvi tuottaa hedelmiä täsmälleen 100 päivän kuluttua. Viljelijänä voit sen sijaan arvioida, kuinka kauan kasvin kasvaminen kestää, ja tarkistaa sitten päivittäin, milloin sato on valmis.

Tämä vaatii paljon työvoimaa suurella maatilalla, ja vaarana on, että viljelijä ei huomaa satoa, joka valmistuu odottamattoman aikaisin. Lämpötiloja mittaamalla viljelijä voi laskea kasvin saamat GDD-arvot ja tarkistaa kasvit vasta niiden odotetun kypsymisajan lähestyessä.

Keräämällä lämpötilatietoja IoT-laitteella viljelijä voi saada automaattisen ilmoituksen, kun kasvit ovat lähellä kypsymistä. Tyypillisessä arkkitehtuurissa IoT-laitteet mittaavat lämpötilaa ja julkaisevat telemetriatiedot Internetissä esimerkiksi MQTT:n avulla. Palvelinkoodi kuuntelee näitä tietoja ja tallentaa ne jonnekin, esimerkiksi tietokantaan. Tietoja voidaan sitten analysoida myöhemmin: esimerkiksi yöllä suoritettava työ voi laskea päivän GDD-arvot, laskea yhteen kunkin viljelykasvin siihenastiset GDD-arvot ja ilmoittaa, kun kasvi on lähellä kypsymistä.

![Telemetriatiedot lähetetään palvelimelle ja tallennetaan sitten tietokantaan](../../../../../translated_images/fi/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Palvelinkoodi voi myös täydentää tietoja lisätiedoilla. IoT-laite voi esimerkiksi julkaista tunnisteen, joka kertoo, mikä laite on kyseessä. Palvelinkoodi voi käyttää tunnistetta laitteen sijainnin ja sen seuraamien viljelykasvien selvittämiseen. Se voi lisätä tietoihin myös perustietoja, kuten nykyisen ajan, sillä joissakin IoT-laitteissa ei ole tarkkaan aikaan tarvittavaa laitteistoa tai nykyisen ajan lukemiseen Internetistä tarvitaan lisäkoodia.

✅ Miksi arvelet, että eri pelloilla voi olla eri lämpötiloja?

### Tehtävä – julkaise lämpötilatiedot

Seuraa laitteellesi sopivaa ohjetta lämpötilatietojen julkaisemiseksi MQTT:n kautta, jotta niitä voidaan analysoida myöhemmin:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Yksilevytietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-temp-publish.md)

### Tehtävä – kerää ja tallenna lämpötilatiedot

Kun IoT-laite julkaisee telemetriatietoja, voidaan kirjoittaa palvelinkoodi, joka tilaa nämä tiedot ja tallentaa ne. Tietokantaan tallentamisen sijaan palvelinkoodi tallentaa ne pilkuilla eroteltujen arvojen (CSV) tiedostoon. CSV-tiedostot tallentavat tiedot tekstimuotoisina riveinä, joissa arvot erotetaan pilkuilla ja jokainen tietue kirjoitetaan uudelle riville. Ne ovat kätevä, ihmisluettava ja laajalti tuettu tapa tallentaa tietoja tiedostoon.

CSV-tiedostossa on kaksi saraketta: *päivämäärä* ja *lämpötila*. Sarake *päivämäärä* asetetaan muotoon, joka ilmaisee nykyisen päivämäärän ja kellonajan, jolloin palvelin vastaanotti viestin. Sarakkeen *lämpötila* arvo tulee telemetriaviestistä.

1. Luo palvelinkoodi, joka tilaa telemetriatietoja, toistamalla oppitunnin 4 vaiheet. Komentojen julkaisemiseen tarkoitettua koodia ei tarvitse lisätä.

    Vaiheet ovat seuraavat:

    * Määritä ja aktivoi Pythonin virtuaaliympäristö

    * Asenna paho-mqtt pip -paketti

    * Kirjoita koodi, joka kuuntelee telemetria-aiheessa julkaistuja MQTT-viestejä

      > ⚠️ Voit tarvittaessa katsoa [oppitunnin 4 ohjeita Python-sovelluksen luomisesta telemetrian vastaanottamiseksi](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nimeä tämän projektin kansio `temperature-sensor-server`.

1. Varmista, että `client_name` vastaa tätä projektia:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Lisää seuraavat tuonnit tiedoston alkuun nykyisten tuontien alle:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Tämä tuo käyttöön kirjaston tiedostojen lukemiseen, kirjaston CSV-tiedostojen käsittelyyn ja kirjaston päivämäärien ja kellonaikojen käsittelyyn.

1. Lisää seuraava koodi ennen `handle_telemetry` funktiota:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Tämä koodi määrittää vakiot kirjoitettavan tiedoston nimelle ja CSV-tiedoston sarakeotsikoille. CSV-tiedoston ensimmäisellä rivillä on tavallisesti sarakeotsikot, jotka erotetaan pilkuilla.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Lisää seuraava koodi `handle_telemetry` funktion loppuun:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Tämä koodi avaa CSV-tiedoston ja lisää sitten uuden rivin tiedoston loppuun. Rivi sisältää nykyisen päivämäärän ja kellonajan ihmisluettavaan muotoon muotoiltuna sekä IoT-laitteelta vastaanotetun lämpötilan. Tiedot tallennetaan [ISO 8601 -muodossa](https://wikipedia.org/wiki/ISO_8601) aikavyöhykkeen kanssa, mutta ilman mikrosekunteja.

1. Suorita tämä koodi samalla tavalla kuin aiemmin ja varmista, että IoT-laitteesi lähettää tietoja. Tiedosto nimeltä `temperature.csv` luodaan samaan kansioon. Jos tarkastelet sitä, näet päivämäärät/ja kellonajat sekä lämpötilamittaukset:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Suorita tätä koodia jonkin aikaa, jotta saat tallennettua dataa. Ihannetapauksessa suorita sitä koko päivän ajan, jotta saat kerättyä riittävästi dataa GDD-laskelmia varten.

    > 💁 Jos käytät virtuaalista IoT-laitetta, valitse satunnaisvalintaruutu ja määritä vaihteluväli, jotta lämpötilan arvoksi ei saada joka kerta samaa lämpötilaa.
    ![Valitse satunnaisvalintaruutu ja määritä vaihteluväli](../../../../../translated_images/fi/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jos haluat suorittaa tätä koko päivän ajan, varmista, ettei tietokone, jolla palvelinkoodisi toimii, siirry lepotilaan. Voit tehdä tämän muuttamalla virta-asetuksia tai suorittamalla esimerkiksi [tämän järjestelmän aktiivisena pitävän Python-komentosarjan](https://github.com/jaqsparow/keep-system-active).
    
> Löydät tämän koodin [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) -kansiosta.

### Tehtävä – laske GDD tallennetun datan avulla

Kun palvelin on tallentanut lämpötilatietoja, kasvin GDD-arvo voidaan laskea.

Laskemalla sen manuaalisesti toimit näin:

1. Selvitä kasvin peruslämpötila. Esimerkiksi mansikoiden peruslämpötila on 10 °C.

1. Laske `temperature.csv`, etsi päivän ylin ja alin lämpötila

1. Laske GDD aiemmin esitetyn GDD-laskentakaavan avulla

Jos päivän ylin lämpötila on esimerkiksi 25 °C ja alin 12 °C:

![GDD = 25 + 12 jaettuna kahdella, josta vähennetään 10. Tulokseksi saadaan 8,5](../../../../../translated_images/fi/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Mansikoille on siis kertynyt **8.5** GDD. Mansikat tarvitsevat noin 250 GDD:tä tuottaakseen hedelmiä, joten siihen on vielä matkaa.

---

## 🚀 Haaste

Kasvit tarvitsevat kasvaakseen muutakin kuin lämpöä. Mitä muuta tarvitaan?

Selvitä, onko näiden mittaamiseen antureita. Entä onko toimilaitteita, joilla näitä olosuhteita voi säätää? Miten kokoaisit yhden tai useamman IoT-laitteen kasvien kasvun optimoimiseksi?

## Luentoa seuraava tietovisa

[Luentoa seuraava tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Kertaus ja itsenäinen opiskelu

* Lue lisää digitaalisesta maataloudesta [Wikipedian digitaalista maataloutta käsittelevältä sivulta](https://wikipedia.org/wiki/Digital_agriculture). Lue lisää myös tarkkuusviljelystä [Wikipedian tarkkuusviljelyä käsittelevältä sivulta](https://wikipedia.org/wiki/Precision_agriculture).
* Kasvukauden lämpösumman laskenta on monimutkaisempi kuin tässä esitetty yksinkertaistettu laskutapa. Lue lisää monimutkaisemmasta kaavasta ja siitä, miten peruslämpötilaa alhaisempia lämpötiloja käsitellään [kasvukauden lämpösummaa käsittelevältä Wikipedian sivulta](https://wikipedia.org/wiki/Growing_degree-day).
* Ruokaa voi tulevaisuudessa olla niukasti, vaikka käyttäisimme edelleen samoja viljelymenetelmiä. Lue lisää huipputeknisistä viljelymenetelmistä tästä [YouTuben Huipputekniset tulevaisuuden maatilat -videosta](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Tehtävä

[Visualisoi GDD-data Jupyter Notebookin avulla](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->