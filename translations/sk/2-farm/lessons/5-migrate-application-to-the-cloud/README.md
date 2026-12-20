# Migrujte logiku aplikácie do cloudu

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.


Táto lekcia bola súčasťou série [Projekt 2 pre začiatočníkov v IoT – Digitálne poľnohospodárstvo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ovládajte svoje IoT zariadenie pomocou bezserverového kódu](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Úvod

V predchádzajúcej lekcii ste sa naučili pripojiť monitorovanie vlhkosti pôdy vo vašej rastline a ovládanie relé ku cloudovej službe IoT. Ďalším krokom je presunúť kód servera, ktorý riadi časovanie relé, do cloudu. V tejto lekcii sa naučíte, ako to urobiť pomocou bezserverových funkcií.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo znamená bezserverový?](#what-is-serverless)
* [Vytvorenie bezserverovej aplikácie](#create-a-serverless-application)
* [Vytvorenie spúšťača udalostí IoT Hub](#create-an-iot-hub-event-trigger)
* [Odosielanie požiadaviek na priame metódy z bezserverového kódu](#send-direct-method-requests-from-serverless-code)
* [Nasadenie bezserverového kódu do cloudu](#deploy-your-serverless-code-to-the-cloud)

## Čo znamená bezserverový?

Bezserverové výpočty zahŕňajú vytváranie malých blokov kódu, ktoré sa spúšťajú v cloude v reakcii na rôzne druhy udalostí. Keď nastane udalosť, spustí sa váš kód a odovzdajú sa mu údaje o tejto udalosti. Udalosti môžu pochádzať z mnohých rôznych zdrojov vrátane webových požiadaviek, správ vložených do frontu, zmien údajov v databáze alebo správ odoslaných zariadeniami IoT do služby IoT.

![Udalosti odosielané zo služby IoT do bezserverovej služby, ktoré sú všetky spracovávané naraz viacerými spúšťanými funkciami](../../../../../translated_images/sk/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ak ste už používali databázové spúšťače, môžete si to predstaviť ako rovnaký princíp: kód sa spustí na základe udalosti, napríklad vloženia riadka.

![Keď sa naraz odošle veľa udalostí, bezserverová služba sa škáluje tak, aby ich všetky spracovala súčasne](../../../../../translated_images/sk/serverless-scaling.f8c769adf0413fd1.webp)

Váš kód sa spustí iba vtedy, keď nastane udalosť; inokedy sa neudržiava v činnosti. Nastane udalosť, kód sa načíta a spustí. Vďaka tomu sa bezserverové riešenie veľmi dobre škáluje – ak sa naraz vyskytne veľa udalostí, poskytovateľ cloudu môže vašu funkciu spustiť toľkokrát, koľkokrát potrebujete, súčasne na ľubovoľných dostupných serveroch. Nevýhodou je, že ak potrebujete zdieľať informácie medzi udalosťami, musíte ich niekam uložiť, napríklad do databázy, namiesto toho, aby ste ich uchovávali v pamäti.

Kód napíšete ako funkciu, ktorá ako parameter prijíma podrobnosti o udalosti. Na písanie týchto bezserverových funkcií môžete použiť širokú škálu programovacích jazykov.

> 🎓 Bezserverové riešenie sa označuje aj ako Functions as a Service (FaaS) pretože každý spúšťač udalosti je implementovaný ako funkcia v kóde.

Napriek svojmu názvu bezserverové riešenie v skutočnosti používa servery. Tento názov vychádza z toho, že ako vývojár sa nemusíte starať o servery potrebné na spustenie kódu; záleží vám iba na tom, aby sa váš kód spustil v reakcii na udalosť. Poskytovateľ cloudu ponúka bezserverové *prostredie runtime* ktoré spravuje prideľovanie serverov, siete, úložiska, procesora, pamäte a všetkého ostatného potrebného na spustenie vášho kódu. Pri tomto modeli neplatíte za každý server, pretože žiadny server nevlastníte. Platíte za čas, počas ktorého váš kód beží, a za množstvo použitej pamäte.

> 💰 Bezserverové riešenie patrí medzi najlacnejšie spôsoby spúšťania kódu v cloude. Napríklad v čase písania tohto textu jeden poskytovateľ cloudu umožňuje, aby sa všetky vaše bezserverové funkcie spustili spolu 1 000 000-krát mesačne, kým vám začne účtovať poplatky. Potom vám bude účtovať$0,20 za každých 1 000 000 spustení. Keď váš kód nebeží, nič neplatíte.

Pre vývojára IoT je bezserverový model ideálny. Môžete napísať funkciu, ktorá sa zavolá v reakcii na správy odoslané z ľubovoľného zariadenia IoT pripojeného k vašej cloudovej službe IoT. Váš kód spracuje všetky odoslané správy, ale bude bežať iba vtedy, keď to bude potrebné.

✅ Pozrite sa na kód, ktorý ste napísali ako kód servera počúvajúci správy cez MQTT. Ako by mohol fungovať v cloude pomocou bezserverového riešenia? Ako by sa podľa vás musel kód zmeniť, aby podporoval bezserverové výpočty?

> 💁 Bezserverový model sa rozširuje aj na ďalšie cloudové služby, nielen na spúšťanie kódu. V cloude sú napríklad dostupné bezserverové databázy s cenovým modelom, pri ktorom platíte za každú požiadavku voči databáze, napríklad dopyt alebo vloženie údajov. Cena sa zvyčajne odvíja od množstva práce potrebnej na spracovanie požiadavky. Napríklad výber jedného riadka podľa primárneho kľúča bude stáť menej než zložitá operácia, ktorá spája viacero tabuliek a vracia tisíce riadkov.

## Vytvorenie bezserverovej aplikácie

Bezserverová výpočtová služba od spoločnosti Microsoft sa nazýva Azure Functions.

![Logo Azure Functions](../../../../../translated_images/sk/azure-functions-logo.1cfc8e3204c9c44a.webp)

Krátke video nižšie predstavuje Azure Functions

[![Prehľadové video o Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

✅ Venujte chvíľu prieskumu a prečítajte si prehľad služby Azure Functions v dokumentácii [Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Ak chcete písať funkcie Azure, začnite vytvorením aplikácie Azure Functions v jazyku podľa vlastného výberu. Azure Functions štandardne podporuje jazyky Python, JavaScript, TypeScript, C#, F#, Java a Powershell. V tejto lekcii sa naučíte vytvárať aplikáciu Azure Functions v jazyku Python.

> 💁 Azure Functions podporuje aj vlastné obslužné programy, takže funkcie môžete písať v ľubovoľnom jazyku, ktorý podporuje požiadavky HTTP, vrátane starších jazykov, ako je COBOL.

Aplikácie Functions pozostávajú z jedného alebo viacerých *spúšťačov* – funkcií, ktoré reagujú na udalosti. V jednej aplikácii Functions môžete mať viacero spúšťačov, ktoré zdieľajú spoločnú konfiguráciu. Napríklad v konfiguračnom súbore aplikácie Functions môžete uviesť podrobnosti o pripojení k službe IoT Hub a všetky funkcie v aplikácii ich môžu použiť na pripojenie a počúvanie udalostí.

### Úloha – inštalácia nástrojov Azure Functions

> V čase písania tohto textu nástroje Azure Functions na prácu s kódom nefungujú správne na počítačoch Apple Silicon pri projektoch v jazyku Python. Namiesto toho budete potrebovať počítač Mac s procesorom Intel, počítač so systémom Windows alebo počítač so systémom Linux.

Jednou zo skvelých funkcií Azure Functions je možnosť spúšťať ich lokálne. Rovnaké prostredie runtime, aké sa používa v cloude, môžete spustiť aj na svojom počítači. Môžete tak písať kód reagujúci na správy IoT a spúšťať ho lokálne. Počas spracovania udalostí môžete svoj kód dokonca aj ladiť. Keď budete s kódom spokojní, môžete ho nasadiť do cloudu.

Nástroje Azure Functions sú dostupné ako rozhranie príkazového riadka s názvom Azure Functions Core Tools.

1. Nainštalujte si nástroje Azure Functions Core Tools podľa pokynov v dokumentácii [Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Nainštalujte rozšírenie Azure Functions pre VS Code. Toto rozšírenie poskytuje podporu na vytváranie, ladenie a nasadzovanie funkcií Azure. Pozrite si [dokumentáciu k rozšíreniu Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) s pokynmi na inštaláciu tohto rozšírenia vo VS Code.

Pri nasadení aplikácie Azure Functions do cloudu potrebuje aplikácia malé množstvo cloudového úložiska na ukladanie položiek, ako sú súbory aplikácie a súbory denníka. Aj pri lokálnom spúšťaní aplikácie Functions sa musíte pripojiť ku cloudovému úložisku, ale namiesto skutočného cloudového úložiska môžete použiť emulátor úložiska s názvom [Azurite](https://github.com/Azure/Azurite). Beží lokálne, ale správa sa ako cloudové úložisko.

> 🎓 V Azure sa úložisko používané službou Azure Functions nazýva Azure Storage Account. Tieto účty môžu ukladať súbory, objekty blob, údaje v tabuľkách alebo údaje vo frontoch. Jeden účet úložiska môžete zdieľať medzi viacerými aplikáciami, napríklad medzi aplikáciou Functions a webovou aplikáciou.

1. Azurite je aplikácia Node.js, preto si budete musieť nainštalovať Node.js. Pokyny na stiahnutie a inštaláciu nájdete na webovej lokalite [Node.js](https://nodejs.org/). Ak používate Mac, môžete ho nainštalovať aj pomocou [Homebrew](https://formulae.brew.sh/formula/node).

1. Nainštalujte Azurite pomocou nasledujúceho príkazu (`npm` je nástroj, ktorý sa nainštaluje spolu s Node.js):

    ```sh
    npm install -g azurite
    ```

1. Vytvorte priečinok s názvom `azurite` ktorý bude Azurite používať na ukladanie údajov:

    ```sh
    mkdir azurite
    ```

1. Spustite Azurite a zadajte mu tento nový priečinok:

    ```sh
    azurite --location azurite
    ```

    Emulátor úložiska Azurite sa spustí a bude pripravený na pripojenie k lokálnemu prostrediu runtime Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Úloha – vytvorenie projektu Azure Functions

Rozhranie Azure Functions CLI možno použiť na vytvorenie novej aplikácie Functions.

1. Vytvorte priečinok pre aplikáciu Functions a prejdite doň. Pomenujte ho `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. V tomto priečinku vytvorte virtuálne prostredie Pythonu:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivujte virtuálne prostredie:

    * V systéme Windows:
        * Ak používate príkazový riadok alebo príkazový riadok v aplikácii Windows Terminal, spustite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ak používate PowerShell, spustite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V systéme macOS alebo Linux spustite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tieto príkazy spúšťajte z rovnakého umiestnenia, z ktorého ste spustili príkaz na vytvorenie virtuálneho prostredia. Nikdy nebudete musieť prejsť do priečinka `.venv` . Príkaz na aktiváciu, príkazy na inštaláciu balíkov aj príkazy na spúšťanie kódu vždy spúšťajte z priečinka, v ktorom ste vytvorili virtuálne prostredie.

1. Spustením nasledujúceho príkazu vytvorte v tomto priečinku aplikáciu Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Tým sa v aktuálnom priečinku vytvoria tri súbory:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Súbor `local.settings.json` obsahuje nastavenie účtu úložiska, ktorý bude aplikácia Functions používať. Predvolená hodnota tohto nastavenia je prázdna, preto ju treba nastaviť. Ak sa chcete pripojiť k lokálnemu emulátoru úložiska Azurite, nastavte túto hodnotu takto:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Nainštalujte potrebné balíky Pip pomocou súboru requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Požadované balíky Pip musia byť uvedené v tomto súbore, aby prostredie runtime pri nasadení aplikácie Functions do cloudu mohlo zabezpečiť inštaláciu správnych balíkov.

1. Ak chcete overiť, či všetko funguje správne, môžete spustiť prostredie runtime Functions. Urobíte to spustením nasledujúceho príkazu:

    ```sh
    func start
    ```

    Uvidíte, ako sa prostredie runtime spustí a oznámi, že nenašlo žiadne úlohové funkcie (spúšťače).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ak sa zobrazí upozornenie brány firewall, povoľte prístup, pretože aplikácia `func` potrebuje mať možnosť čítať údaje vo vašej sieti a zapisovať do nej.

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
    > Tieto upozornenia môžete ignorovať, ak sa aplikácia Functions správne spustí a zobrazí zoznam spustených funkcií. Ako sa uvádza v [tejto otázke na fóre Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) , upozornenie možno ignorovať.

1. Zastavte aplikáciu Functions stlačením `ctrl+c`.

1. Otvorte aktuálny priečinok vo VS Code: buď spustite VS Code a potom v ňom otvorte tento priečinok, alebo spustite nasledujúci príkaz:

    ```sh
    code .
    ```

    VS Code rozpozná váš projekt Functions a zobrazí upozornenie s textom:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Upozornenie](../../../../../translated_images/sk/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Uistite sa, že vo virtuálnom prostredí Pythonu v termináli VS Code pracujete. Ak je to potrebné, ukončite ho a znova spustite.

## Vytvorenie spúšťača udalostí IoT Hub

Aplikácia Functions tvorí základ vášho serverless kódu. Ak chcete reagovať na udalosti IoT Hub, môžete do nej pridať spúšťač IoT Hub. Tento spúšťač sa musí pripojiť k prúdu správ odosielaných do IoT Hub a reagovať na ne. Na získanie tohto prúdu správ sa musí pripojiť ku *koncovému bodu IoT Hub kompatibilnému s Event Hub*.

IoT Hub je založený na ďalšej službe Azure s názvom Azure Event Hubs. Event Hubs umožňuje odosielať a prijímať správy, pričom IoT Hub ju rozširuje o funkcie pre zariadenia IoT. Pri čítaní správ z IoT Hub sa pripájate rovnakým spôsobom ako pri používaní Event Hubs.

✅ Preskúmajte: Prečítajte si prehľad Event Hubs v [dokumentácii Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Ako sa základné funkcie porovnávajú s IoT Hub?

Aby sa zariadenie IoT mohlo pripojiť k IoT Hub, musí použiť tajný kľúč, ktorý zabezpečuje, že sa môžu pripojiť iba povolené zariadenia. To isté platí pri pripájaní na čítanie správ: váš kód bude potrebovať pripájací reťazec obsahujúci tajný kľúč a údaje o IoT Hub.

> 💁 Predvolený pripájací reťazec, ktorý získate, má **iothubowner** oprávnenia, ktoré každému kódu používajúcemu tento reťazec poskytujú úplné oprávnenia v IoT Hub. Ideálne je pripájať sa s najnižšou potrebnou úrovňou oprávnení. Tomu sa bude venovať nasledujúca lekcia.

Keď sa spúšťač pripojí, kód vo funkcii sa zavolá pri každej správe odoslanej do IoT Hub bez ohľadu na to, ktoré zariadenie ju odoslalo. Správa sa spúšťaču odovzdá ako parameter.

### Úloha – získanie pripájacieho reťazca koncového bodu kompatibilného s Event Hub

1. V termináli VS Code spustite nasledujúci príkaz na získanie pripájacieho reťazca koncového bodu IoT Hub kompatibilného s Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

1. Vo VS Code otvorte súbor `local.settings.json` . Do sekcie `Values` pridajte nasledujúcu ďalšiu hodnotu:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Nahraďte `<connection string>` hodnotou z predchádzajúceho kroku. Aby bol JSON platný, budete musieť za predchádzajúci riadok pridať čiarku.

### Úloha – vytvorenie spúšťača udalostí

Teraz môžete vytvoriť spúšťač udalostí.

1. V termináli VS Code spustite z priečinka `soil-moisture-trigger` nasledujúci príkaz:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Tým sa vytvorí nová funkcia s názvom `iot-hub-trigger`. Spúšťač sa pripojí ku koncovému bodu IoT Hub kompatibilnému s Event Hub, takže môžete použiť spúšťač Event Hub. Samostatný spúšťač IoT Hub neexistuje.

Tým sa v priečinku `soil-moisture-trigger` vytvorí priečinok s názvom `iot-hub-trigger` , ktorý obsahuje túto funkciu. Tento priečinok bude obsahovať nasledujúce súbory:

* `__init__.py` – súbor s kódom Pythonu obsahujúci spúšťač; používa štandardnú konvenciu názvov súborov Pythonu, aby sa z tohto priečinka stal modul Pythonu.

    Tento súbor bude obsahovať nasledujúci kód:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Jadrom spúšťača je funkcia `main` . Práve táto funkcia sa volá s udalosťami z IoT Hub. Má parameter s názvom `event` , ktorý obsahuje `EventHubEvent`. Vždy, keď sa do IoT Hub odošle správa, táto funkcia sa zavolá a správa sa jej odovzdá ako `event`spolu s vlastnosťami, ktoré sú rovnaké ako anotácie z predchádzajúcej lekcie.

    The core of this function logs the event.

* `function.json` – obsahuje konfiguráciu spúšťača. Hlavná konfigurácia je v sekcii s názvom `bindings`. Väzba označuje spojenie medzi Azure Functions a inými službami Azure. Táto funkcia má vstupnú väzbu na Event Hub – pripája sa k nemu a prijíma údaje.

    > 💁 Môžete mať aj výstupné väzby, aby sa výstup funkcie odoslal do inej služby. Môžete napríklad pridať výstupnú väzbu na databázu a z funkcie vrátiť udalosť IoT Hub, ktorá sa automaticky vloží do databázy.

    ✅ Preskúmajte: Prečítajte si o väzbách v [dokumentácii ku konceptom spúšťačov a väzieb Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Sekcia `bindings` obsahuje konfiguráciu väzby. Dôležité sú tieto hodnoty:

  * `"type": "eventHubTrigger"` – určuje, že funkcia má počúvať udalosti z Event Hub
  * `"name": "events"` – názov parametra používaného pre udalosti Event Hub. Zodpovedá názvu parametra vo funkcii `main` v kóde Pythonu.
  * `"direction": "in"` – ide o vstupnú väzbu, údaje z Event Hub vstupujú do funkcie
  * `"connection": ""` – určuje názov nastavenia, z ktorého sa má načítať pripájací reťazec. Pri lokálnom spustení sa toto nastavenie načíta zo súboru `local.settings.json` .

    > 💁 Pripájací reťazec nemožno uložiť do súboru `function.json` , musí sa načítať z nastavení. Tým sa zabráni jeho náhodnému zverejneniu.

1. Kvôli [chybe v šablóne Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)má `function.json` nesprávnu hodnotu v poli `cardinality` . Zmeňte hodnotu tohto poľa z `many` na `one`:

    ```json
    "cardinality": "one",
    ```

1. Zmeňte hodnotu `"connection"` v súbore `function.json` tak, aby odkazovala na novú hodnotu, ktorú ste pridali do súboru `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Pamätajte – musí odkazovať na nastavenie, nie obsahovať samotný pripájací reťazec.

1. Pripájací reťazec obsahuje hodnotu `eventHubName` , preto treba príslušnú hodnotu v súbore `function.json` vymazať. Zmeňte ju na prázdny reťazec:

    ```json
    "eventHubName": "",
    ```

### Úloha – spustenie spúšťača udalostí

1. Uistite sa, že monitor udalostí IoT Hub nie je spustený. Ak beží súčasne s aplikáciou Functions, aplikácia sa nebude môcť pripojiť a spracovávať udalosti.

    > 💁 K koncovým bodom IoT Hub sa môže pripojiť viacero aplikácií pomocou rôznych *skupín príjemcov*. Tie sú vysvetlené v neskoršej lekcii.

1. Ak chcete spustiť aplikáciu Functions, spustite v termináli VS Code nasledujúci príkaz

    ```sh
    func start
    ```

    Aplikácia Functions sa spustí a nájde funkciu `iot-hub-trigger` . Potom spracuje všetky udalosti, ktoré boli do IoT Hub odoslané počas uplynulého dňa.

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

    Každé volanie funkcie bude vo výstupe ohraničené blokom `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` , takže uvidíte, koľko správ sa spracovalo pri každom volaní funkcie.

1. Uistite sa, že vaše zariadenie IoT beží. V aplikácii Functions sa začnú zobrazovať nové správy o vlhkosti pôdy.

1. Zastavte a znova spustite aplikáciu Functions. Uvidíte, že predchádzajúce správy už znova nespracuje, bude spracovávať iba nové správy.

> 💁 VS Code podporuje aj ladenie funkcií. Body prerušenia môžete nastaviť kliknutím na okraj pri začiatku riadka kódu alebo umiestnením kurzora na riadok a výberom možnosti *Spustiť –> Prepnúť bod prerušenia*, alebo stlačením `F9`. Ladiaci nástroj môžete spustiť výberom možnosti *Spustiť –> Spustiť ladenie*, , stlačením `F5`alebo otvorením panela *Spustiť a ladiť* a výberom tlačidla **Spustiť ladenie** . Takto môžete zobraziť podrobnosti o spracovávaných udalostiach.

#### Riešenie problémov

* Ak sa zobrazí nasledujúca chyba:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Skontrolujte, či je Azurite spustený a či ste hodnotu `AzureWebJobsStorage` v súbore `local.settings.json` nastavili na `UseDevelopmentStorage=true`.

* Ak sa zobrazí nasledujúca chyba:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Skontrolujte, či ste hodnotu `cardinality` v súbore `function.json` nastavili na `one`.

* Ak sa zobrazí nasledujúca chyba:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Skontrolujte, či ste hodnotu `eventHubName` v súbore `function.json` nastavili na prázdny reťazec.

## Odosielanie požiadaviek na priame metódy zo serverless kódu

Vaša aplikácia Functions zatiaľ počúva správy z IoT Hub pomocou koncového bodu kompatibilného s Event Hub. Teraz musíte odosielať príkazy zariadeniu IoT. Na to sa používa iné pripojenie k IoT Hub prostredníctvom nástroja *Registry Manager*. Registry Manager je nástroj, ktorý umožňuje zobraziť zariadenia registrované v IoT Hub a komunikovať s nimi odosielaním správ z cloudu do zariadenia, požiadaviek na priame metódy alebo aktualizáciou digitálneho dvojčaťa zariadenia. Môžete ho použiť aj na registráciu, aktualizáciu alebo odstránenie zariadení IoT v IoT Hub.

Na pripojenie k Registry Manager potrebujete pripájací reťazec.

### Úloha – získanie pripájacieho reťazca pre Registry Manager

1. Pripájací reťazec získate spustením nasledujúceho príkazu:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Vo VS Code otvorte súbor `local.settings.json` . Do sekcie `Values` pridajte nasledujúcu ďalšiu hodnotu:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Nahraďte `<connection string>` hodnotou z predchádzajúceho kroku. Aby bol JSON platný, budete musieť za predchádzajúci riadok pridať čiarku.

### Úloha – odoslanie požiadavky na priamu metódu zariadeniu

1. SDK pre Registry Manager je dostupná prostredníctvom balíka Pip. Do súboru `requirements.txt` pridajte nasledujúci riadok, aby ste pridali závislosť od tohto balíka:

    ```sh
    azure-iot-hub
    ```

1. Uistite sa, že v termináli VS Code je aktivované virtuálne prostredie, a spustite nasledujúci príkaz na inštaláciu balíkov Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Do súboru `__init__.py` pridajte nasledujúce importy:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Tým sa importujú niektoré systémové knižnice aj knižnice na prácu s Registry Manager a odosielanie požiadaviek na priame metódy.

1. Odstráňte kód z tela metódy `main` , ale samotnú metódu zachovajte.

1. Do metódy `main` pridajte nasledujúci kód:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Tento kód získa telo udalosti, ktoré obsahuje správu JSON odoslanú zariadením IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Tento kód získa zo správy vlhkosť pôdy. Potom ju skontroluje a podľa jej hodnoty vytvorí pomocnú triedu pre požiadavku na priamu metódu `relay_on` alebo `relay_off` . Požiadavka na metódu nepotrebuje užitočné zaťaženie, preto sa odošle prázdny dokument JSON.

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Tento kód načíta `REGISTRY_MANAGER_CONNECTION_STRING` zo súboru `local.settings.json` . Hodnoty v tomto súbore sú dostupné ako premenné prostredia a možno ich čítať pomocou funkcie `os.environ` , ktorá vracia slovník všetkých premenných prostredia.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Pod toto pridajte nasledujúci kód:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Tento kód prikáže správcovi registra odoslať požiadavku na priamu metódu zariadeniu, ktoré odoslalo telemetriu.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Spustite aplikáciu Functions a uistite sa, že vaše zariadenie IoT odosiela údaje. Uvidíte spracúvané správy a odosielané požiadavky na priame metódy. Pohybujte snímačom vlhkosti pôdy dovnútra a von z pôdy a sledujte, ako sa menia hodnoty a zapína a vypína relé.

> 💁 Tento kód nájdete v [kóde/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) priečinku.

## Nasadenie bezserverového kódu do cloudu

Váš kód teraz funguje lokálne, takže ďalším krokom je nasadiť aplikáciu Functions do cloudu.

### Úloha – vytvorenie cloudových prostriedkov

Aplikáciu Functions treba nasadiť do prostriedku Functions App v Azure, ktorý sa nachádza v skupine prostriedkov vytvorenej pre vaše IoT Hub. Budete tiež potrebovať konto úložiska vytvorené v Azure, ktoré nahradí emulované konto spustené lokálne.

1. Spustením nasledujúceho príkazu vytvorte konto úložiska:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Nahraďte `<storage_name>` názvom svojho konta úložiska. Tento názov musí byť jedinečný v rámci celého sveta, pretože tvorí súčasť URL používanej na prístup ku kontu úložiska. V názve môžete použiť iba malé písmená a číslice, žiadne iné znaky, a jeho dĺžka je obmedzená na 24 znakov. Použite napríklad `sms` a na koniec pridajte jedinečný identifikátor, napríklad niekoľko náhodných slov alebo svoje meno.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Spustením nasledujúceho príkazu vytvorte aplikáciu Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní skupiny prostriedkov v predchádzajúcej lekcii.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Úloha – nahratie nastavení aplikácie

Pri vytváraní aplikácie Functions ste uložili niektoré nastavenia do súboru `local.settings.json` pre pripájacie reťazce vášho IoT Hub. Tieto nastavenia treba zapísať do nastavení aplikácie v aplikácii Function App v Azure, aby ich váš kód mohol používať.

> 🎓 Súbor `local.settings.json` slúži iba na nastavenia lokálneho vývoja a nemal by sa ukladať do správy zdrojového kódu, napríklad na GitHub. Pri nasadení do cloudu sa používajú nastavenia aplikácie. Nastavenia aplikácie sú dvojice kľúč/hodnota uložené v cloude, ktoré sa načítavajú z premenných prostredia buď vo vašom kóde, alebo prostredím runtime pri pripájaní kódu k IoT Hub.

1. Spustením nasledujúceho príkazu nastavte `IOT_HUB_CONNECTION_STRING` nastavenie v nastaveniach aplikácie Function App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Nahraďte `<functions_app_name>` názvom, ktorý ste použili pre svoju aplikáciu Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Zopakujte predchádzajúci krok, ale nastavte hodnotu `REGISTRY_MANAGER_CONNECTION_STRING` na zodpovedajúcu hodnotu zo svojho `local.settings.json` súboru.

Pri spustení týchto príkazov sa zobrazí aj zoznam všetkých nastavení aplikácie pre aplikáciu Function App. Môžete ho použiť na kontrolu, či sú vaše hodnoty nastavené správne.

> 💁 Uvidíte, že hodnota je už nastavená pre `AzureWebJobsStorage`. Vo svojom `local.settings.json` súbore bola nastavená hodnota, ktorá používa lokálny emulátor úložiska. Pri vytváraní aplikácie Functions ste konto úložiska odovzdali ako parameter a toto nastavenie sa nastaví automaticky.

### Úloha – nasadenie aplikácie Functions do cloudu

Keďže je aplikácia Functions pripravená, môžete nasadiť svoj kód.

1. Spustením nasledujúceho príkazu v termináli VS Code publikujte aplikáciu Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Nahraďte `<functions_app_name>` názvom, ktorý ste použili pre svoju aplikáciu Functions.

Kód sa zabalí a odošle do aplikácie Functions, kde sa nasadí a spustí. Zobrazí sa veľa výstupu v konzole, ktorý sa skončí potvrdením nasadenia a zoznamom nasadených funkcií. V tomto prípade bude zoznam obsahovať iba spúšťač.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Uistite sa, že vaše zariadenie IoT je spustené. Zmeňte úroveň vlhkosti úpravou vlhkosti pôdy alebo pohybom snímača dovnútra a von z pôdy. Pri zmene vlhkosti pôdy sa bude relé zapínať a vypínať.

---

## 🚀 Výzva

V predchádzajúcej lekcii ste riadili časovanie relé tak, že ste odoberali prihlásenie na odber správ MQTT, kým bolo relé zapnuté, a ešte krátko po jeho vypnutí. Túto metódu tu použiť nemôžete – spúšťač IoT Hub nemôžete odhlásiť z odberu.

Zamyslite sa nad rôznymi spôsobmi, ako by ste to mohli riešiť v aplikácii Functions.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Opakovanie a samoštúdium

* Prečítajte si o bezserverovom počítaní na stránke [Bezserverové počítanie na Wikipédii](https://wikipedia.org/wiki/Serverless_computing)
* Prečítajte si o používaní bezserverového počítania v Azure vrátane ďalších príkladov v príspevku na blogu [Prejdite na bezserverové riešenia pre svoje potreby IoT](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Viac informácií o Azure Functions nájdete na [kanáli YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Zadanie

[Pridanie manuálneho ovládania relé](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->