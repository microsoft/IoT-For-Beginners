# Koble enheten din til Internett

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-4.7344e074ea68fa54.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

Denne leksjonen ble undervist som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Leksjonen ble undervist som to videoer – en leksjon på én time og en kontortime på én time, der vi gikk dypere inn på deler av leksjonen og besvarte spørsmål.

[![Leksjon 4: Koble enheten din til Internett](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Leksjon 4: Koble enheten din til Internett – kontortime](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klikk på bildene ovenfor for å se videoene

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduksjon

Bokstaven **I** i IoT står for **Internet** – skytilkoblingen og tjenestene som muliggjør mange av funksjonene til IoT-enheter, fra å samle inn målinger fra sensorene som er koblet til enheten, til å sende meldinger for å styre aktuatorene. IoT-enheter kobler seg vanligvis til én enkelt IoT-skytjeneste ved hjelp av en standard kommunikasjonsprotokoll, og denne tjenesten er koblet til resten av IoT-applikasjonen din – fra AI-tjenester som tar smarte beslutninger basert på dataene dine, til nettapper for styring eller rapportering.

> 🎓 Data som samles inn fra sensorer og sendes til skyen, kalles telemetri.

IoT-enheter kan motta meldinger fra skyen. Ofte inneholder meldingene kommandoer – det vil si instruksjoner om å utføre en handling, enten internt (for eksempel å starte på nytt eller oppdatere fastvaren)eller ved hjelp av en aktuator (for eksempel å slå på et lys).

Denne leksjonen introduserer noen av kommunikasjonsprotokollene IoT-enheter kan bruke til å koble seg til skyen, og typene data de kan sende eller motta. Du får også prøve deg på begge deler ved å legge til Internett-styring i nattlampen din og flytte LED-styringslogikken til «serverkode» som kjøres lokalt.

I denne leksjonen skal vi gå gjennom:

* [Kommunikasjonsprotokoller](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Kommandoer](#commands)

## Kommunikasjonsprotokoller

Det finnes en rekke populære kommunikasjonsprotokoller som IoT-enheter bruker til å kommunisere med Internett. De mest populære bygger på meldinger basert på publisering/og abonnement via en eller annen type broker. IoT-enhetene kobler seg til brokeren, publiserer telemetri og abonnerer på kommandoer. Skytjenestene kobler seg også til brokeren og abonnerer på alle telemetrimeldingene, og publiserer kommandoer enten til bestemte enheter eller til grupper av enheter.

![IoT-enheter kobler seg til en broker, publiserer telemetri og abonnerer på kommandoer. Skytjenester kobler seg til brokeren, abonnerer på all telemetri og sender kommandoer til bestemte enheter.](../../../../../translated_images/no/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT er den mest populære kommunikasjonsprotokollen for IoT-enheter og omtales i denne leksjonen. Andre protokoller omfatter AMQP og HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) er en lettvekts meldingsprotokoll med åpen standard som kan sende meldinger mellom enheter. Den ble utviklet i 1999 for å overvåke oljerørledninger, før IBM ga den ut som en åpen standard 15 år senere.

MQTT har én broker og flere klienter. Alle klientene kobler seg til brokeren, og brokeren videresender meldinger til de aktuelle klientene. Meldinger rutes ved hjelp av navngitte emner, i stedet for å sendes direkte til en bestemt klient. En klient kan publisere til et emne, og alle klienter som abonnerer på dette emnet, mottar meldingen.

![IoT-enhet som publiserer telemetri på /telemetriemnet, og skytjenesten som abonnerer på dette emnet](../../../../../translated_images/no/mqtt.cbf7f21d9adc3e17.webp)

✅ Gjør litt research. Hvis du har mange IoT-enheter, hvordan kan du sørge for at MQTT-brokeren din kan håndtere alle meldingene?

### Koble IoT-enheten din til MQTT

Det første trinnet for å legge til Internett-styring i nattlampen din er å koble den til en MQTT-broker.

#### Oppgave

Koble enheten din til en MQTT-broker.

I denne delen av leksjonen kobler du IoT-nattlampen din til Internett, slik at den kan fjernstyres. Senere i leksjonen sender IoT-enheten din en telemetrimelding via MQTT til en offentlig MQTT-broker med lysnivået. Meldingen hentes opp av serverkode du skal skrive. Denne koden sjekker lysnivået og sender en kommandomelding tilbake til enheten med beskjed om å slå LED-en på eller av.

Et mulig bruksområde for et slikt oppsett i den virkelige verden er å samle inn data fra flere lyssensorer før man bestemmer seg for å slå på lysene på et sted med mange lys, for eksempel et stadion. Dette kan forhindre at lysene slås på hvis bare én sensor er dekket av skyer eller en fugl, mens de andre sensorene registrerer nok lys.

✅ Hvilke andre situasjoner krever at data fra flere sensorer vurderes før kommandoer sendes?

I stedet for å håndtere kompleksiteten ved å sette opp en MQTT-broker som en del av denne oppgaven, kan du bruke en offentlig testserver som kjører [Eclipse Mosquitto](https://www.mosquitto.org), en MQTT-broker med åpen kildekode. Denne testbrokeren er offentlig tilgjengelig på [test.mosquitto.org](https://test.mosquitto.org), og krever ikke at du oppretter en konto. Derfor er den et godt verktøy for å teste MQTT-klienter og -servere.

> 💁 Denne testbrokeren er offentlig og usikret. Hvem som helst kan lytte til det du publiserer, så den bør ikke brukes med data som må holdes private

![Et flytskjema for oppgaven som viser at lysnivåene leses og kontrolleres, og at LED-en styres](../../../../../translated_images/no/assignment-1-internet-flow.3256feab5f052fd2.webp)

Følg det aktuelle trinnet nedenfor for å koble enheten din til MQTT-brokeren:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-mqtt.md)

### Et dypere dykk i MQTT

Emner kan ha et hierarki, og klienter kan abonnere på ulike nivåer i hierarkiet ved hjelp av jokertegn. Du kan for eksempel sende temperaturlmeldinger for telemetri til `/telemetry/temperature` -emnet og fuktighetsmeldinger til `/telemetry/humidity` -emnet, og deretter abonnere på `/telemetry/*` -emnet i skyappen din for å motta både temperatur- og fuktighetstelemetrimeldingene.

Meldinger kan sendes med en tjenestekvalitet (QoS), som bestemmer hvilken garanti som gis for at meldingen blir mottatt.

* Høyst én gang – meldingen sendes bare én gang, og klienten og brokeren gjør ikke noe mer for å bekrefte leveringen (send og glem).
* Minst én gang – avsenderen prøver å sende meldingen på nytt flere ganger til den mottar en bekreftelse (bekreftet levering).
* Nøyaktig én gang – avsenderen og mottakeren gjennomfører en totrinns håndtrykkprosess for å sikre at bare én kopi av meldingen mottas (garantert levering).

✅ I hvilke situasjoner kan en melding med garantert levering være nødvendig i stedet for en melding med «send og glem»?

Selv om navnet er Message Queueing (initialene i MQTT), støtter den faktisk ikke meldingskøer. Det betyr at hvis en klient kobler fra og deretter kobler til igjen, mottar den ikke meldingene som ble sendt mens den var frakoblet, med unntak av meldinger den allerede hadde begynt å behandle ved hjelp av QoS-prosessen. Meldinger kan ha et beholdt-flagg. Hvis dette er satt, lagrer MQTT-brokeren den siste meldingen som ble sendt på et emne med dette flagget, og sender den til klienter som senere abonnerer på emnet. På denne måten får klientene alltid den nyeste meldingen.

MQTT støtter også en funksjon for å holde forbindelsen aktiv, som kontrollerer om tilkoblingen fortsatt er aktiv i lange perioder mellom meldinger.

> 🦟 [Mosquitto fra Eclipse Foundation](https://mosquitto.org) tilbyr en gratis MQTT-broker som du kan kjøre selv for å eksperimentere med MQTT, i tillegg til en offentlig MQTT-broker du kan bruke til å teste koden din, tilgjengelig på [test.mosquitto.org](https://test.mosquitto.org).

MQTT-tilkoblinger kan være offentlige og åpne, eller krypterte og sikret med brukernavn og passord eller sertifikater.

> 💁 MQTT kommuniserer over TCP/IP, den samme underliggende nettverksprotokollen som HTTP, men på en annen port. Du kan også bruke MQTT over WebSockets for å kommunisere med nettapper som kjører i en nettleser, eller i situasjoner der brannmurer eller andre nettverksregler blokkerer vanlige MQTT-tilkoblinger.

## Telemetri

Ordet telemetri har røtter i gresk og betyr å måle på avstand. Telemetri er det å samle inn data fra sensorer og sende dem til skyen.

> 💁 En av de tidligste telemetrienhetene ble oppfunnet i Frankrike i 1874 og sendte værdata i sanntid og snødybder fra Mont Blanc til Paris. Den brukte fysiske ledninger, siden trådløs teknologi ikke var tilgjengelig på den tiden.

La oss se tilbake på eksempelet med den smarte termostaten fra leksjon 1.

![En Internett-tilkoblet termostat med flere romsensorer](../../../../../translated_images/no/telemetry.21e5d8b97649d2eb.webp)

Termostaten har temperatursensorer som samler inn telemetri. Den vil sannsynligvis ha én innebygd temperatursensor, og den kan koble seg til flere eksterne temperatursensorer via en trådløs protokoll, for eksempel [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Et eksempel på telemetridataene den kan sende, er:

| Navn | Verdi | Beskrivelse |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperaturen målt av den innebygde temperatursensoren i termostaten |
| `livingroom_temperature` | 19 °C | Temperaturen målt av en ekstern temperatursensor som har fått navnet `livingroom` for å identifisere rommet den befinner seg i |
| `bedroom_temperature` | 21 °C | Temperaturen målt av en ekstern temperatursensor som har fått navnet `bedroom` for å identifisere rommet den befinner seg i |

Skytjenesten kan deretter bruke disse telemetridataene til å avgjøre hvilke kommandoer som skal sendes for å styre oppvarmingen.

### Send telemetri fra IoT-enheten din

Det neste trinnet for å legge til Internett-styring i nattlampen din er å sende telemetri om lysnivået til MQTT-brokeren på et telemetriemne.

#### Oppgave – send telemetri fra IoT-enheten din

Send telemetri om lysnivået til MQTT-brokeren.

Data sendes kodet som JSON – en forkortelse for JavaScript Object Notation, en standard for å kode data i tekst ved hjelp av nøkkel/og verdipar.

✅ Hvis du ikke har kommet over JSON før, kan du lese mer om det i [dokumentasjonen på JSON.org](https://www.json.org/).

Følg det aktuelle trinnet nedenfor for å sende telemetri fra enheten din til MQTT-brokeren:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-telemetry.md)

### Motta telemetri fra MQTT-brokeren

Det er ingen vits i å sende telemetri hvis det ikke finnes noe i den andre enden som lytter etter den. Noe må lytte etter lysnivåtelemetrien for å behandle dataene. Denne «serverkoden» er den typen kode du vil distribuere til en skytjeneste som en del av en større IoT-applikasjon, men her skal du kjøre koden lokalt på datamaskinen din (eller på Pi-en din hvis du programmerer direkte der). Serverkoden består av en Python-app som lytter etter telemetrimeldinger med lysnivåer via MQTT. Senere i leksjonen får du appen til å svare med en kommandomelding som instruerer enheten om å slå LED-en på eller av.

✅ Gjør litt research: Hva skjer med MQTT-meldinger hvis ingen lytter?

#### Installer Python og VS Code

Hvis Python og VS Code ikke er installert lokalt, må du installere begge for å skrive serverkoden. Hvis du bruker en virtuell IoT-enhet eller jobber på Raspberry Pi-en din, kan du hoppe over dette trinnet, siden de allerede skal være installert og konfigurert.

##### Oppgave – installer Python og VS Code

Installer Python og VS Code.

1. Installer Python. Se [Python-nedlastingssiden](https://www.python.org/downloads/) for instruksjoner om hvordan du installerer den nyeste versjonen av Python.

1. Installer Visual Studio Code (VS Code). Dette er redigeringsprogrammet du skal bruke til å skrive kode for den virtuelle enheten din i Python. Se [VS Code-dokumentasjonen](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruksjoner om hvordan du installerer VS Code.

    > 💁 Du kan gjerne bruke et hvilket som helst Python-IDE eller redigeringsprogram til disse leksjonene hvis du foretrekker et annet verktøy, men instruksjonene i leksjonene tar utgangspunkt i at du bruker VS Code.

1. Installer VS Code-utvidelsen Pylance. Dette er en utvidelse for VS Code som gir støtte for Python-språket. Se [dokumentasjonen for Pylance-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code.

#### Konfigurer et virtuelt Python-miljø

En av de kraftige funksjonene i Python er muligheten til å installere [pip-pakker](https://pypi.org) – dette er kodepakker som er skrevet av andre og publisert på Internett. Du kan installere en pip-pakke på datamaskinen med én kommando og deretter bruke pakken i koden din. Du skal bruke pip til å installere en pakke for å kommunisere via MQTT.

Som standard er en pakke tilgjengelig overalt på datamaskinen når du installerer den, og dette kan føre til problemer med pakkeversjoner – for eksempel hvis en applikasjon er avhengig av én versjon av en pakke, men slutter å fungere når du installerer en ny versjon for en annen applikasjon. Du kan løse dette problemet ved å bruke et [Python-virtuelt miljø](https://docs.python.org/3/library/venv.html), som i praksis er en kopi av Python i en egen mappe. Når du installerer pip-pakker, installeres de bare i denne mappen.

##### Oppgave – konfigurer et Python-virtuelt miljø

Konfigurer et Python-virtuelt miljø, og installer MQTT-pakkene med pip.

1. Kjør følgende kommando fra terminalen eller kommandolinjen på et sted du selv velger, for å opprette en ny mappe og gå til den:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Kjør deretter følgende for å opprette et virtuelt miljø i `.venv` mappen

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du må uttrykkelig kjøre `python3` for å opprette det virtuelle miljøet, i tilfelle du har Python 2 installert i tillegg til Python 3 (den nyeste versjonen). Hvis du har Python2 installert, vil det å kjøre `python` bruke Python 2 i stedet for Python 3

1. Aktiver det virtuelle miljøet:

    * På Windows:
        * Hvis du bruker ledeteksten, eller ledeteksten i Windows Terminal, kjører du:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Hvis du bruker PowerShell, kjører du:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * På macOS eller Linux kjører du:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Disse kommandoene skal kjøres fra samme sted som du kjørte kommandoen for å opprette det virtuelle miljøet. Du trenger aldri å gå inn i `.venv` mappen. Du bør alltid kjøre aktiveringskommandoen og eventuelle kommandoer for å installere pakker eller kjøre kode fra mappen du befant deg i da du opprettet det virtuelle miljøet.

1. Når det virtuelle miljøet er aktivert, vil standardkommandoen `python` kjøre versjonen av Python som ble brukt til å opprette det virtuelle miljøet. Kjør følgende for å finne versjonen:

    ```sh
    python --version
    ```

    Resultatet vil ligne på følgende:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Bruk en Python-versjon som fortsatt støttes. Paho-MQTT 2 krever Python 3.7 eller nyere. Hvis Python-versjonen din er for gammel, installerer du en støttet versjon og oppretter dette virtuelle miljøet på nytt.

1. Kjør følgende kommandoer for å installere pip-pakken for [Paho-MQTT](https://pypi.org/project/paho-mqtt/), et populært MQTT-bibliotek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Denne pip-pakken installeres bare i det virtuelle miljøet, og vil ikke være tilgjengelig utenfor det.

#### Skriv serverkoden

Nå kan serverkoden skrives i Python.

##### Oppgave – skriv serverkoden

Skriv serverkoden.

1. Kjør følgende fra terminalen eller kommandolinjen inne i det virtuelle miljøet for å opprette en Python-fil med navnet `app.py`:

    * Kjør følgende i Windows:

        ```cmd
        type nul > app.py
        ```

    * Kjør følgende i macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Åpne den gjeldende mappen i VS Code:

    ```sh
    code .
    ```

1. Når VS Code starter, aktiveres det virtuelle Python-miljøet. Dette vises i statuslinjen nederst:

    ![VS Code med det valgte virtuelle miljøet](../../../../../translated_images/no/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Hvis VS Code-terminalen allerede kjører når VS Code starter, vil ikke det virtuelle miljøet være aktivert der. Det enkleste er å avslutte terminalen ved å klikke på knappen **Avslutt den aktive terminalforekomsten** :

    ![VS Code-knappen Avslutt den aktive terminalforekomsten](../../../../../translated_images/no/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start en ny VS Code-terminal ved å velge *Terminal –> Ny terminal, eller trykk `` CTRL+` ``. Den nye terminalen laster inn det virtuelle miljøet, og kommandoen for å aktivere det vises i terminalen. Navnet på det virtuelle miljøet (`.venv`) vises også i ledeteksten:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Åpne filen `app.py` fra VS Code-utforskeren, og legg til følgende kode:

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

    Erstatt `<ID>` på linje 6 med den unike ID-en du brukte da du opprettet enhetskoden.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Kjør følgende fra VS Code-terminalen for å kjøre Python-appen:

    ```sh
    python app.py
    ```

    Appen begynner å lytte etter meldinger fra IoT-enheten.

1. Kontroller at enheten kjører og sender telemetrimeldinger. Endre lysnivåene som den fysiske eller virtuelle enheten registrerer. Meldingene som mottas, skrives ut i terminalen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Filen app.py i det virtuelle nightlight-miljøet må kjøre for at app.py-filen i det virtuelle nightlight-server-miljøet skal motta meldingene som sendes.

> 💁 Du finner denne koden i mappen [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hvor ofte bør telemetri sendes?

En viktig ting å vurdere når det gjelder telemetri, er hvor ofte dataene skal måles og sendes. Svaret er: Det kommer an på. Hvis du måler ofte, kan du reagere raskere på endringer i målingene, men du bruker mer strøm og båndbredde, genererer mer data og trenger flere skyressurser til å behandle dem. Du må måle ofte nok, men ikke for ofte.

For en termostat er det sannsynligvis mer enn nok å måle med noen minutters mellomrom, siden temperaturen ikke endrer seg så ofte. Hvis du bare måler én gang om dagen, kan du ende opp med å varme opp huset til nattetemperatur midt på en solrik dag. Hvis du derimot måler hvert sekund, får du tusenvis av unødvendig dupliserte temperaturmålinger som bruker opp brukernes internetthastighet og båndbredde (noe som er et problem for personer med begrensede datapakker), bruker mer strøm – noe som kan være et problem for batteridrevne enheter som fjernsensorer – og øker kostnadene for leverandørens skyressurser til behandling og lagring av dataene.

Hvis du overvåker data fra en maskin i en fabrikk, der en feil kan føre til katastrofale skader og tapte inntekter på millioner av dollar, kan det være nødvendig å måle flere ganger i sekundet. Det er bedre å bruke unødvendig mye båndbredde enn å gå glipp av telemetri som viser at en maskin må stanses og repareres før den går i stykker.

> 💁 I denne situasjonen kan det være lurt å bruke en kantenhet til å behandle telemetrien først, slik at avhengigheten av internett reduseres.

### Tap av tilkobling

Internettforbindelser kan være upålitelige, og avbrudd er vanlige. Hva bør en IoT-enhet gjøre i slike situasjoner – miste dataene eller lagre dem til forbindelsen er gjenopprettet? Igjen er svaret at det kommer an på.

For en termostat kan dataene sannsynligvis forkastes så snart en ny temperaturmåling er tatt. Varmesystemet bryr seg ikke om at temperaturen var 20,5 °C for 20 minutter siden, hvis den nå er 19 °C. Det er temperaturen akkurat nå som avgjør om varmen skal være på eller av.

For maskiner kan det være lurt å ta vare på dataene, særlig hvis de brukes til å finne trender. Det finnes maskinlæringsmodeller som kan oppdage avvik i datastrømmer ved å se på data fra en bestemt tidsperiode (for eksempel den siste timen) og oppdage uvanlige data. Dette brukes ofte til prediktivt vedlikehold, der man ser etter tegn på at noe snart kan gå i stykker, slik at det kan repareres eller skiftes ut på forhånd. Du vil kanskje sende hver eneste telemetrimåling fra en maskin, slik at den kan behandles for avviksdeteksjon. Når IoT-enheten kobler seg til igjen, sender den da all telemetrien som ble generert under internettavbruddet.

De som designer IoT-enheter, bør også vurdere om enheten kan brukes under et internettavbrudd eller ved signaltap som skyldes plasseringen. En smarttermostat bør kunne ta noen begrensede avgjørelser om styring av varmen hvis den ikke kan sende telemetri til skyen på grunn av et avbrudd.

[![Denne Ferrari-en ble ubrukelig fordi noen prøvde å oppgradere den under bakken, der det ikke er mobildekning](../../../../../translated_images/no/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

For at MQTT skal håndtere tap av tilkobling, må enhets- og serverkoden sørge for levering av meldinger hvis det er nødvendig. Dette kan for eksempel gjøres ved å kreve at alle sendte meldinger besvares med flere meldinger på et svarsemne, og at de ellers legges i en kø manuelt for å sendes på nytt senere.

## Kommandoer

Kommandoer er meldinger som sendes fra skyen til en enhet for å instruere den om å gjøre noe. Som oftest innebærer dette å gi en eller annen utdata via en aktuator, men det kan også være en instruksjon til selve enheten, for eksempel om å starte på nytt eller samle inn ekstra telemetri og returnere den som svar på kommandoen.

![En internettkoblet termostat mottar en kommando om å slå på varmen](../../../../../translated_images/no/commands.d6c06bbbb3a02cce.webp)

En termostat kan motta en kommando fra skyen om å slå på varmen. Hvis skytjenesten har avgjort at varmen bør være på, basert på telemetridata fra alle sensorene, sender den den aktuelle kommandoen.

### Send kommandoer til MQTT-megleren

Neste trinn for den internettstyrte nattlampen vår er at serverkoden sender en kommando tilbake til IoT-enheten for å styre lyset basert på lysnivåene den registrerer.

1. Åpne serverkoden i VS Code

1. Legg til følgende linje etter deklarasjonen av `client_telemetry_topic` for å angi hvilket emne kommandoer skal sendes til:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Legg til følgende kode på slutten av `handle_telemetry` funksjonen:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Dette sender en JSON-melding til kommandoemnet med verdien `led_on` satt til true eller false, avhengig av om lysnivået er lavere enn 300. Hvis lysnivået er lavere enn 300, sendes true for å instruere enheten om å slå på LED-en.

1. Kjør koden som før

1. Juster lysnivåene som den fysiske eller virtuelle enheten registrerer. Meldingene som mottas, og kommandoene som sendes, skrives ut i terminalen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrien og kommandoene sendes på hvert sitt emne. Det betyr at telemetri fra flere enheter vises på samme telemetriemne, og at kommandoer til flere enheter vises på samme kommandoemne. Hvis du vil sende en kommando til en bestemt enhet, kan du bruke flere emner med navn som inneholder en unik enhets-ID, for eksempel `/commands/device1`, `/commands/device2`. Da kan enheten lytte etter meldinger som bare er ment for den.

> 💁 Du finner denne koden i mappen [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Håndter kommandoer på IoT-enheten

Nå som kommandoer sendes fra serveren, kan du legge til kode på IoT-enheten for å håndtere dem og styre LED-en.

Følg det relevante trinnet nedenfor for å lytte etter kommandoer fra MQTT-megleren:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enkeltkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-commands.md)

Når koden er skrevet og kjører, kan du prøve å endre lysnivåene. Følg med på utdataene fra serveren og enheten, og se på LED-en mens du endrer lysnivåene.

### Tap av tilkobling

Hva bør en skytjeneste gjøre hvis den må sende en kommando til en IoT-enhet som er frakoblet? Igjen er svaret at det kommer an på.

Hvis den nyeste kommandoen erstatter en tidligere kommando, kan de tidligere kommandoene sannsynligvis ignoreres. Hvis en skytjeneste sender en kommando om å slå på varmen, og deretter sender en kommando om å slå den av, kan på-kommandoen ignoreres og ikke sendes på nytt.

Hvis kommandoene må behandles i rekkefølge, for eksempel å løfte en robotarm og deretter lukke en gripearm, må de sendes i riktig rekkefølge når tilkoblingen er gjenopprettet.

✅ Hvordan kan enheten eller serverkoden sørge for at kommandoer alltid sendes og håndteres i riktig rekkefølge over MQTT når det er nødvendig?

---

## 🚀 Utfordring

Utfordringen i de tre foregående leksjonene var å liste opp så mange IoT-enheter du kan, som finnes hjemme, på skolen eller på arbeidsplassen, og avgjøre om de er bygget rundt mikrokontrollere, enkeltkortsdatamaskiner eller en blanding av begge. Tenk også over hvilke sensorer og aktuatorer de bruker.

Tenk over hvilke meldinger disse enhetene kan sende eller motta. Hvilken telemetri sender de? Hvilke meldinger eller kommandoer kan de motta? Tror du de er sikre?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Repetisjon og selvstudium

Les mer om MQTT på [MQTT-siden på Wikipedia](https://wikipedia.org/wiki/MQTT).

Prøv å kjøre en MQTT-broker selv ved hjelp av [Mosquitto](https://www.mosquitto.org) og koble til den fra IoT-enheten din og serverkoden din.

> 💁 Tips – som standard tillater ikke Mosquitto anonyme tilkoblinger (det vil si tilkoblinger uten brukernavn og passord), og tillater ikke tilkoblinger utenfra datamaskinen den kjører på.
> Du kan løse dette med en [`mosquitto.conf` konfigurasjonsfil](https://www.mosquitto.org/man/mosquitto-conf-5.html) med følgende:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Oppgave

[Sammenlign MQTT med andre kommunikasjonsprotokoller](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->