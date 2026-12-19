# Ühenda seade Internetiga

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-4.7344e074ea68fa54.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsa pildil.

See õppetund toimus [Hello IoT sarja](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) raames [Microsoft Reactoris](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Õppetund toimus kahe videona: üks tund kestev õppetund ja üks tund kestev konsultatsioon, kus käsitleti õppetunni osi põhjalikumalt ning vastati küsimustele.

[![4. õppetund: ühenda seade Internetiga](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4. õppetund: ühenda seade Internetiga – konsultatsioon](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Videote vaatamiseks klõpsa ülalolevatel piltidel

## Õppetunnieelne viktoriin

[Õppetunnieelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Sissejuhatus

IoT-s tähistab **I** sõna **Internet** – pilveühendust ja teenuseid, mis võimaldavad paljusid asjade interneti seadmete funktsioone: alates seadmega ühendatud andurite mõõtmistulemuste kogumisest kuni täiturite juhtimiseks mõeldud sõnumite saatmiseni. IoT-seadmed loovad tavaliselt ühenduse ühe pilvepõhise IoT-teenusega, kasutades standardset sideprotokolli. See teenus on omakorda ühendatud ülejäänud IoT-rakendusega, alates tehisintellektiteenustest, mis aitavad andmete põhjal arukaid otsuseid teha, kuni juhtimiseks või aruandluseks mõeldud veebirakendusteni.

> 🎓 Anduritelt kogutud ja pilve saadetud andmeid nimetatakse telemeetriaks.

IoT-seadmed saavad pilvest sõnumeid vastu võtta. Sageli sisaldavad sõnumid käske ehk juhiseid toimingu tegemiseks kas seadme sees ((näiteks taaskäivitamiseks või püsivara värskendamiseks))või täituri abil ((näiteks tule sisselülitamiseks)).

Selles õppetunnis tutvustatakse mõningaid sideprotokolle, mida IoT-seadmed saavad pilvega ühenduse loomiseks kasutada, ning andmeid, mida need võivad saata või vastu võtta. Saad neid ka praktiliselt kasutada: lisad öölambile Interneti kaudu juhtimise ja viid LED-i juhtimise loogika üle kohapeal töötavasse „serveri“ koodi.

Selles õppetunnis käsitleme järgmist:

* [Sideprotokollid](#communication-protocols)
* [Sõnumijärjekorra telemeetriatransport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemeetria](#telemetry)
* [Käsud](#commands)

## Sideprotokollid

IoT-seadmed kasutavad Internetiga suhtlemiseks mitmesuguseid populaarseid sideprotokolle. Kõige populaarsemad põhinevad avaldamis-/tellimissõnumivahetusel, kus kasutatakse mingit vahendajat. IoT-seadmed loovad ühenduse vahendajaga, avaldavad telemeetriaandmeid ja tellivad käske. Ka pilveteenused loovad ühenduse vahendajaga, tellivad kõik telemeetriasõnumid ning avaldavad käske konkreetsetele seadmetele või seadmerühmadele.

![IoT-seadmed loovad ühenduse vahendajaga, avaldavad telemeetriaandmeid ja tellivad käske. Pilveteenused loovad ühenduse vahendajaga, tellivad kõik telemeetriaandmed ja saadavad käske kindlatele seadmetele.](../../../../../translated_images/et/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT on IoT-seadmete seas populaarseim sideprotokoll ning seda käsitletakse selles õppetunnis. Muude protokollide hulka kuuluvad AMQP ja HTTP/HTTPS.

## Sõnumijärjekorra telemeetriatransport (MQTT)

[MQTT](http://mqtt.org) on kergekaaluline avatud standardil põhinev sõnumivahetusprotokoll, mille abil saab seadmete vahel sõnumeid saata. See töötati välja 1999. aastal naftatorustike jälgimiseks ning IBM avaldas selle avatud standardina 15 aastat hiljem.

MQTT-l on üks vahendaja ja mitu klienti. Kõik kliendid loovad ühenduse vahendajaga ning vahendaja suunab sõnumid asjakohastele klientidele. Sõnumeid suunatakse nimega teemade kaudu, mitte ei saadeta otse konkreetsele kliendile. Klient saab teemas sõnumeid avaldada ning kõik kliendid, kes on selle teema tellinud, saavad sõnumi kätte.

![IoT-seade avaldab telemeetriaandmeid /telemeetriateemas ja pilveteenus tellib selle teema sõnumeid](../../../../../translated_images/et/mqtt.cbf7f21d9adc3e17.webp)

✅ Uuri välja: kui sul on palju IoT-seadmeid, kuidas tagada, et sinu MQTT-vahendaja suudab kõiki sõnumeid töödelda?

### Ühenda IoT-seade MQTT-ga

Öölambile Interneti kaudu juhtimise lisamise esimene samm on selle ühendamine MQTT-vahendajaga.

#### Ülesanne

Ühenda seade MQTT-vahendajaga.

Selles õppetunni osas ühendad oma IoT-öölambi Internetiga, et seda saaks kaugjuhtida. Hiljem saadab sinu IoT-seade MQTT kaudu avalikule MQTT-vahendajale telemeetriasõnumi valgustaseme kohta. Sinu kirjutatud serverikood võtab selle vastu, kontrollib valgustaset ning saadab seadmele tagasi käsusõnumi LED-i sisse- või väljalülitamiseks.

Sellist lahendust võiks päriselus kasutada näiteks paljude valgusandurite andmete kogumiseks, enne kui otsustatakse suures valgusküllases kohas, näiteks staadionil, tuled sisse lülitada. Nii ei lülitata tulesid sisse üksnes seetõttu, et pilv või lind varjas ühe anduri, kui ülejäänud andurid tuvastasid piisava valgustaseme.

✅ Millistes muudes olukordades tuleks enne käskude saatmist hinnata mitme anduri andmeid?

Selle asemel et ülesande käigus MQTT-vahendaja seadistamise keerukusega tegeleda, võid kasutada avalikku testserverit, kus töötab [Eclipse Mosquitto](https://www.mosquitto.org), avatud lähtekoodiga MQTT-vahendaja. See testvahendaja on avalikult saadaval aadressil [test.mosquitto.org](https://test.mosquitto.org)ning konto loomist pole vaja, mistõttu sobib see hästi MQTT-klientide ja -serverite testimiseks.

> 💁 See testvahendaja on avalik ja turvamata. Igaüks võib sinu avaldatud sõnumeid pealt kuulata, seega ära kasuta seda andmete jaoks, mida tuleb privaatsena hoida

![Ülesande vooskeem, kus loetakse ja kontrollitakse valgustaset ning juhitakse LED-i](../../../../../translated_images/et/assignment-1-internet-flow.3256feab5f052fd2.webp)

Seadme MQTT-vahendajaga ühendamiseks järgi allolevaid asjakohaseid juhiseid:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Ühe plaadi arvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-mqtt.md)

### MQTT lähemalt

Teemadel võib olla hierarhia ning kliendid saavad metamärke kasutades tellida hierarhia eri tasemeid. Näiteks saad saata temperatuuri telemeetriasõnumeid teemasse `/telemetry/temperature` ja niiskussõnumeid teemasse `/telemetry/humidity` ning seejärel tellida pilverakenduses teema `/telemetry/*` , et saada nii temperatuuri kui ka niiskuse telemeetriasõnumeid.

Sõnumeid saab saata teeninduskvaliteedi tasemega (QoS), mis määrab, milline garantii kehtib sõnumi kättesaamisele.

* Maksimaalselt üks kord – sõnum saadetakse ainult üks kord ning klient ja vahendaja ei tee kohaletoimetamise kinnitamiseks midagi lisaks (saada ja unusta).
* Vähemalt üks kord – saatja saadab sõnumit uuesti mitu korda, kuni saab kinnituse (kinnitatud kohaletoimetamine).
* Täpselt üks kord – saatja ja vastuvõtja teevad kaheastmelise käepigistuse, et tagada sõnumist ainult ühe koopia kättesaamine (tagatud kohaletoimetamine).

✅ Millises olukorras võiks saada-ja-unusta-sõnumi asemel vaja minna tagatud kohaletoimetamisega sõnumit?

Kuigi nimi on Message Queueing (MQTT algustähed), ei toeta see tegelikult sõnumijärjekordi. See tähendab, et kui klient katkestab ühenduse ja loob selle hiljem uuesti, ei saa ta ühenduse katkestamise ajal saadetud sõnumeid, välja arvatud sõnumeid, mida ta oli juba QoS-protsessi abil töötlema asunud. Sõnumitele saab määrata säilitamise lipu. Kui see on määratud, salvestab MQTT-vahendaja viimase selle lipuga sõnumi teemas ning saadab selle kõigile klientidele, kes hiljem teema tellivad. Nii saavad kliendid alati uusima sõnumi.

MQTT toetab ka ühenduse elusoleku kontrollimise funktsiooni, mis kontrollib pikkade sõnumivahede korral, kas ühendus on endiselt aktiivne.

> 🦟 [Eclipse Foundationi Mosquitto](https://mosquitto.org) pakub tasuta MQTT-vahendajat, mida saad ise käivitada MQTT-ga katsetamiseks, ning avalikku MQTT-vahendajat koodi testimiseks aadressil [test.mosquitto.org](https://test.mosquitto.org).

MQTT-ühendused võivad olla avalikud ja avatud või kasutajanimede ja paroolide või sertifikaatide abil krüptitud ja turvatud.

> 💁 MQTT kasutab TCP/IP-d, sama aluseks olevat võrguprotokolli nagu HTTP, kuid teist porti. MQTT-d saab kasutada ka veebipesade kaudu suhtlemiseks brauseris töötavate veebirakendustega või olukordades, kus tulemüürid või muud võrgureeglid standardseid MQTT-ühendusi blokeerivad.

## Telemeetria

Sõna „telemeetria“ tuleneb kreekakeelsetest tüvedest, mis tähendavad kaugelt mõõtmist. Telemeetria on anduritelt andmete kogumine ja nende pilve saatmine.

> 💁 Üks varasemaid telemeetriaseadmeid leiutati Prantsusmaal 1874. aastal. See edastas Mont Blanci ilma- ja lume paksuse andmeid Pariisi reaalajas. Kasutusel olid füüsilised juhtmed, sest traadita tehnoloogiaid polnud veel olemas.

Vaatame uuesti 1. õppetunnis toodud targa termostaadi näidet.

![Internetiühendusega termostaat, mis kasutab mitut ruumiandurit](../../../../../translated_images/et/telemetry.21e5d8b97649d2eb.webp)

Termostaadil on telemeetria kogumiseks temperatuuriandurid. Tõenäoliselt on sinna sisse ehitatud üks temperatuuriandur ning see võib juhtmevaba protokolli, näiteks [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Saadetavad telemeetriaandmed võivad näiteks olla järgmised:

| Nimi | Väärtus | Kirjeldus |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostaadi sisseehitatud temperatuurianduri mõõdetud temperatuur |
| `livingroom_temperature` | 19 °C | Kaugtemperatuurianduri mõõdetud temperatuur; andurile on antud nimi `livingroom` selle ruumi tuvastamiseks, kus andur asub |
| `bedroom_temperature` | 21 °C | Kaugtemperatuurianduri mõõdetud temperatuur; andurile on antud nimi `bedroom` selle ruumi tuvastamiseks, kus andur asub |

Seejärel saab pilveteenus kasutada neid telemeetriaandmeid, et otsustada, milliseid käske kütte juhtimiseks saata.

### Saada IoT-seadmest telemeetriat

Öölambile Interneti kaudu juhtimise lisamise järgmine samm on valgustaseme telemeetria saatmine MQTT-vahendaja telemeetriateemasse.

#### Ülesanne – saada IoT-seadmest telemeetriat

Saada valgustaseme telemeetria MQTT-vahendajale.

Andmed saadetakse JSON-vormingus – lühend nimetusest JavaScript Object Notation, mis on tekstis andmete kodeerimise standard ja kasutab võtme-/väärtuse paare.

✅ Kui JSON on sulle võõras, saad selle kohta rohkem lugeda [JSON.org-i dokumentatsioonist](https://www.json.org/).

.

* [IoT-seadmest MQTT-vahendajale telemeetria saatmiseks järgi allolevaid asjakohaseid juhiseid:](wio-terminal-telemetry.md)
* [Arduino – Wio Terminal/Ühe plaadi arvuti – Raspberry Pi](single-board-computer-telemetry.md)

### Võta MQTT-vahendajalt telemeetriat vastu

Telemeetria saatmisel pole mõtet, kui teises otsas pole kedagi seda vastu võtmas. Valgustaseme telemeetriat peab keegi kuulama, et andmeid töödelda. Selline „serveri“ kood on tavaliselt osa suuremast IoT-rakendusest, mille juurutad pilveteenusesse, kuid siin käivitad selle koodi kohapeal oma arvutis (või Raspberry Pi-s, kui programmeerid otse sellel). Serverikood koosneb Pythoni rakendusest, mis kuulab MQTT kaudu saabunud valgustaseme telemeetriasõnumeid. Hiljem selles õppetunnis paned selle vastuseks saatma käsusõnumi, mis juhendab LED-i sisse või välja lülitama.

✅ Uuri välja: mis juhtub MQTT-sõnumitega, kui keegi neid ei kuula?

#### Paigalda Python ja VS Code

Kui Python ja VS Code pole sinu arvutisse paigaldatud, pead serveri programmeerimiseks paigaldama mõlemad. Kui kasutad virtuaalset IoT-seadet või Raspberry Pi-d, võid selle sammu vahele jätta, sest vajalik peaks olema juba paigaldatud ja seadistatud.

##### Ülesanne – paigalda Python ja VS Code

Paigalda Python ja VS Code.

1. Paigalda Python. Vaata [Pythoni allalaadimislehelt](https://www.python.org/downloads/) juhiseid Pythoni uusima versiooni paigaldamiseks.

1. Paigalda Visual Studio Code (VS Code). See on redaktor, mida kasutad virtuaalse seadme koodi Pythonis kirjutamiseks. VS Code'i paigaldamise juhised leiad [VS Code'i dokumentatsioonist](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Kui sul on eelistatud tööriist, võid nende õppetundide jaoks kasutada mis tahes Pythoni IDE-d või redaktorit, kuid juhised põhinevad VS Code'i kasutamisel.

1. Paigalda VS Code'i laiendus Pylance. See VS Code'i laiendus pakub Pythoni keele tuge. Laienduse paigaldamise juhised leiad [Pylance'i laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Seadista Pythoni virtuaalkeskkond

Pythoni üks võimsaid omadusi on võimalus paigaldada [pip-pakette](https://pypi.org) – need on teiste inimeste kirjutatud ja Internetis avaldatud koodipaketid. Saad pip-paketi ühe käsuga arvutisse paigaldada ja seejärel oma koodis kasutada. MQTT kaudu suhtlemiseks paigaldad pipi abil ühe paketi.

Vaikimisi on pakett pärast installimist saadaval kõikjal teie arvutis, mis võib põhjustada probleeme pakettide versioonidega – näiteks võib üks rakendus sõltuda paketi ühest versioonist, mis läheb katki, kui installite teise rakenduse jaoks uuema versiooni. Selle probleemi lahendamiseks saate kasutada [Pythoni virtuaalkeskkonda](https://docs.python.org/3/library/venv.html), mis on sisuliselt Pythoni koopia eraldi kaustas; pip-paketid installitakse ainult sellesse kausta.

##### Ülesanne – Pythoni virtuaalkeskkonna seadistamine

Seadistage Pythoni virtuaalkeskkond ja installige MQTT pip-paketid.

1. Looge ja avage enda valitud asukohas uus kataloog, käivitades terminalis või käsureal järgmise käsu:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Nüüd käivitage järgmine käsk, et luua virtuaalkeskkond kausta `.venv` kaustas

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Virtuaalkeskkonna loomiseks tuleb selgesõnaliselt kasutada käsku `python3` juhuks, kui teil on lisaks Python 3-le installitud ka Python 2 (uusimat versiooni). Kui teil on installitud Python 2, kasutab käsu käivitamine `python` Python 2-te, mitte Python 3-e

1. Aktiveerige virtuaalkeskkond:

    * Windowsis:
        * Kui kasutate käsuviipa või Windows Terminali kaudu avatud käsuviipa, käivitage:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kui kasutate PowerShelli, käivitage:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS-is või Linuxis käivitage:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Need käsud tuleb käivitada samas asukohas, kus käivitasite virtuaalkeskkonna loomise käsu. Te ei pea kunagi liikuma kausta `.venv` , vaid peate alati käivitama aktiveerimiskäsu ning kõik pakettide installimise või koodi käivitamise käsud sellest kaustast, kus viibisite virtuaalkeskkonna loomisel.

1. Kui virtuaalkeskkond on aktiveeritud, käivitab vaikimisi `python` käsk selle Pythoni versiooni, millega virtuaalkeskkond loodi. Versiooni kontrollimiseks käivitage järgmine käsk:

    ```sh
    python --version
    ```

    Väljund sarnaneb järgmisega:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Kasutage praegu toetatud Pythoni versiooni. Paho-MQTT 2 vajab Python 3.7 või uuemat versiooni. Kui teie Python on liiga vana, installige toetatud versioon ja looge see virtuaalkeskkond uuesti.

1. Käivitage järgmised käsud, et installida pip-pakett [Paho-MQTT](https://pypi.org/project/paho-mqtt/)jaoks. See on populaarne MQTT teek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    See pip-pakett installitakse ainult virtuaalkeskkonda ega ole väljaspool seda saadaval.

#### Serverikoodi kirjutamine

Nüüd saab serverikoodi Pythonis kirjutada.

##### Ülesanne – serverikoodi kirjutamine

Kirjutage serverikood.

1. Looge terminalis või käsureal virtuaalkeskkonnas järgmise käsuga Pythoni fail nimega `app.py`:

    * Windowsis käivitage:

        ```cmd
        type nul > app.py
        ```

    * macOS-is või Linuxis käivitage:

        ```cmd
        touch app.py
        ```

1. Avage praegune kaust VS Code'is:

    ```sh
    code .
    ```

1. VS Code'i käivitamisel aktiveeritakse Pythoni virtuaalkeskkond. Sellest annab märku allolev olekuriba:

    ![VS Code'is valitud virtuaalkeskkond](../../../../../translated_images/et/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kui VS Code'i terminal juba töötab VS Code'i käivitamise ajal, pole virtuaalkeskkond selles aktiveeritud. Kõige lihtsam on terminal sulgeda, kasutades nuppu **Aktiivse terminali sulgemine** :

    ![VS Code'i nupp „Aktiivse terminali sulgemine“](../../../../../translated_images/et/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Avage uus VS Code'i terminal, valides *Terminal –> Uus terminal või vajutades `` CTRL+` ``. Uus terminal laadib virtuaalkeskkonna ning selle aktiveerimise käsk kuvatakse terminalis. Virtuaalkeskkonna nimi (`.venv`) kuvatakse samuti käsuviibas:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avage VS Code'i failihalduris fail `app.py` ja lisage järgmine kood:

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

    Asendage `<ID>` 6. real oma seadme koodi loomisel kasutatud kordumatu ID-ga.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Käivitage VS Code'i terminalis järgmine käsk, et käivitada oma Pythoni rakendus:

    ```sh
    python app.py
    ```

    Rakendus hakkab IoT-seadmelt sõnumeid kuulama.

1. Veenduge, et teie seade töötab ja saadab telemeetriasõnumeid. Muutke füüsilise või virtuaalse seadme tuvastatud valgustugevust. Vastuvõetud sõnumid prinditakse terminali.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Öövalgusti virtuaalkeskkonnas olev fail app.py peab töötama, et öövalgusti-serveri virtuaalkeskkonnas olev fail app.py saaks saadetavaid sõnumeid vastu võtta.

> 💁 Selle koodi leiate kaustast [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kui sageli tuleks telemeetriat saata?

Telemeetria puhul on oluline kaaluda, kui sageli andmeid mõõta ja saata. Vastus on: oleneb olukorrast. Sagedaste mõõtmiste korral saate muutustele kiiremini reageerida, kuid kulutate rohkem energiat, kasutate rohkem ribalaiust, kogute rohkem andmeid ja vajate nende töötlemiseks rohkem pilveressursse. Mõõtmisi tuleb teha piisavalt sageli, kuid mitte liiga sageli.

Termostaadi puhul piisab tõenäoliselt mõõtmisest iga paari minuti järel, sest temperatuur ei muutu kuigi sageli. Kui mõõdate ainult kord päevas, võib juhtuda, et kütate päikesepaistelisel päeval oma maja öiste temperatuuride järgi; kui aga mõõdate iga sekund, koguneb tuhandeid tarbetult korduvaid temperatuurinäite, mis koormavad kasutajate Interneti-kiirust ja ribalaiust (– see on probleem piiratud andmesidemahuga pakettide kasutajatele), tarbivad rohkem energiat, mis võib olla probleem akutoitel seadmete, näiteks kaugandurite puhul, ning suurendavad teenusepakkuja pilvandmetöötluse kulusid andmete töötlemisel ja säilitamisel.

Kui jälgite tehases masina andmeid, mille rike võib põhjustada katastroofilist kahju ja miljonite dollarite suuruse saamata jäänud tulu, võib olla vajalik mõõta mitu korda sekundis. Parem on ribalaiust raisata, kui jätta märkamata telemeetria, mis näitab, et masin tuleb enne riket peatada ja parandada.

> 💁 Sellises olukorras võiksite kaaluda telemeetria esmaseks töötlemiseks servaseadme kasutamist, et vähendada sõltuvust Internetist.

### Ühenduse katkemine

Internetiühendused võivad olla ebausaldusväärsed ja katkestused on tavalised. Mida peaks IoT-seade sellises olukorras tegema – kas andmed kaotama või neid ühenduse taastumiseni säilitama? Vastus oleneb jällegi olukorrast.

Termostaadi puhul võib andmed tõenäoliselt kaotada kohe, kui uus temperatuurinäit on saadud. Küttesüsteemi ei huvita, et 20 minutit tagasi oli temperatuur 20,5 °C, kui praegu on see 19 °C – kütte sisse- või väljalülitamise määrab praegune temperatuur.

Masinate puhul võiksite andmeid alles hoida, eriti kui neid kasutatakse trendide jälgimiseks. On olemas masinõppemudeleid, mis suudavad andmevoogudes anomaaliaid tuvastada, analüüsides kindla ajavahemiku andmeid (näiteks viimase tunni andmeid) ja tuvastades ebatavalisi andmeid. Seda kasutatakse sageli ennustavaks hoolduseks, et leida märke võimalikust rikkest ja masin enne seda parandada või välja vahetada. Võib olla vajalik saata masinast kogu telemeetria anomaaliate tuvastamiseks. Seega saadab IoT-seade pärast taasühendumist kõik Interneti-katkestuse ajal kogutud telemeetriaandmed.

IoT-seadmete kavandajad peaksid kaaluma ka seda, kas seadet saab kasutada Interneti-katkestuse või asukohast tingitud signaalikao korral. Nutikas termostaat peaks suutma teha kütte juhtimiseks piiratud ulatuses otsuseid ka siis, kui katkestuse tõttu ei saa pilve telemeetriat saata.

[![See Ferrari muutus kasutuskõlbmatuks, sest keegi üritas seda uuendada maa all, kus mobiililevi puudub](../../../../../translated_images/et/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Selleks et MQTT saaks ühenduse katkemisega hakkama, peavad seade ja serverikood vajaduse korral tagama sõnumite kohaletoimetamise. Näiteks võib nõuda, et igale saadetud sõnumile vastataks täiendava sõnumiga vastusteemal, ning kui vastust ei tule, pannakse sõnumid käsitsi järjekorda, et need hiljem uuesti saata.

## Käsud

Käsud on pilvest seadmele saadetavad sõnumid, mis annavad seadmele korralduse midagi teha. Enamasti tähendab see mingisuguse väljundi andmist täiturmehhanismi kaudu, kuid käsk võib olla ka juhis seadmele endale, näiteks taaskäivitamiseks või täiendava telemeetria kogumiseks ja käsule vastuseks tagastamiseks.

![Internetiühendusega termostaat saab käsu kütte sisselülitamiseks](../../../../../translated_images/et/commands.d6c06bbbb3a02cce.webp)

Termostaat võib saada pilvelt käsu kütte sisselülitamiseks. Kõigi andurite telemeetriaandmete põhjal võib pilveteenus otsustada, et küte tuleb sisse lülitada, ning saata vastava käsu.

### Käskude saatmine MQTT vahendajale

Meie Interneti kaudu juhitava öövalgusti järgmine samm on serverikoodi täiendamine, et saata IoT-seadmele tagasi käsk, mis juhib valgust vastavalt selle tuvastatud valgustugevusele.

1. Avage serverikood VS Code'is

1. Lisage järgmine rida pärast `client_telemetry_topic` deklaratsiooni, et määrata teema, millele käsud saadetakse:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Lisage järgmine kood funktsiooni `handle_telemetry` lõppu:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    See saadab käsuteemale JSON-sõnumi väärtusega `led_on` , mille väärtuseks määratakse true või false olenevalt sellest, kas valgustugevus on alla 300 või mitte. Kui valgustugevus on alla 300, saadetakse väärtus true, et anda seadmele korraldus LED sisse lülitada.

1. Käivitage kood nagu enne

1. Muutke füüsilise või virtuaalse seadme tuvastatud valgustugevust. Vastuvõetud sõnumid ja saadetud käsud kuvatakse terminalis:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemeetria ja käsud saadetakse kumbki ühele teemale. See tähendab, et mitme seadme telemeetria kuvatakse samal telemeetriateemal ning mitmele seadmele mõeldud käsud samal käsuteemal. Kui soovite saata käsu kindlale seadmele, võite kasutada mitut teemat, mille nimi sisaldab kordumatut seadme ID-d, näiteks `/commands/device1`, `/commands/device2`. Nii saab seade kuulata ainult sellele seadmele mõeldud sõnumeid.

> 💁 Selle koodi leiate kaustast [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Käskude töötlemine IoT-seadmes

Nüüd, kui server saadab käske, saate lisada IoT-seadmesse koodi nende töötlemiseks ja LED-i juhtimiseks.

Järgige allolevat asjakohast sammu, et kuulata MQTT vahendajalt saabuvaid käske:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-commands.md)

Kui kood on kirjutatud ja töötab, katsetage valgustugevuse muutmist. Jälgige serveri ja seadme väljundit ning LED-i, kui muudate valgustugevust.

### Ühenduse katkemine

Mida peaks pilveteenus tegema, kui tal on vaja saata käsk võrguühenduseta IoT-seadmele? Vastus oleneb jällegi olukorrast.

Kui uusim käsk tühistab varasema, võib varasemad käsud tõenäoliselt tähelepanuta jätta. Kui pilveteenus saadab käsu kütte sisselülitamiseks ja seejärel käsu selle väljalülitamiseks, võib sisselülitamise käsu eirata ning seda pole vaja uuesti saata.

Kui käske tuleb töödelda järjest, näiteks tõsta robotkäsi üles ja seejärel sulgeda haarats, tuleb need pärast ühenduse taastumist saata õiges järjekorras.

✅ Kuidas saaks seadme- või serverikood vajaduse korral tagada, et käsud saadetakse MQTT kaudu alati õiges järjekorras ja neid töödeldakse selles järjekorras?

---

## 🚀 Väljakutse

Eelmise kolme õppetunni väljakutse oli loetleda võimalikult palju teie kodus, koolis või töökohas olevaid IoT-seadmeid, otsustada, kas need põhinevad mikrokontrolleritel, üheplaadiarvutitel või nende kombinatsioonil, ning mõelda, milliseid andureid ja täiturmehhanisme need kasutavad.

Mõelge nende seadmete puhul, milliseid sõnumeid nad võiksid saata või vastu võtta. Millist telemeetriat nad saadavad? Milliseid sõnumeid või käske nad võiksid vastu võtta? Kas arvate, et need on turvalised?

## Loengu lõpu viktoriin

[Loengu lõpu viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ülevaade ja iseseisev õppimine

Lugege MQTT kohta lisaks [MQTT Wikipedia lehelt](https://wikipedia.org/wiki/MQTT).

Proovi ise käivitada MQTT-broker, kasutades [Mosquitto](https://www.mosquitto.org) ja ühenda sellega oma IoT-seade ning serverikood.

> 💁 Nõuanne – vaikimisi ei luba Mosquitto anonüümseid ühendusi (ehk ühendusi ilma kasutajanime ja paroolita), ega luba ühendusi väljastpoolt arvutit, milles see töötab.
> Selle saab parandada [`mosquitto.conf` seadistusfailiga](https://www.mosquitto.org/man/mosquitto-conf-5.html) järgmise sisuga:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Ülesanne

[Võrdle MQTT-d teiste sideprotokollidega ja too välja nende sarnasused ning erinevused](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->