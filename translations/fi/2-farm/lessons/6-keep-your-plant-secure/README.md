# Pidä kasvisi turvassa

![Tämän oppitunnin yleiskatsaus sketchnote-kuvana](../../../../../translated_images/fi/lesson-10.829c86b80b9403bb.webp)

> Sketchnote-kuvan tekijä [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi suuremman version.

## Ennakkovisa

[Ennakkovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Johdanto

Viime oppitunneilla olet luonut maaperän seurantaan tarkoitetun IoT-laitteen ja yhdistänyt sen pilveen. Mutta mitä jos kilpailevan viljelijän palveluksessa olevat hakkerit onnistuisivat kaappaamaan IoT-laitteidesi hallinnan? Entä jos he lähettäisivät korkeita maaperän kosteusarvoja, jolloin kasvejasi ei koskaan kasteltaisi, tai käynnistäisivät kastelujärjestelmäsi jatkuvasti, jolloin kasvit kuolisivat liikakasteluun ja vesilaskusi nousisi pieneksi omaisuudeksi?

Tällä oppitunnilla opit suojaamaan IoT-laitteita. Koska tämä on projektin viimeinen oppitunti, opit myös siivoamaan pilviresurssisi, jotta mahdolliset kustannukset pienenevät.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Miksi IoT-laitteet pitää suojata?](#why-do-you-need-to-secure-iot-devices)
* [Salaus](#cryptography)
* [IoT-laitteiden suojaaminen](#secure-your-iot-devices)
* [X.509-varmenteen luominen ja käyttäminen](#generate-and-use-an-x.509-certificates)

> 🗑 Tämä on projektin viimeinen oppitunti, joten älä unohda siivota pilvipalveluitasi tämän oppitunnin ja tehtävän suorittamisen jälkeen. Tarvitset palveluita tehtävän tekemiseen, joten varmista, että teet sen ensin.
>
> Katso tarvittaessa [projektin siivousopas](../../../clean-up.md) ohjeet siivoamiseen.

## Miksi IoT-laitteet pitää suojata?

IoT-tietoturvassa varmistetaan, että vain odotetut laitteet voivat muodostaa yhteyden pilven IoT-palveluun ja lähettää sille telemetriatietoja ja että vain pilvipalvelusi voi lähettää komentoja laitteillesi. IoT-tiedot voivat olla myös henkilökohtaisia, kuten lääketieteellisiä tai intiimejä tietoja, joten koko sovelluksessasi on huomioitava tietoturva, jotta nämä tiedot eivät vuoda.

Jos IoT-sovelluksesi ei ole suojattu, siihen liittyy useita riskejä:

* Väärennetty laite voi lähettää virheellisiä tietoja, jolloin sovellus toimii väärin. Se voi esimerkiksi lähettää jatkuvasti korkeita maaperän kosteusarvoja, jolloin kastelujärjestelmäsi ei käynnisty koskaan ja kasvisi kuolevat veden puutteeseen
* Luvattomat käyttäjät voivat lukea IoT-laitteiden tietoja, myös henkilökohtaisia tai liiketoiminnan kannalta kriittisiä tietoja
* Hakkerit voivat lähettää komentoja ja hallita laitetta tavalla, joka voi vahingoittaa laitetta tai siihen liitettyä laitteistoa
* Yhdistämällä IoT-laitteeseen hakkerit voivat käyttää sitä päästäkseen muihin verkkoihin ja yksityisiin järjestelmiin
* Haitalliset käyttäjät voivat päästä käsiksi henkilötietoihin ja käyttää niitä kiristykseen

Nämä ovat tosielämän tilanteita, joita tapahtuu jatkuvasti. Aiemmilla oppitunneilla esiteltiin joitakin esimerkkejä, mutta tässä on lisää:

* Vuonna 2018 hakkerit käyttivät akvaarion termostaatin avointa Wi-Fi-tukiasemaa päästäkseen kasinon verkkoon ja varastaakseen tietoja. [The Hacker News – Kasino hakkeroitiin internetiin yhdistetyn akvaarion lämpömittarin kautta](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Vuonna 2016 Mirai-bottiverkko käynnisti palvelunestohyökkäyksen internetpalveluntarjoaja Dyniä vastaan ja kaatoi suuren osan internetistä. Bottiverkko käytti haittaohjelmia muodostaakseen yhteyden IoT-laitteisiin, kuten digitaalisiin videotallentimiin ja kameroihin, joissa oli oletuskäyttäjätunnukset ja -salasanat, ja käynnisti niiden avulla hyökkäyksen. [The Guardian – Asiantuntijoiden mukaan internetin toiminnan häirinnyt DDoS-hyökkäys oli historian suurin laatuaan](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toysilla oli tietokanta CloudPets-yhdistelmälelun käyttäjistä julkisesti saatavilla internetissä. [Troy Hunt – Yhdistettyjen CloudPets-nallekarhujen tiedot vuotivat ja niitä käytettiin kiristykseen, lasten ääniviestit paljastuivat](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava merkitsi juoksijoita, joiden ohi juoksit, ja näytti heidän reittinsä, minkä ansiosta tuntemattomat pystyivät käytännössä näkemään, missä asut. [Kim Komndo – Kuntoilusovellus voi johdattaa tuntemattoman suoraan kotiovellesi – muuta tämä asetus](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Tee hieman tutkimusta: etsi lisää esimerkkejä IoT-hakkeroinneista ja IoT-tietojen tietomurroista, erityisesti internetiin yhdistetyistä henkilökohtaisista laitteista, kuten hammasharjoista tai vaaoista. Mieti, millaisia vaikutuksia näillä hyökkäyksillä voisi olla uhreihin tai asiakkaisiin.

> 💁 Tietoturva on valtavan laaja aihe, ja tällä oppitunnilla käsitellään vain joitakin laitteen pilvipalveluun yhdistämisen perusteita. Muita käsittelemättä jääviä aiheita ovat tietojen muutosten valvonta siirron aikana, laitteiden suora hakkerointi ja laitekokoonpanojen muuttaminen. IoT-hakkerointi on niin suuri uhka, että esimerkiksi [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) on kehitetty. Nämä työkalut muistuttavat tietokoneessasi mahdollisesti olevia virustorjunta- ja tietoturvatyökaluja, mutta ne on suunniteltu pienille, vähän virtaa kuluttaville IoT-laitteille.

## Salaus

Kun laite muodostaa yhteyden IoT-palveluun, se tunnistautuu tunnuksen avulla. Ongelma on, että tunnus voidaan kloonata – hakkeri voi perustaa haitallisen laitteen, joka käyttää samaa tunnusta kuin oikea laite mutta lähettää vääriä tietoja.

![Sekä kelvolliset että haitalliset laitteet voivat lähettää telemetriatietoja samalla tunnuksella](../../../../../translated_images/fi/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Ratkaisu on muuntaa lähetettävät tiedot sekavaan muotoon käyttämällä jotakin arvoa, jonka tuntevat vain laite ja pilvipalvelu. Tätä prosessia kutsutaan *salaukseksi*, ja tietojen salaamiseen käytettyä arvoa kutsutaan *salausavaimeksi*.

![Jos salausta käytetään, vain salatut viestit hyväksytään ja muut hylätään](../../../../../translated_images/fi/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Pilvipalvelu voi sitten palauttaa tiedot luettavaan muotoon käyttämällä prosessia, jota kutsutaan *salauksen purkamiseksi*, käyttämällä joko samaa salausavainta tai *purkuavainta*. Jos salattua viestiä ei voida purkaa avaimella, laite on hakkeroitu ja viesti hylätään.

Salaus- ja purkumenetelmää kutsutaan *kryptografiaksi*.

### Varhainen kryptografia

Varhaisimmat kryptografian muodot olivat korvaussalauksia, jotka ovat peräisin 3 500 vuoden takaa. Korvaussalauksessa yksi kirjain korvataan toisella. Esimerkiksi [Caesarin salauksessa](https://wikipedia.org/wiki/Caesar_cipher) aakkosia siirretään määrätty määrä kirjaimia niin, että vain salatun viestin lähettäjä ja aiottu vastaanottaja tietävät siirron määrän.

Vigenèren [salauksessa](https://wikipedia.org/wiki/Vigenère_cipher) tätä menetelmää kehitettiin edelleen käyttämällä tekstin salaamiseen sanoja, jolloin alkuperäisen tekstin kutakin kirjainta siirrettiin eri määrä sen sijaan, että kaikkia kirjaimia olisi siirretty aina saman verran.

Kryptografiaa käytettiin monenlaisiin tarkoituksiin, kuten savenvalajan lasitereseptin suojaamiseen muinaisessa Mesopotamiassa, salaisen rakkauskirjeen kirjoittamiseen Intiassa tai muinaisen Egyptin taikaloitsujen pitämiseen salassa.

### Nykyaikainen kryptografia

Nykyaikainen kryptografia on huomattavasti kehittyneempää, joten sen murtaminen on vaikeampaa kuin varhaisten menetelmien. Nykyaikaisessa kryptografiassa tietojen salaamiseen käytetään monimutkaista matematiikkaa ja niin valtavaa määrää mahdollisia avaimia, ettei kaikkien vaihtoehtojen kokeileminen ole mahdollista.

Kryptografiaa käytetään monin eri tavoin suojattuun viestintään. Jos luet tätä sivua GitHubissa, saatat huomata, että verkkosivuston osoite alkaa *HTTPS*, -merkkijonolla, mikä tarkoittaa, että selaimesi ja GitHubin verkkopalvelimien välinen viestintä on salattu. Jos joku pystyisi lukemaan selaimesi ja GitHubin välillä kulkevaa internetliikennettä, hän ei voisi lukea tietoja, koska ne on salattu. Tietokoneesi saattaa jopa salata kaikki kiintolevyn tiedot, joten jos joku varastaa sen, hän ei voi lukea tietojasi ilman salasanaasi.

> 🎓 HTTPS on lyhenne sanoista HyperText Transfer Protocol **Secure**

Valitettavasti kaikki ei ole suojattua. Joissakin laitteissa ei ole lainkaan suojausta, toiset on suojattu helposti murrettavilla avaimilla, ja joskus kaikissa saman tyyppisissä laitteissa käytetään samaa avainta. On kerrottu erittäin henkilökohtaisista IoT-laitteista, joissa kaikissa on sama salasana Wi-Fi- tai Bluetooth-yhteyden muodostamiseen. Jos voit muodostaa yhteyden omaan laitteeseesi, voit muodostaa yhteyden myös jonkun toisen laitteeseen. Yhteyden muodostettuasi voisit päästä käsiksi hyvin yksityisiin tietoihin tai hallita toisen henkilön laitetta.

> 💁 Nykyaikaisen kryptografian monimutkaisuudesta ja väitteistä, joiden mukaan salauksen murtaminen voi kestää miljardeja vuosia, huolimatta kvanttilaskennan yleistyminen on luonut mahdollisuuden murtaa kaikki tunnetut salaukset hyvin lyhyessä ajassa!

### Symmetriset ja asymmetriset avaimet

Salausta on kahta tyyppiä: symmetristä ja asymmetristä.

**Symmetrinen** salaus käyttää samaa avainta tietojen salaamiseen ja salauksen purkamiseen. Sekä lähettäjän että vastaanottajan on tunnettava sama avain. Tämä on vähiten turvallinen salaustyyppi, sillä avain on jaettava jollakin tavalla. Ennen salatun viestin lähettämistä vastaanottajalle lähettäjän on ehkä ensin lähetettävä avain vastaanottajalle.

![Symmetrisessä avainsalauksessa viestin salaamiseen ja salauksen purkamiseen käytetään samaa avainta](../../../../../translated_images/fi/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Jos avain varastetaan siirron aikana tai lähettäjä tai vastaanottaja hakkeroidaan ja avain löydetään, salaus voidaan murtaa.

![Symmetrinen avainsalaus on turvallinen vain, jos hakkeri ei saa avainta – muuten hän voi siepata viestin ja purkaa sen salauksen](../../../../../translated_images/fi/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrinen** salaus käyttää kahta avainta – salausavainta ja salauksen purkuavainta, joita kutsutaan julkisen ja/yksityisen avaimen pariksi. Julkista avainta käytetään viestin salaamiseen, mutta sillä ei voi purkaa sen salausta. Yksityistä avainta käytetään viestin salauksen purkamiseen, mutta sillä ei voi salata viestiä.

![Asymmetrisessä salauksessa salaamiseen ja salauksen purkamiseen käytetään eri avaimia. Salausavain lähetetään kaikille viestin lähettäjille, jotta he voivat salata viestin ennen sen lähettämistä avainten omistavalle vastaanottajalle](../../../../../translated_images/fi/send-message-asymmetric.7abe327c62615b8c.webp)

Vastaanottaja jakaa julkisen avaimensa, ja lähettäjä käyttää sitä viestin salaamiseen. Kun viesti on lähetetty, vastaanottaja purkaa sen salauksen yksityisellä avaimellaan. Asymmetrinen salaus on turvallisempi, sillä vastaanottaja pitää yksityisen avaimen salassa eikä koskaan jaa sitä. Julkinen avain voi olla kenen tahansa saatavilla, koska sitä voidaan käyttää vain viestien salaamiseen.

Symmetrinen salaus on nopeampaa kuin asymmetrinen salaus, mutta asymmetrinen salaus on turvallisempaa. Joissakin järjestelmissä käytetään molempia: asymmetrisellä salauksella salataan ja jaetaan symmetrinen avain, minkä jälkeen symmetristä avainta käytetään kaikkien tietojen salaamiseen. Näin symmetrisen avaimen jakaminen lähettäjän ja vastaanottajan välillä on turvallisempaa ja tietojen salaaminen ja salauksen purkaminen nopeampaa.

## IoT-laitteiden suojaaminen

IoT-laitteet voidaan suojata symmetrisellä tai asymmetrisellä salauksella. Symmetrinen salaus on helpompi toteuttaa, mutta vähemmän turvallinen.

### Symmetriset avaimet

Kun määritit IoT-laitteesi toimimaan IoT Hubin kanssa, käytit yhteysmerkkijonoa. Esimerkki yhteysmerkkijonosta:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Tämä yhteysmerkkijono koostuu kolmesta puolipisteillä erotetusta osasta. Jokaisessa osassa on avain ja arvo:

| Avain | Arvo | Kuvaus |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hubin URL-osoite |
| DeviceId | `soil-moisture-sensor` | Laitteen yksilöllinen tunnus |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Laitteen ja IoT Hubin tuntema symmetrinen avain |

Tämän yhteysmerkkijonon viimeinen osa, `SharedAccessKey`, on sekä laitteen että IoT Hubin tuntema symmetrinen avain. Tätä avainta ei koskaan lähetetä laitteesta pilveen eikä pilvestä laitteeseen. Sen sijaan sitä käytetään lähetettävien tai vastaanotettavien tietojen salaamiseen.

✅ Tee kokeilu. Mitä arvelet tapahtuvan, jos muutat yhteysmerkkijonon `SharedAccessKey` osaa, kun yhdistät IoT-laitteesi? Kokeile.

Kun laite yrittää muodostaa yhteyden ensimmäisen kerran, se lähettää jaetun käyttöoikeuden allekirjoituksen (SAS) tunnuksen, joka sisältää IoT Hubin URL-osoitteen, aikaleiman, joka kertoo, milloin käyttöoikeusallekirjoituksen voimassaolo päättyy (yleensä yhden päivän kuluttua nykyhetkestä), sekä allekirjoituksen. Allekirjoitus muodostuu URL-osoitteesta ja vanhenemisajasta, jotka on salattu yhteysmerkkijonon jaetulla käyttöavaimella.

IoT Hub purkaa tämän allekirjoituksen salauksen jaetulla käyttöavaimella. Jos purettu arvo vastaa URL-osoitetta ja vanhenemisaikaa, laite saa muodostaa yhteyden. Hub varmistaa myös, ettei nykyinen aika ole vanhenemisajan jälkeen. Näin estetään haitallista laitetta kaappaamasta oikean laitteen SAS-tunnusta ja käyttämästä sitä.

Tämä on näppärä tapa varmistaa, että lähettäjä on oikea laite. Kun palvelimelle lähetetään tunnettuja tietoja sekä purettuna että salattuna, palvelin voi varmistaa laitteen tarkistamalla, että salattujen tietojen salauksen purkamisen tulos vastaa lähetettyä purettua versiota. Jos ne vastaavat toisiaan, sekä lähettäjällä että vastaanottajalla on sama symmetrinen salausavain.

> 💁 Vanhenemisajan vuoksi IoT-laitteesi on tunnettava tarkka aika, joka haetaan yleensä [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) -palvelimelta. Jos aika ei ole tarkka, yhteys epäonnistuu.

Yhteyden muodostamisen jälkeen kaikki laitteesta IoT Hubiin tai IoT Hubista laitteeseen lähetettävät tiedot salataan jaetulla käyttöavaimella.

✅ Mitä arvelet tapahtuvan, jos useat laitteet käyttävät samaa yhteysmerkkijonoa?

> 💁 Tämän avaimen tallentaminen koodiin on huono tietoturvakäytäntö. Jos hakkeri saa lähdekoodisi, hän saa myös avaimesi. Koodin julkaiseminen on myös hankalampaa, sillä jokaiselle laitteelle pitäisi kääntää koodi uudelleen päivitettyä avainta käyttäen. Parempi ratkaisu on ladata avain laitteiston tietoturvamoduulista – IoT-laitteessa olevasta sirusta, joka tallentaa salattuja arvoja, joita koodi voi lukea.
>
> IoT:n opiskelussa avain on usein helpompi laittaa koodiin, kuten teit aiemmalla oppitunnilla, mutta sinun on varmistettava, ettei tätä avainta lisätä julkiseen lähdekoodivarastoon.

Laitteilla on kaksi avainta ja kaksi niitä vastaavaa yhteysmerkkijonoa. Näin voit kierrättää avaimia eli vaihtaa avaimesta toiseen, jos ensimmäinen vaarantuu, ja luoda ensimmäisen avaimen uudelleen.

### X.509-varmenteet

Kun käytät epäsymmetristä salausta julkisen/yksityisen avaimen parin kanssa, sinun on annettava julkinen avaimesi kaikille, jotka haluavat lähettää sinulle tietoja. Ongelmana on, miten vastaanottaja voi olla varma siitä, että saamasi avain on todella sinun julkinen avaimesi eikä jonkun muun, joka tekeytyy sinuksi? Avaimen antamisen sijaan voit antaa julkisen avaimesi varmenteen sisällä. Luotettu kolmas osapuoli on vahvistanut varmenteen, jota kutsutaan X.509-varmenteeksi.

X.509-varmenteet ovat digitaalisia asiakirjoja, jotka sisältävät julkisen/yksityisen avainparin julkisen avaimen osan. Niitä myöntää yleensä jokin useista luotetuista organisaatioista, joita kutsutaan [varmenteiden myöntäjiksi](https://wikipedia.org/wiki/Certificate_authority) (CA:iksi), ja CA allekirjoittaa ne digitaalisesti osoittaakseen, että avain on kelvollinen ja peräisin sinulta. Luotat varmenteeseen ja siihen, että julkinen avain kuuluu sille, jonka varmenne ilmoittaa sen omistajaksi, koska luotat CA:han – samalla tavoin kuin luottaisit passiin tai ajokorttiin, koska luotat sen myöntäneeseen maahan. Varmenteet maksavat, joten voit myös allekirjoittaa varmenteen itse eli luoda itse allekirjoittamasi varmenteen testaustarkoituksiin.

> 💁 Itse allekirjoitettua varmennetta ei pidä koskaan käyttää tuotantoversiossa.

Varmenteissa on useita kenttiä, kuten julkisen avaimen omistaja, varmenteen myöntäneen CA:n tiedot, varmenteen voimassaoloaika ja itse julkinen avain. Ennen varmenteen käyttöä se kannattaa tarkistaa varmistamalla, että alkuperäinen CA on allekirjoittanut sen.

✅ Voit lukea täydellisen luettelon varmenteen kentistä [Microsoftin X.509-julkisen avaimen varmenteita käsittelevä opas](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

X.509-varmenteita käytettäessä sekä lähettäjällä että vastaanottajalla on omat julkiset ja yksityiset avaimensa sekä X.509-varmenteet, jotka sisältävät julkisen avaimen. Osapuolet vaihtavat X.509-varmenteita jollakin tavalla ja käyttävät toistensa julkisia avaimia lähettämiensä tietojen salaamiseen sekä omaa yksityistä avaintaan vastaanottamiensa tietojen purkamiseen.

![Julkisen avaimen jakamisen sijaan voit jakaa varmenteen. Varmenteen käyttäjä voi tarkistaa varmenteen allekirjoittaneelta varmenteen myöntäjältä, että varmenne on peräisin sinulta.](../../../../../translated_images/fi/send-message-certificate.9cc576ac1e46b76e.webp)

X.509-varmenteiden yksi merkittävä etu on se, että niitä voidaan jakaa laitteiden kesken. Voit luoda yhden varmenteen, ladata sen IoT Hubiin ja käyttää sitä kaikissa laitteissasi. Kunkin laitteen tarvitsee sitten tietää vain yksityinen avain, jolla se purkaa IoT Hubilta vastaanottamansa viestit.

Microsoft julkaisee varmenteen, jota laitteesi käyttää IoT Hubiin lähettämiensä viestien salaamiseen. Se on sama varmenne, jota monet Azure-palvelut käyttävät, ja se on joskus sisällytetty SDK:ihin.

> 💁 Muista, että julkinen avain on nimensä mukaisesti julkinen. Azuren julkista avainta voi käyttää vain Azureen lähetettävien tietojen salaamiseen, ei niiden purkamiseen, joten sitä voidaan jakaa kaikkialla, myös lähdekoodissa. Voit esimerkiksi nähdä sen [Azure IoT C SDK:n lähdekoodissa](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509-varmenteisiin liittyy paljon ammattisanastoa. Joidenkin vastaan tulevien termien määritelmät löytyvät oppaasta [X.509-varmenteiden ammattisanastoa selkokielellä](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Luo ja käytä X.509-varmennetta

X.509-varmenteen luomisen vaiheet ovat seuraavat:

1. Luo julkisen/yksityisen avaimen pari. Yksi yleisimmin käytetyistä algoritmeista julkisen/yksityisen avaimen parin luomiseen on nimeltään [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Lähetä julkinen avain ja siihen liittyvät tiedot allekirjoitettavaksi joko CA:lle tai allekirjoita se itse

Azure CLI sisältää komennot uuden laiteidentiteetin luomiseen IoT Hubissa sekä julkisen/yksityisen avainparin automaattiseen luomiseen ja itse allekirjoitetun varmenteen luomiseen.

> 💁 Jos haluat nähdä vaiheet yksityiskohtaisesti Azure CLI:n käytön sijaan, löydät ne oppaasta [Itse allekirjoitettujen varmenteiden luominen OpenSSL:llä Microsoftin IoT Hub -dokumentaatiossa](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tehtävä – luo laiteidentiteetti X.509-varmenteen avulla

1. Rekisteröi uusi laiteidentiteetti suorittamalla seuraava komento. Komento luo avaimet ja varmenteet automaattisesti:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` arvolla, jota käytit IoT Hubisi nimenä.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tehtävä – käytä X.509-varmennetta laitteesi koodissa

Seuraa sopivaa opasta ja yhdistä IoT-laitteesi pilveen X.509-varmenteen avulla:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-x509.md)

---

## 🚀 Haaste

Azure-palveluita, kuten resurssiryhmiä ja IoT Hubeja, voi luoda, hallita ja poistaa monella tavalla. Yksi tapa on käyttää palvelua [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – verkkopohjaista käyttöliittymää, jonka graafisilla työkaluilla voit hallita Azure-palveluitasi.

Siirry osoitteeseen [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ja tutustu portaaliin. Kokeile, pystytkö luomaan IoT Hubin portaalissa ja poistamaan sen sitten.

**Vihje** – kun luot palveluita portaalissa, sinun ei tarvitse luoda resurssiryhmää etukäteen, vaan voit luoda sen palvelua luodessasi. Muista poistaa se, kun olet valmis.!

Azure Portalia koskevaa dokumentaatiota, oppaita ja ohjeita löytyy runsaasti [Azure Portalin dokumentaatiosta](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Kertaus ja itsenäinen opiskelu

* Lue kryptografian historiasta sivulta [Kryptografian historia Wikipediassa](https://wikipedia.org/wiki/History_of_cryptography).
* Lue X.509-varmenteista sivulta [X.509 Wikipediassa](https://wikipedia.org/wiki/X.509).

## Tehtävä

[Rakenna uusi IoT-laite](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->