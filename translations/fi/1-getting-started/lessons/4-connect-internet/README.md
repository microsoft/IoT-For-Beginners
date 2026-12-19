# Yhdistä laitteesi Internetiin

![Tämän oppitunnin yleiskatsaus sketchnote-kuvana](../../../../../translated_images/fi/lesson-4.7344e074ea68fa54.webp)

> Sketchnote-kuvan teki [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti pidettiin osana [Hello IoT -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) osoitteessa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Oppitunti pidettiin kahtena videona: tunnin mittaisena oppituntina ja tunnin mittaisena vastaanottoaikana, jossa syvennyttiin oppitunnin osiin ja vastattiin kysymyksiin.

[![Oppitunti 4: Yhdistä laitteesi Internetiin](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Oppitunti 4: Yhdistä laitteesi Internetiin – vastaanottoaika](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Katso videot klikkaamalla yllä olevia kuvia

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Johdanto

IoT:n **I** tarkoittaa **Internet** – pilviyhteyksiä ja -palveluita, jotka mahdollistavat monia IoT-laitteiden ominaisuuksia: esimerkiksi laitteeseen liitettyjen antureiden mittaustietojen keräämisen ja viestien lähettämisen toimilaitteiden ohjaamiseksi. IoT-laitteet yhdistyvät yleensä yhteen pilvipalvelun IoT-palveluun vakiomuotoista tiedonsiirtoprotokollaa käyttäen. Palvelu puolestaan liittyy IoT-sovelluksesi muihin osiin aina tekoälypalveluista, jotka tekevät tietojesi perusteella älykkäitä päätöksiä, ohjaus- ja raportointiverkkosovelluksiin.

> 🎓 Antureista kerättyä ja pilveen lähetettyä tietoa kutsutaan telemetriaksi.

IoT-laitteet voivat vastaanottaa viestejä pilvestä. Viestit sisältävät usein komentoja eli ohjeita toiminnon suorittamiseen joko laitteen sisällä (esimerkiksi uudelleenkäynnistykseen tai laiteohjelmiston päivittämiseen)tai toimilaitteen avulla (esimerkiksi valon sytyttämiseen).

Tässä oppitunnissa esitellään joitakin tiedonsiirtoprotokollia, joiden avulla IoT-laitteet voivat muodostaa yhteyden pilveen, sekä erilaisia tietoja, joita ne voivat lähettää ja vastaanottaa. Pääset myös kokeilemaan molempia käytännössä: lisäät yövaloon Internet-ohjauksen ja siirrät LED-valon ohjauslogiikan paikallisesti suoritettavaan ”palvelin”-koodiin.

Tällä oppitunnilla käsitellään seuraavia aiheita:

* [Tiedonsiirtoprotokollat](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Komennot](#commands)

## Tiedonsiirtoprotokollat

IoT-laitteet käyttävät Internet-yhteydenpitoon useita suosittuja tiedonsiirtoprotokollia. Suosituimmat perustuvat julkaisu-/ja tilausviestintään jonkinlaisen välittäjän kautta. IoT-laitteet muodostavat yhteyden välittäjään, julkaisevat telemetriatietoja ja tilaavat komentoja. Myös pilvipalvelut muodostavat yhteyden välittäjään, tilaavat kaikki telemetriaviestit ja julkaisevat komentoja joko tietyille laitteille tai laiteryhmille.

![IoT-laitteet muodostavat yhteyden välittäjään, julkaisevat telemetriatietoja ja tilaavat komentoja. Pilvipalvelut muodostavat yhteyden välittäjään, tilaavat kaikki telemetriatiedot ja lähettävät komentoja tietyille laitteille.](../../../../../translated_images/fi/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT on IoT-laitteiden suosituin tiedonsiirtoprotokolla, ja sitä käsitellään tässä oppitunnissa. Muita protokollia ovat AMQP ja HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) on kevyt, avoin vakiomuotoinen viestintäprotokolla, jolla voidaan lähettää viestejä laitteiden välillä. Se suunniteltiin vuonna 1999 öljyputkistojen valvontaan, ja IBM julkaisi sen avoimena standardina 15 vuotta myöhemmin.

MQTT:ssä on yksi välittäjä ja useita asiakkaita. Kaikki asiakkaat muodostavat yhteyden välittäjään, joka reitittää viestit oikeille asiakkaille. Viestit reititetään nimettyjen aiheiden perusteella sen sijaan, että ne lähetettäisiin suoraan yksittäiselle asiakkaalle. Asiakas voi julkaista viestin aiheeseen, ja kaikki kyseisen aiheen tilanneet asiakkaat vastaanottavat viestin.

![IoT-laite julkaisee telemetriatietoja /telemetria-aiheeseen, ja pilvipalvelu tilaa kyseisen aiheen](../../../../../translated_images/fi/mqtt.cbf7f21d9adc3e17.webp)

✅ Selvitä asiaa. Jos sinulla on paljon IoT-laitteita, miten voit varmistaa, että MQTT-välittäjäsi pystyy käsittelemään kaikki viestit?

### Yhdistä IoT-laitteesi MQTT:hen

Yövalon Internet-ohjauksen lisäämisen ensimmäinen vaihe on sen yhdistäminen MQTT-välittäjään.

#### Tehtävä

Yhdistä laitteesi MQTT-välittäjään.

Tässä oppitunnin osassa yhdistät IoT-yövalosi Internetiin, jotta sitä voi ohjata etänä. Myöhemmin tässä oppitunnissa IoT-laitteesi lähettää MQTT:n kautta valon tasoa koskevan telemetriaviestin julkiseen MQTT-välittäjään. Kirjoittamasi palvelinkoodi poimii viestin. Koodi tarkistaa valon tason ja lähettää laitteelle komennon, joka käskee sytyttää tai sammuttaa LED-valon.

Tällaisen järjestelmän käytännön käyttötarkoitus voisi olla tietojen kerääminen useista valoantureista ennen valojen sytyttämistä paikassa, jossa on paljon valoja, kuten stadionilla. Näin valoja ei sytytetä, jos pilvi tai lintu peittää vain yhden anturin mutta muut anturit havaitsevat riittävästi valoa.

✅ Millaisissa muissa tilanteissa useiden antureiden tiedot pitäisi arvioida ennen komentojen lähettämistä?

Sen sijaan, että asentaisit MQTT-välittäjän osana tätä tehtävää, voit käyttää julkista testipalvelinta, jossa toimii [Eclipse Mosquitto](https://www.mosquitto.org), avoimen lähdekoodin MQTT-välittäjä. Tämä testivälittäjä on julkisesti käytettävissä osoitteessa [test.mosquitto.org](https://test.mosquitto.org), eikä sen käyttöön tarvita tiliä. Se on siis erinomainen työkalu MQTT-asiakkaiden ja -palvelimien testaamiseen.

> 💁 Tämä testivälittäjä on julkinen eikä turvallinen. Kuka tahansa voi kuunnella julkaisujasi, joten sitä ei pidä käyttää tietojen kanssa, jotka on pidettävä yksityisinä

![Tehtävän vuokaavio: valon taso luetaan ja tarkistetaan, minkä jälkeen LED-valoa ohjataan](../../../../../translated_images/fi/assignment-1-internet-flow.3256feab5f052fd2.webp)

Yhdistä laitteesi MQTT-välittäjään noudattamalla alla olevia soveltuvia ohjeita:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Yksilevyinen tietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-mqtt.md)

### MQTT:tä tarkemmin

Aiheilla voi olla hierarkia, ja asiakkaat voivat tilata hierarkian eri tasoja yleismerkkien avulla. Voit esimerkiksi lähettää lämpötilan telemetriaviestejä aiheeseen `/telemetry/temperature` ja kosteusviestejä aiheeseen `/telemetry/humidity` ja tilata pilvisovelluksessasi aiheen `/telemetry/*` saadaksesi sekä lämpötilan että kosteuden telemetriaviestit.

Viesteille voidaan määrittää palvelun laatu (QoS), joka määrittää, kuinka varmasti viesti vastaanotetaan.

* Enintään kerran – viesti lähetetään vain kerran, eikä asiakas tai välittäjä tee mitään ylimääräistä toimituksen vahvistamiseksi (lähetä ja unohda).
* Vähintään kerran – lähettäjä yrittää lähettää viestin uudelleen useita kertoja, kunnes vastaanotto vahvistetaan (vahvistettu toimitus).
* Täsmälleen kerran – lähettäjä ja vastaanottaja käyvät kaksivaiheisen kättelyn varmistaakseen, että viestistä vastaanotetaan vain yksi kopio (taattu toimitus).

✅ Missä tilanteissa tarvittaisiin taatun toimituksen viestiä lähetä ja unohda -viestin sijaan?

Vaikka nimessä on Message Queueing (MQTT:n kirjaimet), se ei itse asiassa tue viestijonoja. Tämä tarkoittaa, että jos asiakas katkaisee yhteyden ja muodostaa sen uudelleen, se ei saa yhteyden katkon aikana lähetettyjä viestejä, lukuun ottamatta viestejä, joiden käsittelyn se oli jo aloittanut QoS-menettelyn avulla. Viestille voidaan asettaa säilytyslippu. Jos se on asetettu, MQTT-välittäjä tallentaa viimeisimmän kyseiseen aiheeseen lähetetyn liputetun viestin ja lähettää sen myöhemmin kaikille aiheeseen tilaaville asiakkaille. Näin asiakkaat saavat aina uusimman viestin.

MQTT tukee myös yhteyden ylläpitotoimintoa, joka tarkistaa, onko yhteys yhä aktiivinen pitkien viestitaukojen aikana.

> 🦟 [Eclipse Foundationin Mosquitto](https://mosquitto.org) tarjoaa ilmaisen MQTT-välittäjän, jota voit käyttää itse MQTT:n kokeilemiseen, sekä julkisen MQTT-välittäjän koodisi testaamiseen. Se toimii osoitteessa [test.mosquitto.org](https://test.mosquitto.org).

MQTT-yhteydet voivat olla julkisia ja avoimia tai salattuja ja suojattuja käyttäjätunnuksilla ja salasanoilla tai varmenteilla.

> 💁 MQTT käyttää TCP-/IP:tä, samaa perustana olevaa verkkoprotokollaa kuin HTTP, mutta eri porttia. Voit käyttää MQTT:tä myös WebSocketien kautta yhteydenpitoon selaimessa suoritettavien verkkosovellusten kanssa tai tilanteissa, joissa palomuurit tai muut verkon säännöt estävät tavalliset MQTT-yhteydet.

## Telemetria

Sana telemetria juontuu kreikan kielen juurista, jotka tarkoittavat etäistä mittaamista. Telemetria tarkoittaa tietojen keräämistä antureista ja niiden lähettämistä pilveen.

> 💁 Yksi varhaisimmista telemetrialaitteista keksittiin Ranskassa vuonna 1874. Se lähetti reaaliaikaisia säätietoja ja lumensyvyyksiä Mont Blancilta Pariisiin. Laite käytti fyysisiä johtoja, sillä langatonta tekniikkaa ei ollut vielä saatavilla.

Palataan oppitunnin 1 älytermostaattiesimerkkiin.

![Internet-yhteydellä varustettu termostaatti, jossa käytetään useita huoneantureita](../../../../../translated_images/fi/telemetry.21e5d8b97649d2eb.webp)

Termostaatissa on lämpötila-antureita telemetriatietojen keräämistä varten. Siinä on todennäköisesti yksi sisäänrakennettu lämpötila-anturi, ja se voi muodostaa yhteyden useisiin ulkoisiin lämpötila-antureihin langattoman protokollan, kuten [Bluetooth Low Energyn](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Lähetettävä telemetriatieto voisi olla esimerkiksi seuraavanlaista:

| Nimi | Arvo | Kuvaus |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostaatin sisäänrakennetun lämpötila-anturin mittaama lämpötila |
| `livingroom_temperature` | 19 °C | Etäisen lämpötila-anturin mittaama lämpötila. Anturi on nimetty `livingroom` sen huoneen mukaan, jossa se sijaitsee |
| `bedroom_temperature` | 21 °C | Etäisen lämpötila-anturin mittaama lämpötila. Anturi on nimetty `bedroom` sen huoneen mukaan, jossa se sijaitsee |

Pilvipalvelu voi sitten käyttää näitä telemetriatietoja päättäessään, mitä komentoja lämmityksen ohjaamiseen lähetetään.

### Lähetä telemetriatietoja IoT-laitteestasi

Yövalon Internet-ohjauksen lisäämisen seuraava vaihe on valon tason telemetriatietojen lähettäminen MQTT-välittäjään telemetria-aiheeseen.

#### Tehtävä – lähetä telemetriatietoja IoT-laitteestasi

Lähetä valon tason telemetriatietoja MQTT-välittäjään.

Tiedot lähetetään JSON-muodossa. JSON on lyhenne sanoista JavaScript Object Notation. Se on tekstimuotoinen tiedon koodausstandardi, jossa käytetään avain-/arvo-pareja.

✅ Jos JSON ei ole sinulle ennestään tuttu, voit lukea siitä lisää [JSON.org-dokumentaatiosta](https://www.json.org/).

Lähetä telemetriatietoja laitteestasi MQTT-välittäjään noudattamalla alla olevia soveltuvia ohjeita:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Yksilevyinen tietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-telemetry.md)

### Vastaanota telemetriatietoja MQTT-välittäjältä

Telemetriatietojen lähettämisessä ei ole järkeä, jos toisessa päässä ei ole ketään kuuntelemassa niitä. Valon tason telemetriatietojen käsittelyä varten tarvitaan kuuntelija. Tällainen ”palvelin”-koodi otettaisiin osaksi suurempaa IoT-sovellusta ja otettaisiin käyttöön pilvipalvelussa, mutta tässä suoritat koodin paikallisesti tietokoneellasi (tai Raspberry Pi -laitteellasi, jos ohjelmoit suoraan sillä). Palvelinkoodi on Python-sovellus, joka kuuntelee MQTT:n kautta lähetettäviä valon tason telemetriaviestejä. Myöhemmin tässä oppitunnissa saat sen vastaamaan komentoviestillä, joka käskee sytyttää tai sammuttaa LED-valon.

✅ Selvitä asiaa: mitä MQTT-viesteille tapahtuu, jos kukaan ei kuuntele niitä?

#### Asenna Python ja VS Code

Jos Python ja VS Code eivät ole asennettuina paikallisesti, sinun on asennettava molemmat palvelinkoodin kirjoittamista varten. Jos käytät virtuaalista IoT-laitetta tai työskentelet Raspberry Pi -laitteellasi, voit ohittaa tämän vaiheen, sillä nämä ohjelmat pitäisi olla jo asennettuina ja määritettyinä.

##### Tehtävä – asenna Python ja VS Code

Asenna Python ja VS Code.

1. Asenna Python. Katso ohjeet uusimman Python-version asentamiseen [Pythonin lataussivulta](https://www.python.org/downloads/) .

1. Asenna Visual Studio Code (VS Code). Käytät tätä editoria virtuaalisen laitteen Python-koodin kirjoittamiseen. Katso ohjeet VS Coden asentamiseen [VS Coden dokumentaatiosta](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Voit käyttää näillä oppitunneilla haluamaasi Python-IDE:tä tai editoria, jos sinulla on siihen mieluisa työkalu. Oppituntien ohjeet perustuvat kuitenkin VS Coden käyttöön.

1. Asenna VS Codeen Pylance-laajennus. Se lisää VS Codeen Python-kielen tuen. Katso ohjeet tämän laajennuksen asentamiseen VS Codeen [Pylance-laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Määritä Python-virtuaaliympäristö

Yksi Pythonin tehokkaista ominaisuuksista on mahdollisuus asentaa [pip-paketteja](https://pypi.org) – muiden kirjoittamia ja Internetiin julkaisemia koodipaketteja. Voit asentaa pip-paketin tietokoneellesi yhdellä komennolla ja käyttää sitä sitten koodissasi. Asennat pipillä paketin, jonka avulla voit viestiä MQTT:n kautta.

Oletusarvoisesti paketin asentamisen jälkeen se on käytettävissä kaikkialla tietokoneellasi, mikä voi aiheuttaa ongelmia pakettiversioiden kanssa – esimerkiksi jokin sovellus saattaa riippua paketin versiosta, joka rikkoutuu, kun asennat uuden version toista sovellusta varten. Voit kiertää tämän ongelman käyttämällä [Pythonin virtuaaliympäristöä](https://docs.python.org/3/library/venv.html), joka on käytännössä Python-kopio omassa kansiossaan. Kun asennat pip-paketteja, ne asennetaan vain kyseiseen kansioon.

##### Tehtävä – Pythonin virtuaaliympäristön määrittäminen

Määritä Pythonin virtuaaliympäristö ja asenna MQTT:n pip-paketit.

1. Luo uusi hakemisto ja siirry siihen suorittamalla seuraava komento valitsemassasi sijainnissa päätteessä tai komentorivillä:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Luo sitten seuraavalla komennolla virtuaaliympäristö kansioon `.venv` kansio

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Sinun on kutsuttava nimenomaisesti komentoa `python3` virtuaaliympäristön luomiseksi siltä varalta, että sinulla on Python 2 asennettuna Python 3:n lisäksi (uusinta versiota). Jos Python 2 on asennettuna, komennon `python` käyttäminen käynnistää Python 2:n Python 3:n sijaan

1. Aktivoi virtuaaliympäristö:

    * Windowsissa:
        * Jos käytät komentokehotetta tai Windows Terminalin komentokehotetta, suorita:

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

    > 💁 Nämä komennot on suoritettava samassa sijainnissa, jossa suoritit virtuaaliympäristön luomiskomennon. Sinun ei tarvitse koskaan siirtyä `.venv` kansioon. Suorita aina aktivointikomento sekä pakettien asennus- tai koodin suorituskomennot kansiosta, jossa olit luodessasi virtuaaliympäristön.

1. Kun virtuaaliympäristö on aktivoitu, oletusarvoinen `python` komento käynnistää sen Python-version, jolla virtuaaliympäristö luotiin. Selvitä versio suorittamalla seuraava komento:

    ```sh
    python --version
    ```

    Tuloste näyttää suunnilleen tältä:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Käytä tällä hetkellä tuettua Python-versiota. Paho-MQTT 2 vaatii Python 3.7:n tai uudemman. Jos Python-versiosi on liian vanha, asenna tuettu versio ja luo tämä virtuaaliympäristö uudelleen.

1. Asenna seuraavilla komennoilla pip-paketti nimeltä [Paho-MQTT](https://pypi.org/project/paho-mqtt/), joka on suosittu MQTT-kirjasto.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tämä pip-paketti asennetaan vain virtuaaliympäristöön, eikä se ole käytettävissä sen ulkopuolella.

#### Kirjoita palvelinkoodi

Nyt voit kirjoittaa palvelinkoodin Pythonilla.

##### Tehtävä – palvelinkoodin kirjoittaminen

Kirjoita palvelinkoodi.

1. Luo Python-tiedosto nimeltä `app.py`:

    * Suorita Windowsissa:

        ```cmd
        type nul > app.py
        ```

    * Suorita macOS:ssä tai Linuxissa:

        ```cmd
        touch app.py
        ```

1. Avaa nykyinen kansio VS Codessa:

    ```sh
    code .
    ```

1. Kun VS Code käynnistyy, se aktivoi Pythonin virtuaaliympäristön. Tämä näkyy tilarivillä alhaalla:

    ![VS Code, jossa valittuna oleva virtuaaliympäristö näkyy](../../../../../translated_images/fi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jos VS Coden pääte on jo käynnissä, kun VS Code käynnistyy, virtuaaliympäristöä ei ole siinä aktivoitu. Helpoin tapa on sulkea pääte käyttämällä painiketta **Sulje aktiivinen pääteistunto** :

    ![VS Coden aktiivisen pääteistunnon sulkemispainike](../../../../../translated_images/fi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Käynnistä uusi VS Coden pääte valitsemalla *Pääte –> Uusi pääte tai painamalla `` CTRL+` ``. Uusi pääte lataa virtuaaliympäristön, ja aktivointikutsu näkyy päätteessä. Virtuaaliympäristön nimi (`.venv`) näkyy myös komentokehotteessa:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avaa VS Coden Resurssienhallinnasta tiedosto `app.py` ja lisää siihen seuraava koodi:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Korvaa `<ID>` rivillä 6 yksilöllisellä tunnuksella, jota käytit laitekoodia luodessasi.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Suorita Python-sovellus VS Coden päätteessä seuraavalla komennolla:

    ```sh
    python app.py
    ```

    Sovellus alkaa kuunnella IoT-laitteen viestejä.

1. Varmista, että laitteesi on käynnissä ja lähettää telemetriaviestejä. Muuta fyysisen tai virtuaalisen laitteen havaitsemia valotasoja. Vastaanotetut viestit tulostetaan päätteeseen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight-virtuaaliympäristön app.py-tiedoston on oltava käynnissä, jotta nightlight-server-virtuaaliympäristön app.py-tiedosto voi vastaanottaa lähetettyjä viestejä.

> 💁 Löydät tämän koodin kansiosta [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kuinka usein telemetriaa pitäisi lähettää?

Telemetriassa on tärkeää pohtia, kuinka usein tietoja mitataan ja lähetetään. Vastaus on: se riippuu. Jos mittaat usein, voit reagoida muutoksiin nopeammin, mutta käytät enemmän virtaa ja kaistanleveyttä, tuotat enemmän dataa ja tarvitset sen käsittelyyn enemmän pilviresursseja. Mittauksia on tehtävä riittävän usein, mutta ei liian usein.

Termostaatissa mittaaminen muutaman minuutin välein on luultavasti enemmän kuin tarpeeksi, sillä lämpötilat eivät muutu kovin usein. Jos mittaat vain kerran päivässä, saatat päätyä lämmittämään taloasi yöaikaisen lämpötilan mukaan keskellä aurinkoista päivää. Jos taas mittaat joka sekunti, saat tuhansia tarpeettomasti toistuvia lämpötilamittauksia, jotka kuluttavat käyttäjien Internet-nopeutta ja kaistanleveyttä (ongelma ihmisille, joiden liittymässä on rajallinen tiedonsiirtomäärä), kuluttavat enemmän virtaa – mikä voi olla ongelma akkukäyttöisille laitteille, kuten etäantureille – sekä kasvattavat niitä käsittelevien ja tallentavien palveluntarjoajan pilvipalveluresurssien kustannuksia.

Jos valvot tehtaassa koneen tietoja ja koneen vikaantuminen voisi aiheuttaa katastrofaalisia vahinkoja ja miljoonien dollarien tulonmenetykset, mittaaminen useita kertoja sekunnissa voi olla tarpeen. Kaistanleveyden tuhlaaminen on parempi vaihtoehto kuin sellaisen telemetrian ohittaminen, joka kertoo koneen pysäyttämisen ja korjaamisen tarpeesta ennen sen rikkoutumista.

> 💁 Tässä tilanteessa voit harkita reunalaitteen käyttämistä telemetrian käsittelyyn ensin, jotta riippuvuus Internetistä vähenee.

### Yhteyden katkeaminen

Internet-yhteydet voivat olla epäluotettavia, ja käyttökatkot ovat yleisiä. Miten IoT-laitteen pitäisi toimia tällaisissa tilanteissa – menettääkö se tiedot vai tallentaako ne, kunnes yhteys palautuu? Vastaus on jälleen: se riippuu.

Termostaatin tiedot voi luultavasti hylätä heti, kun uusi lämpötilamittaus on tehty. Lämmitysjärjestelmää ei kiinnosta, että 20 minuuttia sitten lämpötila oli 20,5 °C, jos se on nyt 19 °C. Lämmityksen päälle- tai poiskytkemisen ratkaisee nykyinen lämpötila.

Koneiden tiedot kannattaa ehkä säilyttää, varsinkin jos niitä käytetään kehityssuuntien etsimiseen. Koneoppimismallit voivat havaita poikkeamia tietovirroissa tarkastelemalla määritellyltä ajanjaksolta kerättyjä tietoja (kuten viimeisen tunnin ajalta) ja tunnistamalla poikkeavat tiedot. Tätä käytetään usein ennakoivassa kunnossapidossa: etsitään merkkejä siitä, että jokin saattaa pian rikkoutua, jotta se voidaan korjata tai vaihtaa ennen sitä. Koneen telemetria kannattaa ehkä lähettää kokonaisuudessaan poikkeamien tunnistamista varten. Kun IoT-laite saa yhteyden uudelleen, se lähettää kaikki Internet-katkon aikana keräämänsä telemetriatiedot.

IoT-laitteiden suunnittelijoiden pitäisi myös ottaa huomioon, pystyykö IoT-laitetta käyttämään Internet-katkon tai sijainnista johtuvan signaalinmenetyksen aikana. Älytermostaatin pitäisi pystyä tekemään joitakin rajoitettuja lämmitystä ohjaavia päätöksiä, jos se ei katkon vuoksi pysty lähettämään telemetriaa pilveen.

[![Tämä Ferrari meni käyttökelvottomaksi, kun joku yritti päivittää sen maan alla paikassa, jossa ei ole matkapuhelinverkkoa](../../../../../translated_images/fi/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Jotta MQTT pystyy käsittelemään yhteyden katkeamisen, laite- ja palvelinkoodin on tarvittaessa huolehdittava viestien perillemenosta. Tämä voidaan toteuttaa esimerkiksi edellyttämällä, että jokaiseen lähetettyyn viestiin vastataan lisäviestillä vastausaiheessa. Jos vastausta ei saada, viestit asetetaan manuaalisesti jonoon myöhempää uudelleenlähetystä varten.

## Komennot

Komennot ovat pilvestä laitteelle lähetettäviä viestejä, jotka ohjeistavat sitä tekemään jotakin. Useimmiten tämä tarkoittaa jonkinlaisen tulosteen antamista toimilaitteen kautta, mutta komento voi myös koskea itse laitetta, esimerkiksi sen käynnistämistä uudelleen tai lisätelemetrian keräämistä ja palauttamista komennon vastauksena.

![Internet-yhteydellä varustettu termostaatti vastaanottaa komennon lämmityksen käynnistämiseksi](../../../../../translated_images/fi/commands.d6c06bbbb3a02cce.webp)

Termostaatti voi saada pilvestä komennon kytkeä lämmitys päälle. Jos pilvipalvelu päättää kaikkien antureiden telemetriatietojen perusteella, että lämmityksen pitäisi olla päällä, se lähettää asiaankuuluvan komennon.

### Komentojen lähettäminen MQTT-välittäjälle

Internetin kautta ohjattavan yövalomme seuraava vaihe on saada palvelinkoodi lähettämään IoT-laitteelle komento, joka ohjaa valoa sen havaitsemien valotasojen perusteella.

1. Avaa palvelinkoodi VS Codessa

1. Lisää seuraava rivi määrityksen jälkeen `client_telemetry_topic` määrittääksesi aiheen, johon komennot lähetetään:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Lisää seuraava koodi funktion `handle_telemetry` loppuun:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Tämä lähettää komentoaiheeseen JSON-viestin, jonka arvo on `led_on` asetettu arvoon true tai false sen mukaan, onko valotaso alle 300. Jos valotaso on alle 300, lähetetään true, joka käskee laitetta sytyttämään LED-valon.

1. Suorita koodi kuten aiemmin

1. Muuta fyysisen tai virtuaalisen laitteen havaitsemia valotasoja. Vastaanotetut viestit ja lähetetyt komennot tulostetaan päätteeseen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria ja komennot lähetetään kumpikin yhdellä aiheella. Tämä tarkoittaa, että useiden laitteiden telemetria näkyy samassa telemetria-aiheessa ja useille laitteille lähetetyt komennot samassa komentoaiheessa. Jos haluat lähettää komennon tietylle laitteelle, voit käyttää useita aiheita ja nimetä ne yksilöllisellä laitetunnuksella, esimerkiksi `/commands/device1`, `/commands/device2`. Näin laite voi kuunnella vain juuri sille tarkoitettuja viestejä.

> 💁 Löydät tämän koodin kansiosta [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Käsittele komentoja IoT-laitteessa

Nyt kun palvelin lähettää komentoja, voit lisätä IoT-laitteeseen koodin niiden käsittelemistä ja LED-valon ohjaamista varten.

Kuuntele MQTT-välittäjältä tulevia komentoja alla olevien ohjeiden mukaisesti:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-commands.md)

Kun koodi on kirjoitettu ja käynnissä, kokeile muuttaa valotasoja. Tarkkaile palvelimen ja laitteen tulosteita sekä LED-valoa muuttaessasi valotasoja.

### Yhteyden katkeaminen

Mitä pilvipalvelun pitäisi tehdä, jos sen täytyy lähettää komento offline-tilassa olevalle IoT-laitteelle? Vastaus on jälleen: se riippuu.

Jos uusin komento korvaa aiemman, aiemmat komennot voidaan luultavasti ohittaa. Jos pilvipalvelu lähettää komennon lämmityksen kytkemiseksi päälle ja sen jälkeen komennon lämmityksen sammuttamiseksi, päällekytkentäkomento voidaan ohittaa eikä sitä tarvitse lähettää uudelleen.

Jos komennot on käsiteltävä järjestyksessä, kuten robotin käsivarren nostaminen ja sen jälkeen tarttujan sulkeminen, ne on lähetettävä tässä järjestyksessä yhteyden palauduttua.

✅ Miten laite- tai palvelinkoodi voisi tarvittaessa varmistaa, että komennot lähetetään ja käsitellään aina järjestyksessä MQTT:n kautta?

---

## 🚀 Haaste

Kolmen edellisen oppitunnin haasteena oli luetella mahdollisimman monta kotona, koulussa tai työpaikalla olevaa IoT-laitetta, päätellä, perustuvatko ne mikro-ohjaimiin, yksikorttitietokoneisiin vai niiden yhdistelmään, sekä pohtia, mitä antureita ja toimilaitteita ne käyttävät.

Pohdi näiden laitteiden kohdalla, millaisia viestejä ne saattavat lähettää tai vastaanottaa. Mitä telemetriaa ne lähettävät? Millaisia viestejä tai komentoja ne saattavat vastaanottaa? Ovatko ne mielestäsi turvallisia?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Kertaus ja itsenäinen opiskelu

Lue lisää MQTT:stä [MQTT:n Wikipedia-sivulta](https://wikipedia.org/wiki/MQTT).

Kokeile käynnistää itse MQTT-välittäjä, kuten [Mosquitto](https://www.mosquitto.org) , ja yhdistä siihen IoT-laitteestasi ja palvelinkoodistasi.

> 💁 Vinkki – oletusarvoisesti Mosquitto ei salli anonyymejä yhteyksiä ((eli yhteyksiä ilman käyttäjätunnusta ja salasanaa)), eikä salli yhteyksiä sen tietokoneen ulkopuolelta, jossa se on käynnissä.
> Voit korjata tämän [`mosquitto.conf` määritystiedostolla](https://www.mosquitto.org/man/mosquitto-conf-5.html) seuraavasti:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tehtävä

[Vertaa MQTT:tä muihin viestintäprotokolliin ja erittele niiden yhtäläisyydet ja erot](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->