# Tilslut din enhed til internettet

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-4.7344e074ea68fa54.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev undervist som en del af [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen blev undervist som to videoer – en lektion på en time og en spørgetime på en time, hvor vi gik mere i dybden med dele af lektionen og besvarede spørgsmål.

[![Lektion 4: Tilslut din enhed til internettet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lektion 4: Tilslut din enhed til internettet – spørgetime](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klik på billederne ovenfor for at se videoerne

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduktion

Det **I** står for **Internet** – skyforbindelsen og de tjenester, der muliggør mange af IoT-enhedernes funktioner, lige fra at indsamle målinger fra sensorer, der er tilsluttet enheden, til at sende beskeder, der styrer aktuatorerne. IoT-enheder opretter typisk forbindelse til en enkelt IoT-tjeneste i skyen ved hjælp af en standardkommunikationsprotokol, og tjenesten er forbundet med resten af din IoT-applikation – fra AI-tjenester, der træffer intelligente beslutninger ud fra dine data, til webapps til styring eller rapportering.

> 🎓 Data, der indsamles fra sensorer og sendes til skyen, kaldes telemetri.

IoT-enheder kan modtage beskeder fra skyen. Ofte indeholder beskederne kommandoer – det vil sige instruktioner om at udføre en handling, enten internt (f.eks. genstart eller opdatering af firmware), eller ved hjælp af en aktuator (f.eks. at tænde et lys).

I denne lektion introduceres nogle af de kommunikationsprotokoller, som IoT-enheder kan bruge til at oprette forbindelse til skyen, og de typer data, de kan sende eller modtage. Du får også praktisk erfaring med begge dele, når du tilføjer internetstyring til din natlampe og flytter LED-styringslogikken til 'serverkode', der kører lokalt.

I denne lektion gennemgår vi:

* [Kommunikationsprotokoller](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Kommandoer](#commands)

## Kommunikationsprotokoller

Der findes en række populære kommunikationsprotokoller, som IoT-enheder bruger til at kommunikere med internettet. De mest populære er baseret på meddelelsesbaseret publicering/og abonnement via en eller anden form for broker. IoT-enhederne opretter forbindelse til brokeren, publicerer telemetri og abonnerer på kommandoer. Skytjenesterne opretter også forbindelse til brokeren, abonnerer på alle telemetribeskeder og publicerer kommandoer enten til bestemte enheder eller til grupper af enheder.

![IoT-enheder opretter forbindelse til en broker, publicerer telemetri og abonnerer på kommandoer. Skytjenester opretter forbindelse til brokeren, abonnerer på al telemetri og sender kommandoer til bestemte enheder.](../../../../../translated_images/da/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT er den mest populære kommunikationsprotokol til IoT-enheder og gennemgås i denne lektion. Andre protokoller omfatter AMQP og HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) er en letvægtsmeddelelsesprotokol med åben standard, der kan sende beskeder mellem enheder. Den blev udviklet i 1999 til overvågning af olieledninger og blev 15 år senere udgivet som en åben standard af IBM.

MQTT har én broker og flere klienter. Alle klienter opretter forbindelse til brokeren, som videresender beskeder til de relevante klienter. Beskeder videresendes ved hjælp af navngivne emner i stedet for at blive sendt direkte til en enkelt klient. En klient kan publicere til et emne, og alle klienter, der abonnerer på emnet, modtager beskeden.

![En IoT-enhed publicerer telemetri på /telemetriemnet, og skytjenesten abonnerer på dette emne](../../../../../translated_images/da/mqtt.cbf7f21d9adc3e17.webp)

✅ Undersøg sagen. Hvis du har mange IoT-enheder, hvordan kan du så sikre, at din MQTT-broker kan håndtere alle beskederne?

### Tilslut din IoT-enhed til MQTT

Det første trin i at tilføje internetstyring til din natlampe er at tilslutte den til en MQTT-broker.

#### Opgave

Tilslut din enhed til en MQTT-broker.

I denne del af lektionen tilslutter du din IoT-natlampe til internettet, så den kan fjernstyres. Senere i lektionen sender din IoT-enhed en telemetribesked med lysniveauet via MQTT til en offentlig MQTT-broker. Beskeden modtages af noget serverkode, som du skriver. Koden kontrollerer lysniveauet og sender en kommandobesked tilbage til enheden med besked om at tænde eller slukke LED'en.

Et eksempel på anvendelse i praksis kunne være at indsamle data fra flere lyssensorer, før man beslutter sig for at tænde lys på et sted med mange lamper, f.eks. et stadion. Det kan forhindre, at lyset tændes, hvis kun én sensor er dækket af skyer eller en fugl, mens de andre sensorer registrerer tilstrækkeligt med lys.

✅ Hvilke andre situationer kræver, at data fra flere sensorer vurderes, før der sendes kommandoer?

I stedet for at skulle håndtere kompleksiteten ved at opsætte en MQTT-broker som en del af denne opgave kan du bruge en offentlig testserver, der kører [Eclipse Mosquitto](https://www.mosquitto.org), en MQTT-broker med åben kildekode. Denne testbroker er offentligt tilgængelig på [test.mosquitto.org](https://test.mosquitto.org), og det er ikke nødvendigt at oprette en konto, så den er et godt værktøj til at teste MQTT-klienter og -servere.

> 💁 Denne testbroker er offentlig og ikke sikker. Alle kan lytte med på det, du publicerer, så den bør ikke bruges til data, der skal holdes private

![Et flowdiagram over opgaven, der viser, hvordan lysniveauer aflæses og kontrolleres, og hvordan LED'en styres](../../../../../translated_images/da/assignment-1-internet-flow.3256feab5f052fd2.webp)

Følg det relevante trin nedenfor for at tilslutte din enhed til MQTT-brokeren:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-mqtt.md)

### En dybere gennemgang af MQTT

Emner kan have et hierarki, og klienter kan abonnere på forskellige niveauer i hierarkiet ved hjælp af jokertegn. Du kan f.eks. sende temperaturtelemetribeskeder til `/telemetry/temperature` emnet og luftfugtighedsbeskeder til `/telemetry/humidity` emnet og derefter abonnere på `/telemetry/*` emnet i din skyapp for at modtage både temperatur- og luftfugtighedstelemetribeskeder.

Beskeder kan sendes med en servicekvalitet (QoS), som bestemmer, hvilken garanti der er for, at beskeden modtages.

* Højst én gang – beskeden sendes kun én gang, og klienten og brokeren tager ingen yderligere skridt for at bekræfte leveringen (send og glem).
* Mindst én gang – afsenderen prøver at sende beskeden igen flere gange, indtil den modtager en bekræftelse (bekræftet levering).
* Præcis én gang – afsenderen og modtageren udfører et totrins-håndtryk for at sikre, at der kun modtages én kopi af beskeden (garanteret levering).

✅ I hvilke situationer kan en besked med garanteret levering være nødvendig frem for en besked, der blot sendes og glemmes?

Selvom navnet er Message Queueing (initialerne i MQTT), understøtter protokollen faktisk ikke meddelelseskøer. Det betyder, at hvis en klient afbryder forbindelsen og senere opretter forbindelse igen, modtager den ikke beskeder, der blev sendt, mens forbindelsen var afbrudt, bortset fra beskeder, som den allerede var begyndt at behandle ved hjælp af QoS-processen. Beskeder kan have et flag, der angiver, at de skal bevares. Hvis det er slået til, gemmer MQTT-brokeren den seneste besked, der er sendt på et emne med dette flag, og sender den til klienter, der senere abonnerer på emnet. På den måde får klienterne altid den nyeste besked.

MQTT understøtter også en keep-alive-funktion, der kontrollerer, om forbindelsen stadig er aktiv under lange pauser mellem beskeder.

> 🦟 [Mosquitto fra Eclipse Foundation](https://mosquitto.org) tilbyder en gratis MQTT-broker, som du selv kan køre for at eksperimentere med MQTT, samt en offentlig MQTT-broker, som du kan bruge til at teste din kode, hostet på [test.mosquitto.org](https://test.mosquitto.org).

MQTT-forbindelser kan være offentlige og åbne eller krypterede og sikrede ved hjælp af brugernavne og adgangskoder eller certifikater.

> 💁 MQTT kommunikerer via TCP/IP, den samme underliggende netværksprotokol som HTTP, men på en anden port. Du kan også bruge MQTT via websockets til at kommunikere med webapps, der kører i en browser, eller i situationer, hvor firewalls eller andre netværksregler blokerer for standard-MQTT-forbindelser.

## Telemetri

Ordet telemetri stammer fra græske rødder, der betyder at måle på afstand. Telemetri er indsamling af data fra sensorer og afsendelse af dem til skyen.

> 💁 En af de tidligste telemetrienheder blev opfundet i Frankrig i 1874 og sendte vejrdata og snedybder i realtid fra Mont Blanc til Paris. Den brugte fysiske ledninger, da trådløs teknologi ikke fandtes på det tidspunkt.

Lad os vende tilbage til eksemplet med den smarte termostat fra lektion 1.

![En internetforbundet termostat, der bruger flere rumfølere](../../../../../translated_images/da/telemetry.21e5d8b97649d2eb.webp)

Termostaten har temperatursensorer til at indsamle telemetri. Den har sandsynligvis én indbygget temperatursensor, og den kan være forbundet til flere eksterne temperatursensorer via en trådløs protokol som f.eks. [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Et eksempel på de telemetridata, den kunne sende, er:

| Navn | Værdi | Beskrivelse |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperaturen målt af termostatens indbyggede temperatursensor |
| `livingroom_temperature` | 19 °C | Temperaturen målt af en ekstern temperatursensor, der har fået et navn `livingroom` for at angive, hvilket rum den befinder sig i |
| `bedroom_temperature` | 21 °C | Temperaturen målt af en ekstern temperatursensor, der har fået et navn `bedroom` for at angive, hvilket rum den befinder sig i |

Skytjenesten kan derefter bruge disse telemetridata til at beslutte, hvilke kommandoer der skal sendes for at styre opvarmningen.

### Send telemetri fra din IoT-enhed

Næste trin i at tilføje internetstyring til din natlampe er at sende telemetri om lysniveauet til MQTT-brokeren på et telemetriemne.

#### Opgave – send telemetri fra din IoT-enhed

Send telemetri om lysniveauet til MQTT-brokeren.

Data sendes kodet som JSON – en forkortelse for JavaScript Object Notation, en standard til kodning af data som tekst ved hjælp af nøgle/værdi-par.

✅ Hvis du ikke er stødt på JSON før, kan du læse mere om det i [dokumentationen på JSON.org](https://www.json.org/).

Følg det relevante trin nedenfor for at sende telemetri fra din enhed til MQTT-brokeren:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-telemetry.md)

### Modtag telemetri fra MQTT-brokeren

Det giver ingen mening at sende telemetri, hvis der ikke er nogen i den anden ende til at modtage den. Der skal være noget, der lytter efter telemetrien om lysniveauet, så dataene kan behandles. Denne 'serverkode' er den type kode, du ville installere på en skytjeneste som en del af en større IoT-applikation, men her skal du køre koden lokalt på din computer (eller på din Pi, hvis du programmerer direkte på den). Serverkoden består af en Python-app, der lytter efter MQTT-telemetribeskeder med lysniveauer. Senere i lektionen får du den til at svare med en kommandobesked, der instruerer enheden i at tænde eller slukke LED'en.

✅ Undersøg sagen: Hvad sker der med MQTT-beskeder, hvis der ikke er nogen lytter?

#### Installer Python og VS Code

Hvis du ikke har Python og VS Code installeret lokalt, skal du installere dem begge for at kunne skrive serverkoden. Hvis du bruger en virtuel IoT-enhed eller arbejder på din Raspberry Pi, kan du springe dette trin over, da de allerede burde være installeret og konfigureret.

##### Opgave – installer Python og VS Code

Installer Python og VS Code.

1. Installer Python. Se [siden med Python-downloads](https://www.python.org/downloads/) for instruktioner i, hvordan du installerer den nyeste version af Python.

1. Installer Visual Studio Code (VS Code). Dette er det redigeringsprogram, du skal bruge til at skrive koden til din virtuelle enhed i Python. Se [dokumentationen til VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruktioner i, hvordan du installerer VS Code.

    > 💁 Du kan frit bruge et hvilket som helst Python-IDE eller redigeringsprogram til disse lektioner, hvis du foretrækker et bestemt værktøj, men instruktionerne i lektionerne tager udgangspunkt i VS Code.

1. Installer VS Code-udvidelsen Pylance. Dette er en udvidelse til VS Code, der giver sprogunderstøttelse til Python. Se [dokumentationen til Pylance-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruktioner i, hvordan du installerer denne udvidelse i VS Code.

#### Konfigurer et virtuelt Python-miljø

En af Pythons stærke funktioner er muligheden for at installere [pip-pakker](https://pypi.org) – det er kodepakker, som andre har skrevet og udgivet på internettet. Du kan installere en pip-pakke på din computer med én kommando og derefter bruge pakken i din kode. Du skal bruge pip til at installere en pakke, der gør det muligt at kommunikere via MQTT.

Som standard er en pakke tilgængelig overalt på computeren, når du installerer den, og det kan føre til problemer med pakkeversioner – for eksempel hvis et program afhænger af en version af en pakke, der går i stykker, når du installerer en ny version til et andet program. Du kan omgå dette problem ved at bruge et [virtuelt Python-miljø](https://docs.python.org/3/library/venv.html), som grundlæggende er en kopi af Python i en dedikeret mappe. Når du installerer pip-pakker, installeres de kun i den mappe.

##### Opgave – konfigurer et virtuelt Python-miljø

Konfigurer et virtuelt Python-miljø, og installer MQTT-pip-pakkerne.

1. Kør følgende kommando i en terminal eller kommandolinje på en placering efter eget valg for at oprette en ny mappe og gå til den:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Kør derefter følgende for at oprette et virtuelt miljø i mappen `.venv` mappe

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du skal angive `python3` eksplicit for at oprette det virtuelle miljø, for en sikkerheds skyld hvis du har Python 2 installeret ud over Python 3 (den nyeste version). Hvis du har Python2 installeret, vil kald af `python` bruge Python 2 i stedet for Python 3

1. Aktivér det virtuelle miljø:

    * På Windows:
        * Hvis du bruger Kommandoprompt eller Kommandoprompt via Windows Terminal, skal du køre:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Hvis du bruger PowerShell, skal du køre:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * På macOS eller Linux skal du køre:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Disse kommandoer skal køres fra samme placering, som du kørte kommandoen til at oprette det virtuelle miljø fra. Du behøver aldrig at gå ind i mappen `.venv` . Du skal altid køre aktiveringskommandoen og eventuelle kommandoer til installation af pakker eller kørsel af kode fra den mappe, du befandt dig i, da du oprettede det virtuelle miljø.

1. Når det virtuelle miljø er blevet aktiveret, vil standardkommandoen `python` køre den version af Python, der blev brugt til at oprette det virtuelle miljø. Kør følgende for at få versionen:

    ```sh
    python --version
    ```

    Outputtet vil ligne følgende:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Brug en aktuelt understøttet Python-version. Paho-MQTT 2 kræver Python 3.7 eller nyere. Hvis din Python-version er for gammel, skal du installere en understøttet version og oprette dette virtuelle miljø igen.

1. Kør følgende kommandoer for at installere pip-pakken til [Paho-MQTT](https://pypi.org/project/paho-mqtt/), et populært MQTT-bibliotek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Denne pip-pakke installeres kun i det virtuelle miljø og vil ikke være tilgængelig uden for det.

#### Skriv serverkoden

Nu kan serverkoden skrives i Python.

##### Opgave – skriv serverkoden

Skriv serverkoden.

1. Kør følgende i det virtuelle miljø fra en terminal eller kommandolinje for at oprette en Python-fil med navnet `app.py`:

    * Kør følgende fra Windows:

        ```cmd
        type nul > app.py
        ```

    * Kør følgende på macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Åbn den aktuelle mappe i VS Code:

    ```sh
    code .
    ```

1. Når VS Code starter, aktiverer det det virtuelle Python-miljø. Det vises på statuslinjen nederst:

    ![VS Code, der viser det valgte virtuelle miljø](../../../../../translated_images/da/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Hvis VS Code-terminalen allerede kører, når VS Code starter, vil det virtuelle miljø ikke være aktiveret i den. Det nemmeste er at afslutte terminalen ved hjælp af knappen **Afslut den aktive terminalinstans** :

    ![Knappen Afslut den aktive terminalinstans i VS Code](../../../../../translated_images/da/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start en ny VS Code-terminal ved at vælge *Terminal –> Ny terminal eller ved at trykke på `` CTRL+` ``. Den nye terminal indlæser det virtuelle miljø, og kommandoen til aktivering vises i terminalen. Navnet på det virtuelle miljø (`.venv`) vises også i prompten:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Åbn filen `app.py` fra VS Code Stifinder, og tilføj følgende kode:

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

    Erstat `<ID>` på linje 6 med det unikke ID, du brugte, da du oprettede din enhedskode.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Kør følgende i VS Code-terminalen for at køre din Python-app:

    ```sh
    python app.py
    ```

    Appen begynder at lytte efter meddelelser fra IoT-enheden.

1. Sørg for, at din enhed kører og sender telemetrimeddelelser. Justér lysniveauerne, som din fysiske eller virtuelle enhed registrerer. Modtagne meddelelser udskrives i terminalen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Filen app.py i det virtuelle nightlight-miljø skal køre, for at filen app.py i det virtuelle nightlight-server-miljø kan modtage de meddelelser, der sendes.

> 💁 Du kan finde denne kode i mappen [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hvor ofte skal telemetri sendes?

En vigtig overvejelse i forbindelse med telemetri er, hvor ofte dataene skal måles og sendes. Svaret er: Det kommer an på. Hvis du måler ofte, kan du reagere hurtigere på ændringer i målingerne, men du bruger mere strøm og båndbredde, genererer flere data og har brug for flere cloudressourcer til at behandle dem. Du skal måle ofte nok, men ikke for ofte.

For en termostat er det sandsynligvis mere end nok at måle hvert par minutter, da temperaturen ikke ændrer sig så ofte. Hvis du kun måler én gang om dagen, kan du ende med at opvarme dit hus til nattemperatur midt på en solrig dag. Hvis du derimod måler hvert sekund, får du tusindvis af unødvendige gentagne temperaturmålinger, som bruger brugernes internethastighed og båndbredde (et problem for personer med abonnementer med begrænset båndbredde), bruger mere strøm, hvilket kan være et problem for batteridrevne enheder som fjernsensorer, og øger udbydernes omkostninger til cloudressourcer, der behandler og lagrer målingerne.

Hvis du overvåger data fra maskiner på en fabrik, hvor et nedbrud kan forårsage katastrofale skader og millioner af dollars i tabt omsætning, kan det være nødvendigt at måle flere gange i sekundet. Det er bedre at spilde båndbredde end at gå glip af telemetri, der viser, at en maskine skal stoppes og repareres, før den går i stykker.

> 💁 I denne situation kan du overveje at bruge en edge-enhed til først at behandle telemetrien for at mindske afhængigheden af internettet.

### Tab af forbindelse

Internetforbindelser kan være ustabile, og afbrydelser er almindelige. Hvad skal en IoT-enhed gøre under sådanne omstændigheder – skal den miste dataene, eller skal den gemme dem, indtil forbindelsen er genoprettet? Svaret er igen: Det kommer an på.

For en termostat kan dataene sandsynligvis kasseres, så snart en ny temperaturmåling er foretaget. Hvis temperaturen nu er 19 °C, er det ligegyldigt for varmesystemet, at den var 20,5 °C for 20 minutter siden. Det er den aktuelle temperatur, der afgør, om varmen skal være tændt eller slukket.

For maskiner vil du måske gerne gemme dataene, især hvis de bruges til at finde tendenser. Der findes maskinlæringsmodeller, som kan registrere anomalier i datastrømme ved at se på data fra en bestemt tidsperiode (såsom den seneste time) og finde unormale data. Dette bruges ofte til prædiktiv vedligeholdelse, hvor man leder efter tegn på, at noget snart kan gå i stykker, så det kan repareres eller udskiftes, inden det sker. Du vil måske gerne sende alle telemetridata fra en maskine, så de kan behandles med henblik på anomalidetektion. Når IoT-enheden igen kan oprette forbindelse, sender den derfor al den telemetri, der blev genereret under internetafbrydelsen.

Designere af IoT-enheder bør også overveje, om enheden kan bruges under en internetafbrydelse eller et signaltab, der skyldes dens placering. En smarttermostat bør kunne træffe nogle begrænsede beslutninger om styring af varmen, hvis den ikke kan sende telemetri til skyen på grund af en afbrydelse.

[![Denne Ferrari blev gjort ubrugelig, fordi nogen forsøgte at opgradere den under jorden, hvor der ikke er mobildækning](../../../../../translated_images/da/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

For at MQTT kan håndtere et tab af forbindelse, skal enheds- og serverkoden sørge for, at meddelelser leveres, hvis det er nødvendigt. Det kan for eksempel gøres ved at kræve, at alle sendte meddelelser besvares med yderligere meddelelser på et svartopic. Hvis der ikke kommer svar, sættes meddelelserne manuelt i kø, så de kan sendes igen senere.

## Kommandoer

Kommandoer er meddelelser, der sendes fra skyen til en enhed for at instruere den i at gøre noget. Oftest indebærer det en eller anden form for output via en aktuator, men det kan også være en instruktion til selve enheden, for eksempel om at genstarte eller indsamle ekstra telemetri og returnere den som svar på kommandoen.

![En internetforbundet termostat modtager en kommando om at tænde for varmen](../../../../../translated_images/da/commands.d6c06bbbb3a02cce.webp)

En termostat kan modtage en kommando fra skyen om at tænde for varmen. På baggrund af telemetridata fra alle sensorerne beslutter cloudtjenesten måske, at varmen skal være tændt, og sender derfor den relevante kommando.

### Send kommandoer til MQTT-brokeren

Næste trin for vores internetstyrede natlampe er, at serverkoden sender en kommando tilbage til IoT-enheden for at styre lyset ud fra de lysniveauer, den registrerer.

1. Åbn serverkoden i VS Code

1. Tilføj følgende linje efter erklæringen af `client_telemetry_topic` for at angive, hvilket topic kommandoer skal sendes til:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Tilføj følgende kode i slutningen af funktionen `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Dette sender en JSON-meddelelse til kommandotopic'et med værdien `led_on` sat til true eller false, afhængigt af om lysniveauet er under 300. Hvis lysniveauet er under 300, sendes true for at instruere enheden i at tænde LED'en.

1. Kør koden som før

1. Justér lysniveauerne, som din fysiske eller virtuelle enhed registrerer. Modtagne meddelelser og sendte kommandoer vises i terminalen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri og kommandoer sendes hver på ét topic. Det betyder, at telemetri fra flere enheder vises på det samme telemetritopic, og at kommandoer til flere enheder vises på det samme kommandotopic. Hvis du vil sende en kommando til en bestemt enhed, kan du bruge flere topics med navne, der indeholder et unikt enheds-id, såsom `/commands/device1`, `/commands/device2`. På den måde kan en enhed lytte efter meddelelser, der kun er beregnet til den pågældende enhed.

> 💁 Du kan finde denne kode i mappen [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Håndter kommandoer på IoT-enheden

Nu, hvor der sendes kommandoer fra serveren, kan du tilføje kode til IoT-enheden, så den kan håndtere dem og styre LED'en.

Følg det relevante trin nedenfor for at lytte efter kommandoer fra MQTT-brokeren:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enkeltkortscomputer – Raspberry Pi/Virtuel IoT-enhed](single-board-computer-commands.md)

Når denne kode er skrevet og kører, kan du eksperimentere med at ændre lysniveauerne. Hold øje med outputtet fra serveren og enheden samt LED'en, mens du ændrer lysniveauerne.

### Tab af forbindelse

Hvad skal en cloudtjeneste gøre, hvis den skal sende en kommando til en IoT-enhed, der er offline? Svaret er igen: Det kommer an på.

Hvis den nyeste kommando tilsidesætter en tidligere, kan de tidligere kommandoer sandsynligvis ignoreres. Hvis en cloudtjeneste sender en kommando om at tænde for varmen og derefter sender en kommando om at slukke den, kan tænd-kommandoen ignoreres og ikke sendes igen.

Hvis kommandoerne skal behandles i rækkefølge, for eksempel først flytte en robotarm op og derefter lukke en griber, skal de sendes i rækkefølge, når forbindelsen er genoprettet.

✅ Hvordan kan enheds- eller serverkoden sikre, at kommandoer altid sendes og håndteres i den rigtige rækkefølge via MQTT, hvis det er nødvendigt?

---

## 🚀 Udfordring

Udfordringen i de seneste tre lektioner var at opremse så mange IoT-enheder i dit hjem, på din skole eller på din arbejdsplads som muligt og afgøre, om de er bygget op omkring mikrokontrollere eller enkeltkortscomputere eller måske en blanding af begge dele. Tænk også over, hvilke sensorer og aktuatorer de bruger.

Tænk over, hvilke meddelelser disse enheder muligvis sender eller modtager. Hvilken telemetri sender de? Hvilke meddelelser eller kommandoer modtager de måske? Tror du, at de er sikre?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Gennemgang og selvstudium

Læs mere om MQTT på [MQTT-siden på Wikipedia.](https://wikipedia.org/wiki/MQTT).

Prøv selv at køre en MQTT-broker ved hjælp af [Mosquitto](https://www.mosquitto.org) og opret forbindelse til den fra din IoT-enhed og serverkode.

> 💁 Tip - som standard tillader Mosquitto ikke anonyme forbindelser (det vil sige forbindelser uden brugernavn og adgangskode), og tillader ikke forbindelser udefra den computer, det kører på.
> Du kan løse dette med en [`mosquitto.conf` konfigurationsfil](https://www.mosquitto.org/man/mosquitto-conf-5.html) med følgende:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Opgave

[Sammenlign MQTT med andre kommunikationsprotokoller, og redegør for forskellene](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->