# Migreer de logica van je applicatie naar de cloud

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-9.dfe99c8e891f48e1.webp)

> Schets door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.


Deze les werd gegeven als onderdeel van de [IoT for Beginners Project 2 - Digital Agriculture-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Bedien je IoT-apparaat met serverloze code](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Inleiding

In de vorige les heb je geleerd hoe je de bewaking van het bodemvocht van je plant en de relaisbediening met een cloudgebaseerde IoT-service verbindt. De volgende stap is om de servercode die de timing van het relais regelt naar de cloud te verplaatsen. In deze les leer je hoe je dit doet met serverloze functies.

In deze les behandelen we:

* [Wat is serverless?](#what-is-serverless)
* [Een serverloze toepassing maken](#create-a-serverless-application)
* [Een IoT Hub-gebeurtenistrigger maken](#create-an-iot-hub-event-trigger)
* [Directe methodeaanvragen versturen vanuit serverloze code](#send-direct-method-requests-from-serverless-code)
* [Je serverloze code naar de cloud implementeren](#deploy-your-serverless-code-to-the-cloud)

## Wat is serverless?

Serverless, of serverloze computing, houdt in dat je kleine codeblokken maakt die in de cloud worden uitgevoerd als reactie op verschillende soorten gebeurtenissen. Wanneer de gebeurtenis plaatsvindt, wordt je code uitgevoerd en krijgt deze gegevens over de gebeurtenis mee. Deze gebeurtenissen kunnen van allerlei dingen afkomstig zijn, waaronder webverzoeken, berichten die in een wachtrij worden geplaatst, wijzigingen in gegevens in een database of berichten die door IoT-apparaten naar een IoT-service worden gestuurd.

![Gebeurtenissen die vanuit een IoT-service naar een serverloze service worden gestuurd en allemaal tegelijkertijd worden verwerkt door meerdere functies die worden uitgevoerd](../../../../../translated_images/nl/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Als je eerder met databasetriggers hebt gewerkt, kun je dit zien als hetzelfde principe: code die wordt geactiveerd door een gebeurtenis, zoals het invoegen van een rij.

![Wanneer veel gebeurtenissen tegelijk worden verstuurd, schaalt de serverloze service op om ze allemaal tegelijkertijd uit te voeren](../../../../../translated_images/nl/serverless-scaling.f8c769adf0413fd1.webp)

Je code wordt alleen uitgevoerd wanneer de gebeurtenis plaatsvindt; op andere momenten blijft je code niet actief. De gebeurtenis vindt plaats, je code wordt geladen en uitgevoerd. Hierdoor is serverless zeer schaalbaar: als er veel gebeurtenissen tegelijk plaatsvinden, kan de cloudprovider je functie zo vaak als nodig gelijktijdig uitvoeren op de beschikbare servers. Het nadeel is dat je informatie tussen gebeurtenissen moet opslaan, bijvoorbeeld in een database, in plaats van deze in het geheugen te bewaren.

Je code wordt geschreven als een functie die details over de gebeurtenis als parameter ontvangt. Je kunt een breed scala aan programmeertalen gebruiken om deze serverloze functies te schrijven.

> 🎓 Serverless wordt ook Functions as a Service genoemd (FaaS) omdat elke gebeurtenistrigger als functie in code wordt geïmplementeerd.

Ondanks de naam maakt serverless wel degelijk gebruik van servers. De naam komt doordat jij als ontwikkelaar niet hoeft te letten op de servers die nodig zijn om je code uit te voeren; je hoeft er alleen voor te zorgen dat je code wordt uitgevoerd als reactie op een gebeurtenis. De cloudprovider beschikt over een serverloze *runtime* die de toewijzing van servers, netwerken, opslag, CPU, geheugen en al het andere beheert dat nodig is om je code uit te voeren. Volgens dit model betaal je niet per server voor de service, omdat er geen server is. In plaats daarvan betaal je voor de tijd dat je code wordt uitgevoerd en voor de hoeveelheid gebruikt geheugen.

> 💰 Serverless is een van de goedkoopste manieren om code in de cloud uit te voeren. Op het moment van schrijven laat een cloudprovider bijvoorbeeld al je serverloze functies samen 1.000.000 keer per maand uitvoeren voordat er kosten in rekening worden gebracht; daarna rekent de provider US$0,20 voor elke 1.000.000 uitvoeringen. Wanneer je code niet wordt uitgevoerd, betaal je niets.

Als IoT-ontwikkelaar is het serverloze model ideaal. Je kunt een functie schrijven die wordt aangeroepen als reactie op berichten die worden verstuurd door IoT-apparaten die met je in de cloud gehoste IoT-service zijn verbonden. Je code verwerkt alle verstuurde berichten, maar wordt alleen uitgevoerd wanneer dat nodig is.

✅ Kijk nog eens naar de code die je hebt geschreven als servercode die via MQTT naar berichten luistert. Hoe zou die met serverless in de cloud kunnen worden uitgevoerd? Hoe denk je dat de code aangepast zou moeten worden voor serverloze computing?

> 💁 Het serverloze model wordt naast het uitvoeren van code ook toegepast op andere cloudservices. Zo zijn er serverloze databases in de cloud met een serverloos prijsmodel, waarbij je per databaseaanvraag betaalt, zoals een query of invoeging. De prijs is meestal gebaseerd op de hoeveelheid werk die nodig is om de aanvraag te verwerken. Een enkele selectie van één rij op basis van een primaire sleutel kost bijvoorbeeld minder dan een ingewikkelde bewerking die meerdere tabellen samenvoegt en duizenden rijen teruggeeft.

## Een serverloze toepassing maken

De serverloze computingservice van Microsoft heet Azure Functions.

![Het Azure Functions-logo](../../../../../translated_images/nl/azure-functions-logo.1cfc8e3204c9c44a.webp)

De korte video hieronder geeft een overzicht van Azure Functions

[![Overzichtsvideo van Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klik op de afbeelding hierboven om een video te bekijken

✅ Neem even de tijd om informatie op te zoeken en het overzicht van Azure Functions te lezen in de [Microsoft Azure Functions-documentatie](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Om Azure Functions te schrijven, begin je met een Azure Functions-app in de taal van je keuze. Azure Functions ondersteunt standaard Python, JavaScript, TypeScript, C#, F#, Java en Powershell. In deze les leer je hoe je een Azure Functions-app in Python schrijft.

> 💁 Azure Functions ondersteunt ook aangepaste handlers, zodat je functies kunt schrijven in elke taal die HTTP-verzoeken ondersteunt, waaronder oudere talen zoals COBOL.

Functions-apps bestaan uit een of meer *triggers* - functies die reageren op gebeurtenissen. Je kunt meerdere triggers in één Functions-app hebben, die allemaal dezelfde configuratie delen. In het configuratiebestand van je Functions-app kun je bijvoorbeeld de verbindingsgegevens van je IoT Hub opnemen; alle functies in de app kunnen die gebruiken om verbinding te maken en naar gebeurtenissen te luisteren.

### Opdracht - de Azure Functions-tools installeren

> Op het moment van schrijven werken de Azure Functions-codehulpmiddelen nog niet volledig met Python-projecten op Apple Silicon. Je moet in plaats daarvan een Intel-gebaseerde Mac, Windows-pc of Linux-pc gebruiken.

Een handige functie van Azure Functions is dat je ze lokaal kunt uitvoeren. Dezelfde runtime die in de cloud wordt gebruikt, kan op je computer worden uitgevoerd. Zo kun je code schrijven die op IoT-berichten reageert en deze lokaal uitvoeren. Je kunt je code zelfs debuggen terwijl gebeurtenissen worden verwerkt. Zodra je tevreden bent met je code, kun je deze naar de cloud implementeren.

De Azure Functions-tools zijn beschikbaar als CLI, bekend als de Azure Functions Core Tools.

1. Installeer de Azure Functions Core Tools door de instructies te volgen in de [documentatie van Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installeer de Azure Functions-extensie voor VS Code. Deze extensie biedt ondersteuning voor het maken, debuggen en implementeren van Azure Functions. Raadpleeg de [documentatie van de Azure Functions-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) voor instructies om deze extensie in VS Code te installeren.

Wanneer je je Azure Functions-app naar de cloud implementeert, heeft deze een kleine hoeveelheid cloudopslag nodig voor zaken als toepassingsbestanden en logbestanden. Wanneer je je Functions-app lokaal uitvoert, moet je nog steeds verbinding maken met cloudopslag. In plaats van echte cloudopslag te gebruiken, kun je echter een opslagemulator gebruiken met de naam [Azurite](https://github.com/Azure/Azurite). Deze wordt lokaal uitgevoerd, maar gedraagt zich als cloudopslag.

> 🎓 In Azure is de opslag die Azure Functions gebruikt een Azure Storage Account. Deze accounts kunnen bestanden, blobs, gegevens in tabellen of gegevens in wachtrijen opslaan. Je kunt één opslagaccount delen tussen meerdere apps, zoals een Functions-app en een web-app.

1. Azurite is een Node.js-app, dus je moet Node.js installeren. Je vindt de download- en installatie-instructies op de [Node.js-website](https://nodejs.org/). Als je een Mac gebruikt, kun je het ook installeren via [Homebrew](https://formulae.brew.sh/formula/node).

1. Installeer Azurite met de volgende opdracht (`npm` is een hulpmiddel dat wordt geïnstalleerd wanneer je Node.js installeert):

    ```sh
    npm install -g azurite
    ```

1. Maak een map met de naam `azurite` waarin Azurite gegevens kan opslaan:

    ```sh
    mkdir azurite
    ```

1. Voer Azurite uit en geef de nieuwe map eraan door:

    ```sh
    azurite --location azurite
    ```

    De Azurite-opslagemulator wordt gestart en is klaar om verbinding te maken met de lokale Functions-runtime.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Opdracht - een Azure Functions-project maken

De Azure Functions CLI kan worden gebruikt om een nieuwe Functions-app te maken.

1. Maak een map voor je Functions-app en navigeer ernaartoe. Noem deze `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Maak een Python-virtuele omgeving in deze map:

    ```sh
    python3 -m venv .venv
    ```

1. Activeer de virtuele omgeving:

    * Voer op Windows het volgende uit:
        * Als je de opdrachtprompt gebruikt, of de opdrachtprompt in Windows Terminal, voer je het volgende uit:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Als je PowerShell gebruikt, voer je het volgende uit:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Voer op macOS of Linux het volgende uit:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Voer deze opdrachten uit vanaf dezelfde locatie als waar je de opdracht voor het maken van de virtuele omgeving hebt uitgevoerd. Je hoeft nooit naar de map `.venv` te navigeren. Voer de activeringsopdracht en eventuele opdrachten om pakketten te installeren of code uit te voeren altijd uit vanuit de map waarin je de virtuele omgeving hebt gemaakt.

1. Voer de volgende opdracht uit om in deze map een Functions-app te maken:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Hiermee worden drie bestanden in de huidige map gemaakt:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Het `local.settings.json` bestand bevat een instelling voor het opslagaccount dat de Functions-app gebruikt. Deze instelling is standaard leeg en moet daarom worden ingesteld. Stel deze waarde als volgt in om verbinding te maken met de lokale Azurite-opslagemulator:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installeer de benodigde Pip-pakketten met het requirements-bestand:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 De vereiste Pip-pakketten moeten in dit bestand staan, zodat de runtime bij het implementeren van de Functions-app naar de cloud de juiste pakketten kan installeren.

1. Om te controleren of alles goed werkt, kun je de Functions-runtime starten. Voer daarvoor de volgende opdracht uit:

    ```sh
    func start
    ```

    Je ziet dat de runtime wordt gestart en meldt dat er geen functietriggers zijn gevonden (triggers).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Als je een melding van de firewall krijgt, geef dan toegang, omdat de `func` toepassing je netwerk moet kunnen lezen en beschrijven.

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
    > Je kunt deze meldingen negeren zolang de Functions-app correct wordt gestart en de actieve functies worden weergegeven. Zoals vermeld in [deze vraag op Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) kun je dit negeren.

1. Stop de Functions-app door op `ctrl+c`.

1. Open de huidige map in VS Code door VS Code te openen en vervolgens deze map te openen, of door het volgende uit te voeren:

    ```sh
    code .
    ```

    VS Code detecteert je Functions-project en toont een melding met de tekst:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![De melding](../../../../../translated_images/nl/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Zorg ervoor dat de Python-virtuele omgeving actief is in de VS Code-terminal. Beëindig deze en start haar zo nodig opnieuw op.

## Een IoT Hub-gebeurtenistrigger maken

De Functions-app is de schil van je serverloze code. Om te reageren op IoT Hub-gebeurtenissen, kun je een IoT Hub-trigger aan deze app toevoegen. Deze trigger moet verbinding maken met de berichtenstroom die naar de IoT Hub wordt verzonden en daarop reageren. Om deze berichtenstroom te ontvangen, moet je trigger verbinding maken met de *Event Hub-compatibele eindpunt*.

IoT Hub is gebaseerd op een andere Azure-service, Azure Event Hubs. Event Hubs is een service waarmee je berichten kunt verzenden en ontvangen. IoT Hub breidt dit uit met functies voor IoT-apparaten. De manier waarop je verbinding maakt om berichten uit IoT Hub te lezen, is hetzelfde als bij Event Hubs.

✅ Doe wat onderzoek: Lees het overzicht van Event Hubs in de [documentatie van Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Hoe verhouden de basisfuncties zich tot IoT Hub?

Een IoT-apparaat moet een geheime sleutel gebruiken om verbinding te maken met de IoT Hub. Zo wordt ervoor gezorgd dat alleen toegestane apparaten verbinding kunnen maken. Hetzelfde geldt wanneer je verbinding maakt om berichten te lezen: je code heeft een verbindingsreeks nodig met daarin een geheime sleutel en gegevens over de IoT Hub.

> 💁 De standaardverbindingsreeks die je krijgt, heeft **iothubowner** machtigingen. Daarmee krijgt alle code die deze gebruikt volledige machtigingen voor de IoT Hub. Idealiter maak je verbinding met het laagste machtigingsniveau dat nodig is. Dit komt aan bod in de volgende les.

Zodra de trigger verbinding heeft gemaakt, wordt de code in de functie aangeroepen voor elk bericht dat naar de IoT Hub wordt verzonden, ongeacht welk apparaat het heeft verzonden. Het bericht wordt als parameter aan de trigger doorgegeven.

### Opdracht - de verbindingsreeks voor het Event Hub-compatibele eindpunt ophalen

1. Voer in de VS Code-terminal de volgende opdracht uit om de verbindingsreeks voor het Event Hub-compatibele eindpunt van de IoT Hub op te halen:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

1. Open in VS Code het `local.settings.json` bestand. Voeg de volgende aanvullende waarde toe binnen de `Values` sectie:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Vervang `<connection string>` door de waarde uit de vorige stap. Je moet een komma toevoegen na de bovenstaande regel om dit geldige JSON te maken.

### Opdracht - een gebeurtenistrigger maken

Je kunt nu de gebeurtenistrigger maken.

1. Voer vanuit de VS Code-terminal de volgende opdracht uit vanuit de map `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Hiermee wordt een nieuwe functie met de naam `iot-hub-trigger`gemaakt. De trigger maakt verbinding met het Event Hub-compatibele eindpunt van de IoT Hub, dus je kunt een Event Hub-trigger gebruiken. Er is geen specifieke IoT Hub-trigger.

Hiermee wordt een map gemaakt in de map `soil-moisture-trigger` met de naam `iot-hub-trigger` waarin deze functie staat. Deze map bevat de volgende bestanden:

* `__init__.py` - dit is het Python-codebestand met de trigger, waarbij de standaardconventie voor Python-bestandsnamen wordt gebruikt om van deze map een Python-module te maken.

    Dit bestand bevat de volgende code:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    De kern van de trigger is de functie `main` . Deze functie wordt aangeroepen met de gebeurtenissen van de IoT Hub. Deze functie heeft een parameter met de naam `event` die een `EventHubEvent`bevat. Telkens wanneer een bericht naar IoT Hub wordt verzonden, wordt deze functie aangeroepen en wordt dat bericht doorgegeven als de `event`, samen met eigenschappen die overeenkomen met de annotaties die je in de vorige les hebt gezien.

    The core of this function logs the event.

* `function.json` - dit bestand bevat de configuratie voor de trigger. De belangrijkste configuratie staat in een sectie met de naam `bindings`. Een binding is de term voor een verbinding tussen Azure Functions en andere Azure-services. Deze functie heeft een invoerbinding met een Event Hub: er wordt verbinding gemaakt met een Event Hub en gegevens worden ontvangen.

    > 💁 Je kunt ook uitvoerbindingen gebruiken om de uitvoer van een functie naar een andere service te sturen. Je kunt bijvoorbeeld een uitvoerbinding aan een database toevoegen en de IoT Hub-gebeurtenis vanuit de functie retourneren; deze wordt dan automatisch in de database ingevoegd.

    ✅ Doe wat onderzoek: Lees meer over bindings in de documentatie [Concepten van triggers en bindings in Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    De `bindings` sectie bevat de configuratie voor de binding. De relevante waarden zijn:

  * `"type": "eventHubTrigger"` - hiermee wordt aangegeven dat de functie moet luisteren naar gebeurtenissen van een Event Hub
  * `"name": "events"` - dit is de parameternaam die moet worden gebruikt voor de Event Hub-gebeurtenissen. Deze komt overeen met de parameternaam in de functie `main` in de Python-code.
  * `"direction": "in"` - dit is een invoerbinding; de gegevens van de Event Hub komen de functie binnen
  * `"connection": ""` - hiermee wordt de naam bepaald van de instelling waaruit de verbindingsreeks wordt gelezen. Wanneer je de functie lokaal uitvoert, wordt deze instelling uit het bestand `local.settings.json` gelezen.

    > 💁 De verbindingsreeks kan niet worden opgeslagen in het bestand `function.json` , maar moet uit de instellingen worden gelezen. Zo voorkom je dat je de verbindingsreeks per ongeluk openbaar maakt.

1. Vanwege [een fout in de Azure Functions-sjabloon](https://github.com/Azure/azure-functions-templates/issues/1250)heeft het veld `function.json` een onjuiste waarde voor het veld `cardinality` . Wijzig dit veld van `many` in `one`:

    ```json
    "cardinality": "one",
    ```

1. Werk de waarde van `"connection"` in het `function.json` bestand bij zodat deze verwijst naar de nieuwe waarde die je aan het `local.settings.json` bestand hebt toegevoegd:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Onthoud: dit moet verwijzen naar de instelling en mag niet de daadwerkelijke verbindingsreeks bevatten.

1. De verbindingsreeks bevat de waarde `eventHubName` , dus de waarde hiervoor in het bestand `function.json` moet worden gewist. Stel deze waarde in op een lege tekenreeks:

    ```json
    "eventHubName": "",
    ```

### Opdracht - de gebeurtenistrigger uitvoeren

1. Controleer of de gebeurtenismonitor van IoT Hub niet actief is. Als deze tegelijk met de Functions-app actief is, kan de Functions-app geen verbinding maken en gebeurtenissen verwerken.

    > 💁 Meerdere apps kunnen verbinding maken met de eindpunten van IoT Hub met verschillende *consumentengroepen*. . Dit komt aan bod in een latere les.

1. Voer de volgende opdracht uit in de VS Code-terminal om de Functions-app te starten

    ```sh
    func start
    ```

    De Functions-app wordt gestart en detecteert de functie `iot-hub-trigger` . Vervolgens verwerkt de app alle gebeurtenissen die de afgelopen dag al naar de IoT Hub zijn verzonden.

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

    Elke aanroep van de functie wordt in de uitvoer omringd door een `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` blok, zodat je kunt zien hoeveel berichten bij elke aanroep van de functie zijn verwerkt.

1. Zorg ervoor dat je IoT-apparaat actief is. Je ziet nieuwe berichten over bodemvocht verschijnen in de Functions-app.

1. Stop de Functions-app en start deze opnieuw. Je ziet dat eerder verwerkte berichten niet opnieuw worden verwerkt; alleen nieuwe berichten worden verwerkt.

> 💁 VS Code ondersteunt ook het opsporen van fouten in je Functions. Je kunt onderbrekingspunten instellen door op de rand naast het begin van een coderegel te klikken, of door de cursor op een coderegel te plaatsen en *Uitvoeren -> Onderbrekingspunt in-/uitschakelen*, te selecteren of op `F9`te drukken. Je kunt de foutopsporing starten door *Uitvoeren -> Foutopsporing starten*, te selecteren, op `F5`te drukken of het deelvenster *Uitvoeren en foutopsporing* te selecteren en vervolgens op de knop **Foutopsporing starten** te klikken. Zo kun je de details bekijken van de gebeurtenissen die worden verwerkt.

#### Problemen oplossen

* Als je de volgende fout krijgt:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Controleer of Azurite actief is en of je `AzureWebJobsStorage` in het bestand `local.settings.json` hebt ingesteld op `UseDevelopmentStorage=true`.

* Als je de volgende fout krijgt:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Controleer of je `cardinality` in het bestand `function.json` hebt ingesteld op `one`.

* Als je de volgende fout krijgt:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Controleer of je `eventHubName` in het bestand `function.json` hebt ingesteld op een lege tekenreeks.

## Aanvragen voor directe methoden verzenden vanuit serverloze code

Tot nu toe luistert je Functions-app naar berichten van de IoT Hub via het Event Hub-compatibele eindpunt. Nu moet je opdrachten naar het IoT-apparaat verzenden. Dit gebeurt via een andere verbinding met de IoT Hub, met behulp van *Registry Manager*. Registry Manager is een hulpprogramma waarmee je kunt zien welke apparaten bij de IoT Hub zijn geregistreerd en met die apparaten kunt communiceren door cloud-naar-apparaatberichten te verzenden, aanvragen voor directe methoden te doen of de apparaattweeling bij te werken. Je kunt het ook gebruiken om IoT-apparaten bij de IoT Hub te registreren, bij te werken of te verwijderen.

Om verbinding te maken met Registry Manager heb je een verbindingsreeks nodig.

### Opdracht - de verbindingsreeks voor Registry Manager ophalen

1. Voer de volgende opdracht uit om de verbindingsreeks op te halen:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Vervang `<hub_name>` door de naam die je voor je IoT Hub hebt gebruikt.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Open in VS Code het `local.settings.json` bestand. Voeg de volgende aanvullende waarde toe binnen de `Values` sectie:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Vervang `<connection string>` door de waarde uit de vorige stap. Je moet een komma toevoegen na de bovenstaande regel om dit geldige JSON te maken.

### Opdracht - een aanvraag voor een directe methode naar een apparaat verzenden

1. De SDK voor Registry Manager is beschikbaar via een Pip-pakket. Voeg de volgende regel toe aan het `requirements.txt` bestand om dit pakket als afhankelijkheid toe te voegen:

    ```sh
    azure-iot-hub
    ```

1. Zorg ervoor dat de virtuele omgeving actief is in de VS Code-terminal en voer de volgende opdracht uit om de Pip-pakketten te installeren:

    ```sh
    pip install -r requirements.txt
    ```

1. Voeg de volgende imports toe aan het `__init__.py` bestand:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Hiermee worden enkele systeembibliotheken geïmporteerd, evenals de bibliotheken voor interactie met Registry Manager en het verzenden van aanvragen voor directe methoden.

1. Verwijder de code uit de `main` methode, maar behoud de methode zelf.

1. Voeg in de `main` methode de volgende code toe:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Deze code haalt de hoofdtekst op van de gebeurtenis, die het JSON-bericht bevat dat door het IoT-apparaat is verzonden.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Voeg hieronder de volgende code toe:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Deze code haalt het bodemvocht uit het bericht. Vervolgens controleert de code het bodemvocht en maakt afhankelijk van de waarde een hulpklasse voor de aanvraag voor de directe methode voor `relay_on` of `relay_off` de directe methode. Voor de aanvraag van de methode is geen payload nodig, dus er wordt een leeg JSON-document verzonden.

1. Voeg hieronder de volgende code toe:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Deze code laadt de `REGISTRY_MANAGER_CONNECTION_STRING` uit het `local.settings.json` bestand. De waarden in dit bestand zijn beschikbaar als omgevingsvariabelen en kunnen worden gelezen met de `os.environ` functie, een functie die een dictionary met alle omgevingsvariabelen retourneert.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Voeg hieronder de volgende code toe:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Deze code geeft de registerbeheerder opdracht het verzoek voor de directe methode te verzenden naar het apparaat dat de telemetrie heeft verzonden.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Voer de Functions-app uit en controleer of je IoT-apparaat gegevens verzendt. Je ziet dat de berichten worden verwerkt en dat de verzoeken voor directe methoden worden verzonden. Beweeg de bodemvochtigheidssensor in en uit de grond om te zien hoe de waarden veranderen en het relais aan- en uitgaat.

> 💁 Je vindt deze code in de [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) map.

## Je serverloze code naar de cloud implementeren

Je code werkt nu lokaal, dus de volgende stap is om de Functions-app in de cloud te implementeren.

### Taak - de cloudresources maken

Je Functions-app moet worden geïmplementeerd in een Functions App-resource in Azure, binnen de resourcegroep die je voor je IoT Hub hebt gemaakt. Je moet ook een Storage Account maken in Azure ter vervanging van de geëmuleerde account die je lokaal hebt draaien.

1. Voer de volgende opdracht uit om een Storage Account te maken:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Vervang `<storage_name>` door een naam voor je Storage Account. Deze naam moet wereldwijd uniek zijn, omdat deze deel uitmaakt van de URL waarmee je toegang krijgt tot de Storage Account. Je kunt voor deze naam alleen kleine letters en cijfers gebruiken, geen andere tekens, en de naam mag maximaal 24 tekens lang zijn. Gebruik bijvoorbeeld `sms` en voeg aan het einde een unieke aanduiding toe, zoals een paar willekeurige woorden of je naam.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Voer de volgende opdracht uit om een Function App te maken:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Vervang `<location>` door de locatie die je in de vorige les hebt gebruikt bij het maken van de resourcegroep.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Taak - je toepassingsinstellingen uploaden

Toen je je Functions-app ontwikkelde, heb je enkele instellingen opgeslagen in het `local.settings.json` bestand voor de verbindingsreeksen van je IoT Hub. Deze moeten worden opgeslagen in de Application Settings van je Function App in Azure, zodat je code ze kan gebruiken.

> 🎓 Het `local.settings.json` bestand is alleen bedoeld voor lokale ontwikkelinstellingen. Deze instellingen mag je niet opnemen in versiebeheer, zoals GitHub. Wanneer de app in de cloud is geïmplementeerd, worden Application Settings gebruikt. Application Settings zijn sleutel-/waardepaaren die in de cloud worden gehost en die als omgevingsvariabelen worden uitgelezen, door je code of door de runtime wanneer je code verbinding maakt met IoT Hub.

1. Voer de volgende opdracht uit om de instelling `IOT_HUB_CONNECTION_STRING` in te stellen bij de Application Settings van de Functions-app:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Vervang `<functions_app_name>` door de naam die je voor je Functions-app hebt gebruikt.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Herhaal de bovenstaande stap, maar stel de waarde van `REGISTRY_MANAGER_CONNECTION_STRING` in op de bijbehorende waarde uit je `local.settings.json` bestand.

Wanneer je deze opdrachten uitvoert, geven ze ook een lijst weer met alle Application Settings voor de Functions-app. Je kunt deze lijst gebruiken om te controleren of je waarden juist zijn ingesteld.

> 💁 Je ziet dat er al een waarde is ingesteld voor `AzureWebJobsStorage`. In je `local.settings.json` bestand was dit ingesteld op een waarde voor de lokale Storage-emulator. Toen je de Functions-app maakte, gaf je de Storage Account op als parameter en wordt deze instelling automatisch ingesteld.

### Taak - je Functions-app in de cloud implementeren

Nu de Functions-app klaar is, kun je je code implementeren.

1. Voer de volgende opdracht uit in de terminal van VS Code om je Functions-app te publiceren:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Vervang `<functions_app_name>` door de naam die je voor je Functions-app hebt gebruikt.

De code wordt verpakt en naar de Functions-app verzonden, waar deze wordt geïmplementeerd en gestart. Je ziet veel uitvoer in de console, die eindigt met een bevestiging van de implementatie en een lijst met de geïmplementeerde functies. In dit geval bevat de lijst alleen de trigger.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Controleer of je IoT-apparaat actief is. Verander het vochtigheidsniveau door de vochtigheid van de grond aan te passen of de sensor in en uit de grond te bewegen. Je ziet het relais aan- en uitgaan wanneer de vochtigheid van de grond verandert.

---

## 🚀 Uitdaging

In de vorige les regelde je de timing van het relais door je af te melden voor MQTT-berichten zolang het relais aanstond en nog even nadat het was uitgeschakeld. Deze methode kun je hier niet gebruiken: je kunt je niet afmelden voor de trigger van IoT Hub.

Bedenk verschillende manieren waarop je dit in je Functions-app kunt afhandelen.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Herhaling en zelfstudie

* Lees meer over serverless computing op de [Wikipedia-pagina over serverless computing](https://wikipedia.org/wiki/Serverless_computing)
* Lees meer over het gebruik van serverless in Azure, met nog enkele voorbeelden, in de [Azure-blogpost 'Go serverless for your IoT needs'](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Lees meer over Azure Functions op het [YouTube-kanaal van Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Opdracht

[Handmatige relaisbediening toevoegen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->