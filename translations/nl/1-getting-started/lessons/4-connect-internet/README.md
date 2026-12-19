# Verbind je apparaat met internet

![Een schetsnotitie met een overzicht van deze les](../../../../../translated_images/nl/lesson-4.7344e074ea68fa54.webp)

> Schetsnotitie van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [Hello IoT-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). De les werd gegeven als 2 video's: een les van 1 uur en een vragenuur van 1 uur waarin dieper werd ingegaan op delen van de les en vragen werden beantwoord.

[![Les 4: verbind je apparaat met internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Les 4: verbind je apparaat met internet - vragenuur](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik op de afbeeldingen hierboven om de video's te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Inleiding

De **I** in IoT staat voor **Internet** - de cloudconnectiviteit en -services die veel functies van IoT-apparaten mogelijk maken, van het verzamelen van metingen van sensoren die op het apparaat zijn aangesloten tot het verzenden van berichten om actuatoren aan te sturen. IoT-apparaten maken doorgaans verbinding met één IoT-cloudservice via een standaardcommunicatieprotocol. Die service is verbonden met de rest van je IoT-toepassing, van AI-services om slimme beslissingen te nemen op basis van je gegevens tot webapps voor bediening of rapportage.

> 🎓 Gegevens die van sensoren worden verzameld en naar de cloud worden verzonden, worden telemetrie genoemd.

IoT-apparaten kunnen berichten ontvangen van de cloud. De berichten bevatten vaak opdrachten: instructies om een handeling uit te voeren, intern (zoals opnieuw opstarten of firmware bijwerken)of met behulp van een actuator (zoals een lamp inschakelen).

In deze les maak je kennis met enkele communicatieprotocollen waarmee IoT-apparaten verbinding kunnen maken met de cloud, en met de soorten gegevens die ze kunnen verzenden of ontvangen. Je gaat er ook zelf mee aan de slag: je voegt internetbediening toe aan je nachtlampje en verplaatst de besturingslogica voor de led naar lokaal uitgevoerde 'servercode'.

In deze les behandelen we:

* [Communicatieprotocollen](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Opdrachten](#commands)

## Communicatieprotocollen

Er zijn een aantal populaire communicatieprotocollen die IoT-apparaten gebruiken om met internet te communiceren. De populairste zijn gebaseerd op/publish/subscribe-berichtenuitwisseling via een soort broker. De IoT-apparaten maken verbinding met de broker, publiceren telemetrie en abonneren zich op opdrachten. Ook de cloudservices maken verbinding met de broker en abonneren zich op alle telemetrieberichten. Daarnaast publiceren ze opdrachten voor specifieke apparaten of groepen apparaten.

![IoT-apparaten maken verbinding met een broker, publiceren telemetrie en abonneren zich op opdrachten. Cloudservices maken verbinding met de broker, abonneren zich op alle telemetrie en sturen opdrachten naar specifieke apparaten.](../../../../../translated_images/nl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT is het populairste communicatieprotocol voor IoT-apparaten en wordt in deze les behandeld. Andere protocollen zijn onder meer AMQP en HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) is een lichtgewicht, open standaard voor berichtenuitwisseling waarmee berichten tussen apparaten kunnen worden verzonden. Het protocol werd in 1999 ontworpen om oliepijpleidingen te bewaken en werd 15 jaar later door IBM als open standaard uitgebracht.

MQTT bestaat uit één broker en meerdere clients. Alle clients maken verbinding met de broker, die berichten naar de relevante clients doorstuurt. Berichten worden gerouteerd via benoemde onderwerpen, in plaats van rechtstreeks naar een individuele client te worden verzonden. Een client kan berichten publiceren naar een onderwerp, waarna alle clients die zich op dat onderwerp hebben geabonneerd het bericht ontvangen.

![Een IoT-apparaat dat telemetrie publiceert op het /telemetrieonderwerp, en de cloudservice die zich op dat onderwerp abonneert](../../../../../translated_images/nl/mqtt.cbf7f21d9adc3e17.webp)

✅ Doe wat onderzoek. Hoe kun je ervoor zorgen dat je MQTT-broker alle berichten aankan als je veel IoT-apparaten hebt?

### Verbind je IoT-apparaat met MQTT

De eerste stap om internetbediening aan je nachtlampje toe te voegen, is het verbinden met een MQTT-broker.

#### Opdracht

Verbind je apparaat met een MQTT-broker.

In dit deel van de les verbind je je IoT-nachtlampje met internet, zodat je het op afstand kunt bedienen. Later in deze les stuurt je IoT-apparaat via MQTT een telemetriebericht met het lichtniveau naar een openbare MQTT-broker. Dit bericht wordt opgehaald door servercode die je zelf schrijft. Deze code controleert het lichtniveau en stuurt een opdrachtbericht terug naar het apparaat om de led in of uit te schakelen.

Een toepassing hiervan in de echte wereld kan zijn dat gegevens van meerdere lichtsensoren worden verzameld voordat wordt besloten de lampen in te schakelen op een plek met veel lampen, zoals een stadion. Zo voorkom je dat de lampen worden ingeschakeld als slechts één sensor door een wolk of een vogel wordt afgeschermd, terwijl de andere sensoren voldoende licht detecteren.

✅ In welke andere situaties moeten gegevens van meerdere sensoren worden beoordeeld voordat opdrachten worden verzonden?

In plaats van als onderdeel van deze opdracht zelf een MQTT-broker in te stellen, kun je een openbare testserver gebruiken waarop [Eclipse Mosquitto](https://www.mosquitto.org)draait, een open-source MQTT-broker. Deze testbroker is openbaar beschikbaar op [test.mosquitto.org](https://test.mosquitto.org)en er is geen account nodig. Daardoor is het een uitstekend hulpmiddel om MQTT-clients en -servers te testen.

> 💁 Deze testbroker is openbaar en niet beveiligd. Iedereen kan meeluisteren met wat je publiceert, dus gebruik hem niet voor gegevens die privé moeten blijven

![Een stroomschema van de opdracht: lichtniveaus worden uitgelezen en gecontroleerd en de led wordt aangestuurd](../../../../../translated_images/nl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Volg de relevante stap hieronder om je apparaat met de MQTT-broker te verbinden:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-mqtt.md)

### MQTT nader bekeken

Onderwerpen kunnen een hiërarchie hebben en clients kunnen zich met jokertekens abonneren op verschillende niveaus van de hiërarchie. Je kunt bijvoorbeeld telemetrieberichten over temperatuur naar het `/telemetry/temperature` onderwerp sturen en berichten over luchtvochtigheid naar het `/telemetry/humidity` onderwerp. Vervolgens kun je je cloudapp abonneren op het `/telemetry/*` onderwerp om zowel de telemetrieberichten over temperatuur als die over luchtvochtigheid te ontvangen.

Berichten kunnen worden verzonden met een kwaliteitsniveau (QoS), dat bepaalt welke garantie er is dat het bericht wordt ontvangen.

* Maximaal één keer - het bericht wordt slechts één keer verzonden en de client en broker ondernemen geen verdere stappen om de bezorging te bevestigen (versturen zonder bevestiging).
* Minimaal één keer - de afzender verzendt het bericht meerdere keren opnieuw totdat er een bevestiging is ontvangen (bezorging met bevestiging).
* Precies één keer - de afzender en ontvanger voeren een tweestaps-handshake uit om te garanderen dat er slechts één kopie van het bericht wordt ontvangen (gegarandeerde bezorging).

✅ In welke situaties is een bericht met gegarandeerde bezorging nodig in plaats van een bericht zonder bevestiging?

Hoewel de naam Message Queueing (de initialen in MQTT)bevat, ondersteunt het protocol geen berichtwachtrijen. Dat betekent dat een client die de verbinding verbreekt en daarna opnieuw verbinding maakt, geen berichten ontvangt die tijdens de onderbreking zijn verzonden, behalve berichten waarvan de verwerking al was gestart met behulp van het QoS-proces. Berichten kunnen de vlag voor bewaren meekrijgen. Als deze vlag is ingesteld, slaat de MQTT-broker het laatst verzonden bericht voor een onderwerp met deze vlag op en stuurt het naar clients die zich later op het onderwerp abonneren. Zo ontvangen clients altijd het nieuwste bericht.

MQTT ondersteunt ook een keepalive-functie die controleert of de verbinding nog actief is tijdens lange perioden zonder berichten.

> 🦟 [Mosquitto van de Eclipse Foundation](https://mosquitto.org) biedt een gratis MQTT-broker die je zelf kunt uitvoeren om met MQTT te experimenteren, en daarnaast een openbare MQTT-broker om je code te testen, gehost op [test.mosquitto.org](https://test.mosquitto.org).

MQTT-verbindingen kunnen openbaar en open zijn, of versleuteld en beveiligd met gebruikersnamen en wachtwoorden of certificaten.

> 💁 MQTT communiceert via TCP/IP, hetzelfde onderliggende netwerkprotocol als HTTP, maar via een andere poort. Je kunt MQTT ook via websockets gebruiken om te communiceren met webapps die in een browser draaien, of in situaties waarin firewalls of andere netwerkregels standaard-MQTT-verbindingen blokkeren.

## Telemetrie

Het woord telemetrie is afgeleid van Griekse woordstammen die op afstand meten betekenen. Telemetrie is het verzamelen van gegevens van sensoren en het verzenden ervan naar de cloud.

> 💁 Een van de eerste telemetrieapparaten werd in 1874 in Frankrijk uitgevonden. Het verzond actuele gegevens over het weer en de sneeuwhoogte vanaf de Mont Blanc naar Parijs. Het gebruikte fysieke draden, omdat draadloze technologieën toen nog niet beschikbaar waren.

Laten we terugkijken naar het voorbeeld van de slimme thermostaat uit les 1.

![Een met internet verbonden thermostaat met meerdere kamersensoren](../../../../../translated_images/nl/telemetry.21e5d8b97649d2eb.webp)

De thermostaat heeft temperatuursensoren om telemetrie te verzamelen. Waarschijnlijk is er één temperatuursensor ingebouwd en kan de thermostaat verbinding maken met meerdere externe temperatuursensoren via een draadloos protocol zoals [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Een voorbeeld van de telemetriegegevens die de thermostaat zou verzenden:

| Naam | Waarde | Beschrijving |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | De temperatuur gemeten door de ingebouwde temperatuursensor van de thermostaat |
| `livingroom_temperature` | 19 °C | De temperatuur gemeten door een externe temperatuursensor met de naam `livingroom` om de kamer aan te geven waarin deze zich bevindt |
| `bedroom_temperature` | 21 °C | De temperatuur gemeten door een externe temperatuursensor met de naam `bedroom` om de kamer aan te geven waarin deze zich bevindt |

De cloudservice kan deze telemetriegegevens vervolgens gebruiken om te bepalen welke opdrachten moeten worden verzonden om de verwarming aan te sturen.

### Telemetrie verzenden vanaf je IoT-apparaat

De volgende stap bij het toevoegen van internetbediening aan je nachtlampje is het verzenden van de telemetrie over het lichtniveau naar de MQTT-broker, via een telemetrieonderwerp.

#### Opdracht - telemetrie verzenden vanaf je IoT-apparaat

Verzend telemetrie over het lichtniveau naar de MQTT-broker.

Gegevens worden verzonden als JSON - een afkorting van JavaScript Object Notation, een standaard voor het coderen van gegevens in tekst met sleutel/-waardeparen.

✅ Als je nog niet eerder met JSON hebt gewerkt, kun je er meer over lezen in de [documentatie van JSON.org](https://www.json.org/).

Volg de relevante stap hieronder om telemetrie vanaf je apparaat naar de MQTT-broker te verzenden:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Computer met één printplaat - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-telemetry.md)

### Telemetrie ontvangen van de MQTT-broker

Telemetrie verzenden heeft geen zin als er aan de andere kant niemand is die ernaar luistert. Er moet iets naar de telemetrie over het lichtniveau luisteren om de gegevens te verwerken. Dit is het soort servercode dat je als onderdeel van een grotere IoT-toepassing op een cloudservice zou implementeren. In deze les voer je de code echter lokaal op je computer uit (of op je Pi als je daar rechtstreeks codeert). De servercode bestaat uit een Python-app die via MQTT luistert naar telemetrieberichten met lichtniveaus. Later in deze les laat je de app reageren met een opdrachtbericht dat aangeeft of de led moet worden in- of uitgeschakeld.

✅ Doe wat onderzoek: wat gebeurt er met MQTT-berichten als er geen luisteraar is?

#### Python en VS Code installeren

Als Python en VS Code nog niet lokaal zijn geïnstalleerd, moet je beide installeren om de server te programmeren. Als je een virtueel IoT-apparaat gebruikt of op je Raspberry Pi werkt, kun je deze stap overslaan. De benodigde software zou daar al geïnstalleerd en geconfigureerd moeten zijn.

##### Opdracht - Python en VS Code installeren

Installeer Python en VS Code.

1. Installeer Python. Raadpleeg de [downloadpagina van Python](https://www.python.org/downloads/) voor instructies voor het installeren van de nieuwste versie van Python.

1. Installeer Visual Studio Code (VS Code). Dit is de editor die je gebruikt om de code voor je virtuele apparaat in Python te schrijven. Raadpleeg de [VS Code-documentatie](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) voor instructies voor het installeren van VS Code.

    > 💁 Je mag voor deze lessen elke Python-IDE of -editor gebruiken als je een voorkeur hebt, maar de instructies in de lessen zijn gebaseerd op het gebruik van VS Code.

1. Installeer de VS Code-extensie Pylance. Deze extensie biedt ondersteuning voor de Python-taal in VS Code. Raadpleeg de [documentatie over de Pylance-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) voor instructies voor het installeren van deze extensie in VS Code.

#### Een virtuele Python-omgeving configureren

Een van de krachtige functies van Python is de mogelijkheid om [pip-pakketten](https://pypi.org) te installeren. Dit zijn codepakketten die door anderen zijn geschreven en op internet zijn gepubliceerd. Je kunt met één opdracht een pip-pakket op je computer installeren en het vervolgens in je code gebruiken. Je gebruikt pip om een pakket te installeren waarmee je via MQTT kunt communiceren.

Standaard is een pakket na installatie overal op je computer beschikbaar. Dit kan tot problemen met pakketversies leiden, bijvoorbeeld wanneer een toepassing afhankelijk is van een bepaalde versie van een pakket die niet meer werkt nadat je voor een andere toepassing een nieuwe versie hebt geïnstalleerd. Om dit probleem te omzeilen, kun je een [virtuele Python-omgeving](https://docs.python.org/3/library/venv.html)gebruiken: in feite een kopie van Python in een aparte map. Wanneer je pip-pakketten installeert, worden ze alleen in die map geïnstalleerd.

##### Taak - een virtuele Python-omgeving configureren

Configureer een virtuele Python-omgeving en installeer de MQTT-pakketten met pip.

1. Voer in je terminal of opdrachtprompt op een locatie naar keuze het volgende uit om een nieuwe map te maken en ernaartoe te gaan:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Voer nu het volgende uit om een virtuele omgeving te maken in de `.venv` map

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Je moet expliciet `python3` aanroepen om de virtuele omgeving aan te maken, voor het geval je naast Python 3 ook Python 2 hebt geïnstalleerd (de nieuwste versie). Als je Python 2 hebt geïnstalleerd, dan wordt met `python` Python 2 gebruikt in plaats van Python 3

1. Activeer de virtuele omgeving:

    * In Windows:
        * Voer het volgende uit als je de opdrachtprompt gebruikt, of de opdrachtprompt via Windows Terminal:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Voer het volgende uit als je PowerShell gebruikt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Voer op macOS of Linux het volgende uit:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Voer deze opdrachten uit vanaf dezelfde locatie als waar je de opdracht om de virtuele omgeving aan te maken hebt uitgevoerd. Je hoeft nooit naar de `.venv` map te gaan; voer de activeringsopdracht en alle opdrachten om pakketten te installeren of code uit te voeren altijd uit vanuit de map waarin je de virtuele omgeving hebt aangemaakt.

1. Zodra de virtuele omgeving is geactiveerd, voert de standaardopdracht `python` de versie van Python uit die is gebruikt om de virtuele omgeving aan te maken. Voer het volgende uit om de versie op te vragen:

    ```sh
    python --version
    ```

    De uitvoer ziet er ongeveer als volgt uit:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gebruik een Python-versie die momenteel wordt ondersteund. Paho-MQTT 2 vereist Python 3.7 of hoger. Als je Python-versie te oud is, installeer dan een ondersteunde versie en maak deze virtuele omgeving opnieuw aan.

1. Voer de volgende opdrachten uit om het pip-pakket te installeren voor [Paho-MQTT](https://pypi.org/project/paho-mqtt/), een populaire MQTT-bibliotheek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dit pip-pakket wordt alleen in de virtuele omgeving geïnstalleerd en is daarbuiten niet beschikbaar.

#### De servercode schrijven

De servercode kan nu in Python worden geschreven.

##### Taak - de servercode schrijven

Schrijf de servercode.

1. Voer in je terminal of opdrachtprompt, binnen de virtuele omgeving, het volgende uit om een Python-bestand te maken met de naam `app.py`:

    * Voer het volgende uit in Windows:

        ```cmd
        type nul > app.py
        ```

    * Voer het volgende uit op macOS of Linux:

        ```cmd
        touch app.py
        ```

1. Open de huidige map in VS Code:

    ```sh
    code .
    ```

1. Wanneer VS Code wordt gestart, wordt de virtuele Python-omgeving geactiveerd. Dit wordt weergegeven in de statusbalk onderaan:

    ![VS Code met de geselecteerde virtuele omgeving](../../../../../translated_images/nl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Als de VS Code-terminal al actief is wanneer VS Code wordt gestart, is de virtuele omgeving daarin niet geactiveerd. Je kunt de terminal het eenvoudigst afsluiten met de knop **Actieve terminalinstantie beëindigen** knop:

    ![De knop Actieve terminalinstantie beëindigen in VS Code](../../../../../translated_images/nl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start een nieuwe VS Code-terminal door *Terminal -> Nieuwe terminal te selecteren of op `` CTRL+` ``te drukken. De nieuwe terminal laadt de virtuele omgeving en in de terminal wordt de activeringsopdracht weergegeven. De naam van de virtuele omgeving (`.venv`) wordt ook weergegeven in de opdrachtprompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Open het `app.py` bestand vanuit de VS Code-verkenner en voeg de volgende code toe:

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

    Vervang `<ID>` op regel 6 door de unieke ID die je hebt gebruikt bij het aanmaken van de code voor je apparaat.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Voer vanuit de VS Code-terminal het volgende uit om je Python-app te starten:

    ```sh
    python app.py
    ```

    De app begint te luisteren naar berichten van het IoT-apparaat.

1. Zorg ervoor dat je apparaat actief is en telemetrieberichten verzendt. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Binnenkomende berichten worden in de terminal weergegeven.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Het bestand app.py in de virtuele omgeving nightlight moet actief zijn, zodat het bestand app.py in de virtuele omgeving nightlight-server de verzonden berichten kan ontvangen.

> 💁 Je vindt deze code in de map [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hoe vaak moet telemetrie worden verzonden?

Bij telemetrie is het belangrijk om na te denken over hoe vaak je de gegevens moet meten en verzenden. Het antwoord is: dat hangt ervan af. Als je vaak meet, kun je sneller reageren op veranderingen in de metingen, maar verbruik je meer stroom en bandbreedte, genereer je meer gegevens en heb je meer cloudresources nodig om die te verwerken. Je moet vaak genoeg meten, maar niet té vaak.

Bij een thermostaat is meten om de paar minuten waarschijnlijk meer dan voldoende, omdat de temperatuur niet zo vaak verandert. Als je maar één keer per dag meet, kan het gebeuren dat je je huis midden op een zonnige dag verwarmt op basis van de nachttemperatuur. Meet je daarentegen elke seconde, dan krijg je duizenden onnodige dubbele temperatuurmetingen die de internetsnelheid en bandbreedte van gebruikers opsouperen (wat een probleem is voor mensen met een beperkt databundel), meer stroom verbruiken, wat een probleem kan zijn voor apparaten op batterijen, zoals sensoren op afstand, en de kosten verhogen voor de cloudresources van de provider die de gegevens verwerken en opslaan.

Als je gegevens van machines in een fabriek bewaakt en een defect kan leiden tot catastrofale schade en miljoenen dollars aan omzetverlies, kan het nodig zijn meerdere keren per seconde te meten. Het is beter om bandbreedte te verspillen dan telemetrie te missen die aangeeft dat een machine moet worden stilgezet en gerepareerd voordat die kapotgaat.

> 💁 In deze situatie kun je overwegen een edge-apparaat te gebruiken om de telemetrie eerst te verwerken, zodat je minder afhankelijk bent van internet.

### Verlies van verbinding

Internetverbindingen kunnen onbetrouwbaar zijn en storingen komen vaak voor. Wat moet een IoT-apparaat in zulke omstandigheden doen: de gegevens kwijtraken of ze opslaan totdat de verbinding is hersteld? Ook hier hangt het antwoord ervan af.

Bij een thermostaat kunnen de gegevens waarschijnlijk worden weggegooid zodra er een nieuwe temperatuurmeting is gedaan. Het verwarmingssysteem heeft er niets aan dat het 20 minuten geleden 20,5 °C was als de temperatuur nu 19 °C is; de huidige temperatuur bepaalt of de verwarming aan of uit moet.

Bij machines wil je de gegevens misschien bewaren, vooral als je ze gebruikt om trends te vinden. Er zijn machinelearningmodellen die afwijkingen in gegevensstromen kunnen detecteren door gegevens over een bepaalde periode te bekijken (zoals het afgelopen uur) en afwijkende gegevens te herkennen. Dit wordt vaak gebruikt voor voorspellend onderhoud: je zoekt naar aanwijzingen dat er binnenkort iets kapot kan gaan, zodat je het kunt repareren of vervangen voordat dat gebeurt. Misschien wil je alle telemetrie van een machine verzenden, zodat die op afwijkingen kan worden geanalyseerd. Zodra het IoT-apparaat weer verbinding kan maken, verzendt het dan alle telemetrie die tijdens de internetstoring is gegenereerd.

Ontwerpers van IoT-apparaten moeten ook overwegen of het apparaat kan worden gebruikt tijdens een internetstoring of signaalverlies door de locatie. Een slimme thermostaat moet in beperkte mate de verwarming kunnen regelen als het door een storing geen telemetrie naar de cloud kan verzenden.

[![Deze Ferrari is onbruikbaar geworden omdat iemand hem ondergronds probeerde te upgraden, waar geen mobiel bereik is](../../../../../translated_images/nl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Om ervoor te zorgen dat MQTT een verbindingsverlies aankan, moeten de apparaat- en servercode zo nodig zorgen dat berichten worden afgeleverd. Je kunt bijvoorbeeld vereisen dat op elk verzonden bericht wordt gereageerd met een extra bericht op een antwoordtopic. Als er geen reactie komt, worden de berichten handmatig in een wachtrij gezet om later opnieuw te worden verzonden.

## Opdrachten

Opdrachten zijn berichten die vanuit de cloud naar een apparaat worden verzonden met de instructie iets te doen. Meestal betekent dit dat het apparaat via een actuator een bepaalde uitvoer geeft, maar het kan ook een instructie voor het apparaat zelf zijn, zoals opnieuw opstarten of extra telemetrie verzamelen en als antwoord op de opdracht terugsturen.

![Een met internet verbonden thermostaat die een opdracht ontvangt om de verwarming in te schakelen](../../../../../translated_images/nl/commands.d6c06bbbb3a02cce.webp)

Een thermostaat kan vanuit de cloud de opdracht krijgen om de verwarming in te schakelen. Op basis van de telemetriegegevens van alle sensoren kan de cloudservice besluiten dat de verwarming aan moet. Vervolgens verstuurt de service de bijbehorende opdracht.

### Opdrachten naar de MQTT-broker verzenden

De volgende stap voor onze via internet bediende nachtlamp is dat de servercode een opdracht terugstuurt naar het IoT-apparaat om het licht te regelen op basis van de lichtniveaus die het meet.

1. Open de servercode in VS Code

1. Voeg de volgende regel toe na de declaratie van `client_telemetry_topic` om te definiëren naar welk topic opdrachten moeten worden verzonden:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Voeg de volgende code toe aan het einde van de `handle_telemetry` functie:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Hiermee wordt een JSON-bericht naar het commandotopic verzonden met de waarde van `led_on` ingesteld op true of false, afhankelijk van of het lichtniveau lager is dan 300. Als het lichtniveau lager is dan 300, wordt true verzonden om het apparaat de opdracht te geven de led in te schakelen.

1. Voer de code uit zoals eerder

1. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Binnenkomende berichten en verzonden opdrachten worden in de terminal weergegeven:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 De telemetrie en opdrachten worden elk via één topic verzonden. Dat betekent dat telemetrie van meerdere apparaten op hetzelfde telemetrietopic verschijnt en opdrachten voor meerdere apparaten op hetzelfde commandotopic. Als je een opdracht naar een specifiek apparaat wilt sturen, kun je meerdere topics gebruiken met een unieke apparaat-ID in de naam, zoals `/commands/device1`, `/commands/device2`. Zo kan een apparaat luisteren naar berichten die alleen voor dat apparaat bedoeld zijn.

> 💁 Je vindt deze code in de map [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Opdrachten verwerken op het IoT-apparaat

Nu er opdrachten vanaf de server worden verzonden, kun je code aan het IoT-apparaat toevoegen om deze te verwerken en de led aan te sturen.

Volg de relevante stap hieronder om naar opdrachten van de MQTT-broker te luisteren:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Eenbordcomputer - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-commands.md)

Zodra deze code is geschreven en actief is, kun je experimenteren met het aanpassen van de lichtniveaus. Bekijk de uitvoer van de server en het apparaat en houd de led in de gaten terwijl je de lichtniveaus aanpast.

### Verlies van verbinding

Wat moet een cloudservice doen als die een opdracht moet versturen naar een IoT-apparaat dat offline is? Ook hier hangt het antwoord ervan af.

Als de nieuwste opdracht een eerdere opdracht overschrijft, kunnen de eerdere opdrachten waarschijnlijk worden genegeerd. Als een cloudservice een opdracht verstuurt om de verwarming in te schakelen en daarna een opdracht om die uit te schakelen, kan de opdracht om de verwarming in te schakelen worden genegeerd en hoeft die niet opnieuw te worden verzonden.

Als de opdrachten in volgorde moeten worden verwerkt, bijvoorbeeld een robotarm omhoog bewegen en daarna een grijper sluiten, moeten ze na herstel van de verbinding in de juiste volgorde worden verzonden.

✅ Hoe kan de apparaat- of servercode ervoor zorgen dat opdrachten via MQTT altijd in de juiste volgorde worden verzonden en verwerkt, als dat nodig is?

---

## 🚀 Uitdaging

De uitdaging in de afgelopen drie lessen was om zo veel mogelijk IoT-apparaten in je huis, school of werkplek op te sommen en te bepalen of ze zijn opgebouwd rond microcontrollers, eenbordcomputers of een combinatie van beide. Denk ook na over de sensoren en actuatoren die ze gebruiken.

Denk voor deze apparaten na over welke berichten ze mogelijk verzenden of ontvangen. Welke telemetrie verzenden ze? Welke berichten of opdrachten kunnen ze ontvangen? Denk je dat ze veilig zijn?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Herhaling en zelfstudie

Lees meer over MQTT op de [Wikipedia-pagina over MQTT](https://wikipedia.org/wiki/MQTT).

Probeer zelf een MQTT-broker te draaien met [Mosquitto](https://www.mosquitto.org) en maak er verbinding mee vanaf je IoT-apparaat en serversoftware.

> 💁 Tip - standaard staat Mosquitto anonieme verbindingen niet toe (dat wil zeggen: verbinding maken zonder gebruikersnaam en wachtwoord), en staat geen verbindingen toe van buiten de computer waarop het wordt uitgevoerd.
> Je kunt dit oplossen met een [`mosquitto.conf` configuratiebestand](https://www.mosquitto.org/man/mosquitto-conf-5.html) met het volgende:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Opdracht

[Vergelijk MQTT met andere communicatieprotocollen en bespreek de verschillen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->