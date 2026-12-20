# Migrér din applikationslogik til skyen

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.


Denne lektion blev undervist som en del af [IoT for Beginners Project 2 - Digital Agriculture-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Styr din IoT-enhed med serverløs kode](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introduktion

I den forrige lektion lærte du, hvordan du forbinder overvågningen af jordfugtigheden i dine planter og styringen af relæet med en cloudbaseret IoT-tjeneste. Det næste trin er at flytte serverkoden, der styrer relæets timing, til skyen. I denne lektion lærer du, hvordan du gør dette ved hjælp af serverløse funktioner.

I denne lektion gennemgår vi:

* [Hvad er serverløst?](#what-is-serverless)
* [Opret en serverløs applikation](#create-a-serverless-application)
* [Opret en IoT Hub-hændelsesudløser](#create-an-iot-hub-event-trigger)
* [Send direkte metodeanmodninger fra serverløs kode](#send-direct-method-requests-from-serverless-code)
* [Implementér din serverløse kode i skyen](#deploy-your-serverless-code-to-the-cloud)

## Hvad er serverløst?

Serverløse løsninger, eller serverløs databehandling, går ud på at oprette små kodeblokke, der køres i skyen som reaktion på forskellige typer hændelser. Når hændelsen indtræffer, køres din kode, og den får data om hændelsen. Disse hændelser kan komme fra mange forskellige ting, herunder webanmodninger, meddelelser, der lægges i en kø, ændringer af data i en database eller meddelelser, som IoT-enheder sender til en IoT-tjeneste.

![Hændelser, der sendes fra en IoT-tjeneste til en serverløs tjeneste, hvor de alle behandles samtidigt af flere funktioner](../../../../../translated_images/da/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Hvis du tidligere har brugt databaseudløsere, kan du tænke på det som det samme: kode, der udløses af en hændelse, f.eks. når en række indsættes.

![Når mange hændelser sendes samtidigt, skalerer den serverløse tjeneste op, så de alle kan køres samtidigt](../../../../../translated_images/da/serverless-scaling.f8c769adf0413fd1.webp)

Din kode køres kun, når hændelsen indtræffer; på andre tidspunkter holdes den ikke aktiv. Hændelsen indtræffer, og din kode indlæses og køres. Det gør serverløse løsninger meget skalerbare – hvis mange hændelser indtræffer samtidigt, kan cloududbyderen køre din funktion så mange gange samtidigt, som du har brug for, på de servere, der er tilgængelige. Ulempen er, at hvis du har brug for at dele oplysninger mellem hændelser, skal du gemme dem et sted, f.eks. i en database, i stedet for at lagre dem i hukommelsen.

Din kode skrives som en funktion, der tager oplysninger om hændelsen som en parameter. Du kan bruge en lang række programmeringssprog til at skrive disse serverløse funktioner.

> 🎓 Serverløst kaldes også Functions as a Service (FaaS) da hver hændelsesudløser implementeres som en funktion i kode.

På trods af navnet bruger serverløse løsninger faktisk servere. Navnet skyldes, at du som udvikler ikke behøver at bekymre dig om de servere, der skal til for at køre din kode; det eneste, du går op i, er, at din kode køres som reaktion på en hændelse. Cloududbyderen har en serverløs *runtime* der håndterer tildeling af servere, netværk, lagerplads, CPU, hukommelse og alt andet, der skal til for at køre din kode. Med denne model betaler du ikke pr. server for tjenesten, da der ikke er nogen server. I stedet betaler du for den tid, din kode kører, og den mængde hukommelse, den bruger.

> 💰 Serverløse løsninger er en af de billigste måder at køre kode i skyen på. På tidspunktet for denne tekst tillader en cloududbyder for eksempel, at alle dine serverløse funktioner tilsammen køres 1.000.000 gange om måneden, før de begynder at opkræve betaling. Derefter opkræver de$0.20 US$ for hver 1.000.000 kørsler. Når din kode ikke kører, betaler du ikke.

Som IoT-udvikler er den serverløse model ideel. Du kan skrive en funktion, der kaldes som reaktion på meddelelser sendt fra enhver IoT-enhed, der er forbundet til din cloudbaserede IoT-tjeneste. Din kode håndterer alle de sendte meddelelser, men kører kun, når der er behov for det.

✅ Se tilbage på den kode, du skrev som serverkode, der lytter efter meddelelser via MQTT. Hvordan kan den køres i skyen ved hjælp af serverløse løsninger? Hvordan tror du, koden skal ændres for at understøtte serverløs databehandling?

> 💁 Den serverløse model finder også anvendelse i andre cloudtjenester end blot kodekørsel. For eksempel findes der serverløse databaser i skyen, hvor du betaler pr. anmodning mod databasen, f.eks. en forespørgsel eller indsættelse. Prisen er som regel baseret på, hvor meget arbejde det kræver at behandle anmodningen. For eksempel koster en enkelt SELECT-forespørgsel efter én række baseret på en primærnøgle mindre end en kompliceret operation, der sammenføjer mange tabeller og returnerer tusindvis af rækker.

## Opret en serverløs applikation

Microsofts tjeneste til serverløs databehandling hedder Azure Functions.

![Azure Functions-logoet](../../../../../translated_images/da/azure-functions-logo.1cfc8e3204c9c44a.webp)

Den korte video nedenfor giver et overblik over Azure Functions

[![Oversigtsvideo om Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Klik på billedet ovenfor for at se en video

✅ Brug et øjeblik på at undersøge og læse oversigten over Azure Functions i [Microsoft Azure Functions-dokumentationen](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

For at skrive Azure Functions skal du starte med en Azure Functions-app på det sprog, du selv vælger. Azure Functions understøtter som standard Python, JavaScript, TypeScript, C#, F#, Java og Powershell. I denne lektion lærer du at skrive en Azure Functions-app i Python.

> 💁 Azure Functions understøtter også brugerdefinerede behandlere, så du kan skrive dine funktioner på alle sprog, der understøtter HTTP-anmodninger, herunder ældre sprog som COBOL.

Functions-apps består af en eller flere *udløsere* – funktioner, der reagerer på hændelser. Du kan have flere udløsere i én Functions-app, og de deler alle den samme konfiguration. I konfigurationsfilen til din Functions-app kan du f.eks. angive forbindelsesoplysningerne til din IoT Hub, så alle funktionerne i appen kan bruge dem til at oprette forbindelse og lytte efter hændelser.

### Opgave – installér Azure Functions-værktøjerne

> På tidspunktet for denne tekst fungerer Azure Functions-kodeværktøjerne ikke fuldt ud med Python-projekter på Apple Silicon. Du skal i stedet bruge en Intel-baseret Mac, en Windows-pc eller en Linux-pc.

En stor fordel ved Azure Functions er, at du kan køre funktionerne lokalt. Den samme runtime, som bruges i skyen, kan køres på din computer, så du kan skrive kode, der reagerer på IoT-meddelelser, og køre den lokalt. Du kan endda fejlfinde din kode, mens hændelserne behandles. Når du er tilfreds med koden, kan den implementeres i skyen.

Azure Functions-værktøjerne fås som en CLI, der hedder Azure Functions Core Tools.

1. Installér Azure Functions Core Tools ved at følge instruktionerne i [dokumentationen til Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installér Azure Functions-udvidelsen til VS Code. Udvidelsen understøtter oprettelse, fejlfinding og implementering af Azure Functions. Se [dokumentationen til Azure Functions-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) for at få instruktioner om, hvordan du installerer udvidelsen i VS Code.

Når du implementerer din Azure Functions-app i skyen, skal den bruge en lille mængde cloudlager til at gemme ting som programfiler og logfiler. Når du kører din Functions-app lokalt, skal du stadig oprette forbindelse til cloudlager, men i stedet for at bruge det faktiske cloudlager kan du bruge en lagerelemulator, der hedder [Azurite](https://github.com/Azure/Azurite). Den kører lokalt, men fungerer som cloudlager.

> 🎓 I Azure er det lager, som Azure Functions bruger, en Azure Storage Account. Disse konti kan gemme filer, blobs, data i tabeller eller data i køer. Du kan dele én lagerkonto mellem mange apps, f.eks. en Functions-app og en webapp.

1. Azurite er en Node.js-app, så du skal installere Node.js. Du finder instruktioner til download og installation på [Node.js-webstedet](https://nodejs.org/). Hvis du bruger en Mac, kan du også installere det fra [Homebrew](https://formulae.brew.sh/formula/node).

1. Installér Azurite med følgende kommando (`npm` er et værktøj, der installeres, når du installerer Node.js):

    ```sh
    npm install -g azurite
    ```

1. Opret en mappe kaldet `azurite` til brug for Azurite, hvor den kan gemme data:

    ```sh
    mkdir azurite
    ```

1. Kør Azurite, og angiv denne nye mappe:

    ```sh
    azurite --location azurite
    ```

    Azurite-lageremulatoren starter og er klar til, at den lokale Functions-runtime opretter forbindelse.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Opgave – opret et Azure Functions-projekt

Azure Functions CLI kan bruges til at oprette en ny Functions-app.

1. Opret en mappe til din Functions-app, og gå til den. Kald den `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Opret et virtuelt Python-miljø i denne mappe:

    ```sh
    python3 -m venv .venv
    ```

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

    > 💁 Disse kommandoer skal køres fra den samme placering, hvor du kørte kommandoen til at oprette det virtuelle miljø. Du behøver aldrig at navigere ind i mappen `.venv` . Du skal altid køre aktiveringskommandoen og alle kommandoer til installation af pakker eller kørsel af kode fra den mappe, hvor du oprettede det virtuelle miljø.

1. Kør følgende kommando for at oprette en Functions-app i denne mappe:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Dette opretter tre filer i den aktuelle mappe:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Filen `local.settings.json` indeholder en indstilling for den lagerkonto, som Functions-appen skal bruge. Som standard er indstillingen tom, så den skal angives. Hvis du vil oprette forbindelse til den lokale Azurite-lageremulator, skal du indstille værdien til følgende:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installér de nødvendige Pip-pakker ved hjælp af requirements-filen:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 De nødvendige Pip-pakker skal stå i denne fil, så runtime-miljøet kan sikre, at de korrekte pakker installeres, når Functions-appen implementeres i skyen.

1. Du kan teste, om alt fungerer korrekt, ved at starte Functions-runtime-miljøet. Kør følgende kommando for at gøre det:

    ```sh
    func start
    ```

    Du vil se, at runtime-miljøet starter og rapporterer, at det ikke har fundet nogen jobfunktionsudløsere (udløsere).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Hvis du får en firewallmeddelelse, skal du give adgang, da `func` applikationen skal kunne læse fra og skrive til dit netværk.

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
    > Du kan ignorere disse meddelelser, så længe Functions-appen starter korrekt og viser de kørende funktioner. Som nævnt i [dette spørgsmål i Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) kan det ignoreres.

1. Stop Functions-appen ved at trykke på `ctrl+c`.

1. Åbn den aktuelle mappe i VS Code, enten ved at åbne VS Code og derefter åbne denne mappe eller ved at køre følgende:

    ```sh
    code .
    ```

    VS Code registrerer dit Functions-projekt og viser en meddelelse med teksten:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Meddelelsen](../../../../../translated_images/da/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Sørg for, at det virtuelle Python-miljø kører i VS Code-terminalen. Afslut det, og start det igen, hvis det er nødvendigt.

## Opret en IoT Hub-hændelsesudløser

Functions-appen er skallen omkring din serverløse kode. Hvis du vil reagere på IoT Hub-hændelser, kan du føje en IoT Hub-udløser til denne app. Udløseren skal oprette forbindelse til strømmen af meddelelser, der sendes til IoT Hub, og reagere på dem. For at hente denne strøm af meddelelser skal udløseren oprette forbindelse til IoT Hubs *Event Hub-kompatible slutpunkt*.

IoT Hub er baseret på en anden Azure-tjeneste, der hedder Azure Event Hubs. Event Hubs er en tjeneste, der giver dig mulighed for at sende og modtage meddelelser. IoT Hub udvider dette med funktioner til IoT-enheder. Måden, du opretter forbindelse til IoT Hub for at læse meddelelser på, er den samme som ved brug af Event Hubs.

✅ Undersøg dette: Læs oversigten over Event Hubs i [dokumentationen til Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Hvordan sammenlignes de grundlæggende funktioner med IoT Hub?

For at en IoT-enhed kan oprette forbindelse til IoT Hub, skal den bruge en hemmelig nøgle, der sikrer, at kun tilladte enheder kan oprette forbindelse. Det samme gælder, når der oprettes forbindelse for at læse meddelelser. Din kode skal bruge en forbindelsesstreng, der indeholder en hemmelig nøgle samt oplysninger om IoT Hub.

> 💁 Den standardforbindelsesstreng, du får, har **iothubowner** -tilladelser, som giver al kode, der bruger den, fulde tilladelser til IoT Hub. Ideelt set bør du oprette forbindelse med det lavest mulige tilladelsesniveau. Dette gennemgås i næste lektion.

Når udløseren har oprettet forbindelse, kaldes koden i funktionen for hver meddelelse, der sendes til IoT Hub, uanset hvilken enhed der har sendt den. Meddelelsen sendes til udløseren som en parameter.

### Opgave – hent forbindelsesstrengen til det Event Hub-kompatible slutpunkt

1. Kør følgende kommando fra VS Code-terminalen for at hente forbindelsesstrengen til IoT Hubs Event Hub-kompatible slutpunkt:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

1. Åbn `local.settings.json` filen i VS Code. Tilføj følgende ekstra værdi i `Values` -sektionen:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Erstat `<connection string>` med værdien fra det forrige trin. Du skal tilføje et komma efter linjen ovenfor for at gøre dette til gyldig JSON.

### Opgave – opret en hændelsesudløser

Du er nu klar til at oprette hændelsesudløseren.

1. Kør følgende kommando fra VS Code-terminalen i `soil-moisture-trigger` -mappen:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Dette opretter en ny funktion med navnet `iot-hub-trigger`. Udløseren opretter forbindelse til det Event Hub-kompatible slutpunkt på IoT Hub, så du kan bruge en Event Hub-udløser. Der findes ikke en særlig IoT Hub-udløser.

Dette opretter en mappe i `soil-moisture-trigger` -mappen med navnet `iot-hub-trigger` , som indeholder denne funktion. Denne mappe indeholder følgende filer:

* `__init__.py` - dette er Python-kodefilen, der indeholder udløseren. Filnavnet følger den almindelige konvention for Python-filer, så mappen bliver et Python-modul.

    Denne fil indeholder følgende kode:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Kernen i udløseren er `main` -funktionen. Det er denne funktion, der kaldes med hændelserne fra IoT Hub. Funktionen har en parameter med navnet `event` , som indeholder et `EventHubEvent`. Hver gang en meddelelse sendes til IoT Hub, kaldes denne funktion, og meddelelsen sendes som `event`sammen med egenskaber, der svarer til de annoteringer, du så i den forrige lektion.

    The core of this function logs the event.

* `function.json` - denne fil indeholder konfigurationen af udløseren. Hovedkonfigurationen findes i en sektion med navnet `bindings`. En binding er betegnelsen for en forbindelse mellem Azure Functions og andre Azure-tjenester. Denne funktion har en inputbinding til en event hub – den opretter forbindelse til en event hub og modtager data.

    > 💁 Du kan også have outputbindinger, så outputtet fra en funktion sendes til en anden tjeneste. Du kan for eksempel føje en outputbinding til en database og returnere IoT Hub-hændelsen fra funktionen. Den indsættes så automatisk i databasen.

    ✅ Undersøg dette: Læs om bindinger i dokumentationen [om begreberne udløsere og bindinger i Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    -sektionen `bindings` indeholder konfiguration af bindingen. De relevante værdier er:

  * `"type": "eventHubTrigger"` - dette fortæller funktionen, at den skal lytte efter hændelser fra en Event Hub
  * `"name": "events"` - dette er parameternavnet, der skal bruges til Event Hub-hændelserne. Det stemmer overens med parameternavnet i `main` -funktionen i Python-koden.
  * `"direction": "in"` - dette er en inputbinding, hvor data fra event hub sendes ind i funktionen
  * `"connection": ""` - dette angiver navnet på den indstilling, forbindelsesstrengen skal læses fra. Når du kører lokalt, læses denne indstilling fra filen `local.settings.json` .

    > 💁 Forbindelsesstrengen kan ikke gemmes i `function.json` -filen; den skal læses fra indstillingerne. Det forhindrer, at du ved et uheld kommer til at eksponere forbindelsesstrengen.

1. På grund af [en fejl i Azure Functions-skabelonen](https://github.com/Azure/azure-functions-templates/issues/1250)har `function.json` -feltet en forkert værdi. `cardinality` Opdatér feltet fra `many` til `one`:

    ```json
    "cardinality": "one",
    ```

1. Opdatér værdien af `"connection"` i `function.json` -filen, så den peger på den nye værdi, du har føjet til `local.settings.json` -filen:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Husk – dette skal pege på indstillingen og må ikke indeholde selve forbindelsesstrengen.

1. Forbindelsesstrengen indeholder værdien `eventHubName` , så værdien for dette i `function.json` -filen skal ryddes. Opdatér værdien til en tom streng:

    ```json
    "eventHubName": "",
    ```

### Opgave – kør hændelsesudløseren

1. Sørg for, at IoT Hub-hændelsesovervågningen ikke kører. Hvis den kører samtidig med Functions-appen, kan Functions-appen ikke oprette forbindelse og hente hændelser.

    > 💁 Flere apps kan oprette forbindelse til IoT Hub-slutpunkterne ved hjælp af forskellige *forbrugergrupper*. . Dette gennemgås i en senere lektion.

1. Kør følgende kommando fra VS Code-terminalen for at starte Functions-appen

    ```sh
    func start
    ```

    Functions-appen starter og finder `iot-hub-trigger` -funktionen. Derefter behandler den alle hændelser, der er blevet sendt til IoT Hub i løbet af den seneste dag.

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

    Hvert funktionskald vil være omgivet af en `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` -blok i outputtet, så du kan se, hvor mange meddelelser der blev behandlet ved hvert funktionskald.

1. Sørg for, at din IoT-enhed kører. Du vil se nye meddelelser om jordfugtighed blive vist i Functions-appen.

1. Stop og genstart Functions-appen. Du vil se, at den ikke behandler tidligere meddelelser igen, men kun behandler nye meddelelser.

> 💁 VS Code understøtter også fejlfinding af dine Functions. Du kan sætte pausepunkter ved at klikke på kanten ud for starten af hver kodelinje eller ved at placere markøren på en kodelinje og vælge *Kør –> Skift pausepunkt*, eller ved at trykke på `F9`. Du kan starte fejlfindingsværktøjet ved at vælge *Kør –> Start fejlfinding*, trykke på `F5`eller vælge ruden *Kør og fejlfind* og vælge knappen **Start fejlfinding** . På den måde kan du se oplysninger om de hændelser, der behandles.

#### Fejlfinding

* Hvis du får følgende fejl:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Kontrollér, at Azurite kører, og at du har angivet `AzureWebJobsStorage` i `local.settings.json` -filen til `UseDevelopmentStorage=true`.

* Hvis du får følgende fejl:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Kontrollér, at du har angivet `cardinality` i `function.json` -filen til `one`.

* Hvis du får følgende fejl:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Kontrollér, at du har angivet `eventHubName` i `function.json` -filen til en tom streng.

## Send anmodninger om direkte metoder fra serverløs kode

Indtil nu har din Functions-app lyttet efter meddelelser fra IoT Hub via det Event Hub-kompatible slutpunkt. Nu skal du sende kommandoer til IoT-enheden. Det gøres ved at bruge en anden forbindelse til IoT Hub via *Registry Manager*. Registry Manager er et værktøj, der giver dig mulighed for at se, hvilke enheder der er registreret med IoT Hub, og kommunikere med dem ved at sende meddelelser fra skyen til enheden, anmodninger om direkte metoder eller ved at opdatere enhedstvillingen. Du kan også bruge det til at registrere, opdatere eller slette IoT-enheder fra IoT Hub.

For at oprette forbindelse til Registry Manager skal du bruge en forbindelsesstreng.

### Opgave – hent forbindelsesstrengen til Registry Manager

1. Kør følgende kommando for at hente forbindelsesstrengen:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Erstat `<hub_name>` med det navn, du brugte til din IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Åbn `local.settings.json` filen i VS Code. Tilføj følgende ekstra værdi i `Values` -sektionen:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Erstat `<connection string>` med værdien fra det forrige trin. Du skal tilføje et komma efter linjen ovenfor for at gøre dette til gyldig JSON.

### Opgave – send en anmodning om en direkte metode til en enhed

1. SDK'et til Registry Manager er tilgængeligt via en Pip-pakke. Føj følgende linje til `requirements.txt` -filen for at tilføje denne pakke som afhængighed:

    ```sh
    azure-iot-hub
    ```

1. Sørg for, at det virtuelle miljø er aktiveret i VS Code-terminalen, og kør følgende kommando for at installere Pip-pakkerne:

    ```sh
    pip install -r requirements.txt
    ```

1. Føj følgende importer til `__init__.py` -filen:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Dette importerer nogle systembiblioteker samt bibliotekerne til at interagere med Registry Manager og sende anmodninger om direkte metoder.

1. Fjern koden fra `main` -metoden, men behold selve metoden.

1. I `main` -metoden skal du tilføje følgende kode:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Denne kode udtrækker hændelsens brødtekst, som indeholder JSON-meddelelsen sendt af IoT-enheden.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Tilføj følgende kode nedenunder:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Denne kode henter jordfugtigheden fra meddelelsen. Derefter kontrollerer den jordfugtigheden og opretter, afhængigt af værdien, en hjælperklasse til anmodningen om den direkte metode for `relay_on` eller `relay_off` -metoden. Metodeanmodningen behøver ikke en nyttelast, så der sendes et tomt JSON-dokument.

1. Tilføj følgende kode nedenunder:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Denne kode indlæser `REGISTRY_MANAGER_CONNECTION_STRING` fra `local.settings.json` -filen. Værdierne i denne fil stilles til rådighed som miljøvariabler, og de kan læses ved hjælp af funktionen `os.environ` , som returnerer en ordbog med alle miljøvariabler.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Tilføj følgende kode nedenfor:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Denne kode fortæller registeradministratoren, at den skal sende anmodningen om den direkte metode til den enhed, der sendte telemetrien.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Kør Functions-appen, og sørg for, at din IoT-enhed sender data. Du vil se meddelelserne blive behandlet, og anmodningerne om direkte metoder blive sendt. Flyt jordfugtighedssensoren ind og ud af jorden for at se værdierne ændre sig, og relæet tænde og slukke

> 💁 Du kan finde denne kode i mappen [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implementer din serverløse kode i skyen

Din kode fungerer nu lokalt, så næste trin er at implementere Functions-appen i skyen.

### Opgave – opret skyressourcerne

Din Functions-app skal implementeres i en Functions App-ressource i Azure, som ligger i den ressourcegruppe, du oprettede til din IoT Hub. Du skal også oprette en Storage Account i Azure, som erstatter den emulerede konto, du kører lokalt.

1. Kør følgende kommando for at oprette en Storage Account:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Erstat `<storage_name>` med et navn til din Storage Account. Navnet skal være globalt unikt, da det indgår i URL-adressen, der bruges til at få adgang til Storage Account. Navnet må kun indeholde små bogstaver og tal, ingen andre tegn, og det må højst være på 24 tegn. Brug for eksempel `sms` og tilføj en unik identifikator til sidst, f.eks. nogle tilfældige ord eller dit navn.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Kør følgende kommando for at oprette en Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen i den foregående lektion.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Opgave – overfør dine programindstillinger

Da du udviklede din Functions-app, gemte du nogle indstillinger i filen `local.settings.json` til forbindelsesstrengene for din IoT Hub. Disse skal skrives til programindstillingerne i din Function App i Azure, så din kode kan bruge dem.

> 🎓 Filen `local.settings.json` indeholder kun indstillinger til lokal udvikling, og disse bør ikke indtjekkes i kildekodestyring som f.eks. GitHub. Når appen er implementeret i skyen, bruges programindstillingerne. Programindstillinger er nøgle-/værdi-par, der hostes i skyen og læses fra miljøvariabler, enten i din kode eller af kørselsmiljøet, når der oprettes forbindelse mellem din kode og IoT Hub.

1. Kør følgende kommando for at angive indstillingen `IOT_HUB_CONNECTION_STRING` i Function Appens programindstillinger:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Erstat `<functions_app_name>` med det navn, du brugte til din Functions-app.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Gentag det forrige trin, men angiv værdien for `REGISTRY_MANAGER_CONNECTION_STRING` til den tilsvarende værdi fra din `local.settings.json` fil.

Når du kører disse kommandoer, vises der også en liste over alle programindstillingerne for Function Appen. Du kan bruge den til at kontrollere, at dine værdier er angivet korrekt.

> 💁 Du vil se, at der allerede er angivet en værdi for `AzureWebJobsStorage`. I din `local.settings.json` fil var denne indstillet til en værdi, der bruger den lokale lageremulator. Da du oprettede Functions-appen, angav du Storage Account som en parameter, og denne værdi indstilles automatisk i denne indstilling.

### Opgave – implementer din Functions-app i skyen

Nu hvor Functions-appen er klar, kan din kode implementeres.

1. Kør følgende kommando fra VS Code-terminalen for at publicere din Functions-app:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Erstat `<functions_app_name>` med det navn, du brugte til din Functions-app.

Koden pakkes og sendes til Functions-appen, hvor den implementeres og startes. Der vises en masse konsoloutput, som afsluttes med en bekræftelse på implementeringen og en liste over de implementerede funktioner. I dette tilfælde vil listen kun indeholde udløseren.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Sørg for, at din IoT-enhed kører. Ændr fugtighedsniveauerne ved at justere jordfugtigheden eller ved at flytte sensoren ind og ud af jorden. Du vil se relæet tænde og slukke, når jordfugtigheden ændres.

---

## 🚀 Udfordring

I den foregående lektion håndterede du timingen for relæet ved at afmelde dig MQTT-meddelelser, mens relæet var tændt, og i kort tid efter at det var blevet slukket. Du kan ikke bruge denne metode her – du kan ikke afmelde din IoT Hub-udløser.

Overvej forskellige måder, du kan håndtere dette på i din Functions-app.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Gennemgang og selvstudium

* Læs om serverløs databehandling på [Wikipedias side om serverløs databehandling](https://wikipedia.org/wiki/Serverless_computing)
* Læs om brug af serverløs databehandling i Azure, herunder flere eksempler, i [Azure-blogindlægget Gå serverløs til dine IoT-behov](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Få mere at vide om Azure Functions på [Azure Functions' YouTube-kanal](https://www.youtube.com/c/AzureFunctions)

## Opgave

[Tilføj manuel styring af relæet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->