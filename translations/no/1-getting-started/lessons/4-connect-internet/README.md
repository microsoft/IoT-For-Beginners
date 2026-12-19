# Koble enheten til Internett

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-4.7344e074ea68fa54.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble holdt som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Leksjonen ble holdt som to videoer – en leksjon på én time og en spørretime på én time der vi gikk mer i dybden på deler av leksjonen og svarte på spørsmål.

[![Leksjon 4: Koble enheten til Internett](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Leksjon 4: Koble enheten til Internett – spørretime](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klikk på bildene ovenfor for å se videoene

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Innledning

Bokstaven **I** i IoT står for **Internet** – skytilkoblingen og tjenestene som muliggjør mange av funksjonene til IoT-enheter, fra å samle inn målinger fra sensorene som er koblet til enheten, til å sende meldinger for å styre aktuatorene. IoT-enheter kobler seg vanligvis til én enkelt IoT-skytjeneste ved hjelp av en standard kommunikasjonsprotokoll, og denne tjenesten er koblet til resten av IoT-programmet ditt, fra AI-tjenester som tar smarte beslutninger basert på dataene dine, til nettapper for styring eller rapportering.

> 🎓 Data som samles inn fra sensorer og sendes til skyen, kalles telemetri.

IoT-enheter kan motta meldinger fra skyen. Ofte inneholder meldingene kommandoer – det vil si instruksjoner om å utføre en handling, enten internt (for eksempel å starte på nytt eller oppdatere fastvaren), eller ved hjelp av en aktuator (for eksempel å slå på et lys).

Denne leksjonen introduserer noen av kommunikasjonsprotokollene IoT-enheter kan bruke til å koble seg til skyen, og hvilke typer data de kan sende eller motta. Du får også prøve begge deler i praksis ved å legge til Internett-styring av nattlyset ditt og flytte styringslogikken for LED-en til «serverkode» som kjøres lokalt.

I denne leksjonen skal vi gå gjennom:

* [Kommunikasjonsprotokoller](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Kommandoer](#commands)

## Kommunikasjonsprotokoller

Det finnes en rekke populære kommunikasjonsprotokoller som IoT-enheter bruker til å kommunisere med Internett. De mest populære bygger på meldingsutveksling av typen publiser/abonner via en eller annen form for meldingsformidler. IoT-enhetene kobler seg til meldingsformidleren, publiserer telemetri og abonnerer på kommandoer. Skytjenestene kobler seg også til meldingsformidleren, abonnerer på alle telemetrimeldingene og publiserer kommandoer enten til bestemte enheter eller til grupper av enheter.

![IoT-enheter kobler seg til en meldingsformidler, publiserer telemetri og abonnerer på kommandoer. Skytjenester kobler seg til meldingsformidleren, abonnerer på all telemetri og sender kommandoer til bestemte enheter.](../../../../../translated_images/no/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT er den mest populære kommunikasjonsprotokollen for IoT-enheter og omtales i denne leksjonen. Andre protokoller omfatter AMQP og HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) er en lettvekts meldingsprotokoll med åpen standard som kan sende meldinger mellom enheter. Den ble utviklet i 1999 for å overvåke oljerørledninger, før den 15 år senere ble utgitt som en åpen standard av IBM.

MQTT har én meldingsformidler og flere klienter. Alle klientene kobler seg til meldingsformidleren, som ruter meldinger til de relevante klientene. Meldingene rutes ved hjelp av navngitte emner i stedet for å sendes direkte til en enkelt klient. En klient kan publisere til et emne, og alle klienter som abonnerer på emnet, mottar meldingen.

![IoT-enhet som publiserer telemetri på /telemetriemnet, og skytjenesten som abonnerer på dette emnet](../../../../../translated_images/no/mqtt.cbf7f21d9adc3e17.webp)

✅ Gjør litt research. Hvis du har mange IoT-enheter, hvordan kan du sørge for at MQTT-meldingsformidleren kan håndtere alle meldingene?

### Koble IoT-enheten til MQTT

Det første steget for å legge til Internett-styring av nattlyset er å koble det til en MQTT-meldingsformidler.

#### Oppgave

Koble enheten til en MQTT-meldingsformidler.

I denne delen av leksjonen kobler du IoT-nattlyset til Internett, slik at det kan fjernstyres. Senere i leksjonen sender IoT-enheten en telemetrimelding med lysnivået via MQTT til en offentlig MQTT-meldingsformidler. Noe serverkode som du skriver, mottar meldingen. Koden kontrollerer lysnivået og sender en kommandomelding tilbake til enheten med beskjed om å slå LED-en av eller på.

Et mulig bruksområde i den virkelige verden kan være å samle inn data fra flere lyssensorer før man bestemmer seg for å slå på lysene et sted med mange lys, for eksempel et stadion. Da kan man unngå at lysene slås på hvis bare én sensor dekkes av skyer eller en fugl, mens de andre sensorene registrerer nok lys.

✅ Hvilke andre situasjoner krever at data fra flere sensorer vurderes før kommandoer sendes?

I stedet for å håndtere kompleksiteten ved å sette opp en MQTT-meldingsformidler som en del av denne oppgaven, kan du bruke en offentlig testserver som kjører [Eclipse Mosquitto](https://www.mosquitto.org), en MQTT-meldingsformidler med åpen kildekode. Denne testformidleren er offentlig tilgjengelig på [test.mosquitto.org](https://test.mosquitto.org), og krever ikke at du oppretter en konto. Derfor er den et godt verktøy for å teste MQTT-klienter og -servere.

> 💁 Denne testformidleren er offentlig og ikke sikker. Hvem som helst kan lytte til det du publiserer, så den bør ikke brukes med data som må holdes private

![Et flytskjema for oppgaven som viser hvordan lysnivåer leses og kontrolleres, og hvordan LED-en styres](../../../../../translated_images/no/assignment-1-internet-flow.3256feab5f052fd2.webp)

Følg det aktuelle trinnet nedenfor for å koble enheten til MQTT-meldingsformidleren:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enkeltkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-mqtt.md)

### En dypere gjennomgang av MQTT

Emner kan ha et hierarki, og klienter kan abonnere på ulike nivåer i hierarkiet ved hjelp av jokertegn. Du kan for eksempel sende temperaturotelemetrimeldinger til `/telemetry/temperature` emnet og fuktighetsmeldinger til `/telemetry/humidity` emnet, og deretter abonnere på `/telemetry/*` emnet i skyappen din for å motta både temperatur- og fuktighetstelemetrimeldinger.

Meldinger kan sendes med et tjenestekvalitetsnivå (QoS), som avgjør hvilken garanti som gis for at meldingen blir mottatt.

* Høyst én gang – meldingen sendes bare én gang, og klienten og meldingsformidleren gjør ikke noe mer for å bekrefte leveringen (send og glem).
* Minst én gang – avsenderen prøver å sende meldingen på nytt flere ganger til den får en bekreftelse (bekreftet levering).
* Nøyaktig én gang – avsenderen og mottakeren utfører et håndtrykk i to trinn for å sikre at bare én kopi av meldingen mottas (garantert levering).

✅ I hvilke situasjoner kan det være nødvendig med en melding med garantert levering i stedet for en melding av typen send og glem?

Selv om navnet er Message Queueing (forkortelsen i MQTT), støtter protokollen faktisk ikke meldingskøer. Det betyr at hvis en klient kobler fra og deretter kobler til igjen, mottar den ikke meldinger som ble sendt mens den var frakoblet, bortsett fra meldinger den allerede hadde begynt å behandle ved hjelp av QoS-prosessen. Meldinger kan ha et flagg for å beholdes. Hvis dette flagget er angitt, lagrer MQTT-meldingsformidleren den siste meldingen som ble sendt til et emne med dette flagget, og sender den til klienter som senere abonnerer på emnet. På denne måten får klientene alltid den nyeste meldingen.

MQTT støtter også en funksjon for å holde forbindelsen aktiv, som kontrollerer om forbindelsen fortsatt er aktiv i lange pauser mellom meldinger.

> 🦟 [Mosquitto fra Eclipse Foundation](https://mosquitto.org) tilbyr en gratis MQTT-meldingsformidler som du kan kjøre selv for å eksperimentere med MQTT, samt en offentlig MQTT-meldingsformidler du kan bruke til å teste koden din, på [test.mosquitto.org](https://test.mosquitto.org).

MQTT-forbindelser kan være offentlige og åpne, eller krypterte og sikret med brukernavn og passord eller sertifikater.

> 💁 MQTT kommuniserer over TCP/IP, den samme underliggende nettverksprotokollen som HTTP, men via en annen port. Du kan også bruke MQTT over WebSocket til å kommunisere med nettapper som kjører i en nettleser, eller i situasjoner der brannmurer eller andre nettverksregler blokkerer vanlige MQTT-forbindelser.

## Telemetri

Ordet telemetri kommer fra greske røtter som betyr å måle på avstand. Telemetri er innsamling av data fra sensorer og sending av dataene til skyen.

> 💁 En av de tidligste telemetrienhetene ble oppfunnet i Frankrike i 1874 og sendte sanntidsdata om været og snødybden fra Mont Blanc til Paris. Den brukte fysiske ledninger, ettersom trådløs teknologi ikke var tilgjengelig på den tiden.

La oss se tilbake på eksemplet med den smarte termostaten fra leksjon 1.

![En Internett-tilkoblet termostat med flere romsensorer](../../../../../translated_images/no/telemetry.21e5d8b97649d2eb.webp)

Termostaten har temperatursensorer som samler inn telemetri. Den har sannsynligvis én innebygd temperatursensor, og den kan kobles til flere eksterne temperatursensorer via en trådløs protokoll, for eksempel [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Et eksempel på telemetridata den kan sende, er:

| Navn | Verdi | Beskrivelse |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperaturen målt av termostatens innebygde temperatursensor |
| `livingroom_temperature` | 19 °C | Temperaturen målt av en ekstern temperatursensor som har fått navnet `livingroom` for å identifisere rommet den befinner seg i |
| `bedroom_temperature` | 21 °C | Temperaturen målt av en ekstern temperatursensor som har fått navnet `bedroom` for å identifisere rommet den befinner seg i |

Skytjenesten kan deretter bruke disse telemetridataene til å avgjøre hvilke kommandoer som skal sendes for å styre oppvarmingen.

### Send telemetri fra IoT-enheten

Neste steg for å legge til Internett-styring av nattlyset er å sende telemetri om lysnivået til MQTT-meldingsformidleren på et telemetriemne.

#### Oppgave – send telemetri fra IoT-enheten

Send telemetri om lysnivået til MQTT-meldingsformidleren.

Data sendes kodet som JSON – forkortelse for JavaScript Object Notation – en standard for å kode data som tekst ved hjelp av nøkkel/og verdipar.

✅ Hvis du ikke har brukt JSON før, kan du lese mer om det i [dokumentasjonen på JSON.org](https://www.json.org/).

Følg det aktuelle trinnet nedenfor for å sende telemetri fra enheten til MQTT-meldingsformidleren:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enkeltkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-telemetry.md)

### Motta telemetri fra MQTT-meldingsformidleren

Det er ingen vits i å sende telemetri hvis det ikke finnes noen i den andre enden som lytter etter den. Noe må lytte etter telemetrien om lysnivået for å behandle dataene. Denne «serverkoden» er den typen kode du ville distribuert til en skytjeneste som en del av et større IoT-program, men her skal du kjøre den lokalt på datamaskinen din (eller på Pi-en din hvis du programmerer direkte der). Serverkoden består av en Python-app som lytter etter MQTT-telemetrimeldinger med lysnivåer. Senere i leksjonen får du den til å svare med en kommandomelding som instruerer enheten om å slå LED-en av eller på.

✅ Gjør litt research: Hva skjer med MQTT-meldinger hvis ingen lytter?

#### Installer Python og VS Code

Hvis du ikke har Python og VS Code installert lokalt, må du installere begge for å skrive serverkoden. Hvis du bruker en virtuell IoT-enhet eller arbeider på Raspberry Pi, kan du hoppe over dette trinnet, siden dette allerede skal være installert og konfigurert.

##### Oppgave – installer Python og VS Code

Installer Python og VS Code.

1. Installer Python. Se [siden for Python-nedlastinger](https://www.python.org/downloads/) for instruksjoner om hvordan du installerer den nyeste versjonen av Python.

1. Installer Visual Studio Code (VS Code). Dette er redigeringsprogrammet du skal bruke til å skrive kode i Python for den virtuelle enheten. Se [dokumentasjonen for VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruksjoner om hvordan du installerer VS Code.

    > 💁 Du kan gjerne bruke et hvilket som helst Python-IDE eller redigeringsprogram til disse leksjonene hvis du foretrekker et annet verktøy, men instruksjonene i leksjonene tar utgangspunkt i VS Code.

1. Installer VS Code-utvidelsen Pylance. Dette er en utvidelse for VS Code som gir støtte for Python. Se [dokumentasjonen for Pylance-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code.

#### Konfigurer et virtuelt Python-miljø

En av de kraftige funksjonene i Python er muligheten til å installere [pip-pakker](https://pypi.org) – dette er kodepakker som er skrevet av andre og publisert på Internett. Du kan installere en pip-pakke på datamaskinen med én kommando og deretter bruke pakken i koden din. Du skal bruke pip til å installere en pakke for MQTT-kommunikasjon.

Som standard er en pakke tilgjengelig overalt på datamaskinen når du installerer den, og dette kan føre til problemer med pakkeversjoner – for eksempel at ett program er avhengig av en versjon av en pakke som slutter å fungere når du installerer en ny versjon for et annet program. For å omgå dette problemet kan du bruke et [virtuelt Python-miljø](https://docs.python.org/3/library/venv.html), som i praksis er en kopi av Python i en egen mappe. Når du installerer pip-pakker, installeres de bare i denne mappen.

##### Oppgave – konfigurer et virtuelt Python-miljø

Konfigurer et virtuelt Python-miljø og installer MQTT-pakkene med pip.

1. Kjør følgende kommando i terminalen eller på kommandolinjen, på et valgfritt sted, for å opprette en ny mappe og gå til den:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Kjør deretter følgende for å opprette et virtuelt miljø i `.venv` mappen

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du må eksplisitt kalle `python3` for å opprette det virtuelle miljøet, i tilfelle du har Python 2 installert i tillegg til Python 3 (den nyeste versjonen). Hvis du har Python 2 installert, vil kjøring av `python` bruke Python 2 i stedet for Python 3

1. Aktiver det virtuelle miljøet:

    * På Windows:
        * Hvis du bruker ledeteksten eller ledeteksten via Windows Terminal, kjører du:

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

    > 💁 Disse kommandoene skal kjøres fra samme sted som du kjørte kommandoen for å opprette det virtuelle miljøet. Du trenger aldri å gå inn i `.venv` mappen. Du skal alltid kjøre aktiveringskommandoen og eventuelle kommandoer for å installere pakker eller kjøre kode fra mappen du befant deg i da du opprettet det virtuelle miljøet.

1. Når det virtuelle miljøet er aktivert, vil standardkommandoen `python` kjøre versjonen av Python som ble brukt til å opprette det virtuelle miljøet. Kjør følgende for å få versjonen:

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

    Denne pip-pakken installeres bare i det virtuelle miljøet og vil ikke være tilgjengelig utenfor det.

#### Skriv serverkoden

Nå kan serverkoden skrives i Python.

##### Oppgave – skriv serverkoden

Skriv serverkoden.

1. Kjør følgende i det virtuelle miljøet fra terminalen eller kommandolinjen for å opprette en Python-fil kalt `app.py`:

    * Kjør følgende i Windows:

        ```cmd
        type nul > app.py
        ```

    * Kjør følgende i macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Åpne gjeldende mappe i VS Code:

    ```sh
    code .
    ```

1. Når VS Code startes, aktiveres det virtuelle Python-miljøet. Dette vises på statuslinjen nederst:

    ![VS Code viser det valgte virtuelle miljøet](../../../../../translated_images/no/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Hvis VS Code-terminalen allerede kjører når VS Code startes, vil ikke det virtuelle miljøet være aktivert i den. Det enkleste er å avslutte terminalen med knappen **Avslutt den aktive terminaløkten** knappen:

    ![VS Code-knappen Avslutt den aktive terminaløkten](../../../../../translated_images/no/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start en ny VS Code-terminal ved å velge *Terminal –> Ny terminal eller ved å trykke `` CTRL+` ``. Den nye terminalen laster inn det virtuelle miljøet, og aktiveringskommandoen vises i terminalen. Navnet på det virtuelle miljøet (`.venv`) vises også i ledeteksten:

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

1. Kjør følgende i VS Code-terminalen for å kjøre Python-appen:

    ```sh
    python app.py
    ```

    Appen begynner å lytte etter meldinger fra IoT-enheten.

1. Kontroller at enheten kjører og sender telemetrimeldinger. Juster lysnivåene som den fysiske eller virtuelle enheten registrerer. Meldingene som mottas, skrives ut i terminalen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Filen app.py i det virtuelle miljøet nightlight må kjøre for at filen app.py i det virtuelle miljøet nightlight-server skal kunne motta meldingene som sendes.

> 💁 Du finner denne koden i mappen [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hvor ofte bør telemetri sendes?

En viktig vurdering når det gjelder telemetri, er hvor ofte dataene skal måles og sendes. Svaret er: Det kommer an på. Hvis du måler ofte, kan du reagere raskere på endringer i målingene, men du bruker mer strøm og båndbredde, genererer mer data og trenger flere skyressurser til å behandle dem. Du må måle ofte nok, men ikke for ofte.

For en termostat er det sannsynligvis mer enn nok å måle med noen minutters mellomrom, siden temperaturen ikke endrer seg så ofte. Hvis du bare måler én gang om dagen, kan du ende opp med å varme opp huset for nattetemperaturer midt på en solfylt dag. Hvis du derimot måler hvert sekund, får du tusenvis av unødvendige, gjentatte temperaturmålinger som bruker opp brukernes internetthastighet og båndbredde (– et problem for personer med begrensede datapakker), bruker mer strøm, noe som kan være et problem for batteridrevne enheter som eksterne sensorer, og øker kostnadene for leverandørens skyressurser som behandler og lagrer dataene.

Hvis du overvåker data fra en maskin i en fabrikk, og en feil på maskinen kan føre til katastrofale skader og tapte inntekter på millioner av dollar, kan det være nødvendig å måle flere ganger i sekundet. Det er bedre å sløse med båndbredde enn å gå glipp av telemetri som viser at en maskin må stanses og repareres før den går i stykker.

> 💁 I denne situasjonen kan du vurdere å bruke en edge-enhet til å behandle telemetrien først, slik at avhengigheten av Internett reduseres.

### Tap av tilkobling

Internettforbindelser kan være upålitelige, og avbrudd er vanlige. Hva bør en IoT-enhet gjøre i slike tilfeller – miste dataene eller lagre dem til forbindelsen gjenopprettes? Svaret er igjen: Det kommer an på.

For en termostat kan dataene sannsynligvis forkastes så snart en ny temperaturmåling er tatt. Varmesystemet bryr seg ikke om at det var 20,5 °C for 20 minutter siden hvis temperaturen nå er 19 °C. Det er temperaturen akkurat nå som avgjør om varmen skal være på eller av.

For maskiner kan det være lurt å beholde dataene, særlig hvis de brukes til å se etter trender. Det finnes maskinlæringsmodeller som kan oppdage avvik i datastrømmer ved å se på data fra en bestemt tidsperiode (– for eksempel den siste timen) – og identifisere avvikende data. Dette brukes ofte til prediktivt vedlikehold, for å se etter tegn på at noe snart kan gå i stykker, slik at du kan reparere eller skifte det ut før det skjer. Du vil kanskje sende hver eneste telemetrimåling fra en maskin, slik at den kan behandles for avviksdeteksjon. Når IoT-enheten får koblet seg til igjen, sender den da all telemetrien som ble generert mens Internett var nede.

Utviklere av IoT-enheter bør også vurdere om enheten kan brukes under et Internett-avbrudd eller ved signaltap som skyldes plasseringen. En smarttermostat bør kunne ta enkelte, begrensede avgjørelser om varmeregulering hvis den ikke kan sende telemetri til skyen på grunn av et avbrudd.

[![Denne Ferrari-en ble ubrukelig fordi noen prøvde å oppgradere den under bakken, der det ikke er mobildekning](../../../../../translated_images/no/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

For at MQTT skal kunne håndtere tap av tilkobling, må enheten og serverkoden sørge for at meldingene leveres dersom det er nødvendig. Dette kan for eksempel gjøres ved å kreve at alle sendte meldinger besvares med nye meldinger på et svar-emne. Hvis det ikke skjer, legges meldingene manuelt i kø for å sendes på nytt senere.

## Kommandoer

Kommandoer er meldinger som sendes fra skyen til en enhet for å be den om å gjøre noe. Som oftest innebærer dette å gi en form for utdata via en aktuator, men det kan også være en instruksjon til selve enheten, for eksempel om å starte på nytt eller samle inn mer telemetri og sende den tilbake som svar på kommandoen.

![En Internett-tilkoblet termostat mottar en kommando om å slå på varmen](../../../../../translated_images/no/commands.d6c06bbbb3a02cce.webp)

En termostat kan motta en kommando fra skyen om å slå på varmen. Basert på telemetridata fra alle sensorene kan skytjenesten avgjøre at varmen skal være på, og dermed sende den aktuelle kommandoen.

### Send kommandoer til MQTT-megleren

Neste trinn for den Internett-styrte nattlampen vår er at serverkoden sender en kommando tilbake til IoT-enheten for å styre lyset ut fra lysnivåene den registrerer.

1. Åpne serverkoden i VS Code

1. Legg til følgende linje etter deklarasjonen av `client_telemetry_topic` for å angi hvilket emne kommandoer skal sendes til:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Legg til følgende kode på slutten av funksjonen `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Dette sender en JSON-melding til kommandoemnet med verdien `led_on` satt til true eller false, avhengig av om lysnivået er under 300 eller ikke. Hvis lysnivået er under 300, sendes true for å be enheten slå på LED-lampen.

1. Kjør koden som før

1. Juster lysnivåene som den fysiske eller virtuelle enheten registrerer. Meldingene som mottas, og kommandoene som sendes, vises i terminalen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrien og kommandoene sendes på hvert sitt emne. Dette betyr at telemetri fra flere enheter vises på samme telemetriemne, og at kommandoer til flere enheter vises på samme kommandoemne. Hvis du vil sende en kommando til en bestemt enhet, kan du bruke flere emner med unike enhets-ID-er i navnet, for eksempel `/commands/device1`, `/commands/device2`. Da kan enheten lytte etter meldinger som bare er ment for den.

> 💁 Du finner denne koden i mappen [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Håndter kommandoer på IoT-enheten

Nå som kommandoer sendes fra serveren, kan du legge til kode på IoT-enheten for å håndtere dem og styre LED-lampen.

Følg det relevante trinnet nedenfor for å lytte etter kommandoer fra MQTT-megleren:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enkeltkortsmaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-commands.md)

Når denne koden er skrevet og kjører, kan du prøve å endre lysnivåene. Følg med på utdataene fra serveren og enheten, og se på LED-lampen mens du endrer lysnivåene.

### Tap av tilkobling

Hva bør en skytjeneste gjøre hvis den må sende en kommando til en IoT-enhet som er frakoblet? Svaret er igjen: Det kommer an på.

Hvis den nyeste kommandoen overstyrer en tidligere kommando, kan de tidligere kommandoene sannsynligvis ignoreres. Hvis en skytjeneste sender en kommando om å slå på varmen og deretter en kommando om å slå den av, kan på-kommandoen ignoreres og ikke sendes på nytt.

Hvis kommandoene må behandles i rekkefølge, for eksempel å bevege en robotarm opp og deretter lukke en griper, må de sendes i riktig rekkefølge når tilkoblingen er gjenopprettet.

✅ Hvordan kan enheten eller serverkoden sørge for at kommandoer alltid sendes og håndteres i riktig rekkefølge over MQTT når det er nødvendig?

---

## 🚀 Utfordring

Utfordringen i de tre foregående leksjonene var å lage en liste over så mange IoT-enheter som mulig i hjemmet, på skolen eller på arbeidsplassen, avgjøre om de er bygget rundt mikrokontrollere eller enkeltkortsmaskiner, eller en blanding av begge, og tenke over hvilke sensorer og aktuatorer de bruker.

Tenk på hvilke meldinger disse enhetene kan sende eller motta. Hvilken telemetri sender de? Hvilke meldinger eller kommandoer kan de motta? Tror du de er sikre?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Repetisjon og selvstudium

Les mer om MQTT på [MQTT-siden på Wikipedia](https://wikipedia.org/wiki/MQTT).

Prøv å kjøre en MQTT-megler selv ved hjelp av [Mosquitto](https://www.mosquitto.org) og koble til den fra IoT-enheten og serverkoden din.

> 💁 Tips – Mosquitto tillater som standard ikke anonyme tilkoblinger (det vil si tilkoblinger uten brukernavn og passord), og tillater ikke tilkoblinger utenfra datamaskinen den kjører på.
> Du kan løse dette med en [`mosquitto.conf` konfigurasjonsfil](https://www.mosquitto.org/man/mosquitto-conf-5.html) med følgende innhold:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Oppgave

[Sammenlign MQTT med andre kommunikasjonsprotokoller, og beskriv forskjellene](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->