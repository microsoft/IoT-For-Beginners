# Verbind je apparaat met internet

![Een overzicht van deze les in de vorm van een sketchnote](../../../../../translated_images/nl/lesson-4.7344e074ea68fa54.webp)

> Sketchnote van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [Hello IoT-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). De les werd gegeven in 2 video's: een les van 1 uur en een office hour van 1 uur waarin dieper werd ingegaan op onderdelen van de les en vragen werden beantwoord.

[![Les 4: Verbind je apparaat met internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Les 4: Verbind je apparaat met internet - vragenuur](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik op de afbeeldingen hierboven om de video's te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Inleiding

De **I** staat in IoT voor **Internet** - de cloudconnectiviteit en -services die veel van de functies van IoT-apparaten mogelijk maken: van metingen verzamelen van de sensoren die op het apparaat zijn aangesloten tot berichten verzenden om de actuatoren aan te sturen. IoT-apparaten maken doorgaans verbinding met één IoT-cloudservice via een standaardcommunicatieprotocol. Die service is verbonden met de rest van je IoT-toepassing, van AI-services die slimme beslissingen nemen op basis van je gegevens tot webapps voor bediening of rapportage.

> 🎓 Gegevens die van sensoren worden verzameld en naar de cloud worden verzonden, worden telemetrie genoemd.

IoT-apparaten kunnen berichten uit de cloud ontvangen. Vaak bevatten die berichten opdrachten: instructies om een actie uit te voeren, intern (zoals opnieuw opstarten of de firmware bijwerken), of met behulp van een actuator (zoals een lamp inschakelen).

In deze les maak je kennis met enkele communicatieprotocollen die IoT-apparaten kunnen gebruiken om verbinding te maken met de cloud, en met de soorten gegevens die ze kunnen verzenden of ontvangen. Je gaat er ook praktisch mee aan de slag door internetbediening aan je nachtlampje toe te voegen en de besturingslogica voor de led te verplaatsen naar lokaal uitgevoerde 'server'-code.

In deze les behandelen we:

* [Communicatieprotocollen](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Opdrachten](#commands)

## Communicatieprotocollen

Er zijn verschillende populaire communicatieprotocollen die IoT-apparaten gebruiken om met internet te communiceren. De populairste zijn gebaseerd op publish/subscribe-berichten via een broker. De IoT-apparaten maken verbinding met de broker, publiceren telemetrie en abonneren zich op opdrachten. Ook de cloudservices maken verbinding met de broker: ze abonneren zich op alle telemetrieberichten en publiceren opdrachten voor specifieke apparaten of groepen apparaten.

![IoT-apparaten maken verbinding met een broker, publiceren telemetrie en abonneren zich op opdrachten. Cloudservices maken verbinding met de broker, abonneren zich op alle telemetrie en verzenden opdrachten naar specifieke apparaten.](../../../../../translated_images/nl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT is het populairste communicatieprotocol voor IoT-apparaten en wordt in deze les behandeld. Andere protocollen zijn onder meer AMQP en HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) is een lichtgewicht, open standaard voor berichtenuitwisseling waarmee berichten tussen apparaten kunnen worden verzonden. Het protocol werd in 1999 ontworpen om oliepijpleidingen te bewaken en werd 15 jaar later door IBM als open standaard uitgebracht.

MQTT heeft één broker en meerdere clients. Alle clients maken verbinding met de broker, die berichten doorstuurt naar de betreffende clients. Berichten worden via benoemde onderwerpen gerouteerd, in plaats van rechtstreeks naar een afzonderlijke client te worden verzonden. Een client kan publiceren naar een onderwerp; alle clients die zich op dat onderwerp abonneren, ontvangen het bericht.

![Een IoT-apparaat dat telemetrie publiceert op het /telemetrieonderwerp, en de cloudservice die zich op dat onderwerp abonneert](../../../../../translated_images/nl/mqtt.cbf7f21d9adc3e17.webp)

✅ Doe wat onderzoek. Hoe zorg je ervoor dat je MQTT-broker alle berichten aankan als je veel IoT-apparaten hebt?

### Verbind je IoT-apparaat met MQTT

De eerste stap om je nachtlampje via internet te bedienen, is het verbinden met een MQTT-broker.

#### Taak

Verbind je apparaat met een MQTT-broker.

In dit deel van de les verbind je je IoT-nachtlampje met internet, zodat het op afstand kan worden bediend. Later in deze les verzendt je IoT-apparaat via MQTT een telemetriebericht met het lichtniveau naar een openbare MQTT-broker. Servercode die je zelf schrijft, ontvangt dit bericht. Deze code controleert het lichtniveau en stuurt een opdrachtbericht terug naar het apparaat met de instructie om de led in of uit te schakelen.

Een toepassing in de praktijk zou kunnen zijn om gegevens van meerdere lichtsensoren te verzamelen voordat wordt besloten om lampen in te schakelen op een locatie met veel lampen, zoals een stadion. Zo voorkom je dat de lampen worden ingeschakeld als slechts één sensor door een wolk of vogel wordt afgedekt, terwijl de andere sensoren voldoende licht waarnemen.

✅ In welke andere situaties moeten gegevens van meerdere sensoren worden beoordeeld voordat opdrachten worden verzonden?

In plaats van voor deze opdracht zelf een MQTT-broker in te stellen, kun je een openbare testserver gebruiken die [Eclipse Mosquitto](https://www.mosquitto.org)uitvoert, een open-source MQTT-broker. Deze testbroker is openbaar beschikbaar op [test.mosquitto.org](https://test.mosquitto.org), en je hoeft geen account aan te maken. Daardoor is het een uitstekende tool om MQTT-clients en -servers te testen.

> 💁 Deze testbroker is openbaar en niet beveiligd. Iedereen kan meeluisteren naar wat je publiceert, dus gebruik de broker niet voor gegevens die privé moeten blijven

![Een stroomschema van de opdracht waarop te zien is hoe lichtniveaus worden gemeten en gecontroleerd en hoe de led wordt aangestuurd](../../../../../translated_images/nl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Volg de relevante stap hieronder om je apparaat met de MQTT-broker te verbinden:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Eenboardcomputer - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-mqtt.md)

### MQTT verder uitgediept

Onderwerpen kunnen hiërarchisch zijn en clients kunnen zich met jokertekens op verschillende niveaus van de hiërarchie abonneren. Je kunt bijvoorbeeld temperatuurtelemetrieberichten verzenden naar het `/telemetry/temperature` -onderwerp en vochtigheidsberichten naar het `/telemetry/humidity` -onderwerp. Vervolgens kun je je cloudapp abonneren op het `/telemetry/*` -onderwerp om zowel de temperatuur- als de vochtigheidstelemetrieberichten te ontvangen.

Berichten kunnen worden verzonden met een kwaliteitsniveau (QoS), dat bepaalt in welke mate gegarandeerd is dat het bericht wordt ontvangen.

* Hoogstens één keer - het bericht wordt slechts één keer verzonden en de client en broker ondernemen geen verdere stappen om de aflevering te bevestigen (fire-and-forget).
* Ten minste één keer - de afzender verzendt het bericht meerdere keren opnieuw totdat de ontvangst is bevestigd (bevestigde aflevering).
* Precies één keer - de afzender en ontvanger voeren een tweestaps-handshake uit om ervoor te zorgen dat het bericht maar één keer wordt ontvangen (gegarandeerde aflevering).

✅ In welke situaties is een bericht met gegarandeerde aflevering nodig in plaats van een fire-and-forget-bericht?

Hoewel de naam Message Queueing (de letters in MQTT), ondersteunt het protocol eigenlijk geen berichtenwachtrijen. Dit betekent dat een client die de verbinding verbreekt en daarna opnieuw verbinding maakt, geen berichten ontvangt die tijdens de onderbreking zijn verzonden, behalve berichten die de client al was gaan verwerken met het QoS-proces. Berichten kunnen de vlag retained krijgen. Als deze vlag is ingesteld, slaat de MQTT-broker het laatste bericht op dat met deze vlag naar een onderwerp is verzonden, en stuurt het naar clients die zich later op dat onderwerp abonneren. Zo ontvangen clients altijd het nieuwste bericht.

MQTT ondersteunt ook een keepalive-functie die controleert of de verbinding nog actief is tijdens lange perioden tussen berichten.

> 🦟 [Mosquitto van de Eclipse Foundation](https://mosquitto.org) biedt een gratis MQTT-broker die je zelf kunt uitvoeren om met MQTT te experimenteren, evenals een openbare MQTT-broker om je code te testen, gehost op [test.mosquitto.org](https://test.mosquitto.org).

MQTT-verbindingen kunnen openbaar en open zijn, of versleuteld en beveiligd met gebruikersnamen en wachtwoorden of certificaten.

> 💁 MQTT communiceert via TCP/IP, hetzelfde onderliggende netwerkprotocol als HTTP, maar via een andere poort. Je kunt MQTT ook via websockets gebruiken om te communiceren met webapps die in een browser worden uitgevoerd, of in situaties waarin firewalls of andere netwerkregels standaard MQTT-verbindingen blokkeren.

## Telemetrie

Het woord telemetrie is afgeleid van Griekse woorden die op afstand meten betekenen. Telemetrie is het verzamelen van gegevens van sensoren en het verzenden daarvan naar de cloud.

> 💁 Een van de eerste telemetrieapparaten werd in 1874 in Frankrijk uitgevonden. Het stuurde realtime weergegevens en sneeuwhoogtes van de Mont Blanc naar Parijs. Het gebruikte fysieke draden, omdat draadloze technologieën toen nog niet beschikbaar waren.

Laten we terugkijken naar het voorbeeld van de slimme thermostaat uit les 1.

![Een met internet verbonden thermostaat die meerdere kamersensoren gebruikt](../../../../../translated_images/nl/telemetry.21e5d8b97649d2eb.webp)

De thermostaat heeft temperatuursensoren om telemetrie te verzamelen. Waarschijnlijk heeft hij één ingebouwde temperatuursensor en kan hij via een draadloos protocol, zoals [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Een voorbeeld van de telemetriegegevens die hij zou verzenden:

| Naam | Waarde | Beschrijving |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | De temperatuur gemeten door de ingebouwde temperatuursensor van de thermostaat |
| `livingroom_temperature` | 19 °C | De temperatuur gemeten door een externe temperatuursensor met de naam `livingroom` om de kamer aan te geven waarin deze zich bevindt |
| `bedroom_temperature` | 21 °C | De temperatuur gemeten door een externe temperatuursensor met de naam `bedroom` om de kamer aan te geven waarin deze zich bevindt |

De cloudservice kan deze telemetriegegevens vervolgens gebruiken om te bepalen welke opdrachten moeten worden verzonden om de verwarming aan te sturen.

### Telemetrie verzenden vanaf je IoT-apparaat

De volgende stap om je nachtlampje via internet te bedienen, is het verzenden van de telemetrie met het lichtniveau naar de MQTT-broker op een telemetrieonderwerp.

#### Taak - telemetrie verzenden vanaf je IoT-apparaat

Verzend telemetrie met het lichtniveau naar de MQTT-broker.

Gegevens worden als JSON verzonden - een afkorting van JavaScript Object Notation, een standaard voor het coderen van gegevens in tekst met sleutel/-waardeparen.

✅ Als je nog niet eerder met JSON hebt gewerkt, kun je er meer over lezen in de documentatie van [JSON.org](https://www.json.org/).

Volg de relevante stap hieronder om telemetrie vanaf je apparaat naar de MQTT-broker te verzenden:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Eenboardcomputer - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-telemetry.md)

### Telemetrie ontvangen van de MQTT-broker

Telemetrie verzenden heeft weinig zin als er aan de andere kant niemand is om deze te ontvangen. Er moet iets luisteren naar de telemetrie met het lichtniveau om de gegevens te verwerken. Deze 'server'-code is het soort code dat je als onderdeel van een grotere IoT-toepassing op een cloudservice zou implementeren, maar hier voer je de code lokaal uit op je computer (of op je Pi als je daar rechtstreeks codeert). De servercode bestaat uit een Python-app die via MQTT luistert naar telemetrieberichten met lichtniveaus. Later in deze les laat je de app reageren met een opdrachtbericht met de instructie om de led in of uit te schakelen.

✅ Doe wat onderzoek: wat gebeurt er met MQTT-berichten als er geen luisteraar is?

#### Python en VS Code installeren

Als Python en VS Code niet lokaal zijn geïnstalleerd, moet je ze allebei installeren om de servercode te schrijven. Als je een virtueel IoT-apparaat gebruikt of op je Raspberry Pi werkt, kun je deze stap overslaan, omdat alles daar al geïnstalleerd en geconfigureerd hoort te zijn.

##### Taak - Python en VS Code installeren

Installeer Python en VS Code.

1. Installeer Python. Raadpleeg de [downloadpagina van Python](https://www.python.org/downloads/) voor instructies om de nieuwste versie van Python te installeren.

1. Installeer Visual Studio Code (VS Code). Dit is de editor die je gebruikt om de code voor je virtuele apparaat in Python te schrijven. Raadpleeg de [documentatie van VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) voor instructies om VS Code te installeren.

    > 💁 Je mag voor deze lessen elke Python-IDE of -editor gebruiken die je wilt, maar de instructies zijn gebaseerd op het gebruik van VS Code.

1. Installeer de VS Code-extensie Pylance. Deze extensie biedt ondersteuning voor de programmeertaal Python in VS Code. Raadpleeg de [documentatie van de Pylance-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) voor instructies om deze extensie in VS Code te installeren.

#### Een virtuele Python-omgeving configureren

Een van de krachtige functies van Python is de mogelijkheid om [pip-pakketten](https://pypi.org) te installeren - dit zijn codepakketten die door anderen zijn geschreven en op internet zijn gepubliceerd. Je kunt met één opdracht een pip-pakket op je computer installeren en het vervolgens in je code gebruiken. Je gaat pip gebruiken om een pakket te installeren voor communicatie via MQTT.

Standaard is een pakket na installatie overal op je computer beschikbaar. Dit kan problemen met pakketversies veroorzaken, bijvoorbeeld wanneer een toepassing afhankelijk is van een versie van een pakket die niet meer werkt nadat je voor een andere toepassing een nieuwe versie hebt geïnstalleerd. Om dit probleem te omzeilen, kun je een [virtuele Python-omgeving](https://docs.python.org/3/library/venv.html)gebruiken: in feite een kopie van Python in een aparte map. Wanneer je pip-pakketten installeert, worden ze alleen in die map geïnstalleerd.

##### Taak - een virtuele Python-omgeving configureren

Configureer een virtuele Python-omgeving en installeer de MQTT-pip-pakketten.

1. Voer vanuit je terminal of opdrachtprompt op een locatie naar keuze het volgende uit om een nieuwe map te maken en ernaartoe te navigeren:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Voer nu het volgende uit om een virtuele omgeving te maken in de `.venv` map

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Je moet expliciet `python3` aanroepen om de virtuele omgeving aan te maken, voor het geval je naast Python 3 ook Python 2 hebt geïnstalleerd (de nieuwste versie). Als je Python 2 hebt geïnstalleerd, wordt met `python` Python 2 gebruikt in plaats van Python 3

1. Activeer de virtuele omgeving:

    * Op Windows:
        * Voer het volgende uit als je de opdrachtprompt gebruikt, of de opdrachtprompt via Windows Terminal:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Voer het volgende uit als je PowerShell gebruikt:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Voer het volgende uit op macOS of Linux:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Voer deze opdrachten uit vanuit dezelfde locatie als waar je de opdracht hebt uitgevoerd om de virtuele omgeving aan te maken. Je hoeft nooit naar de `.venv` map te navigeren. Voer de activeringsopdracht en alle opdrachten om pakketten te installeren of code uit te voeren altijd uit vanuit de map waarin je de virtuele omgeving hebt aangemaakt.

1. Zodra de virtuele omgeving is geactiveerd, voert de standaardopdracht `python` de versie van Python uit waarmee de virtuele omgeving is gemaakt. Voer het volgende uit om de versie op te vragen:

    ```sh
    python --version
    ```

    De uitvoer ziet er ongeveer als volgt uit:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Gebruik een Python-versie die momenteel wordt ondersteund. Paho-MQTT 2 vereist Python 3.7 of nieuwer. Als je Python-versie te oud is, installeer dan een ondersteunde versie en maak deze virtuele omgeving opnieuw aan.

1. Voer de volgende opdrachten uit om het pip-pakket voor [Paho-MQTT](https://pypi.org/project/paho-mqtt/), een populaire MQTT-bibliotheek, te installeren.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dit pip-pakket wordt alleen in de virtuele omgeving geïnstalleerd en is daarbuiten niet beschikbaar.

#### De servercode schrijven

De servercode kan nu in Python worden geschreven.

##### Taak - de servercode schrijven

Schrijf de servercode.

1. Voer vanuit je terminal of opdrachtprompt, in de virtuele omgeving, het volgende uit om een Python-bestand met de naam `app.py`:

    * Voer het volgende uit vanuit Windows:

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

1. Als de terminal van VS Code al actief is wanneer VS Code wordt gestart, is de virtuele omgeving daarin niet geactiveerd. De eenvoudigste oplossing is de terminal te beëindigen met de knop **Actieve terminalinstantie beëindigen** :

    ![De knop Actieve terminalinstantie beëindigen in VS Code](../../../../../translated_images/nl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Open een nieuwe VS Code-terminal door *Terminal -> Nieuwe terminal te selecteren of op `` CTRL+` ``te drukken. De nieuwe terminal laadt de virtuele omgeving; de aanroep om deze te activeren wordt in de terminal weergegeven. De naam van de virtuele omgeving (`.venv`) wordt ook weergegeven in de opdrachtprompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Open het bestand `app.py` in de VS Code Verkenner en voeg de volgende code toe:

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

1. Zorg ervoor dat je apparaat actief is en telemetrieberichten verzendt. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Berichten die worden ontvangen, worden in de terminal afgedrukt.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Het bestand app.py in de virtuele omgeving nightlight moet actief zijn, zodat het bestand app.py in de virtuele omgeving nightlight-server de verzonden berichten kan ontvangen.

> 💁 Je vindt deze code in de map [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hoe vaak moet telemetrie worden verzonden?

Een belangrijke overweging bij telemetrie is hoe vaak je gegevens moet meten en verzenden. Het antwoord is: dat hangt ervan af. Als je vaak meet, kun je sneller reageren op veranderingen in de metingen, maar verbruik je meer stroom en bandbreedte, genereer je meer gegevens en zijn er meer cloudresources nodig om die te verwerken. Je moet vaak genoeg meten, maar niet te vaak.

Bij een thermostaat is meten om de paar minuten waarschijnlijk meer dan genoeg, omdat temperaturen niet zo vaak veranderen. Als je maar één keer per dag meet, kun je je huis midden op een zonnige dag verwarmen voor de nachttemperatuur. Meet je daarentegen elke seconde, dan krijg je duizenden onnodig dubbele temperatuurmetingen die de internetsnelheid en bandbreedte van gebruikers opslokken (een probleem voor mensen met abonnementen met beperkte bandbreedte), meer stroom verbruiken, wat een probleem kan zijn voor apparaten op batterijen zoals sensoren op afstand, en de kosten verhogen voor de cloudresources die de provider gebruikt om de gegevens te verwerken en op te slaan.

Als je gegevens van machines in een fabriek bewaakt en een defect catastrofale schade en miljoenen dollars aan gederfde inkomsten kan veroorzaken, kan het nodig zijn meerdere keren per seconde te meten. Het is beter om bandbreedte te verspillen dan telemetrie te missen die aangeeft dat een machine moet worden stilgezet en gerepareerd voordat deze kapotgaat.

> 💁 In deze situatie kun je overwegen een edge-apparaat te gebruiken om de telemetrie eerst te verwerken en zo de afhankelijkheid van internet te verminderen.

### Verlies van connectiviteit

Internetverbindingen kunnen onbetrouwbaar zijn en storingen komen vaak voor. Wat moet een IoT-apparaat in zulke omstandigheden doen: de gegevens verliezen of ze opslaan totdat de verbinding is hersteld? Ook hier hangt het antwoord ervan af.

Bij een thermostaat kunnen de gegevens waarschijnlijk worden weggegooid zodra er een nieuwe temperatuurmeting is gedaan. Het verwarmingssysteem heeft er niets aan dat de temperatuur 20 minuten geleden 20,5 °C was als die nu 19 °C is; de huidige temperatuur bepaalt of de verwarming aan of uit moet.

Bij machines wil je de gegevens misschien bewaren, vooral als ze worden gebruikt om trends te herkennen. Er zijn machinelearningmodellen die afwijkingen in gegevensstromen kunnen detecteren door gegevens uit een bepaalde periode te bekijken (zoals het afgelopen uur) en afwijkende gegevens te herkennen. Dit wordt vaak gebruikt voor voorspellend onderhoud, waarbij wordt gezocht naar aanwijzingen dat er binnenkort iets kapot kan gaan, zodat je het kunt repareren of vervangen voordat dat gebeurt. Mogelijk wil je elk stukje telemetrie van een machine verzenden, zodat het op afwijkingen kan worden geanalyseerd. Zodra het IoT-apparaat weer verbinding kan maken, verzendt het dan alle telemetrie die tijdens de internetstoring is gegenereerd.

Ontwerpers van IoT-apparaten moeten ook nagaan of het apparaat bruikbaar blijft tijdens een internetstoring of signaalverlies door de locatie. Een slimme thermostaat moet beperkte beslissingen kunnen nemen om de verwarming te regelen als hij door een storing geen telemetrie naar de cloud kan verzenden.

[![Deze Ferrari is onbruikbaar geworden omdat iemand hem probeerde te upgraden in een ondergrondse ruimte zonder mobiel bereik](../../../../../translated_images/nl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Om MQTT verlies van connectiviteit te laten afhandelen, moeten de apparaat- en servercode ervoor zorgen dat berichten worden afgeleverd als dat nodig is. Je kunt bijvoorbeeld eisen dat op elk verzonden bericht wordt gereageerd met een extra bericht op een antwoordtopic. Als dat niet gebeurt, worden berichten handmatig in een wachtrij geplaatst om later opnieuw te worden verzonden.

## Opdrachten

Opdrachten zijn berichten die vanuit de cloud naar een apparaat worden verzonden met de instructie iets te doen. Meestal gaat het om een bepaalde uitvoer via een actuator, maar het kan ook een instructie voor het apparaat zelf zijn, zoals opnieuw opstarten of extra telemetrie verzamelen en als antwoord op de opdracht terugsturen.

![Een met internet verbonden thermostaat die een opdracht ontvangt om de verwarming aan te zetten](../../../../../translated_images/nl/commands.d6c06bbbb3a02cce.webp)

Een thermostaat kan vanuit de cloud de opdracht krijgen om de verwarming aan te zetten. Op basis van de telemetriegegevens van alle sensoren kan de cloudservice besluiten dat de verwarming aan moet en de bijbehorende opdracht verzenden.

### Opdrachten naar de MQTT-broker verzenden

De volgende stap voor onze via internet bediende nachtlamp is dat de servercode een opdracht terugstuurt naar het IoT-apparaat om het licht te regelen op basis van de gemeten lichtniveaus.

1. Open de servercode in VS Code

1. Voeg de volgende regel toe na de declaratie van `client_telemetry_topic` om te definiëren naar welk topic opdrachten moeten worden verzonden:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Voeg de volgende code toe aan het einde van de functie `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Hiermee wordt een JSON-bericht naar het opdrachtentopic verzonden, met de waarde van `led_on` ingesteld op true of false, afhankelijk van of het lichtniveau lager is dan 300. Als het lichtniveau lager is dan 300, wordt true verzonden om het apparaat de opdracht te geven de led aan te zetten.

1. Voer de code uit zoals hiervoor

1. Pas de lichtniveaus aan die door je fysieke of virtuele apparaat worden gedetecteerd. Ontvangen berichten en verzonden opdrachten worden in de terminal weergegeven:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 De telemetrie en opdrachten worden elk op één topic verzonden. Dit betekent dat telemetrie van meerdere apparaten op hetzelfde telemetrietopic verschijnt en opdrachten voor meerdere apparaten op hetzelfde opdrachtentopic verschijnen. Als je een opdracht naar een specifiek apparaat wilt verzenden, kun je meerdere topics gebruiken met een unieke apparaat-ID in de naam, zoals `/commands/device1`, `/commands/device2`. Zo kan een apparaat luisteren naar berichten die alleen voor dat apparaat bedoeld zijn.

> 💁 Je vindt deze code in de map [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Opdrachten afhandelen op het IoT-apparaat

Nu er opdrachten vanaf de server worden verzonden, kun je code aan het IoT-apparaat toevoegen om deze af te handelen en de led te bedienen.

Volg de toepasselijke stap hieronder om naar opdrachten van de MQTT-broker te luisteren:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Singleboardcomputer - Raspberry Pi/Virtueel IoT-apparaat](single-board-computer-commands.md)

Zodra deze code is geschreven en wordt uitgevoerd, kun je experimenteren met het veranderen van de lichtniveaus. Bekijk de uitvoer van de server en het apparaat en houd de led in de gaten terwijl je de lichtniveaus aanpast.

### Verlies van connectiviteit

Wat moet een cloudservice doen als deze een opdracht moet verzenden naar een IoT-apparaat dat offline is? Ook hier hangt het antwoord ervan af.

Als de nieuwste opdracht een eerdere opdracht vervangt, kunnen de eerdere opdrachten waarschijnlijk worden genegeerd. Als een cloudservice een opdracht verzendt om de verwarming aan te zetten en daarna een opdracht om deze uit te zetten, kan de opdracht om de verwarming aan te zetten worden genegeerd en niet opnieuw worden verzonden.

Als opdrachten in een bepaalde volgorde moeten worden verwerkt, bijvoorbeeld eerst een robotarm omhoog bewegen en daarna een grijper sluiten, moeten ze na herstel van de verbinding in de juiste volgorde worden verzonden.

✅ Hoe kan de apparaat- of servercode ervoor zorgen dat opdrachten indien nodig altijd in de juiste volgorde via MQTT worden verzonden en afgehandeld?

---

## 🚀 Uitdaging

De uitdaging in de afgelopen drie lessen was om zo veel mogelijk IoT-apparaten in je huis, school of werkplek op te sommen en te bepalen of ze zijn gebaseerd op microcontrollers, singleboardcomputers of een combinatie van beide. Denk ook na over de sensoren en actuatoren die ze gebruiken.

Denk voor deze apparaten na over welke berichten ze mogelijk verzenden of ontvangen. Welke telemetrie verzenden ze? Welke berichten of opdrachten kunnen ze ontvangen? Denk je dat ze veilig zijn?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Herhaling en zelfstudie

Lees meer over MQTT op de [Wikipedia-pagina over MQTT](https://wikipedia.org/wiki/MQTT).

Probeer zelf een MQTT-broker te draaien met behulp van [Mosquitto](https://www.mosquitto.org) en maak er vanuit de code op je IoT-apparaat en server verbinding mee.

> 💁 Tip - standaard staat Mosquitto geen anonieme verbindingen toe (oftewel verbinding maken zonder gebruikersnaam en wachtwoord), en staat het geen verbindingen toe vanaf buiten de computer waarop het draait.
> Je kunt dit oplossen met een [`mosquitto.conf` configuratiebestand](https://www.mosquitto.org/man/mosquitto-conf-5.html) met het volgende:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Opdracht

[Vergelijk MQTT met andere communicatieprotocollen en beschrijf de overeenkomsten en verschillen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->