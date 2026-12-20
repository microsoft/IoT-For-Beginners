# Migrați logica aplicației în cloud

![O prezentare a lecției sub formă de schiță vizuală](../../../../../translated_images/ro/lesson-9.dfe99c8e891f48e1.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.


Această lecție a fost predată în cadrul [seriei Proiectul 2 – Agricultură digitală din IoT for Beginners](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Controlează-ți dispozitivul IoT cu cod fără server](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Introducere

În lecția anterioară, ați învățat cum să conectați monitorizarea umidității solului din ghiveci și controlul releului la un serviciu IoT bazat pe cloud. Următorul pas este mutarea în cloud a codului de server care controlează temporizarea releului. În această lecție veți învăța cum să faceți acest lucru folosind funcții fără server.

În această lecție vom aborda:

* [Ce înseamnă fără server?](#what-is-serverless)
* [Crearea unei aplicații fără server](#create-a-serverless-application)
* [Crearea unui declanșator de evenimente pentru IoT Hub](#create-an-iot-hub-event-trigger)
* [Trimiterea de solicitări de metode directe din cod fără server](#send-direct-method-requests-from-serverless-code)
* [Implementarea codului fără server în cloud](#deploy-your-serverless-code-to-the-cloud)

## Ce înseamnă fără server?

Fără server sau calculul fără server presupune crearea unor mici blocuri de cod care rulează în cloud ca răspuns la diferite tipuri de evenimente. Când are loc evenimentul, codul este executat și primește date despre eveniment. Aceste evenimente pot proveni din multe surse diferite, inclusiv solicitări web, mesaje adăugate într-o coadă, modificări ale datelor dintr-o bază de date sau mesaje trimise către un serviciu IoT de către dispozitive IoT.

![Evenimente trimise de la un serviciu IoT către un serviciu fără server, toate procesate simultan de mai multe funcții care rulează](../../../../../translated_images/ro/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Dacă ați folosit înainte declanșatoare pentru baze de date, vă puteți gândi la acest mecanism ca la același lucru: cod declanșat de un eveniment, cum ar fi inserarea unui rând.

![Când sunt trimise simultan multe evenimente, serviciul fără server își mărește capacitatea pentru a le rula pe toate în același timp](../../../../../translated_images/ro/serverless-scaling.f8c769adf0413fd1.webp)

Codul rulează doar când are loc evenimentul; în rest, nimic nu îl menține activ. Are loc evenimentul, iar codul este încărcat și executat. Astfel, sistemele fără server se pot scala foarte bine: dacă au loc multe evenimente simultan, furnizorul cloud poate rula funcția de câte ori este nevoie, în același timp, pe oricâte servere are disponibile. Dezavantajul este că, dacă trebuie să partajați informații între evenimente, trebuie să le salvați undeva, de exemplu într-o bază de date, în loc să le stocați în memorie.

Codul este scris sub forma unei funcții care primește detaliile evenimentului ca parametru. Puteți folosi o gamă largă de limbaje de programare pentru a scrie aceste funcții fără server.

> 🎓 Modelul fără server este numit și Functions as a Service (FaaS) deoarece fiecare declanșator de evenimente este implementat ca o funcție în cod.

În ciuda numelui, sistemele fără server folosesc, de fapt, servere. Denumirea se datorează faptului că, în calitate de dezvoltator, nu trebuie să vă preocupe serverele necesare pentru rularea codului; singurul lucru important este ca acesta să ruleze ca răspuns la un eveniment. Furnizorul cloud are un mediu de execuție fără server *mediu de execuție* care gestionează alocarea serverelor, rețelele, stocarea, procesorul, memoria și toate celelalte resurse necesare pentru rularea codului. Acest model înseamnă că nu plătiți pentru fiecare server al serviciului, deoarece nu există un server dedicat. În schimb, plătiți pentru timpul de execuție al codului și cantitatea de memorie utilizată.

> 💰 Modelul fără server este una dintre cele mai ieftine modalități de a rula cod în cloud. De exemplu, la momentul redactării, un furnizor cloud permite executarea cumulată a funcțiilor fără server de 1.000.000 de ori pe lună înainte de a începe să vă taxeze, iar după aceea percepe$0,20 USD pentru fiecare 1.000.000 de execuții. Când codul nu rulează, nu plătiți.

Pentru un dezvoltator IoT, modelul fără server este ideal. Puteți scrie o funcție care este apelată ca răspuns la mesajele trimise de orice dispozitiv IoT conectat la serviciul IoT găzduit în cloud. Codul va gestiona toate mesajele trimise, dar va rula numai atunci când este necesar.

✅ Revedeți codul pe care l-ați scris ca server pentru a asculta mesajele prin MQTT. Cum ar putea rula acesta în cloud folosind un model fără server? Cum credeți că ar trebui modificat codul pentru a susține calculul fără server?

> 💁 Modelul fără server se extinde și la alte servicii cloud, nu doar la rularea codului. De exemplu, în cloud sunt disponibile baze de date fără server, cu un model tarifar fără server în care plătiți pentru fiecare solicitare efectuată asupra bazei de date, cum ar fi o interogare sau o inserare, de obicei în funcție de volumul de lucru necesar pentru procesarea solicitării. De exemplu, o singură interogare select pentru un rând, folosind o cheie primară, va costa mai puțin decât o operație complexă care unește mai multe tabele și returnează mii de rânduri.

## Crearea unei aplicații fără server

Serviciul de calcul fără server de la Microsoft se numește Azure Functions.

![Sigla Azure Functions](../../../../../translated_images/ro/azure-functions-logo.1cfc8e3204c9c44a.webp)

Videoclipul scurt de mai jos prezintă o introducere în Azure Functions

[![Videoclip de prezentare a Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona un videoclip

✅ Acordați-vă un moment pentru a cerceta și a citi prezentarea generală a Azure Functions din [documentația Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Pentru a scrie Azure Functions, începeți cu o aplicație Azure Functions în limbajul ales de dvs. În mod implicit, Azure Functions acceptă Python, JavaScript, TypeScript, C#, F#, Java și Powershell. În această lecție veți învăța să scrieți o aplicație Azure Functions în Python.

> 💁 Azure Functions acceptă și gestionari personalizați, astfel încât să vă puteți scrie funcțiile în orice limbaj care acceptă solicitări HTTP, inclusiv în limbaje mai vechi, precum COBOL.

Aplicațiile Functions constau din unul sau mai mulți *declanșatori* - funcții care răspund la evenimente. Puteți avea mai mulți declanșatori într-o singură aplicație Functions, toți folosind o configurație comună. De exemplu, în fișierul de configurare al aplicației Functions puteți include detaliile de conectare la IoT Hub, iar toate funcțiile din aplicație le pot folosi pentru a se conecta și a asculta evenimentele.

### Sarcină – instalarea instrumentelor Azure Functions

> La momentul redactării, instrumentele de cod Azure Functions nu funcționează complet cu proiectele Python pe Apple Silicon. Va trebui să folosiți un Mac cu procesor Intel, un PC cu Windows sau un PC cu Linux.

O caracteristică excelentă a Azure Functions este posibilitatea de a le rula local. Același mediu de execuție folosit în cloud poate rula pe computerul dvs., permițându-vă să scrieți cod care răspunde la mesaje IoT și să îl rulați local. Puteți chiar să depanați codul pe măsură ce sunt gestionate evenimentele. După ce sunteți mulțumit de cod, îl puteți implementa în cloud.

Instrumentele Azure Functions sunt disponibile ca interfață de linie de comandă, cunoscută sub numele de Azure Functions Core Tools.

1. Instalați instrumentele Azure Functions Core Tools urmând instrucțiunile din [documentația Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Instalați extensia Azure Functions pentru VS Code. Această extensie oferă suport pentru crearea, depanarea și implementarea funcțiilor Azure. Consultați [documentația extensiei Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) pentru instrucțiuni despre instalarea acestei extensii în VS Code.

Când implementați aplicația Azure Functions în cloud, aceasta trebuie să folosească o cantitate mică de spațiu de stocare în cloud pentru a stoca elemente precum fișierele aplicației și fișierele jurnal. Când rulați aplicația Functions local, tot trebuie să vă conectați la spațiul de stocare în cloud, dar în loc să folosiți stocarea reală din cloud, puteți folosi un emulator de stocare numit [Azurite](https://github.com/Azure/Azurite). Acesta rulează local, dar se comportă ca un serviciu de stocare în cloud.

> 🎓 În Azure, stocarea folosită de Azure Functions este un cont Azure Storage. Aceste conturi pot stoca fișiere, bloburi, date în tabele sau date în cozi. Puteți partaja un cont de stocare între mai multe aplicații, cum ar fi o aplicație Functions și o aplicație web.

1. Azurite este o aplicație Node.js, așa că va trebui să instalați Node.js. Instrucțiunile de descărcare și instalare sunt disponibile pe [site-ul Node.js](https://nodejs.org/). Dacă folosiți un Mac, îl puteți instala și cu [Homebrew](https://formulae.brew.sh/formula/node).

1. Instalați Azurite folosind următoarea comandă (`npm` este un instrument instalat odată cu Node.js):

    ```sh
    npm install -g azurite
    ```

1. Creați un folder numit `azurite` pe care Azurite îl va folosi pentru a stoca date:

    ```sh
    mkdir azurite
    ```

1. Rulați Azurite, indicându-i acest folder nou:

    ```sh
    azurite --location azurite
    ```

    Emulatorul de stocare Azurite va porni și va fi gata pentru conectarea mediului de execuție Functions local.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Sarcină – crearea unui proiect Azure Functions

Interfața de linie de comandă Azure Functions poate fi folosită pentru a crea o nouă aplicație Functions.

1. Creați un folder pentru aplicația Functions și navigați la acesta. Numiți-l `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Creați un mediu virtual Python în acest folder:

    ```sh
    python3 -m venv .venv
    ```

1. Activați mediul virtual:

    * Pe Windows:
        * Dacă folosiți Command Prompt sau Command Prompt din Windows Terminal, rulați:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Dacă folosiți PowerShell, rulați:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Pe macOS sau Linux, rulați:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Aceste comenzi trebuie rulate din aceeași locație din care ați rulat comanda pentru crearea mediului virtual. Nu va trebui niciodată să navigați în folderul `.venv` ; trebuie să rulați întotdeauna comanda de activare și orice comenzi pentru instalarea pachetelor sau rularea codului din folderul în care vă aflați când ați creat mediul virtual.

1. Rulați următoarea comandă pentru a crea o aplicație Functions în acest folder:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Aceasta va crea trei fișiere în folderul curent:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Fișierul `local.settings.json` conține o setare pentru contul de stocare pe care îl va folosi aplicația Functions. Valoarea implicită a acestei setări este goală, așa că trebuie configurată. Pentru a vă conecta la emulatorul local de stocare Azurite, setați această valoare după cum urmează:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Instalați pachetele Pip necesare folosind fișierul requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Pachetele Pip necesare trebuie incluse în acest fișier, astfel încât, atunci când aplicația Functions este implementată în cloud, mediul de execuție să poată instala pachetele corecte.

1. Pentru a verifica dacă totul funcționează corect, puteți porni mediul de execuție Functions. Rulați următoarea comandă:

    ```sh
    func start
    ```

    Veți vedea cum pornește mediul de execuție și raportează că nu a găsit nicio funcție de activitate (declanșatoare).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Dacă primiți o notificare de la paravanul de protecție, permiteți accesul, deoarece aplicația `func` trebuie să poată citi și scrie în rețea.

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
    > Puteți ignora aceste avertismente, atât timp cât aplicația Functions pornește corect și afișează funcțiile în curs de rulare. Așa cum se menționează în [această întrebare din Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) avertismentul poate fi ignorat.

1. Opriți aplicația Functions apăsând `ctrl+c`.

1. Deschideți folderul curent în VS Code, fie deschizând VS Code și apoi acest folder, fie rulând următoarea comandă:

    ```sh
    code .
    ```

    VS Code va detecta proiectul Functions și va afișa o notificare cu mesajul:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Notificarea](../../../../../translated_images/ro/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Asigurați-vă că mediul virtual Python rulează în terminalul VS Code. Opriți-l și reporniți-l dacă este necesar.

## Creați un declanșator de evenimente IoT Hub

Aplicația Functions este scheletul codului fără server. Pentru a răspunde la evenimentele IoT Hub, puteți adăuga un declanșator IoT Hub în această aplicație. Acest declanșator trebuie să se conecteze la fluxul de mesaje trimise către IoT Hub și să răspundă la acestea. Pentru a obține acest flux de mesaje, declanșatorul trebuie să se conecteze la punctul final compatibil cu *Event Hub*.

IoT Hub se bazează pe un alt serviciu Azure numit Azure Event Hubs. Event Hubs este un serviciu care vă permite să trimiteți și să primiți mesaje, iar IoT Hub extinde această funcționalitate pentru a adăuga caracteristici pentru dispozitivele IoT. Modul de conectare pentru a citi mesajele din IoT Hub este același ca atunci când utilizați Event Hubs.

✅ Cercetați: citiți prezentarea generală a Event Hubs din documentația [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Cum se compară caracteristicile de bază cu cele ale IoT Hub?

Pentru ca un dispozitiv IoT să se conecteze la IoT Hub, trebuie să utilizeze o cheie secretă care să asigure că se pot conecta numai dispozitivele autorizate. Același lucru este valabil și pentru conectarea în vederea citirii mesajelor; codul dvs. va avea nevoie de un șir de conexiune care conține o cheie secretă, împreună cu detaliile IoT Hub.

> 💁 Șirul de conexiune implicit pe care îl obțineți are permisiunile **iothubowner** , care oferă oricărui cod care îl utilizează permisiuni complete asupra IoT Hub. În mod ideal, ar trebui să vă conectați cu nivelul minim de permisiuni necesar. Acest lucru va fi abordat în lecția următoare.

După conectarea declanșatorului, codul din funcție va fi apelat pentru fiecare mesaj trimis către IoT Hub, indiferent de dispozitivul care l-a trimis. Mesajul va fi transmis declanșatorului ca parametru.

### Sarcină - obțineți șirul de conexiune pentru punctul final compatibil cu Event Hub

1. Din terminalul VS Code, rulați următoarea comandă pentru a obține șirul de conexiune pentru punctul final compatibil cu Event Hub al IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele utilizat pentru IoT Hub.

1. În VS Code, deschideți fișierul `local.settings.json` . Adăugați următoarea valoare suplimentară în secțiunea `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Înlocuiți `<connection string>` cu valoarea de la pasul anterior. Va trebui să adăugați o virgulă după linia de mai sus pentru ca JSON-ul să fie valid.

### Sarcină - creați un declanșator de evenimente

Acum sunteți gata să creați declanșatorul de evenimente.

1. Din terminalul VS Code, rulați următoarea comandă din interiorul folderului `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Aceasta creează o nouă funcție numită `iot-hub-trigger`. Declanșatorul se va conecta la punctul final compatibil cu Event Hub din IoT Hub, așadar puteți utiliza un declanșator Event Hub. Nu există un declanșator IoT Hub dedicat.

Aceasta va crea un folder în interiorul folderului `soil-moisture-trigger` numit `iot-hub-trigger` , care conține această funcție. Acest folder va conține următoarele fișiere:

* `__init__.py` - acesta este fișierul de cod Python care conține declanșatorul și utilizează convenția standard de denumire a fișierelor Python pentru a transforma acest folder într-un modul Python.

    Acest fișier va conține următorul cod:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Elementul principal al declanșatorului este funcția `main` . Această funcție este apelată cu evenimentele din IoT Hub. Funcția are un parametru numit `event` , care conține un `EventHubEvent`. De fiecare dată când se trimite un mesaj către IoT Hub, funcția este apelată, iar mesajul respectiv este transmis ca `event`, împreună cu proprietăți identice adnotărilor pe care le-ați văzut în lecția precedentă.

    The core of this function logs the event.

* `function.json` - acesta conține configurația declanșatorului. Configurația principală se află într-o secțiune numită `bindings`. O legare este termenul utilizat pentru o conexiune între Azure Functions și alte servicii Azure. Această funcție are o legare de intrare la un Event Hub - se conectează la un Event Hub și primește date.

    > 💁 Puteți avea și legări de ieșire, astfel încât rezultatul unei funcții să fie trimis către un alt serviciu. De exemplu, ați putea adăuga o legare de ieșire către o bază de date și să returnați din funcție evenimentul IoT Hub, care va fi inserat automat în baza de date.

    ✅ Cercetați: citiți despre legări în documentația despre conceptele [declanșatoare și legări Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Secțiunea `bindings` include configurația legării. Valorile de interes sunt:

  * `"type": "eventHubTrigger"` - aceasta îi indică funcției că trebuie să asculte evenimentele de la un Event Hub
  * `"name": "events"` - acesta este numele parametrului care trebuie utilizat pentru evenimentele Event Hub. Acesta corespunde numelui parametrului din funcția `main` din codul Python.
  * `"direction": "in"` - aceasta este o legare de intrare; datele din Event Hub sunt transmise funcției
  * `"connection": ""` - aceasta definește numele setării din care se citește șirul de conexiune. La rularea locală, această setare va fi citită din fișierul `local.settings.json` .

    > 💁 Șirul de conexiune nu poate fi stocat în fișierul `function.json` , ci trebuie citit din setări. Astfel, evitați expunerea accidentală a șirului de conexiune.

1. Din cauza [unei erori din șablonul Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), valoarea din `function.json` este incorectă pentru câmpul `cardinality` . Modificați valoarea acestui câmp din `many` în `one`:

    ```json
    "cardinality": "one",
    ```

1. Actualizați valoarea `"connection"` din fișierul `function.json` pentru a indica noua valoare adăugată în fișierul `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Rețineți - acesta trebuie să indice setarea, nu să conțină șirul de conexiune propriu-zis.

1. Șirul de conexiune conține valoarea `eventHubName` , așadar valoarea acestui câmp din fișierul `function.json` trebuie ștearsă. Actualizați această valoare și setați-o la un șir gol:

    ```json
    "eventHubName": "",
    ```

### Sarcină - rulați declanșatorul de evenimente

1. Asigurați-vă că monitorul de evenimente IoT Hub nu rulează. Dacă rulează în același timp cu aplicația Functions, aceasta nu se va putea conecta și nu va putea consuma evenimente.

    > 💁 Mai multe aplicații se pot conecta la punctele finale IoT Hub folosind grupuri de consumatori *diferite*. . Acestea vor fi abordate într-o lecție ulterioară.

1. Pentru a rula aplicația Functions, executați următoarea comandă din terminalul VS Code

    ```sh
    func start
    ```

    Aplicația Functions va porni și va detecta funcția `iot-hub-trigger` . Apoi va procesa toate evenimentele trimise către IoT Hub în ultima zi.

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

    Fiecare apel al funcției va fi încadrat de un bloc `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` în rezultat, astfel încât să puteți vedea câte mesaje au fost procesate la fiecare apel al funcției.

1. Asigurați-vă că dispozitivul IoT rulează. Veți vedea mesaje noi despre umiditatea solului apărând în aplicația Functions.

1. Opriți și reporniți aplicația Functions. Veți vedea că nu va procesa din nou mesajele anterioare, ci va procesa numai mesajele noi.

> 💁 VS Code acceptă și depanarea aplicațiilor Functions. Puteți defini puncte de întrerupere făcând clic pe margine, lângă începutul fiecărei linii de cod, sau plasând cursorul pe o linie de cod și selectând *Rulare -> Comutare punct de întrerupere*, sau apăsând `F9`. Puteți lansa depanatorul selectând *Rulare -> Începeți depanarea*, apăsând `F5`, sau selectând panoul *Rulare și depanare* și selectând butonul **Începeți depanarea** . Astfel, puteți vedea detaliile evenimentelor procesate.

#### Depanare

* Dacă primiți următoarea eroare:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Verificați dacă Azurite rulează și dacă ați setat valoarea `AzureWebJobsStorage` din fișierul `local.settings.json` la `UseDevelopmentStorage=true`.

* Dacă primiți următoarea eroare:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Verificați dacă ați setat valoarea `cardinality` din fișierul `function.json` la `one`.

* Dacă primiți următoarea eroare:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Verificați dacă ați setat valoarea `eventHubName` din fișierul `function.json` la un șir gol.

## Trimiteți solicitări de metodă directă din cod fără server

Până acum, aplicația Functions ascultă mesajele de la IoT Hub folosind punctul final compatibil cu Event Hub. Acum trebuie să trimiteți comenzi către dispozitivul IoT. Pentru aceasta, utilizați o conexiune diferită la IoT Hub, prin intermediul *Registry Manager*. Registry Manager este un instrument care vă permite să vedeți ce dispozitive sunt înregistrate în IoT Hub și să comunicați cu acestea trimițând mesaje din cloud către dispozitiv, solicitări de metodă directă sau actualizări ale dispozitivului geamăn. De asemenea, îl puteți folosi pentru a înregistra, actualiza sau șterge dispozitive IoT din IoT Hub.

Pentru a vă conecta la Registry Manager, aveți nevoie de un șir de conexiune.

### Sarcină - obțineți șirul de conexiune pentru Registry Manager

1. Pentru a obține șirul de conexiune, rulați următoarea comandă:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele utilizat pentru IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. În VS Code, deschideți fișierul `local.settings.json` . Adăugați următoarea valoare suplimentară în secțiunea `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Înlocuiți `<connection string>` cu valoarea de la pasul anterior. Va trebui să adăugați o virgulă după linia de mai sus pentru ca JSON-ul să fie valid.

### Sarcină - trimiteți unei dispozitiv o solicitare de metodă directă

1. SDK-ul pentru Registry Manager este disponibil printr-un pachet Pip. Adăugați următoarea linie în fișierul `requirements.txt` pentru a adăuga dependența de acest pachet:

    ```sh
    azure-iot-hub
    ```

1. Asigurați-vă că mediul virtual este activat în terminalul VS Code și rulați următoarea comandă pentru a instala pachetele Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Adăugați următoarele instrucțiuni de import în fișierul `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Aceasta importă câteva biblioteci de sistem, precum și bibliotecile necesare pentru a interacționa cu Registry Manager și a trimite solicitări de metodă directă.

1. Eliminați codul din interiorul metodei `main` , dar păstrați metoda propriu-zisă.

1. În metoda `main` , adăugați următorul cod:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Acest cod extrage corpul evenimentului, care conține mesajul JSON trimis de dispozitivul IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Mai jos, adăugați următorul cod:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Acest cod obține umiditatea solului din mesaj. Apoi verifică umiditatea solului și, în funcție de valoare, creează o clasă ajutătoare pentru solicitarea de metodă directă pentru `relay_on` sau `relay_off` metoda directă. Solicitarea metodei nu necesită un conținut util, așa că este trimis un document JSON gol.

1. Mai jos, adăugați următorul cod:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Acest cod încarcă `REGISTRY_MANAGER_CONNECTION_STRING` din fișierul `local.settings.json` . Valorile din acest fișier sunt disponibile ca variabile de mediu și pot fi citite folosind funcția `os.environ` , care returnează un dicționar cu toate variabilele de mediu.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Sub acesta, adăugați următorul cod:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Acest cod îi spune managerului de registry să trimită solicitarea de metodă directă către dispozitivul care a trimis telemetria.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Rulați aplicația Functions și asigurați-vă că dispozitivul IoT trimite date. Veți vedea mesajele procesate și solicitările de metodă directă trimise. Mișcați senzorul de umiditate a solului înăuntrul și în afara solului pentru a vedea cum se schimbă valorile și cum releul pornește și se oprește

> 💁 Puteți găsi acest cod în folderul [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implementați codul fără server în cloud

Codul funcționează acum local, așa că următorul pas este să implementați aplicația Functions în cloud.

### Sarcină - creați resursele cloud

Aplicația Functions trebuie implementată într-o resursă Functions App din Azure, aflată în grupul de resurse pe care l-ați creat pentru IoT Hub. De asemenea, va trebui să creați un cont de stocare în Azure, pentru a înlocui contul emulat pe care îl rulați local.

1. Rulați următoarea comandă pentru a crea un cont de stocare:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Înlocuiți `<storage_name>` cu un nume pentru contul de stocare. Acesta trebuie să fie unic la nivel global, deoarece face parte din URL-ul folosit pentru a accesa contul de stocare. Puteți folosi numai litere mici și cifre în acest nume, fără alte caractere, iar lungimea sa este limitată la 24 de caractere. Folosiți un nume precum `sms` și adăugați la final un identificator unic, cum ar fi câteva cuvinte aleatorii sau numele dvs.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Rulați următoarea comandă pentru a crea o aplicație Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Înlocuiți `<location>` cu locația pe care ați folosit-o la crearea grupului de resurse în lecția anterioară.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Sarcină - încărcați setările aplicației

Când ați dezvoltat aplicația Functions, ați stocat unele setări în fișierul `local.settings.json` pentru șirurile de conexiune la IoT Hub. Acestea trebuie scrise în setările aplicației din aplicația Functions din Azure, pentru a putea fi folosite de codul dvs.

> 🎓 Fișierul `local.settings.json` este destinat doar setărilor pentru dezvoltarea locală și nu ar trebui să fie inclus în sistemul de control al codului sursă, cum ar fi GitHub. La implementarea în cloud, se folosesc setările aplicației. Setările aplicației sunt perechi cheie/valoare găzduite în cloud și sunt citite din variabilele de mediu, fie în codul dvs., fie de către runtime atunci când codul se conectează la IoT Hub.

1. Rulați următoarea comandă pentru a seta setarea `IOT_HUB_CONNECTION_STRING` în setările aplicației din Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Înlocuiți `<functions_app_name>` cu numele folosit pentru aplicația Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Repetați pasul de mai sus, dar setați valoarea pentru `REGISTRY_MANAGER_CONNECTION_STRING` la valoarea corespunzătoare din fișierul `local.settings.json` .

Când rulați aceste comenzi, va fi afișată și o listă cu toate setările aplicației pentru aplicația Functions. O puteți folosi pentru a verifica dacă valorile sunt setate corect.

> 💁 Veți vedea o valoare deja setată pentru `AzureWebJobsStorage`. În fișierul `local.settings.json` această valoare a fost setată pentru a folosi emulatorul de stocare local. Când ați creat aplicația Functions, ați transmis contul de stocare ca parametru, iar acesta este setat automat în această setare.

### Sarcină - implementați aplicația Functions în cloud

Acum că aplicația Functions este pregătită, codul dvs. poate fi implementat.

1. Rulați următoarea comandă din terminalul VS Code pentru a publica aplicația Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Înlocuiți `<functions_app_name>` cu numele folosit pentru aplicația Functions.

Codul va fi împachetat și trimis către aplicația Functions, unde va fi implementat și pornit. Vor fi afișate multe informații în consolă, iar la final va apărea confirmarea implementării și o listă a funcțiilor implementate. În acest caz, lista va conține doar declanșatorul.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Asigurați-vă că dispozitivul IoT este pornit. Modificați nivelul de umiditate ajustând umiditatea solului sau mișcând senzorul înăuntrul și în afara solului. Veți vedea releul pornind și oprindu-se pe măsură ce se schimbă umiditatea solului.

---

## 🚀 Provocare

În lecția anterioară, ați gestionat temporizarea releului dezabonându-vă de la mesajele MQTT cât timp releul era pornit și pentru o scurtă perioadă după ce era oprit. Aici nu puteți folosi această metodă - nu vă puteți dezabona de la declanșatorul IoT Hub.

Gândiți-vă la diferite moduri în care ați putea gestiona acest lucru în aplicația Functions.

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Recapitulare și studiu individual

* Citiți despre calculul fără server pe [pagina Wikipedia despre calculul fără server](https://wikipedia.org/wiki/Serverless_computing)
* Citiți despre utilizarea serviciilor fără server în Azure, inclusiv câteva exemple suplimentare, în [articolul de pe blogul Azure „Go serverless for your IoT needs”](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Aflați mai multe despre Azure Functions pe [canalul YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Temă

[Adăugați control manual al releului](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->