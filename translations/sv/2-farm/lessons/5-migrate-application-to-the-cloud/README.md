# Migrera programmets logik till molnet

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.


Den här lektionen hölls som en del av [IoT for Beginners, projekt 2 – serien om digitalt jordbruk](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Styr din IoT-enhet med serverlös kod](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduktion

I föregående lektion lärde du dig att ansluta din övervakning av markfuktighet och relästyrning till en molnbaserad IoT-tjänst. Nästa steg är att flytta serverkoden som styr reläets timing till molnet. I den här lektionen får du lära dig hur du gör detta med hjälp av serverlösa funktioner.

I den här lektionen går vi igenom:

* [Vad är serverlöst?](#what-is-serverless)
* [Skapa ett serverlöst program](#create-a-serverless-application)
* [Skapa en händelseutlösare för IoT Hub](#create-an-iot-hub-event-trigger)
* [Skicka begäranden om direktmetoder från serverlös kod](#send-direct-method-requests-from-serverless-code)
* [Distribuera din serverlösa kod till molnet](#deploy-your-serverless-code-to-the-cloud)

## Vad är serverlöst?

Serverlöst, eller serverlös databehandling, innebär att man skapar små kodblock som körs i molnet som svar på olika typer av händelser. När händelsen inträffar körs koden och får data om händelsen. Dessa händelser kan komma från många olika källor, till exempel webbförfrågningar, meddelanden som läggs i en kö, ändringar av data i en databas eller meddelanden som IoT-enheter skickar till en IoT-tjänst.

![Händelser skickas från en IoT-tjänst till en serverlös tjänst och bearbetas samtidigt av flera funktioner](../../../../../translated_images/sv/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Om du har använt databasutlösare tidigare kan du tänka på detta som samma sak: kod som utlöses av en händelse, till exempel när en rad infogas.

![När många händelser skickas samtidigt skalas den serverlösa tjänsten upp så att de kan köras samtidigt](../../../../../translated_images/sv/serverless-scaling.f8c769adf0413fd1.webp)

Koden körs bara när händelsen inträffar; annars hålls den inte igång. Händelsen inträffar, koden läses in och körs. Det gör serverlös databehandling mycket skalbar – om många händelser inträffar samtidigt kan molnleverantören köra funktionen så många gånger du behöver, samtidigt och på de servrar som finns tillgängliga. Nackdelen är att om du behöver dela information mellan händelser måste du spara den någonstans, till exempel i en databas, i stället för att lagra den i minnet.

Koden skrivs som en funktion som tar emot information om händelsen som en parameter. Du kan använda många olika programmeringsspråk för att skriva dessa serverlösa funktioner.

> 🎓 Serverlöst kallas också för Functions as a Service (FaaS) eftersom varje händelseutlösare implementeras som en funktion i koden.

Trots namnet använder serverlös databehandling faktiskt servrar. Namnet kommer av att du som utvecklare inte behöver bry dig om servrarna som krävs för att köra koden. Det enda du behöver bry dig om är att koden körs som svar på en händelse. Molnleverantören har en serverlös *körmiljö* som hanterar tilldelning av servrar, nätverk, lagring, CPU, minne och allt annat som behövs för att köra koden. Med den här modellen betalar du inte per server, eftersom det inte finns någon server. I stället betalar du för den tid koden körs och mängden minne som används.

> 💰 Serverlös databehandling är ett av de billigaste sätten att köra kod i molnet. När detta skrivs tillåter till exempel en molnleverantör att alla dina serverlösa funktioner körs sammanlagt 1 000 000 gånger i månaden innan de börjar ta betalt. Därefter kostar det$0,20 för varje 1 000 000 körningar. När koden inte körs betalar du ingenting.

För dig som IoT-utvecklare är den serverlösa modellen idealisk. Du kan skriva en funktion som anropas som svar på meddelanden från vilken IoT-enhet som helst som är ansluten till din IoT-tjänst i molnet. Koden hanterar alla meddelanden som skickas, men körs bara när det behövs.

✅ Gå tillbaka till koden du skrev som serverkod för att lyssna efter meddelanden via MQTT. Hur skulle den kunna köras i molnet med serverlös databehandling? Hur tror du att koden skulle behöva ändras för att stödja serverlös databehandling?

> 💁 Den serverlösa modellen används även för andra molntjänster än kodkörning. Serverlösa databaser finns till exempel i molnet med en serverlös prismodell där du betalar per begäran mot databasen, till exempel en fråga eller en infogning. Priset baseras oftast på hur mycket arbete som krävs för att hantera begäran. En enkel fråga som hämtar en rad med en primärnyckel kostar till exempel mindre än en komplicerad åtgärd som kopplar samman många tabeller och returnerar tusentals rader.

## Skapa ett serverlöst program

Microsofts tjänst för serverlös databehandling heter Azure Functions.

![Azure Functions-logotypen](../../../../../translated_images/sv/azure-functions-logo.1cfc8e3204c9c44a.webp)

Den korta videon nedan ger en översikt över Azure Functions

[![Översiktsvideo om Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klicka på bilden ovan för att titta på en video

✅ Ta en stund och läs översikten över Azure Functions i [dokumentationen för Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

När du ska skriva Azure Functions börjar du med en Azure Functions-app på det språk du väljer. Azure Functions stöder direkt Python, JavaScript, TypeScript, C#, F#, Java och Powershell. I den här lektionen får du lära dig att skriva en Azure Functions-app i Python.

> 💁 Azure Functions stöder även anpassade hanterare, så du kan skriva funktioner i alla språk som stöder HTTP-begäranden, även äldre språk som COBOL.

Functions-appar består av en eller flera *utlösare* – funktioner som reagerar på händelser. Du kan ha flera utlösare i en och samma Functions-app som delar konfiguration. I konfigurationsfilen för Functions-appen kan du till exempel ange anslutningsuppgifterna till din IoT Hub, så att alla funktioner i appen kan använda dem för att ansluta och lyssna efter händelser.

### Uppgift – installera Azure Functions-verktygen

> När detta skrivs fungerar Azure Functions-kodverktygen inte fullt ut med Python-projekt på Apple Silicon. Du behöver i stället använda en Intel-baserad Mac, en Windows-dator eller en Linux-dator.

En stor fördel med Azure Functions är att du kan köra funktionerna lokalt. Samma körmiljö som används i molnet kan köras på din dator, så att du kan skriva kod som reagerar på IoT-meddelanden och köra den lokalt. Du kan till och med felsöka koden medan händelser hanteras. När du är nöjd med koden kan den distribueras till molnet.

Azure Functions-verktygen finns som ett CLI-verktyg som kallas Azure Functions Core Tools.

1. Installera Azure Functions Core Tools genom att följa anvisningarna i [dokumentationen för Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installera Azure Functions-tillägget för VS Code. Det här tillägget ger stöd för att skapa, felsöka och distribuera Azure Functions. Se [dokumentationen för Azure Functions-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) för anvisningar om hur du installerar tillägget i VS Code.

När du distribuerar Azure Functions-appen till molnet behöver den använda en liten mängd molnlagring för att lagra sådant som programfiler och loggfiler. När du kör Functions-appen lokalt behöver du fortfarande ansluta till molnlagring, men i stället för att använda faktisk molnlagring kan du använda en lagringsemulator som heter [Azurite](https://github.com/Azure/Azurite). Den körs lokalt men fungerar som molnlagring.

> 🎓 I Azure använder Azure Functions Azure Storage Account för lagring. Dessa konton kan lagra filer, blobbar, data i tabeller eller data i köer. Du kan dela ett lagringskonto mellan många appar, till exempel en Functions-app och en webbapp.

1. Azurite är en Node.js-app, så du behöver installera Node.js. Anvisningar för nedladdning och installation finns på [Node.js-webbplatsen](https://nodejs.org/). Om du använder en Mac kan du också installera det med [Homebrew](https://formulae.brew.sh/formula/node).

1. Installera Azurite med följande kommando (`npm` är ett verktyg som installeras när du installerar Node.js):

    ```sh
    npm install -g azurite
    ```

1. Skapa en mapp som heter `azurite` som Azurite kan använda för att lagra data:

    ```sh
    mkdir azurite
    ```

1. Kör Azurite och ange den nya mappen:

    ```sh
    azurite --location azurite
    ```

    Azurites lagringsemulator startar och är redo för den lokala Functions-körmiljön att ansluta.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Uppgift – skapa ett Azure Functions-projekt

Azure Functions CLI kan användas för att skapa en ny Functions-app.

1. Skapa en mapp för Functions-appen och gå till den. Kalla den `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Skapa en virtuell Python-miljö i den här mappen:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivera den virtuella miljön:

    * I Windows:
        * Om du använder Kommandotolken, eller Kommandotolken i Windows Terminal, kör du:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Om du använder PowerShell kör du:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * I macOS eller Linux kör du:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Dessa kommandon ska köras från samma plats som du körde kommandot för att skapa den virtuella miljön. Du behöver aldrig gå in i mappen `.venv` . Kör alltid aktiveringskommandot och eventuella kommandon för att installera paket eller köra kod från mappen där du skapade den virtuella miljön.

1. Kör följande kommando för att skapa en Functions-app i den här mappen:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Detta skapar tre filer i den aktuella mappen:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. I `local.settings.json` finns en inställning för det lagringskonto som Functions-appen ska använda. Som standard är inställningen tom och måste därför anges. Om du vill ansluta till den lokala lagringsemulatorn Azurite anger du följande värde:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installera de Pip-paket som behövs med hjälp av requirements-filen:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 De Pip-paket som krävs måste finnas i den här filen så att körmiljön kan se till att rätt paket installeras när Functions-appen distribueras till molnet.

1. Om du vill kontrollera att allt fungerar som det ska kan du starta Functions-körmiljön. Kör följande kommando:

    ```sh
    func start
    ```

    Du ser att körmiljön startar och meddelar att den inte har hittat några jobbfunktioner (utlösare).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Om du får en avisering från brandväggen ska du ge åtkomst eftersom `func` programmet behöver kunna läsa från och skriva till nätverket.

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
    > Du kan ignorera dessa meddelanden så länge Functions-appen startar som den ska och visar de funktioner som körs. Som nämns i [den här frågan i Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) kan du ignorera det.

1. Stoppa Functions-appen genom att trycka på `ctrl+c`.

1. Öppna den aktuella mappen i VS Code, antingen genom att öppna VS Code och sedan mappen eller genom att köra följande:

    ```sh
    code .
    ```

    VS Code identifierar Functions-projektet och visar en avisering med texten:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Aviseringen](../../../../../translated_images/sv/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Se till att den virtuella Python-miljön körs i VS Code-terminalen. Avsluta den och starta om den om det behövs.

## Skapa en IoT Hub-händelseutlösare

Functions-appen är skalet för din serverlösa kod. Om du vill svara på IoT Hub-händelser kan du lägga till en IoT Hub-utlösare i den här appen. Utlösaren behöver ansluta till strömmen av meddelanden som skickas till IoT Hub och svara på dem. För att hämta den här meddelandeströmmen behöver utlösaren ansluta till IoT Hubs *Event Hub-kompatibla slutpunkt*.

IoT Hub bygger på en annan Azure-tjänst som heter Azure Event Hubs. Event Hubs är en tjänst som gör att du kan skicka och ta emot meddelanden. IoT Hub utökar tjänsten med funktioner för IoT-enheter. Sättet du ansluter till IoT Hub för att läsa meddelanden är detsamma som när du använder Event Hubs.

✅ Ta reda på mer: Läs översikten över Event Hubs i [dokumentationen för Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Hur skiljer sig grundfunktionerna från IoT Hub?

För att en IoT-enhet ska kunna ansluta till IoT Hub måste den använda en hemlig nyckel som säkerställer att endast tillåtna enheter kan ansluta. Detsamma gäller när du ansluter för att läsa meddelanden. Koden behöver en anslutningssträng som innehåller en hemlig nyckel och information om IoT Hub.

> 💁 Standardanslutningssträngen du får har **iothubowner** -behörigheter, vilket ger all kod som använder den fullständiga behörigheter i IoT Hub. Helst bör du ansluta med den lägsta behörighetsnivå som behövs. Detta tas upp i nästa lektion.

När utlösaren har anslutit anropas koden i funktionen för varje meddelande som skickas till IoT Hub, oavsett vilken enhet som skickade det. Meddelandet skickas till utlösaren som en parameter.

### Uppgift – hämta anslutningssträngen för den Event Hub-kompatibla slutpunkten

1. Kör följande kommando i VS Code-terminalen för att hämta anslutningssträngen för IoT Hubs Event Hub-kompatibla slutpunkt:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

1. Öppna `local.settings.json` filen i VS Code. Lägg till följande ytterligare värde i `Values` avsnittet:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Ersätt `<connection string>` med värdet från föregående steg. Du måste lägga till ett kommatecken efter raden ovan för att detta ska vara giltig JSON.

### Uppgift – skapa en händelseutlösare

Nu är du redo att skapa händelseutlösaren.

1. Kör följande kommando i VS Code-terminalen, inifrån mappen `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Detta skapar en ny funktion med namnet `iot-hub-trigger`. Utlösaren ansluter till den Event Hub-kompatibla slutpunkten i IoT Hub, så du kan använda en Event Hub-utlösare. Det finns ingen särskild IoT Hub-utlösare.

Detta skapar en mapp i mappen `soil-moisture-trigger` som heter `iot-hub-trigger` och som innehåller den här funktionen. Mappen innehåller följande filer:

* `__init__.py` – detta är Python-kodfilen som innehåller utlösaren. Filnamnet följer Pythons standardkonvention och gör mappen till en Python-modul.

    Den här filen innehåller följande kod:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Utlösarens kärna är `main` funktionen. Det är den här funktionen som anropas med händelserna från IoT Hub. Funktionen har en parameter som heter `event` som innehåller ett `EventHubEvent`. Varje gång ett meddelande skickas till IoT Hub anropas funktionen och meddelandet skickas med som `event`, tillsammans med egenskaper som motsvarar anteckningarna du såg i föregående lektion.

    The core of this function logs the event.

* `function.json` – den här filen innehåller konfigurationen för utlösaren. Den huvudsakliga konfigurationen finns i ett avsnitt som heter `bindings`. En bindning är en anslutning mellan Azure Functions och andra Azure-tjänster. Funktionen har en indatabindning till en Event Hub – den ansluter till en Event Hub och tar emot data.

    > 💁 Du kan också ha utgående bindningar, så att resultatet från en funktion skickas till en annan tjänst. Du kan till exempel lägga till en utgående bindning till en databas och returnera IoT Hub-händelsen från funktionen. Då infogas den automatiskt i databasen.

    ✅ Ta reda på mer: Läs om bindningar i dokumentationen om begreppen [Azure Functions-utlösare och bindningar](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Avsnittet `bindings` innehåller konfiguration för bindningen. Värdena av intresse är:

  * `"type": "eventHubTrigger"` – detta talar om för funktionen att den ska lyssna efter händelser från en Event Hub
  * `"name": "events"` – detta är parameternamnet som ska användas för Event Hub-händelserna. Det motsvarar parameternamnet i `main` funktionen i Python-koden.
  * `"direction": "in"` – detta är en indatabindning. Data från Event Hub skickas in i funktionen
  * `"connection": ""` – detta anger namnet på inställningen där anslutningssträngen ska hämtas. Vid lokal körning hämtas den här inställningen från filen `local.settings.json` .

    > 💁 Anslutningssträngen kan inte lagras i filen `function.json` , utan måste hämtas från inställningarna. Detta förhindrar att du råkar exponera anslutningssträngen.

1. På grund av [ett fel i Azure Functions-mallen](https://github.com/Azure/azure-functions-templates/issues/1250)har `function.json` ett felaktigt värde för fältet `cardinality` . Ändra fältet från `many` till `one`:

    ```json
    "cardinality": "one",
    ```

1. Ändra värdet för `"connection"` i filen `function.json` så att det pekar på det nya värdet du lade till i filen `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Kom ihåg – detta måste peka på inställningen, inte innehålla själva anslutningssträngen.

1. Anslutningssträngen innehåller värdet `eventHubName` , så värdet för detta i filen `function.json` måste rensas. Ändra värdet till en tom sträng:

    ```json
    "eventHubName": "",
    ```

### Uppgift – kör händelseutlösaren

1. Se till att IoT Hub-händelseövervakaren inte körs. Om den körs samtidigt som Functions-appen kan Functions-appen inte ansluta och ta emot händelser.

    > 💁 Flera appar kan ansluta till IoT Hub-slutpunkterna med olika *konsumentgrupper*. . Dessa tas upp i en senare lektion.

1. Kör följande kommando i VS Code-terminalen för att starta Functions-appen

    ```sh
    func start
    ```

    Functions-appen startar och hittar funktionen `iot-hub-trigger` . Därefter bearbetar den alla händelser som har skickats till IoT Hub under det senaste dygnet.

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

    Varje anrop till funktionen omges av ett `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block i utdata, så att du kan se hur många meddelanden som bearbetades vid varje funktionsanrop.

1. Se till att IoT-enheten körs. Du kommer att se nya meddelanden om markfuktighet i Functions-appen.

1. Stoppa och starta om Functions-appen. Du kommer att se att den inte bearbetar tidigare meddelanden igen, utan bara nya meddelanden.

> 💁 VS Code har även stöd för felsökning av dina Functions. Du kan ange brytpunkter genom att klicka i marginalen bredvid början av en kodrad eller genom att placera markören på en kodrad och välja *Kör –> Växla brytpunkt*, eller trycka på `F9`. Du kan starta felsökaren genom att välja *Kör –> Starta felsökning*, trycka på `F5`eller välja panelen *Kör och felsök* och sedan välja knappen **Starta felsökning** . Då kan du se information om händelserna som bearbetas.

#### Felsökning

* Om du får följande fel:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Kontrollera att Azurite körs och att du har angett `AzureWebJobsStorage` i filen `local.settings.json` till `UseDevelopmentStorage=true`.

* Om du får följande fel:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Kontrollera att du har angett `cardinality` i filen `function.json` till `one`.

* Om du får följande fel:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Kontrollera att du har angett `eventHubName` i filen `function.json` till en tom sträng.

## Skicka begäranden om direkta metoder från serverlös kod

Hittills har Functions-appen lyssnat efter meddelanden från IoT Hub via den Event Hub-kompatibla slutpunkten. Nu behöver du skicka kommandon till IoT-enheten. Detta görs med en annan anslutning till IoT Hub via *Registry Manager*. Registry Manager är ett verktyg där du kan se vilka enheter som är registrerade i IoT Hub och kommunicera med dem genom att skicka meddelanden från molnet till enheten, begäranden om direkta metoder eller uppdateringar av enhetstvillingen. Du kan också använda verktyget för att registrera, uppdatera eller ta bort IoT-enheter från IoT Hub.

Du behöver en anslutningssträng för att ansluta till Registry Manager.

### Uppgift – hämta anslutningssträngen för Registry Manager

1. Kör följande kommando för att hämta anslutningssträngen:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Öppna `local.settings.json` filen i VS Code. Lägg till följande ytterligare värde i `Values` avsnittet:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Ersätt `<connection string>` med värdet från föregående steg. Du måste lägga till ett kommatecken efter raden ovan för att detta ska vara giltig JSON.

### Uppgift – skicka en begäran om en direkt metod till en enhet

1. SDK:t för Registry Manager finns som ett Pip-paket. Lägg till följande rad i filen `requirements.txt` för att lägga till beroendet till det här paketet:

    ```sh
    azure-iot-hub
    ```

1. Se till att den virtuella miljön är aktiverad i VS Code-terminalen och kör följande kommando för att installera Pip-paketen:

    ```sh
    pip install -r requirements.txt
    ```

1. Lägg till följande importer i filen `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Detta importerar några systembibliotek samt biblioteken för att kommunicera med Registry Manager och skicka begäranden om direkta metoder.

1. Ta bort koden inuti metoden `main` , men behåll själva metoden.

1. I metoden `main` lägger du till följande kod:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Den här koden hämtar händelsens innehåll, som innehåller JSON-meddelandet som skickats av IoT-enheten.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Lägg till följande kod nedanför detta:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Den här koden hämtar markfuktigheten från meddelandet. Därefter kontrollerar den markfuktigheten och skapar, beroende på värdet, en hjälparklass för begäran om den direkta metoden `relay_on` eller `relay_off` direkt metod. Metodbegäran behöver ingen nyttolast, så ett tomt JSON-dokument skickas.

1. Lägg till följande kod nedanför detta:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Den här koden läser in `REGISTRY_MANAGER_CONNECTION_STRING` från filen `local.settings.json` . Värdena i den här filen görs tillgängliga som miljövariabler och kan läsas med funktionen `os.environ` , som returnerar en ordlista med alla miljövariabler.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Lägg till följande kod nedanför:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Den här koden instruerar registerhanteraren att skicka begäran om direktmetoden till enheten som skickade telemetrin.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Kör Functions-appen och kontrollera att IoT-enheten skickar data. Du kommer att se meddelandena bearbetas och begärandena om direktmetoder skickas. Flytta markfuktighetssensorn in och ut ur jorden för att se värdena ändras och reläet slås på och av

> 💁 Du hittar den här koden i [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) mappen.

## Distribuera din serverlösa kod till molnet

Koden fungerar nu lokalt, så nästa steg är att distribuera Functions-appen till molnet.

### Uppgift – skapa molnresurserna

Din Functions-app måste distribueras till en Functions App-resurs i Azure, som finns i den resursgrupp du skapade för din IoT Hub. Du behöver också skapa ett lagringskonto i Azure som ersätter det emulerade konto du kör lokalt.

1. Kör följande kommando för att skapa ett lagringskonto:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Ersätt `<storage_name>` med ett namn för ditt lagringskonto. Det måste vara globalt unikt eftersom det utgör en del av URL:en som används för att komma åt lagringskontot. Du kan bara använda gemena bokstäver och siffror i namnet, inga andra tecken, och det får vara högst 24 tecken. Använd något i stil med `sms` och lägg till en unik identifierare i slutet, till exempel några slumpmässiga ord eller ditt namn.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Kör följande kommando för att skapa en Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Ersätt `<location>` med den plats som du använde när du skapade resursgruppen i föregående lektion.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Uppgift – ladda upp dina programinställningar

När du utvecklade din Functions-app sparade du några inställningar i `local.settings.json` filen för anslutningssträngarna till din IoT Hub. Dessa måste skrivas till Application Settings i din Function App i Azure så att din kod kan använda dem.

> 🎓 Filen `local.settings.json` är endast avsedd för lokala utvecklingsinställningar, och dessa ska inte checkas in i källkodshantering, till exempel GitHub. När appen distribueras till molnet används Application Settings. Application Settings är nyckel-/värdepar som finns i molnet och läses från miljövariabler antingen i din kod eller av körmiljön när koden ansluter till IoT Hub.

1. Kör följande kommando för att ange `IOT_HUB_CONNECTION_STRING` inställningen i Function Apps Application Settings:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Ersätt `<functions_app_name>` med namnet du använde för din Functions-app.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Upprepa steget ovan, men ange värdet för `REGISTRY_MANAGER_CONNECTION_STRING` till motsvarande värde från din `local.settings.json` fil.

När du kör dessa kommandon kommer de också att visa en lista över alla Application Settings för funktionsappen. Du kan använda den för att kontrollera att värdena är korrekt inställda.

> 💁 Du kommer att se att ett värde redan är inställt för `AzureWebJobsStorage`. I din `local.settings.json` fil var detta inställt på ett värde för att använda den lokala lagringsemulatorn. När du skapade Functions-appen skickade du lagringskontot som en parameter, och det anges automatiskt i den här inställningen.

### Uppgift – distribuera din Functions-app till molnet

Nu när Functions-appen är klar kan koden distribueras.

1. Kör följande kommando från VS Code-terminalen för att publicera din Functions-app:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Ersätt `<functions_app_name>` med namnet du använde för din Functions-app.

Koden paketeras och skickas till Functions-appen, där den distribueras och startas. Det kommer att visas mycket konsolutdata, som avslutas med en bekräftelse på distributionen och en lista över de distribuerade funktionerna. I det här fallet innehåller listan bara utlösaren.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Kontrollera att IoT-enheten är igång. Ändra fuktnivåerna genom att justera markfukten eller flytta sensorn in och ut ur jorden. Du kommer att se reläet slås på och av när markfukten ändras.

---

## 🚀 Utmaning

I föregående lektion hanterade du reläets tidsstyrning genom att avregistrera dig från MQTT-meddelanden medan reläet var på och en kort stund efter att det stängts av. Du kan inte använda den här metoden här – du kan inte avregistrera din IoT Hub-utlösare.

Fundera på olika sätt att hantera detta i din Functions-app.

## Quiz efter föreläsningen

[Quiz efter föreläsningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Granskning och självstudier

* Läs mer om serverlös databehandling på [Wikipedia-sidan om serverlös databehandling](https://wikipedia.org/wiki/Serverless_computing)
* Läs om hur du använder serverlös databehandling i Azure, inklusive fler exempel, i [Azure-blogginlägget Gå serverlös för dina IoT-behov](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Läs mer om Azure Functions på [Azure Functions YouTube-kanalen](https://www.youtube.com/c/AzureFunctions)

## Uppgift

[Lägg till manuell relästyrning](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->