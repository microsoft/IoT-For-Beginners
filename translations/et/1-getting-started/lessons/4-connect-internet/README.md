# Ühenda oma seade Internetiga

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-4.7344e074ea68fa54.webp)

> Visuaalse kokkuvõtte autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsa pildil.

See õppetund toimus sarja [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) raames, mida korraldas [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Õppetund toimus kahe videona: ühetunnise õppetunni ja ühetunnise kontoritunnina, kus süveneti õppetunni osadesse ja vastati küsimustele.

[![4. õppetund: ühenda oma seade Internetiga](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4. õppetund: ühenda oma seade Internetiga – kontoritunnid](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Videote vaatamiseks klõpsa ülalolevatel piltidel

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Sissejuhatus

I **I** tähistab IoT-s **Internetit** – pilveühendust ja teenuseid, mis võimaldavad kasutada paljusid IoT-seadmete funktsioone: alates seadmega ühendatud andurite näitude kogumisest kuni täiturmehhanismide juhtimiseks mõeldud sõnumite saatmiseni. IoT-seadmed ühenduvad tavaliselt ühe pilvepõhise IoT-teenusega, kasutades standardset sideprotokolli. See teenus on ühendatud ülejäänud IoT-rakendusega: alates tehisintellektiteenustest, mis aitavad andmete põhjal arukaid otsuseid teha, kuni juhtimis- või aruandlusrakendusteni veebis.

> 🎓 Anduritelt kogutud ja pilve saadetud andmeid nimetatakse telemeetriaks.

IoT-seadmed saavad pilvest sõnumeid vastu võtta. Sageli sisaldavad sõnumid käske ehk juhiseid mõne toimingu tegemiseks kas seadme sees, (näiteks taaskäivitamiseks või püsivara uuendamiseks), või täiturmehhanismi abil, (näiteks tule sisselülitamiseks).

Selles õppetunnis tutvustatakse sideprotokolle, mida IoT-seadmed saavad pilvega ühenduse loomiseks kasutada, ning andmetüüpe, mida nad võivad saata või vastu võtta. Samuti saad neid mõlemaid praktiliselt kasutada: lisad öölambile Interneti kaudu juhtimise ja liigutad LED-i juhtloogika kohapeal töötavasse „serveri“ koodi.

Selles õppetunnis käsitleme järgmist:

* [Sideprotokollid](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemeetria](#telemetry)
* [Käsud](#commands)

## Sideprotokollid

IoT-seadmed kasutavad Internetiga suhtlemiseks mitmeid populaarseid sideprotokolle. Kõige populaarsemad põhinevad/avaldamise ja tellimise sõnumside mudelil, kus kasutatakse mingit vahendajat. IoT-seadmed ühenduvad vahendajaga, avaldavad telemeetriat ja tellivad käske. Pilveteenused ühenduvad samuti vahendajaga, tellivad kõiki telemeetriasõnumeid ning avaldavad käske kas kindlatele seadmetele või seadmerühmadele.

![IoT-seadmed ühenduvad vahendajaga, avaldavad telemeetriat ja tellivad käske. Pilveteenused ühenduvad vahendajaga, tellivad kogu telemeetria ja saadavad käske kindlatele seadmetele.](../../../../../translated_images/et/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT on IoT-seadmete seas kõige populaarsem sideprotokoll ja seda käsitletakse selles õppetunnis. Muude protokollide hulka kuuluvad AMQP ja HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) on kergekaaluline avatud standardil põhinev sõnumsideprotokoll, mille abil saab seadmete vahel sõnumeid saata. See töötati välja 1999. aastal naftatorude jälgimiseks ning IBM avaldas selle avatud standardina 15 aastat hiljem.

MQTT-l on üks vahendaja ja mitu klienti. Kõik kliendid ühenduvad vahendajaga ning vahendaja suunab sõnumid asjakohastele klientidele. Sõnumeid suunatakse nimeliste teemade, mitte otse üksikute klientide kaudu. Klient saab teemas sõnumeid avaldada ning kõik seda teemat tellinud kliendid saavad sõnumi kätte.

![IoT-seade avaldab telemeetriat /telemeetria teemas ning pilveteenus tellib selle teema sõnumeid](../../../../../translated_images/et/mqtt.cbf7f21d9adc3e17.webp)

✅ Uuri järele. Kui sul on palju IoT-seadmeid, kuidas saad tagada, et sinu MQTT-vahendaja suudab kõiki sõnumeid käsitleda?

### Ühenda oma IoT-seade MQTT-ga

Öölambile Interneti kaudu juhtimise lisamise esimene samm on selle ühendamine MQTT-vahendajaga.

#### Ülesanne

Ühenda oma seade MQTT-vahendajaga.

Selles õppetunni osas ühendad oma IoT-öövalgusti Internetiga, et seda saaks kaugjuhtida. Hiljem saadab sinu IoT-seade MQTT kaudu avalikku MQTT-vahendajasse telemeetriasõnumi valgustugevusega. Selle võtab vastu sinu kirjutatav serverikood. Kood kontrollib valgustugevust ja saadab seadmele tagasi käsusõnumi, mis annab juhise LED sisse või välja lülitada.

Sellise lahenduse tegelik kasutusjuht võiks olla andmete kogumine mitmelt valgusandurilt enne tulede sisselülitamise otsustamist, näiteks kohas, kus on palju tulesid, nagu staadion. Nii ei lülitataks tulesid sisse, kui pilv või lind varjab ainult ühe anduri, kuid teised andurid tuvastavad piisavalt valgust.

✅ Millistes muudes olukordades tuleks enne käskude saatmist hinnata mitme anduri andmeid?

Selle ülesande raames MQTT-vahendaja seadistamise keerukuse vältimiseks saad kasutada avalikku testserverit, kus töötab [Eclipse Mosquitto](https://www.mosquitto.org), avatud lähtekoodiga MQTT-vahendaja. See testvahendaja on avalikult saadaval aadressil [test.mosquitto.org](https://test.mosquitto.org)ega nõua konto loomist, mistõttu sobib see suurepäraselt MQTT-klientide ja -serverite testimiseks.

> 💁 See testvahendaja on avalik ega ole turvaline. Igaüks võib sinu avaldatud sõnumeid pealt kuulata, seega ära kasuta seda andmetega, mida tuleb privaatsena hoida

![Ülesande vooskeem, kus loetakse ja kontrollitakse valgustugevust ning juhitakse LED-i](../../../../../translated_images/et/assignment-1-internet-flow.3256feab5f052fd2.webp)

Seadme MQTT-vahendajaga ühendamiseks järgi allolevaid asjakohaseid juhiseid:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-mqtt.md)

### MQTT lähemalt

Teemadel võib olla hierarhia ning kliendid saavad metamärke kasutades tellida hierarhia eri tasemeid. Näiteks saad saata temperatuuri telemeetriasõnumeid teemasse `/telemetry/temperature` ja niiskussõnumeid teemasse `/telemetry/humidity` ning tellida pilverakenduses teema `/telemetry/*` sõnumeid, et saada nii temperatuuri kui ka niiskuse telemeetriasõnumeid.

Sõnumeid saab saata teenusekvaliteediga (QoS), mis määrab, milline garantii on sõnumi kättesaamisele.

* Maksimaalselt üks kord – sõnum saadetakse ainult üks kord ning klient ja vahendaja ei astu selle kättetoimetamise kinnitamiseks täiendavaid samme (saada ja unusta).
* Vähemalt üks kord – saatja proovib sõnumit mitu korda uuesti saata, kuni saab kinnituse (kinnitatud kättetoimetamine).
* Täpselt üks kord – saatja ja vastuvõtja kasutavad kaheastmelist käepigistust, et tagada sõnumist ainult ühe koopia kättesaamine (garanteeritud kättetoimetamine).

✅ Millistes olukordades võib garanteeritud kättetoimetamine olla sobivam kui „saada ja unusta“?

Kuigi nimetus on Message Queueing (MQTT-s lühendatuna), ei toeta see tegelikult sõnumijärjekordi. See tähendab, et kui klient katkestab ühenduse ja loob selle seejärel uuesti, ei saa ta ühenduse katkemise ajal saadetud sõnumeid, välja arvatud sõnumid, mille töötlemist ta oli QoS-i protsessi abil juba alustanud. Sõnumitele saab määrata säilitamise lipu. Kui see on määratud, salvestab MQTT-vahendaja selle lipuga teemasse viimati saadetud sõnumi ja saadab selle hiljem kõigile klientidele, kes selle teema tellivad. Nii saavad kliendid alati kõige värskema sõnumi.

MQTT toetab ka ühenduse elusoleku kontrollimise funktsiooni, mis kontrollib pikemate sõnumivahede ajal, kas ühendus on endiselt aktiivne.

> 🦟 [Eclipse Foundationi Mosquitto](https://mosquitto.org) pakub tasuta MQTT-vahendajat, mida saad MQTT katsetamiseks ise käitada. Samuti pakub see avalikku MQTT-vahendajat, mida saad oma koodi testimiseks kasutada ja mis asub aadressil [test.mosquitto.org](https://test.mosquitto.org).

MQTT-ühendused võivad olla avalikud ja avatud või kaitstud krüptimise, kasutajanimede ja paroolide või sertifikaatidega.

> 💁 MQTT kasutab suhtlemiseks TCP/IP-d, mis on sama aluseks olev võrguprotokoll nagu HTTP-l, kuid teist porti. MQTT-d saab kasutada ka veebipesade kaudu, et suhelda brauseris töötavate veebirakendustega või olukordades, kus tulemüürid või muud võrgureeglid blokeerivad tavalisi MQTT-ühendusi.

## Telemeetria

Sõna „telemeetria“ pärineb kreeka tüvedest, mis tähendavad kaugelt mõõtmist. Telemeetria on anduritelt andmete kogumine ja nende pilve saatmine.

> 💁 Üks varasemaid telemeetriaseadmeid leiutati Prantsusmaal 1874. aastal. See saatis Mont Blancilt Pariisi reaalajas ilmaandmeid ja lume paksuse näite. Kuna juhtmevaba tehnoloogia polnud tol ajal saadaval, kasutas see füüsilisi juhtmeid.

Vaatame uuesti 1. õppetunni nutitermostaadi näidet.

![Interneti-ühendusega termostaat, mis kasutab mitut toaandurit](../../../../../translated_images/et/telemetry.21e5d8b97649d2eb.webp)

Termostaadil on telemeetria kogumiseks temperatuuriandurid. Tõenäoliselt on sellesse sisse ehitatud üks temperatuuriandur ning see võib olla ühendatud mitme välise temperatuurianduriga, kasutades juhtmevaba protokolli, näiteks [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Näide saadetavatest telemeetriaandmetest:

| Nimi | Väärtus | Kirjeldus |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostaadi sisseehitatud temperatuurianduri mõõdetud temperatuur |
| `livingroom_temperature` | 19 °C | Kaugtemperatuurianduri mõõdetud temperatuur; andurile on antud nimi `livingroom` toa tuvastamiseks, kus see asub |
| `bedroom_temperature` | 21 °C | Kaugtemperatuurianduri mõõdetud temperatuur; andurile on antud nimi `bedroom` toa tuvastamiseks, kus see asub |

Seejärel saab pilveteenus kasutada neid telemeetriaandmeid, et otsustada, milliseid käske kütte juhtimiseks saata.

### Saada oma IoT-seadmest telemeetriat

Öölambile Interneti kaudu juhtimise lisamise järgmine samm on valgustugevuse telemeetria saatmine MQTT-vahendaja telemeetriateemasse.

#### Ülesanne – saada oma IoT-seadmest telemeetriat

Saada valgustugevuse telemeetria MQTT-vahendajasse.

Andmed saadetakse JSON-vormingus – see on lühend nimest JavaScript Object Notation, mis on standard andmete tekstina kodeerimiseks võtme/ja väärtuse paaridena.

✅ Kui JSON pole sulle tuttav, saad selle kohta lisateavet [JSON.org-i dokumentatsioonist](https://www.json.org/).

Seadmest MQTT-vahendajasse telemeetria saatmiseks järgi allolevaid asjakohaseid juhiseid:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-telemetry.md)

### Võta MQTT-vahendajast telemeetriat vastu

Telemeetria saatmisest pole kasu, kui teises otsas pole kedagi seda kuulamas. Valgustugevuse telemeetria töötlemiseks peab keegi seda kuulama. Sellist serverikoodi juurutatakse suurema IoT-rakenduse osana pilveteenusesse, kuid siin käivitad selle koodi kohapeal oma arvutis (või otse oma Raspberry Pi-s, kui kirjutad koodi seal). Serverikood koosneb Pythoni rakendusest, mis kuulab MQTT kaudu saabuvaid valgustugevuse telemeetriasõnumeid. Hiljem paned selle vastama käsusõnumiga, mis annab juhise LED sisse või välja lülitada.

✅ Uuri järele: mis juhtub MQTT-sõnumitega, kui keegi neid ei kuula?

#### Paigalda Python ja VS Code

Kui Python ja VS Code pole sinu arvutisse paigaldatud, pead serveri kirjutamiseks need mõlemad paigaldama. Kui kasutad virtuaalset IoT-seadet või töötad Raspberry Pi-ga, võid selle sammu vahele jätta, sest need peaksid olema juba paigaldatud ja seadistatud.

##### Ülesanne – paigalda Python ja VS Code

Paigalda Python ja VS Code.

1. Paigalda Python. Vaata juhiseid [Pythoni allalaadimislehelt](https://www.python.org/downloads/) Pythoni uusima versiooni paigaldamiseks.

1. Paigalda Visual Studio Code (VS Code). See on redaktor, mida kasutad virtuaalse seadme Pythoni koodi kirjutamiseks. Vaata juhiseid [VS Code’i dokumentatsioonist](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) VS Code’i paigaldamiseks.

    > 💁 Kui sul on nende õppetundide jaoks eelistatud tööriist, võid vabalt kasutada mis tahes Pythoni IDE-d või redaktorit, kuid õppetundide juhised lähtuvad VS Code’i kasutamisest.

1. Paigalda VS Code’i laiendus Pylance. See on VS Code’i laiendus, mis lisab Pythoni keeletoe. Vaata juhiseid [Pylance’i laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) selle laienduse VS Code’i paigaldamiseks.

#### Seadista Pythoni virtuaalkeskkond

Pythoni üks võimsaid omadusi on võimalus paigaldada [pip-pakette](https://pypi.org) – need on teiste inimeste kirjutatud ja Internetis avaldatud koodipaketid. pip-paketi saad ühe käsuga oma arvutisse paigaldada ja seejärel koodis kasutada. Selle õppetunni käigus paigaldad pip-i abil paketi MQTT kaudu suhtlemiseks.

Vaikimisi on pakett pärast installimist saadaval kogu arvutis ning see võib põhjustada probleeme pakettide versioonidega – näiteks võib üks rakendus sõltuda paketi versioonist, mis läheb katki, kui installite teise rakenduse jaoks uue versiooni. Selle probleemi vältimiseks saate kasutada [Pythoni virtuaalkeskkonda](https://docs.python.org/3/library/venv.html)— sisuliselt Pythoni koopiat eraldi kaustas. Kui installite pip-pakette, paigaldatakse need ainult sellesse kausta.

##### Ülesanne – Pythoni virtuaalkeskkonna seadistamine

Seadistage Pythoni virtuaalkeskkond ja installige MQTT pip-paketid.

1. Käivitage terminalis või käsureal enda valitud asukohas järgmine käsk, et luua uus kataloog ja liikuda sellesse:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Nüüd käivitage järgmine käsk, et luua virtuaalkeskkond kausta `.venv` sisse

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Virtuaalkeskkonna loomiseks peate sõnaselgelt käivitama käsu `python3` juhuks, kui teil on lisaks Python 3-le installitud ka Python 2, kasutades (uusimat versiooni). Kui teil on installitud Python 2, siis käsu `python` käivitamine kasutab Python 3 asemel Python 2-t

1. Aktiveerige virtuaalkeskkond:

    * Windowsis:
        * Kui kasutate käsuviipa või Windows Terminali käsuviipa, käivitage:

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

    > 💁 Need käsud tuleb käivitada samas asukohas, kus käivitasite virtuaalkeskkonna loomiseks kasutatud käsu. Te ei pea kunagi liikuma kausta `.venv` sisse; aktiveerimiskäsk ning pakettide installimise või koodi käivitamise käsud tuleb alati käivitada sellest kaustast, kus te virtuaalkeskkonna lõite.

1. Kui virtuaalkeskkond on aktiveeritud, käivitab vaikimisi käsk `python` Pythoni versiooni, mida kasutati virtuaalkeskkonna loomiseks. Versiooni vaatamiseks käivitage järgmine käsk:

    ```sh
    python --version
    ```

    Väljund sarnaneb järgmisega:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Kasutage praegu toetatud Pythoni versiooni. Paho-MQTT 2 vajab Pythonit 3.7 või uuemat. Kui teie Pythoni versioon on liiga vana, installige toetatud versioon ja looge virtuaalkeskkond uuesti.

1. Käivitage järgmised käsud, et installida pip-pakett [Paho-MQTT](https://pypi.org/project/paho-mqtt/)jaoks; see on populaarne MQTT teek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    See pip-pakett installitakse ainult virtuaalkeskkonda ega ole väljaspool seda saadaval.

#### Serverikoodi kirjutamine

Nüüd saab serverikoodi Pythonis kirjutada.

##### Ülesanne – serverikoodi kirjutamine

Kirjutage serverikood.

1. Käivitage terminalis või käsureal virtuaalkeskkonnas järgmine käsk, et luua Pythoni fail nimega `app.py`:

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

1. VS Code'i käivitamisel aktiveeritakse Pythoni virtuaalkeskkond. Sellest annab märku alumisel olekuribal kuvatav teave:

    ![VS Code'is valitud virtuaalkeskkond](../../../../../translated_images/et/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Kui VS Code'i terminal töötab juba VS Code'i käivitamisel, pole virtuaalkeskkond selles aktiveeritud. Lihtsaim viis on terminal sulgeda, kasutades nuppu **Sule aktiivne terminaliaken** :

    ![VS Code'i nupp „Sule aktiivne terminaliaken“](../../../../../translated_images/et/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Avage uus VS Code'i terminal, valides *Terminal –> New Terminal või vajutades `` CTRL+` ``. Uues terminalis laaditakse virtuaalkeskkond ning terminalis kuvatakse selle aktiveerimise käsk. Virtuaalkeskkonna nimi (`.venv`) kuvatakse samuti käsuviibas:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Avage `app.py` fail VS Code'i failihaldurist ja lisage järgmine kood:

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

    Asendage `<ID>` real 6 kordumatu ID-ga, mida kasutasite seadme koodi loomisel.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Käivitage VS Code'i terminalis järgmine käsk, et oma Pythoni rakendus käivitada:

    ```sh
    python app.py
    ```

    Rakendus hakkab IoT-seadmest saabuvaid sõnumeid kuulama.

1. Veenduge, et teie seade töötab ja saadab telemeetriasõnumeid. Muutke füüsilise või virtuaalse seadme tuvastatavat valgustaset. Saabuvad sõnumid prinditakse terminali.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Öövalgusti virtuaalkeskkonnas olev fail app.py peab töötama, et serveri öövalgusti virtuaalkeskkonnas olev fail app.py saaks vastu võtta saadetavaid sõnumeid.

> 💁 Selle koodi leiate kaustast [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kui sageli tuleks telemeetriat saata?

Telemeetria puhul tuleb muu hulgas otsustada, kui sageli andmeid mõõta ja saata. Vastus on: see sõltub olukorrast. Sage mõõtmine võimaldab mõõdetud muutustele kiiremini reageerida, kuid kulutab rohkem energiat, kasutab rohkem ribalaiust, tekitab rohkem andmeid ja nõuab nende töötlemiseks rohkem pilveressursse. Mõõta tuleb piisavalt sageli, kuid mitte liiga sageli.

Termostaadi puhul on ilmselt enam kui küll mõõta iga paari minuti järel, sest temperatuur ei muutu kuigi sageli. Kui mõõdate ainult kord päevas, võite keset päikeselist päeva kütta maja öiste temperatuuride järgi. Kui aga mõõdate iga sekund, koguneb tuhandeid tarbetult korduvaid temperatuurinäite, mis kulutavad kasutajate Interneti-kiirust ja ribalaiust (— see on probleem piiratud andmemahuga paketi kasutajatele), kulutavad rohkem energiat, mis võib olla probleem patareitoitel seadmete, näiteks kaugsensorite puhul, ning suurendavad teenusepakkuja pilvandmetöötluse kulusid andmete töötlemisel ja talletamisel.

Kui jälgite tehases masina andmeid ja selle rike võib põhjustada katastroofilist kahju ning miljonite dollarite suurust saamata jäänud tulu, võib olla vajalik mõõta mitu korda sekundis. Parem on raisata ribalaiust kui jätta märkamata telemeetria, mis näitab, et masin tuleks enne riket peatada ja parandada.

> 💁 Sellises olukorras võiksite kaaluda servaseadme kasutamist telemeetria esmaseks töötlemiseks, et vähendada sõltuvust Internetist.

### Ühenduse katkemine

Internetiühendus võib olla ebausaldusväärne ja katkestused on tavalised. Mida peaks IoT-seade sellises olukorras tegema – kas andmed kaotama või neid ühenduse taastumiseni talletama? Ka siin sõltub vastus olukorrast.

Termostaadi puhul võib andmed tõenäoliselt kohe pärast uue temperatuurinäidu võtmist kustutada. Küttesüsteemi ei huvita, et 20 minutit tagasi oli temperatuur 20,5 °C, kui praegu on see 19 °C; kütte sisse- või väljalülitamise otsustab praegune temperatuur.

Masina puhul võiksite andmed alles hoida, eriti kui neid kasutatakse suundumuste jälgimiseks. Leidub masinõppemudeleid, mis tuvastavad andmevoogudes anomaaliaid, vaadeldes kindla ajavahemiku andmeid (näiteks viimase tunni andmeid) ja tuvastades ebatavalisi andmeid. Seda kasutatakse sageli ennetavaks hoolduseks, et otsida märke võimalikust rikkest ning seade enne selle juhtumist parandada või välja vahetada. Võib olla vajalik saata masinast kogu telemeetria anomaaliate tuvastamiseks töötlemisele; nii saab IoT-seade ühenduse taastumisel saata kõik Interneti-katkestuse ajal kogutud telemeetriaandmed.

IoT-seadmete projekteerijad peaksid arvestama ka sellega, kas seadet saab kasutada Interneti-katkestuse või asukohast tingitud signaalikao ajal. Nutikas termostaat peaks suutma teha piiratud ulatuses kütte juhtimise otsuseid ka siis, kui katkestuse tõttu ei saa ta pilve telemeetriat saata.

[![See Ferrari muutus kasutuskõlbmatuks, sest keegi üritas seda uuendada maa all, kus mobiililevi puudub](../../../../../translated_images/et/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Selleks et MQTT tuleks toime ühenduse katkemisega, peavad seade ja serverikood vajaduse korral tagama sõnumite kohaletoimetamise. Näiteks võib nõuda, et igale saadetud sõnumile vastataks täiendava sõnumiga vastusteemal; vastuse puudumisel saab sõnumid käsitsi järjekorda lisada ja hiljem uuesti saata.

## Käsud

Käsud on pilvest seadmele saadetavad sõnumid, mis annavad sellele juhiseid mingi toimingu tegemiseks. Enamasti tähendab see mingisuguse väljundi andmist aktuaatori kaudu, kuid käsk võib olla ka seadmele endale mõeldud juhis, näiteks taaskäivitamiseks või täiendava telemeetria kogumiseks ja käsule vastusena tagastamiseks.

![Internetiühendusega termostaat, mis saab käsu kütte sisselülitamiseks](../../../../../translated_images/et/commands.d6c06bbbb3a02cce.webp)

Termostaat võib saada pilvest käsu kütte sisselülitamiseks. Kui pilveteenus otsustab kõigi andurite telemeetria põhjal, et küte peaks olema sisse lülitatud, saadab see vastava käsu.

### Käskude saatmine MQTT vahendajale

Meie Interneti kaudu juhitava öövalgusti järgmine samm on serverikoodi täiendamine, et see saadaks IoT-seadmele tagasi käsu valguse juhtimiseks vastavalt tuvastatud valgustasemele.

1. Avage serverikood VS Code'is

1. Lisage järgmine rida pärast deklaratsiooni `client_telemetry_topic` et määrata teema, millele käsud saata:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Lisage järgmine kood faili `handle_telemetry` funktsiooni lõppu:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    See saadab käskude teemale JSON-sõnumi, mille väärtuseks on `led_on` määratud true või false olenevalt sellest, kas valgustase on alla 300. Kui valgustase on alla 300, saadetakse true, mis annab seadmele käsu LED sisse lülitada.

1. Käivitage kood nagu enne

1. Muutke füüsilise või virtuaalse seadme tuvastatavat valgustaset. Saabuvad sõnumid ja saadetavad käsud kuvatakse terminalis:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemeetria ja käsud saadetakse kumbki ühele teemale. Seetõttu kuvatakse mitme seadme telemeetria samal telemeetria teemal ja mitmele seadmele mõeldud käsud samal käskude teemal. Kui soovite saata käsu kindlale seadmele, võite kasutada mitut teemat, mille nimed sisaldavad kordumatut seadme ID-d, näiteks `/commands/device1`, `/commands/device2`. Nii saab seade kuulata ainult sellele mõeldud sõnumeid.

> 💁 Selle koodi leiate kaustast [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### IoT-seadmes käskude käsitlemine

Nüüd, kui server saadab käske, saate lisada IoT-seadmesse koodi nende käsitlemiseks ja LED-i juhtimiseks.

Järgige alltoodud sobivat juhist, et kuulata MQTT vahendajalt tulevaid käske:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-commands.md)

Kui see kood on kirjutatud ja töötab, katsetage valgustaseme muutmist. Jälgige serveri ja seadme väljundit ning LED-i, kui valgustaset muudate.

### Ühenduse katkemine

Mida peaks pilveteenus tegema, kui tal on vaja saata käsk võrguühenduseta IoT-seadmele? Ka siin sõltub vastus olukorrast.

Kui uusim käsk tühistab varasema, võib varasemad käsud ilmselt eirata. Kui pilveteenus saadab käsu kütte sisselülitamiseks ja seejärel käsu kütte väljalülitamiseks, võib sisselülitamise käsu eirata ega pea seda uuesti saatma.

Kui käske tuleb täita kindlas järjekorras, näiteks tõsta robotkäsi üles ja seejärel sulgeda haarats, tuleb need pärast ühenduse taastumist saata õiges järjekorras.

✅ Kuidas saaks seadme- või serverikood vajaduse korral tagada, et käsud saadetakse ja neid käsitletakse MQTT kaudu alati õiges järjekorras?

---

## 🚀 Väljakutse

Viimase kolme õppetunni väljakutse oli loetleda võimalikult palju IoT-seadmeid, mis asuvad teie kodus, koolis või töökohas, otsustada, kas nende aluseks on mikrokontrollerid või üheplaadiarvutid või nende kombinatsioon, ning mõelda, milliseid andureid ja aktuaatoreid need kasutavad.

Mõelge nende seadmete puhul, milliseid sõnumeid nad võivad saata või vastu võtta. Millist telemeetriat nad saadavad? Milliseid sõnumeid või käske nad võivad vastu võtta? Kas arvate, et need on turvalised?

## Loengu järel tehtav viktoriin

[Loengu järel tehtav viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ülevaade ja iseseisev õpe

Lugege MQTT kohta lisaks [MQTT Wikipedia lehelt](https://wikipedia.org/wiki/MQTT).

Proovi ise MQTT-vahendusserver käivitada, kasutades [Mosquitto](https://www.mosquitto.org) ning loo sellega ühendus oma IoT-seadmest ja serverikoodist.

> 💁 Nõuanne – vaikimisi ei luba Mosquitto anonüümseid ühendusi ((st ühenduse loomist ilma kasutajanime ja paroolita)), ega luba ühendusi väljastpoolt arvutit, milles see töötab.
> Seda saab parandada [`mosquitto.conf` konfiguratsioonifailiga](https://www.mosquitto.org/man/mosquitto-conf-5.html) järgmise sisuga:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Ülesanne

[Võrdle MQTT-d teiste sideprotokollidega ning too välja nende erinevused.](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->