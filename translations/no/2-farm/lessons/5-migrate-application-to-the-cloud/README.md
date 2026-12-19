# Flytt programlogikken til skyen

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.


Denne leksjonen ble undervist som en del av [IoT for Beginners-prosjektserien – prosjekt 2: digitalt landbruk](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Styr IoT-enheten din med serverløs kode](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduksjon

I forrige leksjon lærte du hvordan du kobler overvåkingen av jordfuktigheten i plantene dine og reléstyringen til en skybasert IoT-tjeneste. Neste steg er å flytte serverkoden som styrer timingen til reléet, til skyen. I denne leksjonen lærer du hvordan du gjør dette ved hjelp av serverløse funksjoner.

I denne leksjonen skal vi gå gjennom:

* [Hva er serverløs databehandling?](#what-is-serverless)
* [Opprett en serverløs applikasjon](#create-a-serverless-application)
* [Opprett en IoT Hub-hendelsesutløser](#create-an-iot-hub-event-trigger)
* [Send direkte metodeforespørsler fra serverløs kode](#send-direct-method-requests-from-serverless-code)
* [Distribuer den serverløse koden din til skyen](#deploy-your-serverless-code-to-the-cloud)

## Hva er serverløs databehandling?

Serverløs databehandling innebærer å lage små kodeblokker som kjøres i skyen som svar på ulike typer hendelser. Når hendelsen inntreffer, kjøres koden din, og den får data om hendelsen. Slike hendelser kan skyldes mange forskjellige ting, blant annet nettforespørsler, meldinger som legges i en kø, endringer i data i en database eller meldinger som IoT-enheter sender til en IoT-tjeneste.

![Hendelser sendes fra en IoT-tjeneste til en serverløs tjeneste, der flere funksjoner kjører samtidig og behandler dem](../../../../../translated_images/no/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Hvis du har brukt databaseutløsere før, kan du tenke på dette som det samme: kode som utløses av en hendelse, for eksempel når en rad settes inn.

![Når mange hendelser sendes samtidig, skaleres den serverløse tjenesten opp slik at alle kan kjøres samtidig](../../../../../translated_images/no/serverless-scaling.f8c769adf0413fd1.webp)

Koden din kjøres bare når hendelsen inntreffer. Ellers er det ingenting som holder den i gang. Hendelsen inntreffer, koden din lastes inn og kjøres. Dette gjør serverløs databehandling svært skalerbar – hvis mange hendelser inntreffer samtidig, kan skyleverandøren kjøre funksjonen din så mange ganger som nødvendig, samtidig, på de serverne de har tilgjengelig. Ulempen er at hvis du trenger å dele informasjon mellom hendelser, må du lagre den et sted, for eksempel i en database, i stedet for å lagre den i minnet.

Koden din skrives som en funksjon som tar informasjon om hendelsen som en parameter. Du kan bruke mange ulike programmeringsspråk til å skrive disse serverløse funksjonene.

> 🎓 Serverløs databehandling omtales også som Functions as a service (FaaS) siden hver hendelsesutløser implementeres som en funksjon i kode.

Til tross for navnet bruker serverløs databehandling faktisk servere. Navnet skyldes at du som utvikler ikke trenger å bry deg om serverne som kreves for å kjøre koden. Det eneste du trenger å tenke på, er at koden kjøres som svar på en hendelse. Skyleverandøren har en serverløs *kjøretid* som håndterer tildeling av servere, nettverk, lagring, CPU, minne og alt annet som trengs for å kjøre koden din. Med denne modellen betaler du ikke per server for tjenesten, siden det ikke finnes én bestemt server. I stedet betaler du for hvor lenge koden kjører, og hvor mye minne den bruker.

> 💰 Serverløs databehandling er en av de billigste måtene å kjøre kode i skyen på. Da dette ble skrevet, lot for eksempel én skyleverandør alle de serverløse funksjonene dine kjøre til sammen 1 000 000 ganger i måneden før de begynte å ta betalt. Deretter tar de$0.20 USD for hver 1 000 000 kjøringer. Du betaler ikke når koden ikke kjører.

Som IoT-utvikler passer den serverløse modellen perfekt. Du kan skrive en funksjon som kalles som svar på meldinger fra alle IoT-enheter som er koblet til den skybaserte IoT-tjenesten din. Koden håndterer alle meldingene som sendes, men kjører bare når det er nødvendig.

✅ Se tilbake på koden du skrev som serverkode for å lytte etter meldinger via MQTT. Hvordan kan denne kjøre i skyen med serverløs databehandling? Hvordan tror du koden kan endres for å støtte serverløs databehandling?

> 💁 Den serverløse modellen tas i bruk også for andre skytjenester, i tillegg til kjøring av kode. Serverløse databaser er for eksempel tilgjengelige i skyen med en serverløs prismodell, der du betaler per forespørsel mot databasen, for eksempel en spørring eller en innsetting. Prisen beregnes vanligvis ut fra hvor mye arbeid som kreves for å behandle forespørselen. For eksempel koster et enkelt SELECT-oppslag av én rad basert på en primærnøkkel mindre enn en komplisert operasjon som kobler sammen mange tabeller og returnerer tusenvis av rader.

## Opprett en serverløs applikasjon

Microsofts tjeneste for serverløs databehandling heter Azure Functions.

![Logoen til Azure Functions](../../../../../translated_images/no/azure-functions-logo.1cfc8e3204c9c44a.webp)

Den korte videoen nedenfor gir en oversikt over Azure Functions

[![Oversiktsvideo om Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klikk på bildet ovenfor for å se en video

✅ Ta deg tid til å lese oversikten over Azure Functions i [dokumentasjonen for Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Hvis du vil skrive Azure Functions, begynner du med en Azure Functions-app i språket du selv velger. Azure Functions støtter som standard Python, JavaScript, TypeScript, C#, F#, Java og Powershell. I denne leksjonen lærer du å skrive en Azure Functions-app i Python.

> 💁 Azure Functions støtter også egendefinerte behandlere, slik at du kan skrive funksjoner i alle språk som støtter HTTP-forespørsler, også eldre språk som COBOL.

Functions-apper består av én eller flere *utløsere* – funksjoner som svarer på hendelser. Du kan ha flere utløsere i én Functions-app, og alle kan dele en felles konfigurasjon. I konfigurasjonsfilen for Functions-appen kan du for eksempel angi tilkoblingsinformasjonen til IoT Hub. Alle funksjonene i appen kan bruke denne informasjonen til å koble seg til og lytte etter hendelser.

### Oppgave – installer Azure Functions-verktøyene

> Da dette ble skrevet, fungerte ikke Azure Functions-kodeverktøyene helt med Python-prosjekter på Apple Silicon. Du må i stedet bruke en Intel-basert Mac, en Windows-PC eller en Linux-PC.

En flott funksjon i Azure Functions er at du kan kjøre funksjonene lokalt. Den samme kjøretiden som brukes i skyen, kan kjøres på datamaskinen din. Dermed kan du skrive kode som svarer på IoT-meldinger, og kjøre den lokalt. Du kan til og med feilsøke koden mens hendelser behandles. Når du er fornøyd med koden, kan den distribueres til skyen.

Azure Functions-verktøyene er tilgjengelige som et CLI, kalt Azure Functions Core Tools.

1. Installer Azure Functions Core Tools ved å følge instruksjonene i [dokumentasjonen for Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installer Azure Functions-utvidelsen for VS Code. Denne utvidelsen støtter oppretting, feilsøking og distribusjon av Azure-funksjoner. Se [dokumentasjonen for Azure Functions-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code.

Når du distribuerer Azure Functions-appen til skyen, må den bruke litt skylagring til ting som programfiler og loggfiler. Når du kjører Functions-appen lokalt, må du fortsatt koble til skylagring. Men i stedet for å bruke faktisk skylagring kan du bruke en lagringsemulator som heter [Azurite](https://github.com/Azure/Azurite). Den kjører lokalt, men fungerer som skylagring.

> 🎓 I Azure er lagringen Azure Functions bruker, en Azure Storage Account. Disse kontoene kan lagre filer, blobber, data i tabeller eller data i køer. Du kan dele én lagringskonto mellom flere apper, for eksempel en Functions-app og en nettapp.

1. Azurite er en Node.js-app, så du må installere Node.js. Du finner instruksjoner for nedlasting og installasjon på [Node.js-nettstedet](https://nodejs.org/). Hvis du bruker Mac, kan du også installere det med [Homebrew](https://formulae.brew.sh/formula/node).

1. Installer Azurite med følgende kommando (`npm` er et verktøy som installeres når du installerer Node.js):

    ```sh
    npm install -g azurite
    ```

1. Opprett en mappe kalt `azurite` som Azurite kan bruke til å lagre data:

    ```sh
    mkdir azurite
    ```

1. Kjør Azurite og oppgi den nye mappen:

    ```sh
    azurite --location azurite
    ```

    Azurite-lagringsemulatoren starter og er klar til å koble seg til den lokale Functions-kjøretiden.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Oppgave – opprett et Azure Functions-prosjekt

Azure Functions CLI kan brukes til å opprette en ny Functions-app.

1. Opprett en mappe for Functions-appen og gå til den. Kall den `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Opprett et virtuelt Python-miljø i denne mappen:

    ```sh
    python3 -m venv .venv
    ```

1. Aktiver det virtuelle miljøet:

    * På Windows:
        * Hvis du bruker Ledetekst, eller Ledetekst via Windows Terminal, kjører du:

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

    > 💁 Disse kommandoene skal kjøres fra samme plassering som du kjørte kommandoen for å opprette det virtuelle miljøet fra. Du trenger aldri å gå inn i mappen `.venv` . Du skal alltid kjøre aktiveringskommandoen og eventuelle kommandoer for å installere pakker eller kjøre kode fra mappen du befant deg i da du opprettet det virtuelle miljøet.

1. Kjør følgende kommando for å opprette en Functions-app i denne mappen:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Dette oppretter tre filer i den gjeldende mappen:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Filen `local.settings.json` inneholder en innstilling for lagringskontoen som Functions-appen skal bruke. Standardverdien er tom, så du må angi en verdi. Hvis du vil koble til den lokale Azurite-lagringsemulatoren, angir du følgende verdi:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installer de nødvendige Pip-pakkene ved hjelp av kravfilen:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 De nødvendige Pip-pakkene må stå i denne filen, slik at kjøretiden kan sørge for at de riktige pakkene installeres når Functions-appen distribueres til skyen.

1. Hvis du vil kontrollere at alt fungerer som det skal, kan du starte Functions-kjøretiden. Kjør følgende kommando:

    ```sh
    func start
    ```

    Du ser at kjøretiden starter og melder at den ikke finner noen jobbfunksjonsutløsere (utløsere).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Hvis du får et varsel om brannmuren, gir du tilgang, siden `func` programmet må kunne lese fra og skrive til nettverket ditt.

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
    > Du kan se bort fra disse varslene så lenge Functions-appen starter som den skal og viser funksjonene som kjører. Som nevnt i [dette spørsmålet på Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) kan du se bort fra det.

1. Stopp Functions-appen ved å trykke på `ctrl+c`.

1. Åpne den gjeldende mappen i VS Code, enten ved å åpne VS Code og deretter åpne mappen, eller ved å kjøre følgende:

    ```sh
    code .
    ```

    VS Code oppdager Functions-prosjektet og viser et varsel med teksten:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Varslingen](../../../../../translated_images/no/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Sørg for at det virtuelle Python-miljøet kjører i VS Code-terminalen. Avslutt det og start det på nytt om nødvendig.

## Opprett en IoT Hub-hendelsesutløser

Functions-appen er skallet rundt den serverløse koden din. For å reagere på IoT Hub-hendelser kan du legge til en IoT Hub-utløser i denne appen. Utløseren må koble seg til strømmen av meldinger som sendes til IoT Hub, og reagere på dem. For å hente denne meldingsstrømmen må utløseren koble seg til IoT Hubs *Event Hub-kompatible endepunkt*.

IoT Hub er basert på en annen Azure-tjeneste som heter Azure Event Hubs. Event Hubs er en tjeneste som lar deg sende og motta meldinger. IoT Hub bygger videre på dette med funksjoner for IoT-enheter. Måten du kobler deg til for å lese meldinger fra IoT Hub på, er den samme som når du bruker Event Hubs.

✅ Gjør litt research: Les oversikten over Event Hubs i [Azure Event Hubs-dokumentasjonen](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Hvordan sammenlignes de grunnleggende funksjonene med IoT Hub?

For at en IoT-enhet skal kunne koble seg til IoT Hub, må den bruke en hemmelig nøkkel som sikrer at bare godkjente enheter kan koble seg til. Det samme gjelder når du kobler deg til for å lese meldinger: Koden din trenger en tilkoblingsstreng som inneholder en hemmelig nøkkel sammen med informasjon om IoT Hub.

> 💁 Tilkoblingsstrengen du får som standard, har **iothubowner** -tillatelser, som gir all kode som bruker den, fullstendige tillatelser i IoT Hub. Ideelt sett bør du koble deg til med det laveste tillatelsesnivået som er nødvendig. Dette blir gjennomgått i neste leksjon.

Når utløseren er koblet til, blir koden i funksjonen kalt for hver melding som sendes til IoT Hub, uavhengig av hvilken enhet som sendte den. Meldingen sendes til utløseren som en parameter.

### Oppgave – hent tilkoblingsstrengen for det Event Hub-kompatible endepunktet

1. Kjør følgende kommando i VS Code-terminalen for å hente tilkoblingsstrengen for IoT Hubs Event Hub-kompatible endepunkt:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

1. Åpne `local.settings.json` -filen i VS Code. Legg til følgende ekstra verdi i `Values` -delen:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Erstatt `<connection string>` med verdien fra forrige trinn. Du må legge til et komma etter linjen ovenfor for at dette skal være gyldig JSON.

### Oppgave – opprett en hendelsesutløser

Nå er du klar til å opprette hendelsesutløseren.

1. Kjør følgende kommando i VS Code-terminalen fra `soil-moisture-trigger` -mappen:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Dette oppretter en ny funksjon kalt `iot-hub-trigger`. Utløseren kobler seg til det Event Hub-kompatible endepunktet på IoT Hub, så du kan bruke en Event Hub-utløser. Det finnes ingen egen IoT Hub-utløser.

Dette oppretter en mappe i `soil-moisture-trigger` -mappen som heter `iot-hub-trigger` , og som inneholder denne funksjonen. Denne mappen inneholder følgende filer:

* `__init__.py` – dette er Python-kodefilen som inneholder utløseren. Filnavnet følger standardkonvensjonen for Python-filer, slik at mappen blir en Python-modul.

    Denne filen inneholder følgende kode:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Kjernen i utløseren er `main` -funksjonen. Det er denne funksjonen som kalles med hendelsene fra IoT Hub. Funksjonen har en parameter kalt `event` som inneholder et `EventHubEvent`. Hver gang en melding sendes til IoT Hub, kalles denne funksjonen med meldingen som `event`, sammen med egenskaper som tilsvarer merknadene du så i forrige leksjon.

    The core of this function logs the event.

* `function.json` – denne inneholder konfigurasjonen for utløseren. Hovedkonfigurasjonen ligger i en del kalt `bindings`. En binding er en tilkobling mellom Azure Functions og andre Azure-tjenester. Denne funksjonen har en inndatabinding til en Event Hub – den kobler seg til en Event Hub og mottar data.

    > 💁 Du kan også ha utdatabindinger, slik at resultatet fra en funksjon sendes til en annen tjeneste. Du kan for eksempel legge til en utdatabinding til en database og returnere IoT Hub-hendelsen fra funksjonen. Da blir den automatisk satt inn i databasen.

    ✅ Gjør litt research: Les om bindinger i dokumentasjonen for [Azure Functions-konsepter for utløsere og bindinger](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    -delen `bindings` inneholder konfigurasjon for bindingen. Verdiene du bør merke deg, er:

  * `"type": "eventHubTrigger"` – dette forteller funksjonen at den må lytte etter hendelser fra en Event Hub
  * `"name": "events"` – dette er parameternavnet som skal brukes for Event Hub-hendelsene. Dette samsvarer med parameternavnet i `main` -funksjonen i Python-koden.
  * `"direction": "in"` – dette er en inndatabinding; dataene fra Event Hub kommer inn i funksjonen
  * `"connection": ""` – dette angir navnet på innstillingen tilkoblingsstrengen skal leses fra. Når du kjører lokalt, leses denne innstillingen fra `local.settings.json` -filen.

    > 💁 Tilkoblingsstrengen kan ikke lagres i `function.json` -filen, den må leses fra innstillingene. Dette hindrer at du utilsiktet eksponerer tilkoblingsstrengen.

1. På grunn av [en feil i Azure Functions-malen](https://github.com/Azure/azure-functions-templates/issues/1250)har `function.json` en feil verdi for feltet `cardinality` . Endre dette feltet fra `many` til `one`:

    ```json
    "cardinality": "one",
    ```

1. Oppdater verdien for `"connection"` i `function.json` -filen slik at den peker på den nye verdien du la til i `local.settings.json` -filen:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Husk – dette må peke på innstillingen, ikke inneholde selve tilkoblingsstrengen.

1. Tilkoblingsstrengen inneholder verdien `eventHubName` , så verdien for dette i `function.json` -filen må tømmes. Sett denne verdien til en tom streng:

    ```json
    "eventHubName": "",
    ```

### Oppgave – kjør hendelsesutløseren

1. Pass på at du ikke kjører IoT Hub-hendelsesovervåkeren. Hvis den kjører samtidig med Functions-appen, kan ikke Functions-appen koble seg til og hente hendelser.

    > 💁 Flere apper kan koble seg til IoT Hub-endepunktene ved hjelp av ulike *forbrukergrupper*. . Disse blir gjennomgått i en senere leksjon.

1. Kjør følgende kommando i VS Code-terminalen for å starte Functions-appen

    ```sh
    func start
    ```

    Functions-appen starter og finner funksjonen `iot-hub-trigger` . Deretter behandler den eventuelle hendelser som allerede er sendt til IoT Hub i løpet av det siste døgnet.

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

    Hvert funksjonskall blir omsluttet av en `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` -blokk i utdataene, slik at du kan se hvor mange meldinger som ble behandlet i hvert funksjonskall.

1. Sørg for at IoT-enheten kjører. Du vil se nye meldinger om jordfuktighet dukke opp i Functions-appen.

1. Stopp og start Functions-appen på nytt. Du vil se at den ikke behandler tidligere meldinger på nytt, men bare behandler nye meldinger.

> 💁 VS Code støtter også feilsøking av Functions. Du kan angi bruddpunkter ved å klikke i margen ved starten av en kodelinje, eller ved å plassere markøren på en kodelinje og velge *Kjør –> Slå bruddpunkt av/på*, eller trykke på `F9`. Du kan starte feilsøkingsprogrammet ved å velge *Kjør –> Start feilsøking*, trykke på `F5`, eller velge *Kjør og feilsøk* -ruten og velge knappen **Start feilsøking** . Da kan du se detaljene for hendelsene som behandles.

#### Feilsøking

* Hvis du får følgende feil:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Kontroller at Azurite kjører, og at du har angitt `AzureWebJobsStorage` i `local.settings.json` -filen til `UseDevelopmentStorage=true`.

* Hvis du får følgende feil:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Kontroller at du har angitt `cardinality` i `function.json` -filen til `one`.

* Hvis du får følgende feil:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Kontroller at du har angitt `eventHubName` i `function.json` -filen til en tom streng.

## Send forespørsler om direkte metoder fra serverløs kode

Så langt lytter Functions-appen etter meldinger fra IoT Hub via det Event Hub-kompatible endepunktet. Nå må du sende kommandoer til IoT-enheten. Dette gjøres ved å bruke en annen tilkobling til IoT Hub via *Registry Manager*. Registry Manager er et verktøy som lar deg se hvilke enheter som er registrert med IoT Hub, og kommunisere med dem ved å sende meldinger fra skyen til enheten, forespørsler om direkte metoder eller oppdatere enhetstvillingen. Du kan også bruke verktøyet til å registrere, oppdatere eller slette IoT-enheter fra IoT Hub.

For å koble til Registry Manager trenger du en tilkoblingsstreng.

### Oppgave – hent tilkoblingsstrengen for Registry Manager

1. Kjør følgende kommando for å hente tilkoblingsstrengen:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Erstatt `<hub_name>` med navnet du brukte for IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Åpne `local.settings.json` -filen i VS Code. Legg til følgende ekstra verdi i `Values` -delen:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Erstatt `<connection string>` med verdien fra forrige trinn. Du må legge til et komma etter linjen ovenfor for at dette skal være gyldig JSON.

### Oppgave – send en forespørsel om en direkte metode til en enhet

1. SDK-en for Registry Manager er tilgjengelig via en Pip-pakke. Legg til følgende linje i `requirements.txt` -filen for å legge til en avhengighet til denne pakken:

    ```sh
    azure-iot-hub
    ```

1. Sørg for at det virtuelle miljøet er aktivert i VS Code-terminalen, og kjør følgende kommando for å installere Pip-pakkene:

    ```sh
    pip install -r requirements.txt
    ```

1. Legg til følgende importsetninger i `__init__.py` -filen:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Dette importerer noen systembiblioteker samt bibliotekene for å samhandle med Registry Manager og sende forespørsler om direkte metoder.

1. Fjern koden fra `main` -metoden, men behold selve metoden.

1. I `main` -metoden legger du til følgende kode:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Denne koden henter ut innholdet i hendelsen, som inneholder JSON-meldingen sendt av IoT-enheten.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Legg til følgende kode nedenfor:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Denne koden henter jordfuktigheten fra meldingen. Deretter kontrollerer den jordfuktigheten og oppretter, avhengig av verdien, en hjelpeklasse for forespørselen om direkte metode for `relay_on` eller `relay_off` den direkte metoden. Forespørselen om metoden trenger ikke en nyttelast, så det sendes et tomt JSON-dokument.

1. Legg til følgende kode nedenfor:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Denne koden laster inn `REGISTRY_MANAGER_CONNECTION_STRING` fra `local.settings.json` -filen. Verdiene i denne filen gjøres tilgjengelige som miljøvariabler, og disse kan leses ved hjelp av funksjonen `os.environ` , som returnerer en ordbok med alle miljøvariablene.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Legg til følgende kode nedenfor:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Denne koden instruerer registerbehandleren om å sende den direkte metodeforespørselen til enheten som sendte telemetrien.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Kjør Functions-appen, og kontroller at IoT-enheten sender data. Du vil se meldingene bli behandlet og de direkte metodeforespørslene bli sendt. Flytt jordfuktighetssensoren inn og ut av jorden for å se verdiene endre seg og reléet slå seg av og på

> 💁 Du finner denne koden i mappen [kode/funksjoner](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Distribuer den serverløse koden din til skyen

Koden din fungerer nå lokalt, så neste trinn er å distribuere Functions-appen til skyen.

### Oppgave – opprett skyressursene

Functions-appen må distribueres til en Functions App-ressurs i Azure, som ligger i ressursgruppen du opprettet for IoT Hub. Du må også opprette en Storage Account i Azure som erstatter den emulerte kontoen du kjører lokalt.

1. Kjør følgende kommando for å opprette en lagringskonto:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Erstatt `<storage_name>` med et navn på lagringskontoen din. Det må være globalt unikt, siden det utgjør en del av URL-adressen som brukes til å få tilgang til lagringskontoen. Du kan bare bruke små bokstaver og tall i dette navnet, ingen andre tegn, og det kan ikke være lengre enn 24 tegn. Bruk for eksempel `sms` og legg til en unik identifikator på slutten, for eksempel noen tilfeldige ord eller navnet ditt.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Kjør følgende kommando for å opprette en Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen i forrige leksjon.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Oppgave – last opp programinnstillingene dine

Da du utviklet Functions-appen, lagret du noen innstillinger i `local.settings.json` filen for tilkoblingsstrengene til IoT Hub. Disse må skrives til Application Settings i Functions-appen i Azure, slik at koden din kan bruke dem.

> 🎓 Filen `local.settings.json` brukes bare til lokale utviklingsinnstillinger, og den bør ikke sjekkes inn i kildekodekontroll, for eksempel GitHub. Når appen distribueres til skyen, brukes Application Settings. Application Settings er nøkkel-verdi-par som lagres i skyen, og verdiene leses fra miljøvariabler enten i koden din eller av kjøretiden når koden kobles til IoT Hub./–

1. Kjør følgende kommando for å angi `IOT_HUB_CONNECTION_STRING` innstillingen i Application Settings for Functions-appen:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Erstatt `<functions_app_name>` med navnet du brukte for Functions-appen.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Gjenta trinnet ovenfor, men angi verdien for `REGISTRY_MANAGER_CONNECTION_STRING` til den tilsvarende verdien fra `local.settings.json` filen din.

Når du kjører disse kommandoene, vises også en liste over alle Application Settings for Functions-appen. Du kan bruke denne til å kontrollere at verdiene er angitt riktig.

> 💁 Du vil se at det allerede er angitt en verdi for `AzureWebJobsStorage`. I `local.settings.json` filen din var denne satt til en verdi som brukes av den lokale lagringsemulatoren. Da du opprettet Functions-appen, sendte du lagringskontoen som en parameter, og verdien angis automatisk for denne innstillingen.

### Oppgave – distribuer Functions-appen til skyen

Nå som Functions-appen er klar, kan koden din distribueres.

1. Kjør følgende kommando fra VS Code-terminalen for å publisere Functions-appen:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Erstatt `<functions_app_name>` med navnet du brukte for Functions-appen.

Koden pakkes sammen og sendes til Functions-appen, der den distribueres og startes. Det vises mye utdata i konsollen, som avsluttes med en bekreftelse på distribusjonen og en liste over de distribuerte funksjonene. I dette tilfellet inneholder listen bare utløseren.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Kontroller at IoT-enheten kjører. Endre fuktighetsnivået ved å justere jordfuktigheten eller flytte sensoren inn og ut av jorden. Du vil se reléet slå seg av og på etter hvert som jordfuktigheten endres.

---

## 🚀 Utfordring

I forrige leksjon håndterte du tidsstyringen av reléet ved å avslutte abonnementet på MQTT-meldinger mens reléet var på, og en kort stund etter at det ble slått av. Du kan ikke bruke denne metoden her – du kan ikke avslutte abonnementet på utløseren fra IoT Hub.

Tenk over ulike måter du kan håndtere dette på i Functions-appen.

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Gjennomgang og selvstudium

* Les mer om serverløs databehandling på [Wikipedias side om serverløs databehandling](https://wikipedia.org/wiki/Serverless_computing)
* Les om bruk av serverløs databehandling i Azure, inkludert flere eksempler, i [Azure-blogginnlegget Gå serverløst for IoT-behovene dine](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Finn ut mer om Azure Functions på [YouTube-kanalen Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Oppgave

[Legg til manuell reléstyring](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->