# Мигрирајте логику апликације у облак

![Илустровани преглед ове лекције](../../../../../translated_images/sr/lesson-9.dfe99c8e891f48e1.webp)

> Илустрацију је направила [Нитија Нарасимхан](https://github.com/nitya). Кликните на слику да бисте видели већу верзију.


Ова лекција је одржана у оквиру серијала [IoT for Beginners, пројекат 2 – Дигитална пољопривреда](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) који је организовао [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Управљајте својим IoT уређајем помоћу кода без сервера](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Квиз пре предавања

[Квиз пре предавања](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Увод

У претходној лекцији научили сте како да повежете надзор влажности земљишта и управљање релејем на својој биљци са IoT услугом у облаку. Следећи корак је премештање кода на серверу који управља временским распоредом рада релеја у облак. У овој лекцији научићете како то да урадите помоћу функција без сервера.

У овој лекцији обрадићемо:

* [Шта значи „без сервера“?](#what-is-serverless)
* [Креирање апликације без сервера](#create-a-serverless-application)
* [Креирање окидача за догађаје у IoT Hub-у](#create-an-iot-hub-event-trigger)
* [Слање захтева за директне методе из кода без сервера](#send-direct-method-requests-from-serverless-code)
* [Примена кода без сервера у облаку](#deploy-your-serverless-code-to-the-cloud)

## Шта значи „без сервера“?

Рачунарство без сервера подразумева креирање малих блокова кода који се покрећу у облаку као одговор на различите врсте догађаја. Када се догађај догоди, покреће се ваш код и прослеђују му се подаци о том догађају. Догађаји могу потицати из различитих извора, укључујући веб-захтеве, поруке додате у ред, промене података у бази података или поруке које IoT уређаји шаљу IoT услузи.

![Догађаји се шаљу са IoT услуге услузи без сервера, где их истовремено обрађује више функција](../../../../../translated_images/sr/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ако сте раније користили окидаче базе података, ово можете посматрати на исти начин: код се покреће услед догађаја, као што је уметање реда.

![Када се истовремено пошаље много догађаја, услуга без сервера се прилагођава оптерећењу и обрађује их све истовремено](../../../../../translated_images/sr/serverless-scaling.f8c769adf0413fd1.webp)

Ваш код се покреће само када се догоди догађај; у осталом времену не ради ништа. Догађај се догоди, ваш код се учита и покрене. Због тога се решење без сервера лако прилагођава оптерећењу — ако се много догађаја догоди истовремено, добављач услуге у облаку може да покрене вашу функцију онолико пута колико је потребно, истовремено и на свим доступним серверима. Недостатак је то што, ако треба да делите информације између догађаја, морате да их сачувате негде, на пример у бази података, уместо да их држите у меморији.

Ваш код је написан као функција која прима детаље о догађају као параметар. За писање ових функција без сервера можете да користите велики избор програмских језика.

> 🎓 Решење без сервера назива се и функцијом као услугом (FaaS) јер се сваки окидач догађаја реализује као функција у коду.

Упркос називу, решења без сервера заиста користе сервере. Назив потиче од тога што ви, као програмер, не морате да бринете о серверима потребним за покретање кода; важно је само да се код покрене као одговор на догађај. Добављач услуге у облаку обезбеђује окружење за извршавање без сервера, односно *окружење за извршавање* које управља доделом сервера, мрежом, складиштењем, процесором, меморијом и свим осталим што је потребно за покретање кода. Због овог модела не плаћате услугу по серверу, јер нема сервера који би вам био додељен. Уместо тога плаћате време током ког се ваш код извршава и количину меморије коју користи.

> 💰 Решење без сервера један је од најјефтинијих начина за покретање кода у облаку. На пример, у време писања овог текста један добављач услуге у облаку омогућава да се све ваше функције без сервера заједно изврше 1.000.000 пута месечно пре него што почне да вам наплаћује, а након тога наплаћује$0,20 за сваких 1.000.000 извршавања. Када се ваш код не извршава, не плаћате.

За IoT програмере, модел без сервера је идеалан. Можете да напишете функцију која се позива као одговор на поруке које шаље било који IoT уређај повезан са вашом IoT услугом у облаку. Ваш код ће обрађивати све послате поруке, али ће се извршавати само када је то потребно.

✅ Осврните се на код који сте написали као код на серверу који ослушкује поруке преко MQTT-а. Како би се он могао покретати у облаку без сервера? Шта мислите, како би код требало променити да би подржавао рачунарство без сервера?

> 💁 Модел без сервера примењује се и на друге услуге у облаку, осим покретања кода. На пример, у облаку су доступне базе података без сервера, са моделом наплате без сервера, при ком плаћате сваки захтев упућен бази података, као што је упит или уметање података. Цена се обично заснива на количини посла потребној за обраду захтева. На пример, једноставан избор једног реда на основу примарног кључа коштаће мање од сложене операције која спаја више табела и враћа хиљаде редова.

## Креирање апликације без сервера

Microsoft-ова услуга за рачунарство без сервера зове се Azure Functions.

![Логотип Azure Functions](../../../../../translated_images/sr/azure-functions-logo.1cfc8e3204c9c44a.webp)

У кратком видеу испод дат је преглед услуге Azure Functions

[![Видео-преглед услуге Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Кликните на горњу слику да бисте погледали видео

✅ Одвојите тренутак да истражите и прочитате преглед услуге Azure Functions у документацији [Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Да бисте писали Azure Functions, прво направите апликацију Azure Functions на језику по избору. Azure Functions подразумевано подржава Python, JavaScript, TypeScript, C#, F#, Java и Powershell. У овој лекцији научићете како да напишете апликацију Azure Functions у језику Python.

> 💁 Azure Functions подржава и прилагођене обрађиваче, тако да можете да пишете функције на било ком језику који подржава HTTP захтеве, укључујући старије језике као што је COBOL.

Апликације Functions састоје се од једног или више *окидача* — функција које реагују на догађаје. Унутар једне апликације Functions можете имати више окидача који деле заједничку конфигурацију. На пример, у конфигурационој датотеци апликације Functions можете да наведете податке за повезивање са IoT Hub-ом, а све функције у апликацији могу да их користе за повезивање и ослушкивање догађаја.

### Задатак — инсталирање алата Azure Functions

> У време писања овог текста, алати за Azure Functions не раде у потпуности на рачунарима Apple Silicon за Python пројекте. Уместо тога, мораћете да користите Mac са Intel процесором, рачунар са оперативним системом Windows или Linux.

Једна од сјајних могућности Azure Functions је то што функције можете да покрећете локално. Исто окружење за извршавање које се користи у облаку може да се покрене на вашем рачунару, што вам омогућава да пишете код који реагује на IoT поруке и да га покрећете локално. Можете чак и да отклањате грешке у коду док се обрађују догађаји. Када будете задовољни кодом, можете да га примените у облаку.

Алати Azure Functions доступни су као интерфејс командне линије, познат као Azure Functions Core Tools.

1. Инсталирајте основне алате Azure Functions пратећи упутства у документацији [Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Инсталирајте додатак Azure Functions за VS Code. Овај додатак омогућава креирање, отклањање грешака и примену функција Azure. Упутства потражите у [документацији за додатак Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) за упутства о инсталирању овог додатка у VS Code.

Када примените апликацију Azure Functions у облаку, потребна јој је мала количина складишног простора у облаку за чување ствари као што су датотеке апликације и датотеке евиденције. Када апликацију Functions покрећете локално, и даље морате да се повежете са складиштем у облаку, али уместо стварног складишта у облаку можете да користите његов емулатор под називом [Azurite](https://github.com/Azure/Azurite). Он се покреће локално, али се понаша као складиште у облаку.

> 🎓 У Azure-у, складиште које користи Azure Functions представља Azure Storage Account. Ови налози могу да чувају датотеке, блобове, податке у табелама или податке у редовима. Један налог за складиште можете да делите између више апликација, као што су апликација Functions и веб-апликација.

1. Azurite је апликација Node.js, па ћете морати да инсталирате Node.js. Упутства за преузимање и инсталацију можете пронаћи на [веб-сајту Node.js](https://nodejs.org/). Ако користите Mac, можете да га инсталирате и помоћу [Homebrew](https://formulae.brew.sh/formula/node).

1. Инсталирајте Azurite следећом командом (`npm` је алат који се инсталира приликом инсталирања Node.js):

    ```sh
    npm install -g azurite
    ```

1. Направите фасциклу под називом `azurite` коју ће Azurite користити за чување података:

    ```sh
    mkdir azurite
    ```

1. Покрените Azurite и проследите му ову нову фасциклу:

    ```sh
    azurite --location azurite
    ```

    Емулатор складишта Azurite ће се покренути и бити спреман за повезивање са локалним окружењем за извршавање Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Задатак — креирање пројекта Azure Functions

CLI за Azure Functions може да се користи за креирање нове апликације Functions.

1. Направите фасциклу за апликацију Functions и отворите је у командној линији. Назовите је `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Направите Python виртуелно окружење у овој фасцикли:

    ```sh
    python3 -m venv .venv
    ```

1. Активирајте виртуелно окружење:

    * У оперативном систему Windows:
        * Ако користите командну линију или командну линију у Windows Terminal-у, покрените:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ако користите PowerShell, покрените:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * У оперативном систему macOS или Linux покрените:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ове команде треба да покренете са исте локације са које сте покренули команду за креирање виртуелног окружења. Никада нећете морати да отварате фасциклу `.venv` ; команду за активацију, као и све команде за инсталирање пакета или покретање кода, увек покрећите из фасцикле у којој сте креирали виртуелно окружење.

1. Покрените следећу команду да бисте у овој фасцикли креирали апликацију Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Овим ће бити креиране три датотеке у тренутној фасцикли:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Датотека `local.settings.json` садржи поставку за налог складишта који ће користити апликација Functions. Вредност је подразумевано празна, па је треба подесити. Да бисте се повезали са локалним емулатором складишта Azurite, подесите је на следећу вредност:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Инсталирајте потребне Pip пакете помоћу датотеке requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Потребни Pip пакети морају да се наведу у овој датотеци како би окружење за извршавање могло да осигура да се инсталирају одговарајући пакети када се апликација Functions примени у облаку.

1. Да бисте проверили да ли све исправно ради, можете да покренете окружење за извршавање Functions. Покрените следећу команду:

    ```sh
    func start
    ```

    Видећете да се окружење за извршавање покреће и јавља да није пронашло ниједан окидач функције (окидаче).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ако добијете обавештење заштитног зида, дозволите приступ јер `func` апликација мора да може да чита и уписује податке на вашој мрежи.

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
    > Можете да их занемарите све док се апликација Functions исправно покреће и приказује покренуте функције. Као што је наведено у [овом питању на Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) може се занемарити.

1. Зауставите апликацију Functions притиском на `ctrl+c`.

1. Отворите тренутну фасциклу у VS Code-у, тако што ћете покренути VS Code и затим отворити ову фасциклу, или тако што ћете покренути следећу команду:

    ```sh
    code .
    ```

    VS Code ће препознати ваш пројекат Functions и приказати обавештење:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Обавештење](../../../../../translated_images/sr/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Proverite da li je Python virtuelno okruženje pokrenuto u terminalu VS Code-a. Po potrebi ga zaustavite i ponovo pokrenite.

## Kreiranje okidača događaja za IoT Hub

Aplikacija Functions je osnova vašeg koda bez servera. Da biste reagovali na događaje iz čvorišta IoT, ovoj aplikaciji možete da dodate okidač za IoT Hub. Ovaj okidač mora da se poveže sa tokom poruka koje se šalju u IoT Hub i da reaguje na njih. Da bi preuzeo taj tok poruka, okidač mora da se poveže sa *krajnjom tačkom kompatibilnom sa Event Hub*.

IoT Hub je zasnovan na drugoj Azure usluzi pod nazivom Azure Event Hubs. Event Hubs je usluga koja vam omogućava da šaljete i primate poruke, a IoT Hub je proširuje dodavanjem funkcija za IoT uređaje. Način povezivanja radi čitanja poruka iz IoT Hub-a isti je kao i kada biste koristili Event Hubs.

✅ Istražite: pročitajte pregled usluge Event Hubs u dokumentaciji za [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Kako se osnovne funkcije razlikuju od funkcija usluge IoT Hub?

Da bi se IoT uređaj povezao sa IoT Hub-om, mora da koristi tajni ključ koji obezbeđuje da mogu da se povežu samo dozvoljeni uređaji. Isto važi i za povezivanje radi čitanja poruka: vašem kodu će biti potreban niska za povezivanje koja sadrži tajni ključ, kao i detalje o IoT Hub-u.

> 💁 Podrazumevana niska za povezivanje koju dobijate ima dozvole **iothubowner** , koje svakom kodu koji je koristi daju puna ovlašćenja u IoT Hub-u. Idealno bi bilo da se povežete uz najmanji potreban nivo dozvola. O tome će biti reči u sledećoj lekciji.

Kada se okidač poveže, kod unutar funkcije će se pozivati za svaku poruku poslatu u IoT Hub, bez obzira na to koji ju je uređaj poslao. Poruka će biti prosleđena okidaču kao parametar.

### Zadatak – preuzimanje niske za povezivanje sa krajnjom tačkom kompatibilnom sa Event Hub

1. U terminalu VS Code-a pokrenite sledeću komandu da biste preuzeli nisku za povezivanje sa krajnjom tačkom IoT Hub-a kompatibilnom sa Event Hub-om:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zamenite `<hub_name>` nazivom koji ste upotrebili za svoj IoT Hub.

1. U VS Code-u otvorite datoteku `local.settings.json` . Dodajte sledeću dodatnu vrednost unutar odeljka `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Zamenite `<connection string>` vrednošću iz prethodnog koraka. Posle prethodnog reda moraćete da dodate zarez da bi ovo bio ispravan JSON.

### Zadatak – kreiranje okidača događaja

Sada ste spremni da kreirate okidač događaja.

1. U terminalu VS Code-a pokrenite sledeću komandu iz fascikle `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Time se kreira nova funkcija pod nazivom `iot-hub-trigger`. Okidač će se povezati sa krajnjom tačkom IoT Hub-a kompatibilnom sa Event Hub-om, pa možete da koristite okidač za Event Hub. Ne postoji poseban okidač za IoT Hub.

Time će se unutar fascikle `soil-moisture-trigger` kreirati fascikla pod nazivom `iot-hub-trigger` , koja sadrži ovu funkciju. U toj fascikli biće sledeće datoteke:

* `__init__.py` – ovo je datoteka Python koda koja sadrži okidač. Koristi se standardna konvencija za imenovanje Python datoteka kako bi se ova fascikla pretvorila u Python modul.

    Ova datoteka će sadržati sledeći kod:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Osnovni deo okidača je funkcija `main` . Ova funkcija se poziva sa događajima iz IoT Hub-a. Ima parametar pod nazivom `event` , koji sadrži `EventHubEvent`. Svaki put kada se poruka pošalje u IoT Hub, ova funkcija se poziva i ta poruka joj se prosleđuje kao `event`, zajedno sa svojstvima koja odgovaraju napomenama iz prethodne lekcije.

    The core of this function logs the event.

* `function.json` – ovo sadrži konfiguraciju okidača. Glavna konfiguracija nalazi se u odeljku pod nazivom `bindings`. Povezivanje (binding) je izraz za vezu između Azure Functions i drugih Azure usluga. Ova funkcija ima ulazno povezivanje sa čvorištem događaja – povezuje se sa njim i prima podatke.

    > 💁 Možete da imate i izlazna povezivanja, tako da se izlaz funkcije šalje drugoj usluzi. Na primer, možete da dodate izlazno povezivanje sa bazom podataka i da vratite događaj IoT Hub-a iz funkcije; on će automatski biti umetnut u bazu podataka.

    ✅ Istražite: pročitajte o povezivanjima u dokumentaciji [Koncepti okidača i povezivanja za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Odeljak `bindings` sadrži konfiguraciju povezivanja. Zanimljive su sledeće vrednosti:

  * `"type": "eventHubTrigger"` – ovo govori funkciji da treba da osluškuje događaje iz Event Hub-a
  * `"name": "events"` – ovo je naziv parametra koji treba koristiti za događaje Event Hub-a. Odgovara nazivu parametra u funkciji `main` u Python kodu.
  * `"direction": "in"` – ovo je ulazno povezivanje; podaci iz čvorišta događaja ulaze u funkciju
  * `"connection": ""` – ovo definiše naziv postavke iz koje treba pročitati nisku za povezivanje. Pri lokalnom pokretanju, ova postavka će se čitati iz datoteke `local.settings.json` .

    > 💁 Niska za povezivanje ne može da se čuva u datoteci `function.json` , već mora da se čita iz postavki. Tako ćete sprečiti da slučajno otkrijete nisku za povezivanje.

1. Zbog [greške u predlošku Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), vrednost polja `function.json` nije ispravna. Promenite ovo polje iz vrednosti `cardinality` u vrednost `many` . `one`:

    ```json
    "cardinality": "one",
    ```

1. Ažurirajte vrednost polja `"connection"` u datoteci `function.json` tako da upućuje na novu vrednost koju ste dodali u datoteku `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Zapamtite – ovo treba da upućuje na postavku, a ne da sadrži stvarnu nisku za povezivanje.

1. Niska za povezivanje sadrži vrednost `eventHubName` , pa vrednost za to polje u datoteci `function.json` treba da bude obrisana. Postavite ovu vrednost na prazan string:

    ```json
    "eventHubName": "",
    ```

### Zadatak – pokretanje okidača događaja

1. Proverite da ne radi monitor događaja IoT Hub-a. Ako radi istovremeno sa aplikacijom Functions, aplikacija Functions neće moći da se poveže i preuzima događaje.

    > 💁 Više aplikacija može da se poveže sa krajnjim tačkama IoT Hub-a koristeći različite grupe *potrošača*. O njima će biti reči u kasnijoj lekciji.

1. Da biste pokrenuli aplikaciju Functions, pokrenite sledeću komandu u terminalu VS Code-a

    ```sh
    func start
    ```

    Aplikacija Functions će se pokrenuti i pronaći funkciju `iot-hub-trigger` . Zatim će obraditi sve događaje koji su poslati u IoT Hub tokom prethodnog dana.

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

    Svaki poziv funkcije biće okružen blokom `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` u izlazu, pa ćete moći da vidite koliko je poruka obrađeno u svakom pozivu funkcije.

1. Proverite da vaš IoT uređaj radi. Videćete kako se u aplikaciji Functions pojavljuju nove poruke o vlažnosti zemljišta.

1. Zaustavite i ponovo pokrenite aplikaciju Functions. Videćete da neće ponovo obraditi prethodne poruke, već samo nove.

> 💁 VS Code podržava i otklanjanje grešaka u aplikacijama Functions. Tačke prekida možete da postavite tako što ćete kliknuti na ivicu pored početka svakog reda koda ili postaviti kursor na red koda i izabrati *Run –> Toggle breakpoint*, ili pritisnuti `F9`. Program za otklanjanje grešaka možete da pokrenete tako što ćete izabrati *Run –> Start debugging*, pritisnuti `F5`ili izabrati okno *Run and debug* i dugme **Start debugging** . Tako možete da vidite detalje događaja koji se obrađuju.

#### Rešavanje problema

* Ako dobijete sledeću grešku:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Proverite da li je Azurite pokrenut i da li ste postavili vrednost `AzureWebJobsStorage` u datoteci `local.settings.json` na `UseDevelopmentStorage=true`.

* Ako dobijete sledeću grešku:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Proverite da li ste postavili vrednost `cardinality` u datoteci `function.json` na `one`.

* Ako dobijete sledeću grešku:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Proverite da li ste postavili vrednost `eventHubName` u datoteci `function.json` na prazan string.

## Slanje zahteva za direktnu metodu iz koda bez servera

Do sada je vaša aplikacija Functions osluškivala poruke iz IoT Hub-a preko krajnje tačke kompatibilne sa Event Hub-om. Sada treba da šaljete komande IoT uređaju. To se radi pomoću druge veze sa IoT Hub-om, preko *Registry Manager*. Registry Manager je alatка која вам омогућава да видите који су уређаји регистровани у IoT Hub-у и да комуницирате са њима слањем порука из облака ка уређају, захтева за директну методу или ажурирањем близанца уређаја. Можете да га користите и за регистрацију, ажурирање или брисање IoT уређаја из IoT Hub-а.

Да бисте се повезали са Registry Manager-ом, потребна вам је ниска за повезивање.

### Задатак – преузимање ниске за повезивање са Registry Manager-ом

1. Да бисте преузели ниску за повезивање, покрените следећу команду:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Замените `<hub_name>` називом који сте употребили за свој IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. У VS Code-у отворите датотеку `local.settings.json` . Додајте следећу додатну вредност у одељак `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Замените `<connection string>` вредношћу из претходног корака. После претходног реда мораћете да додате зарез да би ово био исправан JSON.

### Задатак – слање захтева за директну методу уређају

1. SDK за Registry Manager доступан је преко Pip пакета. Додајте следећи ред у датотеку `requirements.txt` да бисте додали зависност од овог пакета:

    ```sh
    azure-iot-hub
    ```

1. Проверите да ли је виртуелно окружење активирано у терминалу VS Code-а, па покрените следећу команду да бисте инсталирали Pip пакете:

    ```sh
    pip install -r requirements.txt
    ```

1. Додајте следеће увозе у датотеку `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Овим се увозе неке системске библиотеке, као и библиотеке за интеракцију са Registry Manager-ом и слање захтева за директну методу.

1. Уклоните код из методе `main` , али оставите саму методу.

1. У методи `main` додајте следећи код:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Овај код издваја тело догађаја које садржи JSON поруку коју је послао IoT уређај.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Испод овога додајте следећи код:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Овај код преузима влажност земљишта из поруке. Затим проверава влажност земљишта и, у зависности од вредности, креира помоћну класу за захтев за директну методу за `relay_on` или `relay_off` директну методу. Захтеву за методу није потребно оптерећење, па се шаље празан JSON документ.

1. Испод овога додајте следећи код:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Овај код учитава `REGISTRY_MANAGER_CONNECTION_STRING` из датотеке `local.settings.json` . Вредности у овој датотеци доступне су као променљиве окружења и могу да се прочитају помоћу функције `os.environ` , која враћа речник свих променљивих окружења.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Испод овога додајте следећи код:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Овај код налаже менаџеру регистра да пошаље захтев за директну методу уређају који је послао телеметријске податке.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Покрените апликацију Functions и проверите да ли ваш IoT уређај шаље податке. Видећете како се поруке обрађују и шаљу захтеви за директне методе. Померајте сензор влажности земљишта у земљу и ван ње да бисте видели како се вредности мењају и релеј укључује и искључује

> 💁 Овај код можете пронаћи у фасцикли [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Примените свој код без сервера у облак

Ваш код сада ради локално, па је следећи корак да примените апликацију Functions у облаку.

### Задатак — креирајте ресурсе у облаку

Апликацију Functions треба применити на ресурс апликације Functions у Azure-у, унутар групе ресурса коју сте креирали за свој IoT Hub. Такође ћете морати да креирате налог за складиштење у Azure-у који ће заменити емулирани налог који тренутно користите локално.

1. Покрените следећу команду да бисте креирали налог за складиштење:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Замените `<storage_name>` називом за свој налог за складиштење. Он мора да буде јединствен глобално, јер је део URL адресе која се користи за приступ налогу за складиштење. У називу можете да користите само мала слова и цифре, без других знакова, а његова дужина је ограничена на 24 знака. Користите нешто попут `sms` и додајте на крају јединствени идентификатор, на пример неколико насумичних речи или своје име.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Покрените следећу команду да бисте креирали апликацију Functions:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Замените `<location>` локацијом коју сте користили при креирању групе ресурса у претходној лекцији.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Задатак — отпремите подешавања апликације

Када сте развијали апликацију Functions, нека подешавања сте сачували у `local.settings.json` датотеци за ниске везе са вашим IoT Hub-ом. Ова подешавања треба да се упишу у подешавања апликације у апликацији Functions у Azure-у како би ваш код могао да их користи.

> 🎓 `local.settings.json` датотека је намењена само локалним подешавањима за развој и не треба је предавати у систем за контролу изворног кода, као што је GitHub. Када се примени у облаку, користе се подешавања апликације. Подешавања апликације су парови кључева/и вредности који се чувају у облаку и читају из променљивих окружења, било у вашем коду или током извршавања, када се код повезује са IoT Hub-ом.

1. Покрените следећу команду да бисте подесили поставку `IOT_HUB_CONNECTION_STRING` у подешавањима апликације у апликацији Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Замените `<functions_app_name>` називом који сте користили за своју апликацију Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Поновите претходни корак, али поставите вредност `REGISTRY_MANAGER_CONNECTION_STRING` на одговарајућу вредност из своје `local.settings.json` датотеке.

Када покренете ове команде, оне ће приказати и списак свих подешавања апликације за апликацију Functions. Можете да га употребите да проверите да ли су ваше вредности исправно подешене.

> 💁 Видећете да је вредност већ подешена за `AzureWebJobsStorage`. У вашој `local.settings.json` датотеци је та вредност била подешена тако да користи локални емулатор складишта. Приликом креирања апликације Functions, налог за складиштење сте проследили као параметар, па се та вредност аутоматски поставља у овом подешавању.

### Задатак — примените апликацију Functions у облак

Сада када је апликација Functions спремна, можете да примените свој код.

1. Покрените следећу команду из терминала у VS Code-у да бисте објавили апликацију Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Замените `<functions_app_name>` називом који сте користили за своју апликацију Functions.

Код ће бити упакован и послат у апликацију Functions, где ће бити примењен и покренут. Биће приказано много излаза у конзоли, а на крају потврда примене и списак примењених функција. У овом случају, списак ће садржати само окидач.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Проверите да ли ваш IoT уређај ради. Промените ниво влаге у земљишту или померајте сензор у земљу и ван ње. Видећете како се релеј укључује и искључује док се влажност земљишта мења.

---

## 🚀 Изазов

У претходној лекцији сте управљали временским интервалима релеја тако што сте отказивали претплату на MQTT поруке док је релеј био укључен и накратко након што се искључио. Овде не можете да користите овај метод — не можете да откажете претплату на окидач за IoT Hub.

Размислите о другим начинима на које бисте могли да решите ово у својој апликацији Functions.

## Квиз након лекције

[Квиз након лекције](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Понављање и самостално учење

* Прочитајте о рачунарству без сервера на страници [Рачунарство без сервера на Википедији](https://wikipedia.org/wiki/Serverless_computing)
* Прочитајте о коришћењу решења без сервера у Azure-у, уз још неколико примера, у чланку [Користите решења без сервера за своје IoT потребе — блог Azure-а](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Сазнајте више о Azure Functions на [YouTube каналу Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Задатак

[Додајте ручно управљање релејем](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->