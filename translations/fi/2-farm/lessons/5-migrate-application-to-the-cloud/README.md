# Siirrä sovelluslogiikkasi pilveen

![Tämän oppitunnin yleiskuva sketchnote-muodossa](../../../../../translated_images/fi/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote-kuvan tekijä: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.


Tämä oppitunti pidettiin osana [IoT for Beginners -projektin 2. osaa – digitaalista maataloutta käsittelevää kokonaisuutta](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) tapahtumassa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ohjaa IoT-laitettasi palvelimettomalla koodilla](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Johdanto

Edellisessä oppitunnissa opit yhdistämään kasvisi maaperän kosteuden seurannan ja releen ohjauksen pilvipohjaiseen IoT-palveluun. Seuraavaksi siirrämme releen ajoitusta ohjaavan palvelinkoodin pilveen. Tässä oppitunnissa opit tekemään tämän palvelimettomien funktioiden avulla.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Mitä palvelimeton tarkoittaa?](#what-is-serverless)
* [Palvelimettoman sovelluksen luominen](#create-a-serverless-application)
* [IoT Hub -tapahtumatriggerin luominen](#create-an-iot-hub-event-trigger)
* [Suorien metodipyyntöjen lähettäminen palvelimettomasta koodista](#send-direct-method-requests-from-serverless-code)
* [Palvelimettoman koodin käyttöönotto pilvessä](#deploy-your-serverless-code-to-the-cloud)

## Mitä palvelimeton tarkoittaa?

Palvelimeton laskenta tarkoittaa pienten koodilohkojen luomista. Ne suoritetaan pilvessä vastauksena erilaisiin tapahtumiin. Kun tapahtuma sattuu, koodisi suoritetaan ja sille välitetään tapahtumaa koskevia tietoja. Tapahtumat voivat liittyä moniin eri asioihin, kuten verkkopyyntöihin, jonoon lisättyihin viesteihin, tietokannan tietojen muutoksiin tai IoT-laitteiden IoT-palveluun lähettämiin viesteihin.

![Tapahtumia lähetetään IoT-palvelusta palvelimettomaan palveluun, jossa useat funktiot käsittelevät niitä samanaikaisesti](../../../../../translated_images/fi/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Jos olet aiemmin käyttänyt tietokannan triggereitä, voit ajatella tämän toimivan samalla tavalla: koodi käynnistyy tapahtumasta, kuten rivin lisäämisestä.

![Kun useita tapahtumia lähetetään samanaikaisesti, palvelimeton palvelu skaalautuu käsittelemään ne kaikki yhtä aikaa](../../../../../translated_images/fi/serverless-scaling.f8c769adf0413fd1.webp)

Koodiasi suoritetaan vain silloin, kun tapahtuma sattuu; muulloin koodisi ei pysy käynnissä. Tapahtuma sattuu, koodisi ladataan ja suoritetaan. Tämän ansiosta palvelimeton ratkaisu skaalautuu hyvin: jos useita tapahtumia sattuu samaan aikaan, pilvipalveluntarjoaja voi suorittaa funktiot samanaikaisesti niin monta kertaa kuin tarvitset kaikilla käytettävissä olevilla palvelimilla. Huonona puolena on, että jos sinun on jaettava tietoja tapahtumien välillä, ne täytyy tallentaa esimerkiksi tietokantaan sen sijaan, että niitä säilytettäisiin muistissa.

Koodisi kirjoitetaan funktiona, joka saa tapahtuman tiedot parametrina. Näiden palvelimettomien funktioiden kirjoittamiseen voi käyttää monia eri ohjelmointikieliä.

> 🎓 Palvelimettomasta ratkaisusta käytetään myös nimitystä Functions as a service (FaaS) koska jokainen tapahtumatriggeri toteutetaan koodissa funktiona.

Nimestään huolimatta palvelimettomassa ratkaisussa käytetään palvelimia. Nimi johtuu siitä, ettei kehittäjänä tarvitse välittää koodin suorittamiseen tarvittavista palvelimista. Sinulle tärkeintä on, että koodi suoritetaan tapahtuman seurauksena. Pilvipalveluntarjoajalla on palvelimeton *suoritusympäristö* joka huolehtii palvelimien, verkkojen, tallennustilan, suorittimen, muistin ja kaiken muun koodin suorittamiseen tarvittavan varaamisesta. Tässä mallissa et maksa palvelusta palvelinkohtaisesti, koska käytössä ei ole omaa palvelinta. Sen sijaan maksat koodisi suoritusajasta ja käytetyn muistin määrästä.

> 💰 Palvelimeton ratkaisu on yksi edullisimmista tavoista suorittaa koodia pilvessä. Tätä kirjoitettaessa eräs pilvipalveluntarjoaja sallii esimerkiksi kaikkien palvelimettomien funktioidesi yhteensä miljoonan suorituskerran kuukaudessa ennen maksujen alkamista. Sen jälkeen se veloittaa$0,20 USD jokaista miljoonaa suorituskertaa kohden. Kun koodisi ei ole käynnissä, et maksa.

IoT-kehittäjälle palvelimeton malli sopii erinomaisesti. Voit kirjoittaa funktion, joka kutsutaan vastauksena minkä tahansa pilvessä ylläpidettyyn IoT-palveluun yhdistetyn IoT-laitteen lähettämiin viesteihin. Koodisi käsittelee kaikki lähetetyt viestit, mutta suoritetaan vain tarvittaessa.

✅ Palaa koodiin, jonka kirjoitit palvelinkoodiksi MQTT-viestien kuuntelua varten. Miten se voisi toimia pilvessä palvelimettomasti? Miten koodia pitäisi mielestäsi muuttaa palvelimettoman laskennan tukemiseksi?

> 💁 Palvelimeton malli on laajenemassa koodin suorittamisen lisäksi muihin pilvipalveluihin. Esimerkiksi pilvessä on saatavilla palvelimettomia tietokantoja, joiden hinnoittelu perustuu tietokantaan tehtyihin pyyntöihin, kuten kyselyihin tai lisäyksiin. Hinta määräytyy yleensä pyynnön käsittelyyn tarvittavan työn mukaan. Esimerkiksi yhden rivin valitseminen perusavaimen perusteella maksaa vähemmän kuin monimutkainen operaatio, joka yhdistää useita tauluja ja palauttaa tuhansia rivejä.

## Palvelimettoman sovelluksen luominen

Microsoftin palvelimetonta laskentaa tarjoavan palvelun nimi on Azure Functions.

![Azure Functions -logo](../../../../../translated_images/fi/azure-functions-logo.1cfc8e3204c9c44a.webp)

Alla olevassa lyhyessä videossa esitellään Azure Functions -palvelua

[![Azure Functions -palvelun esittelyvideo](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Katso video klikkaamalla yllä olevaa kuvaa

✅ Tutustu Azure Functions -palveluun lukemalla sen yleiskatsaus [Microsoft Azure Functions -dokumentaatiossa](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions -funktioiden kirjoittaminen alkaa valitsemallasi kielellä toteutetusta Azure Functions -sovelluksesta. Azure Functions tukee oletusarvoisesti Pythonia, JavaScriptiä, TypeScriptiä, C#, F#, Javaa ja PowerShelliä. Tässä oppitunnissa opit kirjoittamaan Azure Functions -sovelluksen Pythonilla.

> 💁 Azure Functions tukee myös mukautettuja käsittelijöitä, joten voit kirjoittaa funktioita millä tahansa HTTP-pyyntöjä tukevalla kielellä, myös vanhemmilla kielillä, kuten COBOLilla.

Functions-sovellukset koostuvat yhdestä tai useammasta *triggeristä* – tapahtumiin reagoivista funktioista. Yhdessä Functions-sovelluksessa voi olla useita triggereitä, jotka käyttävät yhteistä määritystä. Esimerkiksi Functions-sovelluksen määritystiedostossa voi olla IoT Hubin yhteystiedot, joita kaikki sovelluksen funktiot voivat käyttää tapahtumien kuunteluun.

### Tehtävä – Azure Functions -työkalujen asentaminen

> Tätä kirjoitettaessa Azure Functions -koodityökalut eivät toimi täysin Apple Silicon -laitteissa Python-projekteissa. Tarvitset sen sijaan Intel-pohjaisen Macin, Windows-tietokoneen tai Linux-tietokoneen.

Azure Functions -palvelun hieno ominaisuus on, että funktioita voi suorittaa paikallisesti. Sama pilvessä käytettävä suoritusympäristö voidaan käynnistää tietokoneellasi, jolloin voit kirjoittaa IoT-viesteihin reagoivaa koodia ja suorittaa sitä paikallisesti. Voit jopa virheenkorjata koodia tapahtumien käsittelyn aikana. Kun olet tyytyväinen koodiisi, voit ottaa sen käyttöön pilvessä.

Azure Functions -työkalut ovat saatavilla komentorivityökaluna, jonka nimi on Azure Functions Core Tools.

1. Asenna Azure Functions Core Tools noudattamalla [Azure Functions Core Tools -dokumentaation](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. ohjeita. Asenna VS Codeen Azure Functions -laajennus. Se tukee Azure-funktioiden luomista, virheenkorjausta ja käyttöönottoa. Katso ohjeet [Azure Functions -laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) laajennuksen asentamiseen VS Codeen.

Kun otat Azure Functions -sovelluksesi käyttöön pilvessä, se tarvitsee hieman pilvitallennustilaa esimerkiksi sovellustiedostojen ja lokitiedostojen tallentamiseen. Kun suoritat Functions-sovellusta paikallisesti, sinun on silti muodostettava yhteys pilvitallennustilaan. Varsinaisen pilvitallennustilan sijaan voit kuitenkin käyttää tallennustilan emulaattoria nimeltä [Azurite](https://github.com/Azure/Azurite). Se toimii paikallisesti, mutta käyttäytyy kuten pilvitallennustila.

> 🎓 Azure Functions käyttää Azure-tallennustilana Azure Storage -tiliä. Näille tileille voi tallentaa tiedostoja, blob-objekteja, taulukoiden tietoja tai jonojen tietoja. Voit jakaa yhden tallennustilin useiden sovellusten kesken, esimerkiksi Functions-sovelluksen ja verkkosovelluksen.

1. Azurite on Node.js-sovellus, joten sinun on asennettava Node.js. Lataus- ja asennusohjeet löytyvät [Node.js-verkkosivustolta](https://nodejs.org/). Jos käytät Macia, voit asentaa sen myös [Homebrewlla](https://formulae.brew.sh/formula/node).

1. Asenna Azurite seuraavalla komennolla (`npm` on työkalu, joka asennetaan Node.js:n asennuksen yhteydessä):

    ```sh
    npm install -g azurite
    ```

1. Luo kansio nimeltä `azurite` jota Azurite käyttää tietojen tallentamiseen:

    ```sh
    mkdir azurite
    ```

1. Käynnistä Azurite ja anna sille tämä uusi kansio:

    ```sh
    azurite --location azurite
    ```

    Azurite-tallennustilaemulaattori käynnistyy, ja paikallinen Functions-suoritusympäristö voi muodostaa siihen yhteyden.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Tehtävä – Azure Functions -projektin luominen

Azure Functions CLI -työkalulla voi luoda uuden Functions-sovelluksen.

1. Luo Functions-sovellukselle kansio ja siirry siihen. Anna kansion nimeksi `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Luo Python-virtuaaliympäristö tähän kansioon:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivoi virtuaaliympäristö:

    * Windowsissa:
        * Jos käytät komentokehotetta tai komentokehotetta Windows Terminalin kautta, suorita:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jos käytät PowerShelliä, suorita:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Suorita macOS:ssä tai Linuxissa:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Nämä komennot tulee suorittaa samasta sijainnista, jossa loit virtuaaliympäristön. Sinun ei tarvitse koskaan siirtyä `.venv` kansioon. Suorita aktivointikomento sekä kaikki pakettien asennus- ja koodin suorituskomennot aina kansiosta, jossa loit virtuaaliympäristön.

1. Luo tähän kansioon Functions-sovellus suorittamalla seuraava komento:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Tämä luo nykyiseen kansioon kolme tiedostoa:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Tiedostossa `local.settings.json` on määritys Functions-sovelluksen käyttämälle tallennustilille. Oletusarvoisesti määritys on tyhjä, joten sille on asetettava arvo. Muodosta yhteys paikalliseen Azurite-tallennustilaemulaattoriin asettamalla arvoksi seuraava:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Asenna tarvittavat Pip-paketit requirements-tiedoston avulla:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Tarvittavien Pip-pakettien on oltava tässä tiedostossa, jotta suoritusympäristö voi asentaa oikeat paketit, kun Functions-sovellus otetaan käyttöön pilvessä.

1. Voit testata, toimiiko kaikki oikein, käynnistämällä Functions-suoritusympäristön. Käynnistä se suorittamalla seuraava komento:

    ```sh
    func start
    ```

    Näet suoritusympäristön käynnistyvän ja ilmoittavan, ettei se löytänyt yhtään funktiota, jolla olisi (triggereitä).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Jos saat palomuuria koskevan ilmoituksen, salli käyttö, koska `func` sovelluksen on pystyttävä lukemaan verkosta ja kirjoittamaan siihen.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Voit ohittaa nämä ilmoitukset, jos Functions-sovellus käynnistyy oikein ja näyttää käynnissä olevat funktiot. Kuten kohdassa [tämä Microsoft Docs Q&A:n kysymys](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) mainitaan, ilmoituksen voi ohittaa.

1. Pysäytä Functions-sovellus painamalla `ctrl+c`.

1. Avaa nykyinen kansio VS Codessa joko avaamalla VS Code ja sitten tämä kansio tai suorittamalla seuraava komento:

    ```sh
    code .
    ```

    VS Code tunnistaa Functions-projektisi ja näyttää ilmoituksen:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Ilmoitus](../../../../../translated_images/fi/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Varmista, että Pythonin virtuaaliympäristö on käynnissä VS Coden terminaalissa. Lopeta se ja käynnistä se tarvittaessa uudelleen.

## IoT Hub -tapahtumatriggerin luominen

Functions-sovellus on palvelimettoman koodisi runko. Voit käsitellä IoT Hubin tapahtumia lisäämällä tähän sovellukseen IoT Hub -triggerin. Triggerin on muodostettava yhteys IoT Hubiin lähetettävien viestien virtaan ja reagoitava niihin. Saadakseen tämän viestivirran triggerin on muodostettava yhteys IoT Hubin *Event Hub -yhteensopivaan päätepisteeseen*.

IoT Hub perustuu toiseen Azure-palveluun nimeltä Azure Event Hubs. Event Hubs on palvelu, jonka avulla voit lähettää ja vastaanottaa viestejä. IoT Hub laajentaa tätä lisäämällä IoT-laitteille tarkoitettuja ominaisuuksia. Tapa, jolla muodostat yhteyden IoT Hubiin lukeaksesi sieltä viestejä, on sama kuin Event Hubsia käytettäessä.

✅ Selvitä lisää: Lue Event Hubsin yleiskatsaus [Azure Event Hubs -dokumentaatiosta](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Miten sen perusominaisuudet vertautuvat IoT Hubiin?

Jotta IoT-laite voi muodostaa yhteyden IoT Hubiin, sen on käytettävä salaista avainta, joka varmistaa, että vain sallitut laitteet voivat muodostaa yhteyden. Sama pätee yhteyden muodostamiseen viestien lukemista varten: koodisi tarvitsee yhteysmerkkijonon, joka sisältää salaisen avaimen sekä IoT Hubin tiedot.

> 💁 Oletusarvoinen yhteysmerkkijono sisältää **iothubowner** käyttöoikeudet, jotka antavat sitä käyttävälle koodille täydet oikeudet IoT Hubiin. Ihannetapauksessa yhteys muodostetaan pienimmillä tarvittavilla käyttöoikeuksilla. Tätä käsitellään seuraavassa oppitunnissa.

Kun triggeri on muodostanut yhteyden, funktion sisäinen koodi suoritetaan jokaiselle IoT Hubiin lähetetylle viestille riippumatta siitä, mikä laite sen lähetti. Viesti välitetään triggerille parametrina.

### Tehtävä – hae Event Hub -yhteensopivan päätepisteen yhteysmerkkijono

1. Suorita VS Coden terminaalissa seuraava komento, jotta saat IoT Hubin Event Hub -yhteensopivan päätepisteen yhteysmerkkijonon:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubillesi antamallasi nimellä.

1. Avaa VS Codessa tiedosto `local.settings.json` . Lisää seuraava arvo `Values` osioon:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Korvaa `<connection string>` edellisen vaiheen arvolla. Lisää edellisen rivin perään pilkku, jotta JSON on kelvollista.

### Tehtävä – luo tapahtumatriggeri

Nyt voit luoda tapahtumatriggerin.

1. Suorita VS Coden terminaalissa seuraava komento `soil-moisture-trigger` kansion sisältä:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Tämä luo uuden funktion nimeltä `iot-hub-trigger`. Triggeri muodostaa yhteyden IoT Hubin Event Hub -yhteensopivaan päätepisteeseen, joten voit käyttää tapahtumakeskustriggeriä. Erillistä IoT Hub -triggeriä ei ole.

Tämä luo kansion `soil-moisture-trigger` kansion sisälle nimellä `iot-hub-trigger` , ja se sisältää tämän funktion. Kansiossa on seuraavat tiedostot:

* `__init__.py` - tämä on Python-kooditiedosto, joka sisältää triggerin ja muuttaa kansion Python-moduuliksi Pythonin vakiintuneen tiedostonimikäytännön mukaisesti.

    Tiedosto sisältää seuraavan koodin:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Triggerin ydin on `main` funktio. Tätä funktiota kutsutaan IoT Hubin tapahtumien yhteydessä. Funktiolla on parametri nimeltä `event` , joka sisältää `EventHubEvent`. Aina kun IoT Hubiin lähetetään viesti, tätä funktiota kutsutaan ja viesti välitetään sille `event`-arvona sekä ominaisuuksina, jotka ovat samat kuin edellisessä oppitunnissa näkemäsi huomautukset.

    The core of this function logs the event.

* `function.json` - tämä sisältää triggerin määritykset. Tärkeimmät määritykset ovat osiossa nimeltä `bindings`. Sidonta tarkoittaa Azure Functions -palvelun ja muiden Azure-palveluiden välistä yhteyttä. Tällä funktiolla on syötesidonta tapahtumakeskukseen: se muodostaa yhteyden tapahtumakeskukseen ja vastaanottaa tietoja.

    > 💁 Voit käyttää myös tulossidontoja, joiden avulla funktion tulos lähetetään toiseen palveluun. Voit esimerkiksi lisätä tietokantaan tulossidonnan ja palauttaa funktiosta IoT Hub -tapahtuman, jolloin se lisätään automaattisesti tietokantaan.

    ✅ Selvitä lisää: Lue sidonnoista [Azure Functions -triggereiden ja -sidontojen käsitteitä käsittelevästä dokumentaatiosta](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Osio `bindings` sisältää sidonnan määritykset. Kiinnostavat arvot ovat seuraavat:

  * `"type": "eventHubTrigger"` - tämä kertoo funktiolle, että sen on kuunneltava Event Hubin tapahtumia
  * `"name": "events"` - tämä on Event Hubin tapahtumille käytettävän parametrin nimi. Se vastaa Python-koodin `main` funktion parametrin nimeä.
  * `"direction": "in"` - tämä on syötesidonta, jonka kautta tapahtumakeskuksen tiedot tulevat funktioon
  * `"connection": ""` - tässä määritetään sen asetuksen nimi, josta yhteysmerkkijono luetaan. Paikallisesti suoritettaessa asetus luetaan tiedostosta `local.settings.json` .

    > 💁 Yhteysmerkkijonoa ei voi tallentaa tiedostoon `function.json` , vaan se on luettava asetuksista. Näin vältetään yhteysmerkkijonon tahaton paljastaminen.

1. Johtuen [Azure Functions -mallin virheestä](https://github.com/Azure/azure-functions-templates/issues/1250), kentässä `function.json` on virheellinen arvo `cardinality` . Päivitä tämän kentän arvo: vaihda `many` arvoksi `one`:

    ```json
    "cardinality": "one",
    ```

1. Päivitä arvon `"connection"` arvo tiedostossa `function.json` osoittamaan siihen uuteen arvoon, jonka lisäsit tiedostoon `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Muista – tämän on osoitettava asetukseen, ei sisällettävä varsinaista yhteysmerkkijonoa.

1. Yhteysmerkkijono sisältää arvon `eventHubName` , joten tiedoston `function.json` arvo on tyhjennettävä. Päivitä arvoksi tyhjä merkkijono:

    ```json
    "eventHubName": "",
    ```

### Tehtävä – suorita tapahtumatriggeri

1. Varmista, ettet suorita IoT Hubin tapahtumavalvontaa. Jos se on käynnissä samaan aikaan Functions-sovelluksen kanssa, sovellus ei pysty muodostamaan yhteyttä eikä kuluttamaan tapahtumia.

    > 💁 Useat sovellukset voivat muodostaa yhteyden IoT Hubin päätepisteisiin käyttämällä eri *kuluttajaryhmiä*. Näitä käsitellään myöhemmässä oppitunnissa.

1. Suorita Functions-sovellus suorittamalla seuraava komento VS Coden terminaalissa

    ```sh
    func start
    ```

    Functions-sovellus käynnistyy ja löytää funktion `iot-hub-trigger` . Sen jälkeen se käsittelee kaikki viimeisen vuorokauden aikana IoT Hubiin lähetetyt tapahtumat.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Jokainen funktion kutsu ympäröidään tulosteessa `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` lohkolla, josta näet, kuinka monta viestiä kullakin funktion kutsulla käsiteltiin.

1. Varmista, että IoT-laitteesi on käynnissä. Näet uusia maaperän kosteusarvoja koskevia viestejä Functions-sovelluksessa.

1. Pysäytä ja käynnistä Functions-sovellus uudelleen. Huomaat, ettei se käsittele aiempia viestejä uudelleen, vaan ainoastaan uudet viestit.

> 💁 VS Code tukee myös Functions-sovelluksen virheenjäljitystä. Voit asettaa keskeytyskohtia napsauttamalla koodirivin alussa olevaa reunusta tai siirtämällä kohdistimen koodiriville ja valitsemalla *Suorita –> Vaihda keskeytyskohtaa*, tai painamalla `F9`. Voit käynnistää virheenjäljittimen valitsemalla *Suorita –> Aloita virheenjäljitys*, painamalla `F5`tai valitsemalla *Suorita ja virheenjäljitä* -ruudun ja valitsemalla painikkeen **Aloita virheenjäljitys** . Näin näet käsiteltävien tapahtumien tiedot.

#### Vianmääritys

* Jos saat seuraavan virheen:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Tarkista, että Azurite on käynnissä ja että olet määrittänyt arvon `AzureWebJobsStorage` tiedostossa `local.settings.json` arvoksi `UseDevelopmentStorage=true`.

* Jos saat seuraavan virheen:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Tarkista, että olet määrittänyt arvon `cardinality` tiedostossa `function.json` arvoksi `one`.

* Jos saat seuraavan virheen:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Tarkista, että olet määrittänyt arvon `eventHubName` tiedostossa `function.json` tyhjäksi merkkijonoksi.

## Lähetä suoria metodipyyntöjä palvelimettomasta koodista

Tähän asti Functions-sovelluksesi on kuunnellut IoT Hubin viestejä Event Hub -yhteensopivan päätepisteen kautta. Nyt sinun on lähetettävä komentoja IoT-laitteelle. Tämä tehdään muodostamalla IoT Hubiin toisenlainen yhteys *Registry Managerin kautta*. Registry Managerin avulla voit tarkastella IoT Hubiin rekisteröityjä laitteita ja viestiä niiden kanssa lähettämällä pilvestä laitteeseen -viestejä, suoria metodipyyntöjä tai päivittämällä laitteen kaksosen. Voit myös rekisteröidä, päivittää tai poistaa IoT-laitteita IoT Hubista.

Registry Manageriin yhdistämistä varten tarvitset yhteysmerkkijonon.

### Tehtävä – hae Registry Managerin yhteysmerkkijono

1. Hae yhteysmerkkijono suorittamalla seuraava komento:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubillesi antamallasi nimellä.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Avaa VS Codessa tiedosto `local.settings.json` . Lisää seuraava arvo `Values` osioon:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Korvaa `<connection string>` edellisen vaiheen arvolla. Lisää edellisen rivin perään pilkku, jotta JSON on kelvollista.

### Tehtävä – lähetä laitteelle suora metodipyyntö

1. Registry Managerin SDK on saatavilla Pip-pakettina. Lisää seuraava rivi tiedostoon `requirements.txt` ottaaksesi tämän paketin riippuvuudeksi:

    ```sh
    azure-iot-hub
    ```

1. Varmista, että VS Coden terminaalissa virtuaaliympäristö on aktivoituna, ja asenna Pip-paketit suorittamalla seuraava komento:

    ```sh
    pip install -r requirements.txt
    ```

1. Lisää seuraavat tuonnit tiedostoon `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Tämä tuo käyttöön järjestelmäkirjastoja sekä kirjastoja, joilla käytetään Registry Manageria ja lähetetään suoria metodipyyntöjä.

1. Poista koodi menetelmän `main` sisältä, mutta jätä itse menetelmä paikalleen.

1. Lisää seuraava koodi menetelmään `main` :

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Tämä koodi poimii tapahtuman rungon, joka sisältää IoT-laitteen lähettämän JSON-viestin.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Lisää tämän alle seuraava koodi:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Tämä koodi poimii viestistä maaperän kosteusarvon. Sen jälkeen se tarkistaa kosteusarvon ja luo arvosta riippuen apuluokan metodipyynnölle: joko `relay_on` tai `relay_off` suoran metodin. Metodipyyntö ei tarvitse hyötykuormaa, joten siinä lähetetään tyhjä JSON-asiakirja.

1. Lisää tämän alle seuraava koodi:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Tämä koodi lataa arvot tiedostosta `REGISTRY_MANAGER_CONNECTION_STRING` . `local.settings.json` Tämän tiedoston arvot ovat käytettävissä ympäristömuuttujina, ja ne voidaan lukea funktiolla `os.environ` , joka palauttaa sanakirjan, joka sisältää kaikki ympäristömuuttujat.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Lisää tämän alle seuraava koodi:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Tämä koodi käskee rekisterinhallintaa lähettämään suoran menetelmäpyynnön telemetrian lähettäneelle laitteelle.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Suorita Functions-sovellus ja varmista, että IoT-laitteesi lähettää tietoja. Näet viestien käsittelyn ja suorien menetelmäpyyntöjen lähettämisen. Liikuta maankosteusanturia maahan ja pois maasta nähdäksesi arvojen muuttuvan ja releen kytkeytyvän päälle ja pois päältä.

> 💁 Löydät tämän koodin [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) -kansiosta.

## Ota palvelimettoman sovelluskoodisi käyttöön pilvessä

Koodisi toimii nyt paikallisesti, joten seuraavaksi Functions-sovellus otetaan käyttöön pilvessä.

### Tehtävä – luo pilviresurssit

Functions-sovelluksesi on otettava käyttöön Azuren Functions App -resurssissa, joka sijaitsee IoT Hubia varten luomassasi resurssiryhmässä. Sinun on myös luotava Azureen tallennustili, joka korvaa paikallisesti käyttämäsi jäljitellyn tallennustilin.

1. Luo tallennustili suorittamalla seuraava komento:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Korvaa `<storage_name>` tallennustilisi nimellä. Nimen on oltava maailmanlaajuisesti yksilöllinen, sillä se muodostaa osan tallennustilin käyttämiseen käytettävästä URL-osoitteesta. Nimi voi sisältää vain pieniä kirjaimia ja numeroita, ei muita merkkejä, ja sen pituus saa olla enintään 24 merkkiä. Käytä esimerkiksi nimeä `sms` ja lisää loppuun yksilöllinen tunniste, kuten satunnaisia sanoja tai oma nimesi.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Luo Function App suorittamalla seuraava komento:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Korvaa `<location>` sijainnilla, jota käytit luodessasi resurssiryhmän edellisessä oppitunnissa.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Tehtävä – lataa sovellusasetuksesi

Kun kehitit Functions-sovellustasi, tallensit joitakin asetuksia `local.settings.json` tiedostoon IoT Hubin yhteysmerkkijonoja varten. Nämä on kirjoitettava Azuren Function Appin sovellusasetuksiin, jotta koodisi voi käyttää niitä.

> 🎓 `local.settings.json` tiedosto on tarkoitettu vain paikallisen kehityksen asetuksille, eikä sitä pidä lisätä lähdekoodinhallintaan, kuten GitHubiin. Kun sovellus otetaan käyttöön pilvessä, käytetään sovellusasetuksia. Sovellusasetukset ovat avain/arvopareja, joita ylläpidetään pilvessä ja jotka luetaan ympäristömuuttujista joko koodissasi tai ajonaikaisesti, kun koodi muodostaa yhteyden IoT Hubiin.

1. Määritä Functions Appin sovellusasetuksissa `IOT_HUB_CONNECTION_STRING` asetus suorittamalla seuraava komento:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Korvaa `<functions_app_name>` Functions-sovelluksesi nimellä.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Toista edellinen vaihe, mutta aseta arvoksi `REGISTRY_MANAGER_CONNECTION_STRING` vastaava arvo `local.settings.json` tiedostostasi.

Kun suoritat nämä komennot, ne tulostavat myös luettelon Function Appin kaikista sovellusasetuksista. Voit tarkistaa sen avulla, että arvot on asetettu oikein.

> 💁 Näet, että `AzureWebJobsStorage`-arvolle on jo asetettu arvo. `local.settings.json` tiedostossasi tämän arvoksi oli asetettu paikallisen tallennustilan emulaattoria käyttävä arvo. Kun loit Functions-sovelluksen, annoit tallennustilin parametrina, ja se asetetaan automaattisesti tähän asetukseen.

### Tehtävä – ota Functions-sovelluksesi käyttöön pilvessä

Nyt kun Functions-sovellus on valmis, voit ottaa koodisi käyttöön.

1. Julkaise Functions-sovelluksesi suorittamalla seuraava komento VS Coden päätteessä:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Korvaa `<functions_app_name>` Functions-sovelluksesi nimellä.

Koodi paketoidaan ja lähetetään Functions-sovellukseen, jossa se otetaan käyttöön ja käynnistetään. Konsoliin tulostuu paljon tietoa, ja lopuksi näet vahvistuksen käyttöönotosta sekä luettelon käyttöönotetuista funktioista. Tässä tapauksessa luettelossa on vain käynnistin.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Varmista, että IoT-laitteesi on käynnissä. Muuta kosteustasoa säätämällä maankosteutta tai liikuttamalla anturia maahan ja pois maasta. Näet releen kytkeytyvän päälle ja pois päältä maankosteuden muuttuessa.

---

## 🚀 Haaste

Edellisessä oppitunnissa hallitsit releen ajoitusta lopettamalla MQTT-viestien tilauksen releen ollessa päällä ja vielä hetken sen sammuttamisen jälkeen. Et voi käyttää tätä menetelmää tässä – et voi lopettaa IoT Hub -käynnistimen tilausta.

Pohdi erilaisia tapoja, joilla voisit käsitellä tätä Functions-sovelluksessasi.

## Oppitunnin jälkeinen koe

[Oppitunnin jälkeinen koe](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Kertaus ja itsenäinen opiskelu

* Lue palvelimettomasta tietojenkäsittelystä [Wikipedian palvelimetonta tietojenkäsittelyä käsittelevältä sivulta](https://wikipedia.org/wiki/Serverless_computing)
* Lue palvelimettoman tietojenkäsittelyn käytöstä Azuressa ja tutustu lisäesimerkkeihin [Go serverless for your IoT needs - Azure-blogikirjoituksesta](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Lue lisää Azure Functionsista [Azure Functions -YouTube-kanavalta](https://www.youtube.com/c/AzureFunctions)

## Tehtävä

[Lisää releen manuaalinen ohjaus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->