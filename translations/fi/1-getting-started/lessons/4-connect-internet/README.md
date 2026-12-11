# Yhdistä laitteesi Internetiin

![Tämän oppitunnin kuvallinen yhteenveto](../../../../../translated_images/fi/lesson-4.7344e074ea68fa54.webp)

> Kuvallisen muistiinpanon teki [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tämä oppitunti pidettiin osana [Hello IoT -sarjaa](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) — [Microsoft Reactorin](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Oppitunti koostui kahdesta videosta: tunnin mittaisesta oppitunnista ja tunnin mittaisesta vastaanottoajasta, jossa perehdyttiin oppitunnin aiheisiin tarkemmin ja vastattiin kysymyksiin.

[![Oppitunti 4: Yhdistä laitteesi Internetiin](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Oppitunti 4: Yhdistä laitteesi Internetiin – vastaanottoaika](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Katso videot klikkaamalla yllä olevia kuvia

## Ennakkotietovisa

[Ennakkotietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Johdanto

IoT:n **I** tarkoittaa sanaa **Internet** – pilviyhteyttä ja -palveluita, jotka mahdollistavat monet IoT-laitteiden ominaisuudet: ne keräävät mittaustietoja laitteeseen liitetyistä antureista ja lähettävät viestejä toimilaitteiden ohjaamiseksi. IoT-laitteet muodostavat yleensä yhteyden yhteen pilvipalveluun tavallisen tietoliikenneprotokollan avulla. Palvelu puolestaan on yhteydessä IoT-sovelluksen muihin osiin, kuten tekoälypalveluihin, jotka tekevät datan perusteella älykkäitä päätöksiä, ja verkkosovelluksiin ohjausta tai raportointia varten.

> 🎓 Antureista kerättyä ja pilveen lähetettyä dataa kutsutaan telemetriaksi.

IoT-laitteet voivat vastaanottaa viestejä pilvestä. Viestit sisältävät usein komentoja eli toimintaohjeita, jotka suoritetaan joko laitteen sisällä (esimerkiksi uudelleenkäynnistys tai laiteohjelmiston päivitys)tai toimilaitteen avulla (esimerkiksi valon sytyttäminen).

Tässä oppitunnissa esitellään joitakin tietoliikenneprotokollia, joita IoT-laitteet voivat käyttää yhteyden muodostamiseen pilveen, sekä datatyyppejä, joita ne voivat lähettää tai vastaanottaa. Pääset myös kokeilemaan niitä käytännössä: lisäät yövaloon Internet-ohjauksen ja siirrät LEDin ohjauslogiikan paikallisesti suoritettavaan palvelinkoodiin.

Tässä oppitunnissa käsitellään seuraavia aiheita:

* [Tietoliikenneprotokollat](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Komennot](#commands)

## Tietoliikenneprotokollat

IoT-laitteet käyttävät Internetin kanssa viestimiseen useita suosittuja tietoliikenneprotokollia. Suosituimmat perustuvat julkaisu/tilausviestintään jonkinlaisen välittäjän kautta. IoT-laitteet muodostavat yhteyden välittäjään, julkaisevat telemetriatietoja ja tilaavat komentoja. Pilvipalvelut muodostavat myös yhteyden välittäjään, tilaavat kaikki telemetriaviestit ja julkaisevat komentoja joko tietyille laitteille tai laiteryhmille.

![IoT-laitteet muodostavat yhteyden välittäjään, julkaisevat telemetriatietoja ja tilaavat komentoja. Pilvipalvelut muodostavat yhteyden välittäjään, tilaavat kaikki telemetriatiedot ja lähettävät komentoja tietyille laitteille.](../../../../../translated_images/fi/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT on IoT-laitteiden suosituin tietoliikenneprotokolla, ja sitä käsitellään tässä oppitunnissa. Muita protokollia ovat AMQP ja HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) on kevyt, avoin viestintäprotokolla, jolla voidaan lähettää viestejä laitteiden välillä. Se suunniteltiin vuonna 1999 öljyputkien valvontaan, ja IBM julkaisi sen avoimena standardina 15 vuotta myöhemmin.

MQTT:ssä on yksi välittäjä ja useita asiakkaita. Kaikki asiakkaat muodostavat yhteyden välittäjään, joka reitittää viestit oikeille asiakkaille. Viestit reititetään nimettyjen aiheiden avulla sen sijaan, että ne lähetettäisiin suoraan yksittäiselle asiakkaalle. Asiakas voi julkaista viestin aiheeseen, ja kaikki kyseisen aiheen tilanneet asiakkaat vastaanottavat viestin.

![IoT-laite julkaisee telemetriatietoja aiheeseen /telemetry ja pilvipalvelu tilaa kyseisen aiheen](../../../../../translated_images/fi/mqtt.cbf7f21d9adc3e17.webp)

✅ Selvitä asiaa: Jos IoT-laitteita on paljon, miten voit varmistaa, että MQTT-välittäjäsi pystyy käsittelemään kaikki viestit?

### Yhdistä IoT-laitteesi MQTT:hen

Yövalon Internet-ohjauksen lisääminen alkaa sen yhdistämisestä MQTT-välittäjään.

#### Tehtävä

Yhdistä laitteesi MQTT-välittäjään.

Tässä oppitunnin osassa yhdistät IoT-yövalosi Internetiin, jotta sitä voidaan ohjata etänä. Myöhemmin oppitunnissa IoT-laitteesi lähettää MQTT:n kautta valon määrää koskevan telemetriaviestin julkiseen MQTT-välittäjään. Kirjoittamasi palvelinkoodi vastaanottaa viestin, tarkistaa valon määrän ja lähettää laitteelle komentoviestin, joka käskee sytyttää tai sammuttaa LEDin.

Tällaista järjestelyä voitaisiin käyttää esimerkiksi keräämään tietoja useista valoantureista ennen valojen sytyttämistä paikassa, jossa on paljon valoja, kuten stadionilla. Näin valoja ei sytytettäisi, jos pilvi tai lintu peittäisi vain yhden anturin mutta muut anturit havaitsisivat riittävästi valoa.

✅ Millaisissa muissa tilanteissa useiden antureiden tietoja pitäisi arvioida ennen komentojen lähettämistä?

Tässä tehtävässä sinun ei tarvitse selvittää MQTT-välittäjän käyttöönoton monimutkaisuuksia, vaan voit käyttää julkista testipalvelinta, jossa toimii [Eclipse Mosquitto](https://www.mosquitto.org), avoimen lähdekoodin MQTT-välittäjä. Tämä testivälittäjä on julkisesti saatavilla osoitteessa [test.mosquitto.org](https://test.mosquitto.org), eikä sen käyttöön tarvita tiliä. Se on siis erinomainen työkalu MQTT-asiakkaiden ja -palvelinten testaamiseen.

> 💁 Tämä testivälittäjä on julkinen eikä suojattu. Kuka tahansa voi kuunnella julkaisemiasi viestejä, joten älä käytä sitä sellaisten tietojen kanssa, jotka on pidettävä yksityisinä.

![Tehtävän vuokaavio, jossa luetaan ja tarkistetaan valon määrä ja ohjataan LEDiä](../../../../../translated_images/fi/assignment-1-internet-flow.3256feab5f052fd2.webp)

Yhdistä laitteesi MQTT-välittäjään noudattamalla alla olevaa sopivaa ohjetta:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-mqtt.md)

### Syväsukellus MQTT:hen

Aiheilla voi olla hierarkia, jonka eri tasoja asiakkaat voivat tilata jokerimerkkien avulla. Voit esimerkiksi lähettää lämpötilan telemetriaviestejä aiheeseen `/telemetry/temperature` ja kosteusviestejä aiheeseen `/telemetry/humidity` ja tilata pilvisovelluksessasi aiheen `/telemetry/*` saadaksesi sekä lämpötila- että kosteustelemetriaviestit.

Viestin toimitukselle voidaan määrittää palvelun laatutaso (QoS), joka määrittää, miten varmasti viestin perillemeno taataan.

* Korkeintaan kerran – viesti lähetetään vain kerran, eikä asiakas tai välittäjä tee mitään ylimääräistä toimituksen vahvistamiseksi (lähetä ja unohda).
* Vähintään kerran – lähettäjä yrittää lähettää viestin uudelleen useita kertoja, kunnes vastaanotto kuitataan (vahvistettu toimitus).
* Täsmälleen kerran – lähettäjä ja vastaanottaja suorittavat kaksivaiheisen kättelyn varmistaakseen, että viesti vastaanotetaan vain kerran (varmistettu toimitus).

✅ Millaisessa tilanteessa tarvittaisiin varmistettu toimitus lähetä ja unohda -toimituksen sijaan?

Vaikka nimessä on sanat Message Queueing (MQTT:n nimen alkuperä), se ei itse asiassa tue viestijonoja. Jos asiakas katkaisee yhteyden ja muodostaa sen myöhemmin uudelleen, se ei siis saa yhteyden katkon aikana lähetettyjä viestejä. Poikkeuksena ovat viestit, joiden käsittelyn se oli jo aloittanut QoS-prosessin avulla. Viesteille voi asettaa säilytysmerkinnän. Jos merkintä on asetettu, MQTT-välittäjä tallentaa viimeisen kyseiseen aiheeseen lähetetyn viestin, jossa merkintä on käytössä, ja lähettää sen myöhemmin aiheeseen liittyville asiakkaille. Näin asiakkaat saavat aina uusimman viestin.

MQTT tukee myös keep alive -toimintoa, joka tarkistaa, onko yhteys edelleen aktiivinen viestien pitkien lähetysvälien aikana.

> 🦟 [Eclipse Foundationin Mosquitto](https://mosquitto.org) tarjoaa maksuttoman MQTT-välittäjän, jota voit käyttää itse kokeillaksesi MQTT:tä, sekä julkisen MQTT-välittäjän koodisi testaamiseen osoitteessa [test.mosquitto.org](https://test.mosquitto.org).

MQTT-yhteydet voivat olla julkisia ja avoimia tai salattuja ja suojattuja käyttäjätunnuksilla ja salasanoilla tai varmenteilla.

> 💁 MQTT käyttää TCP/IP:tä eli samaa perustana olevaa verkkoprotokollaa kuin HTTP, mutta eri portissa. Voit käyttää MQTT:tä myös websokettien kautta viestiäksesi selaimessa toimivien verkkosovellusten kanssa tai tilanteissa, joissa palomuurit tai muut verkkosäännöt estävät tavalliset MQTT-yhteydet.

## Telemetria

Sana telemetria juontuu kreikan kielen sanoista, jotka tarkoittavat etämittausta. Telemetria tarkoittaa anturitietojen keräämistä ja niiden lähettämistä pilveen.

> 💁 Yksi varhaisimmista telemetrialaitteista keksittiin Ranskassa vuonna 1874. Se välitti reaaliaikaisia säätietoja ja lumensyvyyksiä Mont Blancilta Pariisiin. Laite käytti fyysisiä johtoja, sillä langatonta tekniikkaa ei tuolloin ollut saatavilla.

Palataan oppitunnin 1 älykkään termostaatin esimerkkiin.

![Internetiin yhdistetty termostaatti, jossa on useita huoneantureita](../../../../../translated_images/fi/telemetry.21e5d8b97649d2eb.webp)

Termostaatissa on lämpötila-antureita telemetriatietojen keräämistä varten. Siinä on todennäköisesti yksi sisäänrakennettu lämpötila-anturi, ja se voi muodostaa langattoman protokollan, kuten [Bluetooth Low Energyn](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE:n).

kautta yhteyden useisiin ulkoisiin lämpötila-antureihin. Sen lähettämät telemetriatiedot voisivat näyttää tältä:

| Nimi | Arvo | Kuvaus |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostaatin sisäänrakennetun lämpötila-anturin mittaama lämpötila |
| `livingroom_temperature` | 19 °C | Etäisen lämpötila-anturin mittaama lämpötila. Anturille on annettu nimi `livingroom` huoneen tunnistamista varten |
| `bedroom_temperature` | 21 °C | Etäisen lämpötila-anturin mittaama lämpötila. Anturille on annettu nimi `bedroom` huoneen tunnistamista varten |

Pilvipalvelu voi sitten käyttää näitä telemetriatietoja päättääkseen, mitä komentoja lämmityksen ohjaamiseen lähetetään.

### Lähetä telemetriatietoja IoT-laitteestasi

Yövalon Internet-ohjauksen lisäämisen seuraava vaihe on valon määrää koskevien telemetriatietojen lähettäminen MQTT-välittäjään telemetria-aiheeseen.

#### Tehtävä – lähetä telemetriatietoja IoT-laitteestasi

Lähetä valon määrää koskevat telemetriatiedot MQTT-välittäjään.

Tiedot lähetetään JSON-muotoon koodattuina. JSON tulee sanoista JavaScript Object Notation, ja se on tekstimuotoisten tietojen koodaamiseen käytettävä standardi, jossa tiedot esitetään avain/arvopareina.

✅ Jos JSON ei ole sinulle ennestään tuttu, voit lukea siitä lisää [JSON.org-dokumentaatiosta](https://www.json.org/).

Lähetä telemetriatiedot laitteestasi MQTT-välittäjään noudattamalla alla olevaa sopivaa ohjetta:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-telemetry.md)

### Vastaanota telemetriatietoja MQTT-välittäjältä

Telemetriatietojen lähettämisestä ei ole hyötyä, jos kukaan ei vastaanota niitä. Valon määrää koskevia telemetriatietoja pitää kuunnella, jotta niitä voidaan käsitellä. Tällainen palvelinkoodi otettaisiin käyttöön osana suurempaa IoT-sovellusta pilvipalvelussa, mutta tässä suoritat sen paikallisesti tietokoneellasi (tai Raspberry Pi -laitteellasi, jos ohjelmoit suoraan sillä). Palvelinkoodi on Python-sovellus, joka kuuntelee MQTT:n kautta lähetettäviä valon määrää koskevia telemetriaviestejä. Myöhemmin tässä oppitunnissa saat sen vastaamaan komentoviestillä, joka käskee sytyttää tai sammuttaa LEDin.

✅ Selvitä asiaa: Mitä MQTT-viesteille tapahtuu, jos niitä ei kuunnella?

#### Asenna Python ja VS Code

Jos Python ja VS Code eivät ole asennettuina paikallisesti, sinun on asennettava ne palvelinkoodin ohjelmointia varten. Jos käytät virtuaalista IoT-laitetta tai Raspberry Pi -laitetta, voit ohittaa tämän vaiheen, sillä ohjelmien pitäisi olla jo asennettuina ja määritettyinä.

##### Tehtävä – asenna Python ja VS Code

Asenna Python ja VS Code.

1. Asenna Python. Katso [Pythonin lataussivulta](https://www.python.org/downloads/) ohjeet Pythonin uusimman version asentamiseen.

1. Asenna Visual Studio Code (VS Code). Kirjoitat virtuaalisen laitteen Python-koodin tällä editorilla. Katso [VS Coden dokumentaatiosta](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ohjeet VS Coden asentamiseen.

    > 💁 Voit käyttää näissä oppitunneissa mitä tahansa Python-IDE:tä tai editoria, jos sinulla on jokin suosikkityökalu. Oppituntien ohjeet perustuvat kuitenkin VS Coden käyttöön.

1. Asenna VS Codeen Pylance-laajennus. Se lisää VS Codeen Python-kielen tuen. Katso [Pylance-laajennuksen dokumentaatiosta](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ohjeet laajennuksen asentamiseen VS Codeen.

#### Määritä Pythonin virtuaaliympäristö

Yksi Pythonin tehokkaista ominaisuuksista on mahdollisuus asentaa [pip-paketteja](https://pypi.org) – nämä ovat muiden kirjoittamia ja Internetissä julkaistuja koodipaketteja. Voit asentaa pip-paketin tietokoneellesi yhdellä komennolla ja käyttää sitä sitten koodissasi. Tässä oppitunnissa asennat pipin avulla paketin, jolla voit viestiä MQTT:n kautta.

Oletusarvoisesti paketin asentaminen tekee sen käytettäväksi kaikkialla tietokoneellasi, mikä voi aiheuttaa ongelmia pakettiversioiden kanssa. Esimerkiksi jokin sovellus voi riippua paketin versiosta, joka lakkaa toimimasta, kun asennat uuden version toista sovellusta varten. Voit kiertää tämän ongelman käyttämällä [Pythonin virtuaaliympäristöä](https://docs.python.org/3/library/venv.html), joka on käytännössä Pythonin kopio omassa kansiossaan. Kun asennat pip-paketteja, ne asennetaan vain tähän kansioon.

##### Tehtävä – määritä Pythonin virtuaaliympäristö

Määritä Pythonin virtuaaliympäristö ja asenna MQTT:n pip-paketit.

1. Luo uusi hakemisto ja siirry siihen suorittamalla päätteessä tai komentorivillä seuraava komento haluamassasi sijainnissa:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Luo sitten seuraavalla komennolla virtuaaliympäristö `.venv` kansioon

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Virtuaaliympäristön luomiseen on kutsuttava nimenomaisesti komentoa `python3` virtuaaliympäristön luomiseksi siltä varalta, että Python 3:n lisäksi tietokoneeseen on asennettu Python 2 (uusin versio). Jos Python 2 on asennettu, komennon `python` suorittaminen käyttää Python 3:n sijaan Python 2:ta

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

    * macOS:ssä tai Linuxissa suorita:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Nämä komennot on suoritettava samasta sijainnista, jossa suoritit virtuaaliympäristön luomiskomennon. Sinun ei koskaan tarvitse siirtyä kansioon `.venv` kansioon; suorita aina aktivointikomento sekä pakettien asennus- ja koodinsuorituskomennot siinä kansiossa, jossa loit virtuaaliympäristön.

1. Kun virtuaaliympäristö on aktivoitu, oletuskomento `python` käynnistää virtuaaliympäristön luomiseen käytetyn Python-version. Selvitä versio suorittamalla seuraava komento:

    ```sh
    python --version
    ```

    Tuloste muistuttaa seuraavaa:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Käytä tällä hetkellä tuettua Python-versiota. Paho-MQTT 2 edellyttää Python 3.7:ää tai uudempaa. Jos Python-versiosi on liian vanha, asenna tuettu versio ja luo tämä virtuaaliympäristö uudelleen.

1. Asenna seuraavilla komennoilla pip-paketti [Paho-MQTT](https://pypi.org/project/paho-mqtt/), joka on suosittu MQTT-kirjasto.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tämä pip-paketti asennetaan vain virtuaaliympäristöön, eikä se ole käytettävissä sen ulkopuolella.

#### Kirjoita palvelimen koodi

Palvelimen koodin voi nyt kirjoittaa Pythonilla.

##### Tehtävä – kirjoita palvelimen koodi

Kirjoita palvelimen koodi.

1. Luo Python-tiedosto nimeltä suorittamalla seuraava komento päätteen tai komentorivin virtuaaliympäristössä `app.py`:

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

1. Kun VS Code käynnistyy, se aktivoi Pythonin virtuaaliympäristön. Tämän näkee alareunan tilapalkista:

    ![VS Code, jossa valittu virtuaaliympäristö näkyy](../../../../../translated_images/fi/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jos VS Coden pääte on jo käynnissä, kun VS Code käynnistyy, virtuaaliympäristö ei ole aktivoituna siinä. Helpointa on sulkea pääte painamalla **Lopeta aktiivinen pääteistunto** -painiketta:

    ![VS Coden Lopeta aktiivinen pääteistunto -painike](../../../../../translated_images/fi/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Avaa uusi VS Coden pääte valitsemalla *Pääte –> Uusi pääte tai painamalla `` CTRL+` ``. Uusi pääte lataa virtuaaliympäristön, ja aktivointikomento näkyy päätteessä. Virtuaaliympäristön nimi (`.venv`) näkyy myös komentokehotteessa:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avaa `app.py` tiedosto VS Coden Resurssienhallinnassa ja lisää seuraava koodi:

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

1. Suorita Python-sovelluksesi VS Coden päätteessä seuraavalla komennolla:

    ```sh
    python app.py
    ```

    Sovellus alkaa kuunnella IoT-laitteelta tulevia viestejä.

1. Varmista, että laitteesi on käynnissä ja lähettää telemetriaviestejä. Muuta fyysisen tai virtuaalisen laitteen havaitsemaa valon määrää. Vastaanotetut viestit tulostetaan päätteeseen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Nightlight-virtuaaliympäristön app.py-tiedoston on oltava käynnissä, jotta nightlight-server-virtuaaliympäristön app.py-tiedosto voi vastaanottaa lähetetyt viestit.

> 💁 Löydät tämän koodin [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) -kansiosta.

### Kuinka usein telemetriaa pitäisi lähettää?

Telemetriaan liittyy yksi tärkeä kysymys: kuinka usein tietoja pitäisi mitata ja lähettää? Vastaus on: se riippuu. Tiheillä mittauksilla muutoksiin voidaan reagoida nopeammin, mutta ne kuluttavat enemmän virtaa ja kaistanleveyttä, tuottavat enemmän tietoa ja vaativat enemmän pilvipalveluresursseja käsittelyyn. Mittauksia on tehtävä riittävän usein, mutta ei liian usein.

Termostaatissa mittaaminen muutaman minuutin välein on luultavasti enemmän kuin tarpeeksi, sillä lämpötilat eivät muutu kovin usein. Jos mittaat vain kerran päivässä, saatat lämmittää taloa yöaikaisen lämpötilan perusteella keskellä aurinkoista päivää. Jos taas mittaat sekunnin välein, saat tuhansia turhaan toistuvia lämpötilamittauksia, jotka kuluttavat käyttäjien Internet-nopeutta ja kaistanleveyttä (mikä on ongelma ihmisille, joiden liittymässä on rajoitettu kaistanleveys), kuluttavat enemmän virtaa, mikä voi olla ongelma paristokäyttöisille laitteille, kuten etäantureille, ja lisäävät palveluntarjoajan pilvipalveluresurssien käsittely- ja tallennuskustannuksia.

Jos seuraat tehtaassa sellaista konetta, jonka vikaantuminen voi aiheuttaa katastrofaalisia vahinkoja ja miljoonien dollarien tulonmenetykset, mittaaminen useita kertoja sekunnissa voi olla tarpeen. On parempi tuhlata kaistanleveyttä kuin jättää huomaamatta telemetria, joka kertoo, että kone on pysäytettävä ja korjattava ennen sen rikkoutumista.

> 💁 Tässä tilanteessa voit harkita reunalaitteen käyttöä telemetrian käsittelyyn ensin, jolloin Internet-yhteyden varaan ei tarvitse jäädä yhtä paljon.

### Yhteyden katkeaminen

Internet-yhteydet voivat olla epäluotettavia, ja katkokset ovat yleisiä. Mitä IoT-laitteen pitäisi tällaisessa tilanteessa tehdä – menettääkö se tiedot vai tallentaako ne yhteyden palautumiseen asti? Vastaus riippuu jälleen tilanteesta.

Termostaatin tiedot voidaan luultavasti hylätä heti, kun uusi lämpötilamittaus on tehty. Lämmitysjärjestelmää ei kiinnosta, että lämpötila oli 20 minuuttia sitten 20,5 °C, jos se on nyt 19 °C. Lämmityksen käynnistämisen tai sammuttamisen ratkaisee nykyinen lämpötila.

Koneiden kohdalla tiedot kannattaa ehkä säilyttää, etenkin jos niiden avulla etsitään kehityssuuntia. On olemassa koneoppimismalleja, jotka voivat havaita poikkeamia tietovirroista tarkastelemalla tietoja määritellyltä ajanjaksolta (kuten viimeisen tunnin ajalta) ja tunnistamalla poikkeavia tietoja. Tätä käytetään usein ennakoivaan kunnossapitoon: etsitään merkkejä siitä, että jokin saattaa pian rikkoutua, jotta se voidaan korjata tai vaihtaa ennen sitä. Koneen kaikki telemetriatiedot kannattaa ehkä lähettää poikkeamien tunnistamista varten. Kun IoT-laite saa yhteyden takaisin, se voi lähettää kaikki Internet-katkoksen aikana syntyneet telemetriatiedot.

IoT-laitteiden suunnittelijoiden pitäisi myös pohtia, voiko IoT-laitetta käyttää Internet-katkoksen tai sijainnin aiheuttaman signaalinmenetyksen aikana. Älytermostaatin pitäisi pystyä tekemään joitakin rajallisia lämmityksen ohjauspäätöksiä, jos se ei katkoksen vuoksi pysty lähettämään telemetriaa pilveen.

[![Tämä Ferrari meni käyttökelvottomaksi, koska joku yritti päivittää sitä maan alla paikassa, jossa ei ole matkapuhelinverkkoa](../../../../../translated_images/fi/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Jotta MQTT käsittelisi yhteyden katkeamisen, laitteen ja palvelimen koodin on tarvittaessa huolehdittava viestien perillemenosta. Tämä voidaan toteuttaa esimerkiksi vaatimalla, että jokaiseen lähetettyyn viestiin vastataan lisäviestillä vastausaiheessa. Jos vastausta ei saada, viestit asetetaan manuaalisesti jonoon myöhempää uudelleenlähetystä varten.

## Komennot

Komennot ovat pilvestä laitteelle lähetettäviä viestejä, joissa sitä käsketään tekemään jotakin. Useimmiten tämä tarkoittaa jonkinlaisen ulostulon ohjaamista toimilaitteen kautta, mutta komento voi olla myös laitteen itsensä ohje, kuten uudelleenkäynnistys tai ylimääräisen telemetrian kerääminen ja sen palauttaminen vastauksena komentoon.

![Internet-yhteydellä varustettu termostaatti vastaanottaa komennon käynnistää lämmitys](../../../../../translated_images/fi/commands.d6c06bbbb3a02cce.webp)

Termostaatti voi vastaanottaa pilvestä komennon käynnistää lämmitys. Jos pilvipalvelu on kaikkien antureiden telemetriatietojen perusteella päättänyt, että lämmityksen pitäisi olla päällä, se lähettää tarvittavan komennon.

### Komentojen lähettäminen MQTT-välittäjälle

Seuraavaksi Internetin kautta ohjattavan yövalomme palvelinkoodiin lisätään toiminto, joka lähettää IoT-laitteelle komennon valon ohjaamiseksi sen havaitseman valomäärän perusteella.

1. Avaa palvelimen koodi VS Codessa

1. Lisää seuraava rivi kohdan `client_telemetry_topic` määrittelyn jälkeen ja määritä näin aihe, johon komennot lähetetään:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Lisää seuraava koodi `handle_telemetry` funktion loppuun:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Tämä lähettää komentoaiheeseen JSON-viestin, jonka arvo on `led_on` true tai false sen mukaan, onko valon määrä alle 300. Jos se on alle 300, lähetetään true, joka käskee laitetta sytyttämään LED-valon.

1. Suorita koodi kuten aiemmin

1. Muuta fyysisen tai virtuaalisen laitteen havaitsemaa valon määrää. Vastaanotetut viestit ja lähetetyt komennot tulostetaan päätteeseen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria ja komennot lähetetään kumpikin yhteen aiheeseen. Tämä tarkoittaa, että useiden laitteiden telemetria näkyy samassa telemetria-aiheessa ja useille laitteille lähetetyt komennot samassa komentoaiheessa. Jos haluat lähettää komennon tietylle laitteelle, voit käyttää useita aiheita ja nimetä ne yksilöllisellä laitetunnuksella, esimerkiksi `/commands/device1`, `/commands/device2`. Näin laite voi kuunnella viestejä, jotka on tarkoitettu vain sille.

> 💁 Löydät tämän koodin [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) -kansiosta.

### Käsittele komentoja IoT-laitteessa

Nyt kun palvelin lähettää komentoja, voit lisätä IoT-laitteeseen koodin, joka käsittelee niitä ja ohjaa LED-valoa.

Kuuntele MQTT-välittäjältä tulevia komentoja tekemällä alla oleva soveltuva vaihe:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Yksikorttitietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer-commands.md)

Kun koodi on kirjoitettu ja käynnissä, kokeile muuttaa valon määrää. Seuraa palvelimen ja laitteen tulosteita sekä LED-valoa valon määrää muuttaessasi.

### Yhteyden katkeaminen

Mitä pilvipalvelun pitäisi tehdä, jos sen on lähetettävä komento offline-tilassa olevalle IoT-laitteelle? Vastaus riippuu jälleen tilanteesta.

Jos uusin komento korvaa aiemman, aiemmat komennot voidaan luultavasti jättää huomiotta. Jos pilvipalvelu lähettää komennon käynnistää lämmitys ja lähettää sitten komennon sammuttaa se, käynnistyskomento voidaan jättää huomiotta eikä sitä tarvitse lähettää uudelleen.

Jos komennot on käsiteltävä järjestyksessä, esimerkiksi robotin käsivarsi on nostettava ja sitten tarttuja suljettava, ne on lähetettävä järjestyksessä yhteyden palauduttua.

✅ Miten laite tai palvelimen koodi voisi tarvittaessa varmistaa, että komennot lähetetään ja käsitellään aina järjestyksessä MQTT:n kautta?

---

## 🚀 Haaste

Kolmen edellisen oppitunnin haasteena oli luetella mahdollisimman monta IoT-laitetta, joita kodissasi, koulussasi tai työpaikallasi on, päätellä, perustuvatko ne mikro-ohjaimiin, yksikorttitietokoneisiin vai molempien yhdistelmään, ja miettiä, mitä antureita ja toimilaitteita ne käyttävät.

Mieti näiden laitteiden kohdalla, millaisia viestejä ne saattavat lähettää tai vastaanottaa. Mitä telemetriaa ne lähettävät? Millaisia viestejä tai komentoja ne saattavat vastaanottaa? Ovatko ne mielestäsi turvallisia?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Kertaus ja itsenäinen opiskelu

Lue lisää MQTT:stä [MQTT:n Wikipedia-sivulta](https://wikipedia.org/wiki/MQTT).

Kokeile suorittaa MQTT-välittäjää itse käyttämällä [Mosquitto](https://www.mosquitto.org) ja yhdistä siihen IoT-laitteestasi ja palvelinkoodistasi.

> 💁 Vinkki – oletusarvoisesti Mosquitto ei salli anonyymejä yhteyksiä (eli yhteyksiä ilman käyttäjätunnusta ja salasanaa), eikä salli yhteyksiä sen tietokoneen ulkopuolelta, jossa se on käynnissä.
> Voit korjata tämän [`mosquitto.conf` määritystiedostolla](https://www.mosquitto.org/man/mosquitto-conf-5.html) seuraavasti:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Tehtävä

[Vertaile MQTT:tä muihin viestintäprotokolliin](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->