# Siirrä kasvisi pilveen

![Tämän oppitunnin kuvallinen yleiskatsaus](../../../../../translated_images/fi/lesson-8.3f21f3c11159e6a0.webp)

> Kuvalliset muistiinpanot: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti oli osa sarjaa [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) osoitteessa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Yhdistä laitteesi pilveen Azure IoT Hubin avulla](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Johdanto

Edellisellä oppitunnilla opit yhdistämään kasvisi MQTT-välittäjään ja ohjaamaan relettä paikallisesti suoritettavan palvelinkoodin avulla. Tämä muodostaa ytimen internetiin yhdistetylle automaattiselle kastelujärjestelmälle, jota käytetään niin yksittäisten kotikasvien kuin kaupallisten maatilojenkin kasteluun.

IoT-laite viesti julkisen MQTT-välittäjän kanssa periaatteiden havainnollistamiseksi, mutta tämä ei ole luotettavin tai turvallisin tapa. Tällä oppitunnilla opit pilvestä ja julkisten pilvipalvelujen tarjoamista IoT-ominaisuuksista. Opit myös siirtämään kasvisi julkiselta MQTT-välittäjältä johonkin näistä pilvipalveluista.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Mikä pilvi on?](#what-is-the-cloud)
* [Luo pilvitilaus](#create-a-cloud-subscription)
* [Pilven IoT-palvelut](#cloud-iot-services)
* [Luo IoT-palvelu pilveen](#create-an-iot-service-in-the-cloud)
* [Viestintä IoT Hubin kanssa](#communicate-with-iot-hub)
* [Yhdistä laitteesi IoT-palveluun](#connect-your-device-to-the-iot-service)

## Mikä pilvi on?

Ennen pilvipalveluja yritys, joka halusi tarjota palveluja työntekijöilleen (kuten tietokantoja tai tiedostojen tallennustilaa), tai yleisölle (kuten verkkosivustoja), rakensi ja ylläpiti datakeskuksen. Se saattoi olla pieni huone, jossa oli muutama tietokone, tai rakennus, jossa oli paljon tietokoneita. Yritys hallinnoi kaikkea, muun muassa seuraavia:

* Tietokoneiden hankinta
* Laitteiston ylläpito
* Sähkö ja jäähdytys
* Verkottuminen
* Tietoturva, mukaan lukien rakennuksen ja tietokoneiden ohjelmistojen suojaaminen
* Ohjelmistojen asennus ja päivitykset

Tämä saattoi olla hyvin kallista, vaatia monenlaista osaavaa henkilöstöä ja tehdä muutosten toteuttamisesta hyvin hidasta. Jos esimerkiksi verkkokauppa halusi varautua kiireiseen lomakauteen, sen olisi pitänyt suunnitella kuukausia etukäteen lisälaitteiston hankkimista, määritystä ja asennusta sekä myyntiprosessin suorittamiseen tarvittavan ohjelmiston asentamista. Lomakauden jälkeen, kun myynti taas väheni, yritykselle jäisi tietokoneita, joista se oli maksanut ja jotka seisoisivat käyttämättöminä seuraavaan sesonkiin asti.

✅ Luuletko, että tämä mahdollistaisi yritysten nopean toiminnan? Jos julkkis nähtäisiin yhtäkkiä verkkovaatekaupan vaatteissa ja kauppa nousisi suosioon, pystyisikö se kasvattamaan laskentatehoaan riittävän nopeasti vastatakseen äkilliseen tilaustulvaan?

### Jonkun toisen tietokone

Pilveä kutsutaan usein leikillisesti ”jonkun toisen tietokoneeksi”. Alkuperäinen ajatus oli yksinkertainen: tietokoneiden ostamisen sijaan vuokraat jonkun toisen tietokonetta. Joku toinen eli pilvipalveluntarjoaja hallinnoi valtavia datakeskuksia. Se vastaisi laitteiston hankinnasta ja asennuksesta, sähköstä ja jäähdytyksestä, verkottumisesta, rakennuksen tietoturvasta sekä laitteiston ja ohjelmistojen päivityksistä – kaikesta. Asiakkaana vuokraisit tarvitsemasi tietokoneet, vuokraisit lisää kysynnän kasvaessa ja vähentäisit vuokraamiesi tietokoneiden määrää kysynnän laskiessa. Näitä pilvidatakeskuksia on ympäri maailmaa.

![Microsoftin pilvidatakeskus](../../../../../translated_images/fi/azure-region-existing.73f704604f2aa6cb.webp)
![Microsoftin pilvidatakeskuksen suunniteltu laajennus](../../../../../translated_images/fi/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Nämä datakeskukset voivat olla pinta-alaltaan useita neliökilometrejä. Yllä olevat kuvat otettiin muutama vuosi sitten Microsoftin pilvidatakeskuksessa, ja niissä näkyvät alkuperäinen koko sekä suunniteltu laajennus. Laajennusta varten raivattu alue on yli 5 neliökilometriä.

> 💁 Nämä datakeskukset tarvitsevat niin paljon sähköä, että joillakin niistä on omat voimalaitokset. Kokonsa ja pilvipalveluntarjoajien tekemien suurten investointien ansiosta ne ovat yleensä hyvin ympäristöystävällisiä. Ne ovat tehokkaampia kuin suuri määrä pieniä datakeskuksia, toimivat pääosin uusiutuvalla energialla, ja pilvipalveluntarjoajat tekevät kovasti töitä jätteen vähentämiseksi, vedenkulutuksen pienentämiseksi ja metsien uudelleenistuttamiseksi niiden tilalle, jotka on kaadettu datakeskusten rakentamista varten. Voit lukea lisää yhden pilvipalveluntarjoajan kestävän kehityksen työstä [Azuren kestävän kehityksen sivustolta](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Tee hieman taustatutkimusta: tutustu suuriin pilvipalveluihin, kuten [Microsoftin Azureen](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) ja [Googlen GCP:hen](https://cloud.google.com). Kuinka monta datakeskusta niillä on, ja missä päin maailmaa ne sijaitsevat?

Pilven käyttö pitää yritysten kustannukset kurissa ja antaa niiden keskittyä siihen, mitä ne osaavat parhaiten, kun taas pilvipalvelujen asiantuntemus jää palveluntarjoajan vastuulle. Yritysten ei enää tarvitse vuokrata tai ostaa tilaa datakeskuksesta, maksaa yhteyksistä ja sähköstä eri palveluntarjoajille tai palkata asiantuntijoita. Sen sijaan ne voivat maksaa pilvipalveluntarjoajalle yhden kuukausilaskun, joka kattaa kaiken tarvittavan.

Pilvipalveluntarjoaja voi hyödyntää mittakaavaetuja kustannusten alentamiseksi: se voi ostaa tietokoneita suuria määriä halvemmalla, investoida ylläpitotyötä vähentäviin työkaluihin ja jopa suunnitella ja rakentaa omaa laitteistoaan pilvipalvelujensa parantamiseksi.

### Microsoft Azure

Azure on Microsoftin kehittäjille suunnattu pilvipalvelu, jota käytät näillä oppitunneilla. Alla olevassa videossa esitellään lyhyesti Azure:

[![Yleiskatsaus Azureen -video](../../../../../translated_images/fi/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Luo pilvitilaus

Jotta voit käyttää pilvipalveluja, sinun on rekisteröidyttävä pilvipalveluntarjoajan tilaukseen. Tätä oppituntia varten rekisteröidyt Microsoft Azure -tilaukseen. Jos sinulla on jo Azure-tilaus, voit ohittaa tämän tehtävän. Tässä kuvatut tilaustiedot pitivät paikkansa kirjoitushetkellä, mutta ne saattavat muuttua.

> 💁 Jos käyt oppitunteja koulusi kautta, sinulla saattaa jo olla käytössäsi Azure-tilaus. Tarkista asia opettajaltasi.

Voit rekisteröityä kahdentyyppiseen ilmaiseen Azure-tilaukseen:

* **Azure for Students** - Tämä on yli 18-vuotiaille opiskelijoille tarkoitettu tilaus. Rekisteröitymiseen ei tarvita luottokorttia, ja opiskelijastatus vahvistetaan koulun sähköpostiosoitteella. Rekisteröityessäsi saat US$100 käytettäväksi pilviresursseihin sekä maksuttomia palveluja, kuten IoT-palvelun ilmaisen version. Tilaus on voimassa 12 kuukautta, ja voit uusia sen vuosittain niin kauan kuin olet opiskelija.

* **Azure Free -tilaus** - Tämä tilaus on tarkoitettu kaikille, jotka eivät ole opiskelijoita. Tarvitset tilauksen rekisteröitymiseen luottokortin, mutta kortiltasi ei veloiteta mitään. Sitä käytetään vain sen varmistamiseen, että olet oikea ihminen etkä botti. Saat käyttöösi $200 krediittiä, joita voit käyttää mihin tahansa palveluun ensimmäisten 30 päivän aikana, sekä Azuren palvelujen ilmaisversiot. Kun krediitti on käytetty, kortiltasi ei veloiteta mitään, ellet siirry käytön mukaan laskutettavaan tilaukseen.

> 💁 Microsoft tarjoaa myös alle 18-vuotiaille opiskelijoille tarkoitettua Azure for Students Starter -tilausta, mutta kirjoitushetkellä se ei tue IoT-palveluja.

### Tehtävä – rekisteröidy ilmaiseen pilvitilaukseen

Jos olet vähintään 18-vuotias opiskelija, voit rekisteröityä Azure for Students -tilaukseen. Sinun on vahvistettava opiskelijastatuksesi koulun sähköpostiosoitteella. Voit tehdä tämän kahdella tavalla:

* Rekisteröidy GitHub Student Developer Packiin osoitteessa [education.github.com/pack](https://education.github.com/pack). Saat käyttöösi monenlaisia työkaluja ja etuja, kuten GitHubin ja Microsoft Azuren. Kun olet rekisteröitynyt Developer Packiin, voit ottaa käyttöön Azure for Students -tarjouksen.

* Rekisteröidy suoraan Azure for Students -tilaukseen osoitteessa [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Jos koulusi sähköpostiosoitetta ei tunnisteta, tee [ilmoitus tässä repositoriossa](https://github.com/Microsoft/IoT-For-Beginners/issues) niin selvitämme, voidaanko osoite lisätä Azure for Students -sallittujen listalle.

Jos et ole opiskelija tai sinulla ei ole voimassa olevaa koulun sähköpostiosoitetta, voit rekisteröityä Azure Free -tilaukseen.

* Rekisteröidy Azure Free -tilaukseen osoitteessa [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Pilven IoT-palvelut

Käyttämäsi julkinen MQTT-testivälittäjä on hyvä apuväline opiskeluun, mutta kaupallisessa käytössä sillä on useita haittoja:

* Luotettavuus – palvelu on maksuton eikä sen toimivuutta taata, ja se voidaan sulkea milloin tahansa
* Tietoturva – palvelu on julkinen, joten kuka tahansa voi kuunnella telemetriatietojasi tai lähettää komentoja laitteistosi ohjaamiseksi
* Suorituskyky – palvelu on suunniteltu vain muutamien testiviestien käsittelyyn, eikä se selviäisi suuresta viestimäärästä
* Laitteiden tunnistaminen – ei ole mahdollista tietää, mitkä laitteet ovat yhteydessä

Pilven IoT-palvelut ratkaisevat nämä ongelmat. Niitä ylläpitävät suuret pilvipalveluntarjoajat, jotka investoivat voimakkaasti luotettavuuteen ja ovat valmiina korjaamaan mahdolliset ongelmat. Palveluihin sisältyy tietoturva, joka estää hakkereita lukemasta tietojasi tai lähettämästä luvattomia komentoja. Ne ovat myös tehokkaita ja pystyvät käsittelemään miljoonia viestejä päivittäin. Pilven ansiosta kapasiteettia voidaan kasvattaa tarpeen mukaan.

> 💁 Näistä eduista maksetaan kuukausimaksua, mutta useimmat pilvipalveluntarjoajat tarjoavat IoT-palvelustaan ilmaisen version, jossa viestien päivittäistä määrää tai yhdistettävien laitteiden määrää on rajoitettu. Ilmainen versio riittää yleensä mainiosti siihen, että kehittäjä voi tutustua palveluun. Tällä oppitunnilla käytät ilmaista versiota.

IoT-laitteet yhdistetään pilvipalveluun joko laitteen SDK:n avulla (kirjaston, joka tarjoaa koodia palvelun ominaisuuksien käyttöön), tai suoraan viestintäprotokollalla, kuten MQTT:llä tai HTTP:llä. Laitteen SDK on yleensä helpoin tapa, sillä se hoitaa kaiken puolestasi. Se tietää esimerkiksi, mitä aiheita julkaista tai tilata ja miten tietoturvaa käsitellään.

![Laitteet yhdistetään palveluun laitteen SDK:n avulla. Myös palvelinkoodi yhdistetään palveluun SDK:n kautta](../../../../../translated_images/fi/iot-service-connectivity.7e873847921a5d6f.webp)

Laite viestii tämän palvelun kautta sovelluksesi muiden osien kanssa – samalla tavalla kuin lähetit telemetriatietoja ja vastaanotit komentoja MQTT:n kautta. Tähän käytetään yleensä palvelun SDK:ta tai vastaavaa kirjastoa. Viestit kulkevat laitteeltasi palveluun, josta sovelluksesi muut osat voivat lukea ne, ja viestejä voidaan lähettää takaisin laitteellesi.

![Laitteet, joilla ei ole kelvollista salaista avainta, eivät voi yhdistää IoT-palveluun](../../../../../translated_images/fi/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Palvelut toteuttavat tietoturvan pitämällä kirjaa kaikista laitteista, jotka voivat yhdistää ja lähettää tietoja. Laitteet voidaan joko rekisteröidä palveluun etukäteen tai niille voidaan antaa salaisia avaimia tai varmenteita, joiden avulla ne voivat rekisteröityä palveluun ensimmäisellä yhteydenottokerralla. Tuntemattomat laitteet eivät voi muodostaa yhteyttä. Jos ne yrittävät, palvelu hylkää yhteyden ja sivuuttaa niiden lähettämät viestit.

✅ Tee hieman taustatutkimusta: mitä haittaa on avoimesta IoT-palvelusta, johon mikä tahansa laite tai koodi voi yhdistää? Löydätkö konkreettisia esimerkkejä hakkereista, jotka ovat käyttäneet tätä hyväkseen?

Myös sovelluksesi muut osat voivat yhdistää IoT-palveluun, nähdä kaikki siihen yhdistetyt tai rekisteröidyt laitteet sekä viestiä niiden kanssa suoraan joko ryhmissä tai yksitellen.

> 💁 IoT-palveluissa on myös muita toimintoja, ja pilvipalveluntarjoajilla on muita palveluja ja sovelluksia, jotka voidaan yhdistää niihin. Jos esimerkiksi haluat tallentaa kaikkien laitteiden lähettämät telemetriaviestit tietokantaan, palvelun yhdistäminen tietokantaan ja tietojen virran käynnistäminen onnistuu yleensä muutamalla napsautuksella pilvipalveluntarjoajan määritystyökalussa.

## Luo IoT-palvelu pilveen

Nyt kun sinulla on Azure-tilaus, voit rekisteröityä IoT-palveluun. Microsoftin IoT-palvelun nimi on Azure IoT Hub.

![Azure IoT Hubin logo](../../../../../translated_images/fi/azure-iot-hub-logo.28a19de76d0a1932.webp)

Alla olevassa videossa esitellään lyhyesti Azure IoT Hub:

[![Yleiskatsaus Azure IoT Hubiin -video](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Katso video klikkaamalla yllä olevaa kuvaa

✅ Käytä hetki taustatutkimukseen ja lue IoT Hubin yleiskuvaus [Microsoft IoT Hubin dokumentaatiosta](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Azuren pilvipalveluja voi määrittää verkkopohjaisen portaalin tai komentorivikäyttöliittymän kautta (CLI). Tässä tehtävässä käytät CLI:tä.

### Tehtävä – asenna Azure CLI

Jotta voit käyttää Azure CLI:tä, se on ensin asennettava PC- tai Mac-tietokoneellesi.

1. Asenna CLI noudattamalla ohjeita [Azure CLI:n dokumentaatiossa](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) .

1. Azure CLI tukee useita laajennuksia, jotka lisäävät ominaisuuksia monenlaisten Azure-palvelujen hallintaan. Asenna IoT-laajennus suorittamalla komentorivillä tai päätteessä seuraava komento:

    ```sh
    az extension add --name azure-iot
    ```

1. Kirjaudu Azure-tilaukseesi Azure CLI:ssä suorittamalla komentorivillä tai päätteessä seuraava komento.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Jos sinulla on useita Azure-tilauksia, esimerkiksi koulun tarjoama tilaus ja oma Azure for Students -tilauksesi, sinun on valittava, mitä niistä haluat käyttää. Suorita seuraava komento, jotta näet kaikki tilaukset, joihin sinulla on käyttöoikeus:

    ```sh
    az account list --output table
    ```

    Tulosteessa näet kunkin tilauksen nimen sekä sen `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Valitse käytettävä tilaus seuraavalla komennolla:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Korvaa `<SubscriptionId>` sen tilauksen tunnuksella, jota haluat käyttää. Kun olet suorittanut tämän komennon, suorita tilien luettelointikomento uudelleen. Näet, että `IsDefault` sarake on merkitty arvolla `True` äsken valitsemasi tilauksen kohdalla.

### Tehtävä – luo resurssiryhmä

Azure-palveluita, kuten IoT Hub -instansseja, virtuaalikoneita, tietokantoja tai tekoälypalveluita, kutsutaan **resursseiksi**. Jokaisen resurssin on sijaittava **resurssiryhmässä**, joka on yhden tai useamman resurssin looginen ryhmittely.

> 💁 Resurssiryhmien avulla voit hallita useita palveluita kerralla. Kun olet esimerkiksi suorittanut kaikki tämän projektin oppitunnit, voit poistaa resurssiryhmän, jolloin kaikki sen sisältämät resurssit poistetaan automaattisesti.

1. Ympäri maailmaa on useita Azure-konesaleja, jotka on jaettu alueisiin. Kun luot Azure-resurssin tai resurssiryhmän, sinun on määritettävä, minne se luodaan. Suorita seuraava komento saadaksesi luettelon sijainneista:

    ```sh
    az account list-locations --output table
    ```

    Näet luettelon sijainneista. Luettelo on pitkä.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Merkitse muistiin `Name` sarakkeessa näkyvä arvo sinua lähimpänä olevalta alueelta. Löydät alueet kartalta [Azure-maantiede-sivulta](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Luo seuraavalla komennolla resurssiryhmä nimeltä `soil-moisture-sensor`. Resurssiryhmien nimien on oltava tilauksessasi yksilöllisiä.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Korvaa `<location>` edellisessä vaiheessa valitsemallasi sijainnilla.

### Tehtävä – luo IoT Hub

Voit nyt luoda IoT Hub -resurssin resurssiryhmääsi.

1. Luo IoT Hub -resurssi seuraavalla komennolla:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Korvaa `<hub_name>` keskittimellesi antamallasi nimellä. Nimen on oltava maailmanlaajuisesti yksilöllinen, eli kukaan muu ei saa olla luonut samannimistä IoT Hubia. Nimeä käytetään keskittimeen osoittavassa URL-osoitteessa, joten sen on oltava yksilöllinen. Voit käyttää esimerkiksi nimeä `soil-moisture-sensor-` ja lisätä sen loppuun yksilöllisen tunnisteen, kuten satunnaisia sanoja tai oman nimesi.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub luodaan. Tämä voi kestää noin minuutin.

## Viestintä IoT Hubin kanssa

Edellisessä oppitunnissa käytit MQTT:tä ja lähetit viestejä edestakaisin eri aiheissa, joilla kullakin oli oma käyttötarkoituksensa. Sen sijaan, että viestit lähetettäisiin eri aiheissa, IoT Hubissa on useita määriteltyjä tapoja, joilla laite voi viestiä keskittimen kanssa tai keskitin laitteen kanssa.

> 💁 Kulissien takana IoT Hubin ja laitteen välinen viestintä voi käyttää MQTT:tä, HTTPS:ää tai AMQP:tä.

* Laitteesta pilveen (D2C) -viestit – laitteesta IoT Hubiin lähetettyjä viestejä, kuten telemetriatietoja. Sovelluskoodisi voi sitten lukea ne IoT Hubista.

    > 🎓 Kulissien takana IoT Hub käyttää Azure-palvelua nimeltä [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Kun kirjoitat koodia keskittimeen lähetettyjen viestien lukemiseen, niistä käytetään usein nimitystä tapahtumat.

* Pilvestä laitteeseen (C2D) -viestit – sovelluskoodista IoT Hubin kautta IoT-laitteeseen lähetettyjä viestejä

* Suoran menetelmän pyynnöt – sovelluskoodista IoT Hubin kautta IoT-laitteeseen lähetettyjä viestejä, joilla pyydetään laitetta tekemään jotakin, kuten ohjaamaan toimilaitetta. Nämä viestit edellyttävät vastausta, jotta sovelluskoodisi voi tietää, käsiteltiinkö pyyntö onnistuneesti.

* Laitekaksoset – JSON-asiakirjoja, jotka pidetään synkronoituina laitteen ja IoT Hubin välillä. Niitä käytetään asetusten tai muiden ominaisuuksien tallentamiseen, joko laitteen ilmoittamina tai laitteeseen asetettavina (joita kutsutaan halutuiksi) IoT Hubin toimesta.

IoT Hub voi tallentaa viestejä ja suoran menetelmän pyyntöjä määritettävän ajan (oletusarvon ollessa yksi päivä), joten jos laitteen tai sovelluskoodin yhteys katkeaa, se voi yhteyden palauduttua noutaa myös sen ollessa offline-tilassa lähetetyt viestit. Laitekaksoset säilytetään IoT Hubissa pysyvästi, joten laite voi milloin tahansa muodostaa yhteyden uudelleen ja saada uusimman laitekaksosen.

✅ Tutki aihetta: Lue lisää näistä viestityypeistä IoT Hubin dokumentaation ohjeista [laitteesta pilveen tapahtuvasta viestinnästä](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)ja ohjeista [pilvestä laitteeseen tapahtuvasta viestinnästä](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) .

## Yhdistä laitteesi IoT-palveluun

Kun keskitin on luotu, IoT-laitteesi voi muodostaa siihen yhteyden. Palveluun voivat muodostaa yhteyden vain rekisteröidyt laitteet, joten sinun on ensin rekisteröitävä laitteesi. Rekisteröinnin yhteydessä saat yhteysmerkkijonon, jonka avulla laite voi muodostaa yhteyden. Tämä yhteysmerkkijono on laitekohtainen, ja se sisältää IoT Hubia ja laitetta koskevia tietoja sekä salaisen avaimen, jonka avulla kyseinen laite voi muodostaa yhteyden.

> 🎓 Yhteysmerkkijono on yleisnimitys tekstille, joka sisältää yhteyden muodostamiseen tarvittavat tiedot. Niitä käytetään yhteyden muodostamiseen IoT Hubiin, tietokantoihin ja moniin muihin palveluihin. Ne koostuvat yleensä palvelun tunnisteesta, kuten URL-osoitteesta, ja suojaustiedoista, kuten salaisesta avaimesta. Nämä välitetään SDK:ille, jotta ne voivat muodostaa yhteyden palveluun.

> ⚠️ Yhteysmerkkijonot on pidettävä suojattuina! Tietoturvaa käsitellään tarkemmin myöhemmässä oppitunnissa.

### Tehtävä – rekisteröi IoT-laitteesi

Voit rekisteröidä IoT-laitteesi IoT Hubiin Azure CLI:n avulla.

1. Rekisteröi laite suorittamalla seuraava komento:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` nimellä, jota käytit IoT Hubille.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kun IoT-laitteesi muodostaa yhteyden IoT Hubiin SDK:n avulla, sen on käytettävä yhteysmerkkijonoa, joka sisältää keskittimen URL-osoitteen ja salaisen avaimen. Hae yhteysmerkkijono suorittamalla seuraava komento:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` nimellä, jota käytit IoT Hubille.

1. Tallenna tulosteessa näkyvä yhteysmerkkijono, sillä tarvitset sitä myöhemmin.

### Tehtävä – yhdistä IoT-laitteesi pilveen

Yhdistä IoT-laitteesi pilveen seuraamalla sopivaa ohjetta:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Yksilevytietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-connect-hub.md)

### Tehtävä – seuraa tapahtumia

Et päivitä palvelinkoodiasi vielä. Sen sijaan voit seurata IoT-laitteesi tapahtumia Azure CLI:n avulla.

1. Varmista, että IoT-laitteesi on käynnissä ja lähettää maaperän kosteuden telemetria-arvoja

1. Seuraa IoT Hubiin lähetettyjä viestejä suorittamalla seuraava komento komentokehotteessa tai päätteessä:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` nimellä, jota käytit IoT Hubille.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Komennon `payload` sisältö vastaa IoT-laitteesi lähettämää viestiä.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Näihin viesteihin liitetään automaattisesti useita ominaisuuksia, kuten niiden lähetysaikaleima. Näitä kutsutaan *annotaatioiksi*. Näet kaikki viestin annotaatiot suorittamalla seuraavan komennon:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` nimellä, jota käytit IoT Hubille.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Annotaatioiden aika-arvot ovat muodossa [UNIX-aika](https://wikipedia.org/wiki/Unix_time), joka ilmaisee sekuntien määrän keskiyöstä 1<sup>.</sup> tammikuuta 1970 lähtien.

    Exit the event monitor when you are done.

### Tehtävä – ohjaa IoT-laitettasi

Voit myös kutsua suoria menetelmiä IoT-laitteessasi Azure CLI:n avulla.

1. Kutsu IoT-laitteen menetelmää `relay_on` suorittamalla seuraava komento komentokehotteessa tai päätteessä:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` nimellä, jota käytit IoT Hubille.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Toista edellinen vaihe, mutta aseta `--method-name` arvoksi `relay_off`. Näet releen sammuvan ja IoT-laitteen tulosteessa vastaavan viestin.

---

## 🚀 Haaste

IoT Hubin ilmaisella tasolla voi lähettää 8 000 viestiä päivässä. Kirjoittamasi koodi lähettää telemetriaviestejä 10 sekunnin välein. Kuinka monta viestiä päivässä lähetetään, jos viesti lähetetään 10 sekunnin välein?

Mieti, kuinka usein maaperän kosteusmittauksia pitäisi lähettää. Miten voit muuttaa koodiasi niin, että pysyt ilmaisen tason rajoissa ja tarkistat tilanteen niin usein kuin tarvitaan, mutta et liian usein? Entä jos haluaisit lisätä toisen laitteen?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Kertaus ja itsenäinen opiskelu

IoT Hubin SDK on avoimen lähdekoodin ohjelmisto sekä Arduinolle että Pythonille. GitHubin koodivarastoissa on useita esimerkkejä siitä, miten IoT Hubin eri ominaisuuksia käytetään.

* Jos käytät Wio Terminalia, tutustu [GitHubin Arduino-esimerkkeihin](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Jos käytät Raspberry Pi:tä tai virtuaalilaitetta, tutustu [GitHubin Python-esimerkkeihin](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Tehtävä

[Tutustu pilvipalveluihin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->