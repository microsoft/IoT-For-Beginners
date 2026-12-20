# Hamisha mantiki ya programu yako kwenye wingu

![Muhtasari wa somo hili kwa mchoro](../../../../../translated_images/sw/lesson-9.dfe99c8e891f48e1.webp)

> Mchoro wa [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili uione kwa ukubwa zaidi.


Somo hili lilifundishwa kama sehemu ya [mfululizo wa IoT kwa Wanaoanza, Mradi wa 2 - Kilimo Dijitali](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Dhibiti kifaa chako cha IoT kwa kutumia msimbo usiohitaji seva](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Utangulizi

Katika somo lililopita, ulijifunza jinsi ya kuunganisha ufuatiliaji wa unyevunyevu wa udongo wa mimea yako na udhibiti wa relay kwenye huduma ya IoT inayotegemea wingu. Hatua inayofuata ni kuhamishia kwenye wingu msimbo wa seva unaodhibiti muda wa relay. Katika somo hili utajifunza jinsi ya kufanya hivyo kwa kutumia vitendaji visivyohitaji seva.

Katika somo hili tutajadili:

* [Teknolojia isiyohitaji seva ni nini?](#what-is-serverless)
* [Unda programu isiyohitaji seva](#create-a-serverless-application)
* [Unda kichochezi cha tukio cha IoT Hub](#create-an-iot-hub-event-trigger)
* [Tuma maombi ya mbinu ya moja kwa moja kutoka kwa msimbo usiohitaji seva](#send-direct-method-requests-from-serverless-code)
* [Sambaza msimbo wako usiohitaji seva kwenye wingu](#deploy-your-serverless-code-to-the-cloud)

## Teknolojia isiyohitaji seva ni nini?

Teknolojia isiyohitaji seva, au kompyuta isiyohitaji seva, inahusisha kuunda vipande vidogo vya msimbo vinavyoendeshwa kwenye wingu kutokana na aina mbalimbali za matukio. Tukio linapotokea, msimbo wako huendeshwa na kupewa data kuhusu tukio hilo. Matukio haya yanaweza kutokana na mambo mengi tofauti, yakiwemo maombi ya wavuti, ujumbe unaowekwa kwenye foleni, mabadiliko ya data katika hifadhidata, au ujumbe unaotumwa kwa huduma ya IoT na vifaa vya IoT.

![Matukio yanayotumwa kutoka kwa huduma ya IoT kwenda kwa huduma isiyohitaji seva, yote yakichakatwa kwa wakati mmoja na vitendaji vingi vinavyoendeshwa](../../../../../translated_images/sw/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ikiwa umewahi kutumia vichochezi vya hifadhidata, unaweza kufikiria hili kuwa jambo lilelile: msimbo unaochochewa na tukio kama vile kuingiza safu mlalo.

![Matukio mengi yanapotumwa kwa wakati mmoja, huduma isiyohitaji seva huongeza uwezo ili kuyaendesha yote kwa wakati mmoja](../../../../../translated_images/sw/serverless-scaling.f8c769adf0413fd1.webp)

Msimbo wako huendeshwa tu tukio linapotokea; hakuna kinachoufanya uendelee kufanya kazi nyakati nyingine. Tukio linapotokea, msimbo wako hupakiwa na kuendeshwa. Hii hufanya teknolojia isiyohitaji seva iweze kupanuka sana—matukio mengi yakitokea kwa wakati mmoja, mtoa huduma wa wingu anaweza kuendesha kitendaji chako mara nyingi kadiri unavyohitaji, kwa wakati mmoja, kwenye seva zozote alizonazo. Ubaya wake ni kwamba ukihitaji kushiriki taarifa kati ya matukio, unahitaji kuihifadhi mahali fulani kama vile kwenye hifadhidata badala ya kuihifadhi kwenye kumbukumbu.

Msimbo wako huandikwa kama kitendaji kinachopokea maelezo kuhusu tukio kama kigezo. Unaweza kutumia lugha mbalimbali za programu kuandika vitendaji hivi visivyohitaji seva.

> 🎓 Teknolojia isiyohitaji seva pia huitwa Functions as a service (FaaS) kwa kuwa kila kichochezi cha tukio hutekelezwa kama kitendaji kwenye msimbo.

Licha ya jina lake, teknolojia isiyohitaji seva kwa kweli hutumia seva. Jina hilo limetokana na ukweli kwamba wewe kama msanidi programu huna haja ya kujali seva zinazohitajika kuendesha msimbo wako; unachojali tu ni kwamba msimbo wako huendeshwa kutokana na tukio. Mtoa huduma wa wingu ana mazingira ya utekelezaji yasiyohitaji seva *ya utekelezaji* yanayosimamia ugawaji wa seva, mitandao, hifadhi, CPU, kumbukumbu na kila kitu kingine kinachohitajika kuendesha msimbo wako. Kwa mfumo huu, huwezi kulipia kila seva ya huduma hiyo, kwa kuwa hakuna seva maalum. Badala yake unalipia muda ambao msimbo wako unaendeshwa na kiasi cha kumbukumbu kinachotumika.

> 💰 Teknolojia isiyohitaji seva ni mojawapo ya njia nafuu zaidi za kuendesha msimbo kwenye wingu. Kwa mfano, wakati wa kuandika haya, mtoa huduma mmoja wa wingu huruhusu vitendaji vyako vyote visivyohitaji seva kutekelezwa jumla ya mara 1,000,000 kwa mwezi kabla ya kuanza kukutoza, na baada ya hapo hutoza$0.20 kwa kila utekelezaji 1,000,000. Msimbo wako usipoendeshwa, haulipii.

Kama msanidi programu wa IoT, mfumo usiohitaji seva unafaa kabisa. Unaweza kuandika kitendaji kinachoitwa kutokana na ujumbe unaotumwa na kifaa chochote cha IoT kilichounganishwa kwenye huduma yako ya IoT inayopangishwa kwenye wingu. Msimbo wako utashughulikia ujumbe wote unaotumwa, lakini utaendeshwa tu inapohitajika.

✅ Angalia tena msimbo ulioandika kama msimbo wa seva unaosikiliza ujumbe kupitia MQTT. Unawezaje kuuendesha kwenye wingu kwa kutumia teknolojia isiyohitaji seva? Unafikiri msimbo unaweza kubadilishwaje ili kusaidia kompyuta isiyohitaji seva?

> 💁 Mfumo usiohitaji seva unaanza kutumika katika huduma nyingine za wingu, pamoja na kuendesha msimbo. Kwa mfano, hifadhidata zisizohitaji seva zinapatikana kwenye wingu kwa kutumia mfumo wa malipo usiohitaji seva, ambapo unalipa kwa kila ombi linalotumwa kwa hifadhidata, kama vile swali au uwekaji wa data. Kwa kawaida bei hutegemea kiasi cha kazi inayofanywa ili kuhudumia ombi. Kwa mfano, uteuzi mmoja wa safu mlalo moja kwa kutumia ufunguo msingi utagharimu chini ya operesheni changamano inayounganisha majedwali mengi na kurejesha maelfu ya safu mlalo.

## Unda programu isiyohitaji seva

Huduma ya kompyuta isiyohitaji seva ya Microsoft inaitwa Azure Functions.

![Nembo ya Azure Functions](../../../../../translated_images/sw/azure-functions-logo.1cfc8e3204c9c44a.webp)

Video fupi hapa chini inatoa muhtasari wa Azure Functions

[![Video ya muhtasari wa Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

✅ Chukua muda kufanya utafiti na kusoma muhtasari wa Azure Functions katika [nyaraka za Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Ili kuandika Azure Functions, unaanza kwa kuunda programu ya Azure Functions katika lugha unayoichagua. Azure Functions hutumia Python, JavaScript, TypeScript, C#, F#, Java na Powershell tangu mwanzo. Katika somo hili utajifunza kuandika programu ya Azure Functions kwa Python.

> 💁 Azure Functions pia hutumia vidhibiti maalum, hivyo unaweza kuandika vitendaji vyako kwa lugha yoyote inayotumia maombi ya HTTP, zikiwemo lugha za zamani kama vile COBOL.

Programu za Functions zinajumuisha kichochezi kimoja au zaidi *vichochezi* —vitendaji vinavyojibu matukio. Unaweza kuwa na vichochezi vingi ndani ya programu moja ya Functions, vyote vikitumia usanidi wa pamoja. Kwa mfano, kwenye faili ya usanidi ya programu yako ya Functions unaweza kuweka maelezo ya muunganisho ya IoT Hub yako, na vitendaji vyote kwenye programu vinaweza kutumia maelezo hayo kuunganisha na kusikiliza matukio.

### Kazi - sakinisha zana za Azure Functions

> Wakati wa kuandika haya, zana za msimbo za Azure Functions hazifanyi kazi kikamilifu kwenye Apple Silicon katika miradi ya Python. Utahitaji kutumia Mac yenye kichakataji cha Intel, PC ya Windows, au PC ya Linux.

Kipengele kimoja kizuri cha Azure Functions ni kwamba unaweza kuziendesha ndani ya kompyuta yako. Mazingira yale yale ya utekelezaji yanayotumika kwenye wingu yanaweza kuendeshwa kwenye kompyuta yako, na kukuwezesha kuandika msimbo unaojibu ujumbe wa IoT na kuuendesha ndani ya kompyuta yako. Unaweza hata kutatua hitilafu kwenye msimbo wako matukio yanaposhughulikiwa. Ukiridhika na msimbo wako, unaweza kuusambaza kwenye wingu.

Zana za Azure Functions zinapatikana kama CLI, inayojulikana kama Azure Functions Core Tools.

1. Sakinisha zana kuu za Azure Functions kwa kufuata maelekezo katika [nyaraka za Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Sakinisha kiendelezi cha Azure Functions cha VS Code. Kiendelezi hiki hutoa usaidizi wa kuunda, kutatua hitilafu na kusambaza Azure Functions. Rejelea [nyaraka za kiendelezi cha Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) kwa maelekezo ya kusakinisha kiendelezi hiki katika VS Code.

Unaposambaza programu yako ya Azure Functions kwenye wingu, inahitaji kutumia kiasi kidogo cha hifadhi ya wingu kuhifadhi vitu kama vile faili za programu na faili za kumbukumbu. Unapoendesha programu yako ya Functions ndani ya kompyuta yako, bado unahitaji kuunganisha kwenye hifadhi ya wingu, lakini badala ya kutumia hifadhi halisi ya wingu, unaweza kutumia kiigaji cha hifadhi kinachoitwa [Azurite](https://github.com/Azure/Azurite). Hiki huendeshwa ndani ya kompyuta yako lakini hufanya kazi kama hifadhi ya wingu.

> 🎓 Katika Azure, hifadhi inayotumiwa na Azure Functions ni Azure Storage Account. Akaunti hizi zinaweza kuhifadhi faili, blobu, data kwenye majedwali au data kwenye foleni. Unaweza kushiriki akaunti moja ya hifadhi kati ya programu nyingi, kama vile programu ya Functions na programu ya wavuti.

1. Azurite ni programu ya Node.js, kwa hivyo utahitaji kusakinisha Node.js. Unaweza kupata maelekezo ya kupakua na kusakinisha kwenye [tovuti ya Node.js](https://nodejs.org/). Ikiwa unatumia Mac, unaweza pia kuisakinisha kupitia [Homebrew](https://formulae.brew.sh/formula/node).

1. Sakinisha Azurite kwa kutumia amri ifuatayo (`npm` ni zana inayosakinishwa unaposakinisha Node.js):

    ```sh
    npm install -g azurite
    ```

1. Unda folda inayoitwa `azurite` ili Azurite itumie kuhifadhi data:

    ```sh
    mkdir azurite
    ```

1. Endesha Azurite, ukiipa folda hii mpya:

    ```sh
    azurite --location azurite
    ```

    Kiigaji cha hifadhi cha Azurite kitaanza na kuwa tayari kuunganishwa na mazingira ya utekelezaji ya Functions ya ndani.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Kazi - unda mradi wa Azure Functions

CLI ya Azure Functions inaweza kutumika kuunda programu mpya ya Functions.

1. Unda folda ya programu yako ya Functions na uingie ndani yake. Ipe jina `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Unda mazingira pepe ya Python ndani ya folda hii:

    ```sh
    python3 -m venv .venv
    ```

1. Washa mazingira pepe:

    * Kwenye Windows:
        * Ikiwa unatumia Command Prompt, au Command Prompt kupitia Windows Terminal, endesha:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ikiwa unatumia PowerShell, endesha:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Kwenye macOS au Linux, endesha:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Amri hizi zinapaswa kuendeshwa kutoka eneo lilelile uliloendeshea amri ya kuunda mazingira pepe. Hutahitaji kamwe kuingia ndani ya folda ya `.venv` ; unapaswa kuendesha amri ya kuiwasha na amri zozote za kusakinisha vifurushi au kuendesha msimbo ukiwa kwenye folda uliyokuwamo ulipounda mazingira pepe.

1. Endesha amri ifuatayo ili kuunda programu ya Functions katika folda hii:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Hii itaunda faili tatu ndani ya folda ya sasa:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Faili ya `local.settings.json` ina mpangilio wa akaunti ya hifadhi ambayo programu ya Functions itatumia. Kwa chaguomsingi mpangilio huu hauna thamani, kwa hivyo unahitaji kuwekwa. Ili kuunganisha kwenye kiigaji cha hifadhi cha ndani cha Azurite, weka thamani hii ifuatayo:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Sakinisha vifurushi vinavyohitajika vya Pip kwa kutumia faili ya mahitaji:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Vifurushi vinavyohitajika vya Pip lazima viwe kwenye faili hii, ili programu ya Functions ikisambazwa kwenye wingu, mazingira ya utekelezaji yaweze kuhakikisha kuwa inasakinisha vifurushi sahihi.

1. Ili kujaribu kama kila kitu kinafanya kazi vizuri, unaweza kuanzisha mazingira ya utekelezaji ya Functions. Endesha amri ifuatayo kufanya hivyo:

    ```sh
    func start
    ```

    Utaona mazingira ya utekelezaji yakianza na kuripoti kuwa hayajapata vichochezi vyovyote vya vitendaji (vichochezi).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ukipata arifa ya ngome, ruhusu ufikiaji kwa kuwa `func` programu inahitaji kuweza kusoma na kuandika kwenye mtandao wako.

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
    > Unaweza kupuuza maonyo haya mradi programu ya Functions ianze ipasavyo na kuorodhesha vitendaji vinavyoendeshwa. Kama ilivyotajwa katika [swali hili kwenye Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) unaweza kulipuuza.

1. Simamisha programu ya Functions kwa kubonyeza `ctrl+c`.

1. Fungua folda ya sasa katika VS Code, ama kwa kufungua VS Code kisha kufungua folda hii, au kwa kuendesha amri ifuatayo:

    ```sh
    code .
    ```

    VS Code itatambua mradi wako wa Functions na kuonyesha arifa inayosema:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Arifa hiyo](../../../../../translated_images/sw/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Hakikisha mazingira pepe ya Python yanaendeshwa kwenye terminal ya VS Code. Yasitishe na uyaanzishe upya ikihitajika.

## Unda kichochezi cha tukio cha IoT Hub

Programu ya Functions ndiyo ganda la msimbo wako usio na seva. Ili kujibu matukio ya IoT Hub, unaweza kuongeza kichochezi cha IoT Hub kwenye programu hii. Kichochezi hiki kinahitaji kuunganishwa kwenye mtiririko wa ujumbe unaotumwa kwa IoT Hub na kuujibu. Ili kupata mtiririko huu wa ujumbe, kichochezi chako kinahitaji kuunganishwa kwenye *endpoint inayooana na event hub*.

IoT Hub inategemea huduma nyingine ya Azure inayoitwa Azure Event Hubs. Event Hubs ni huduma inayokuruhusu kutuma na kupokea ujumbe; IoT Hub huongeza vipengele vya vifaa vya IoT kwenye huduma hii. Jinsi unavyounganisha ili kusoma ujumbe kutoka kwa IoT Hub ni sawa na jinsi ambavyo ungefanya ikiwa unatumia Event Hubs.

✅ Fanya utafiti: Soma muhtasari wa Event Hubs katika [nyaraka za Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Vipengele vya msingi vinalinganishwaje na IoT Hub?

Ili kifaa cha IoT kiunganishwe kwenye IoT Hub, kinapaswa kutumia ufunguo wa siri unaohakikisha kuwa vifaa vinavyoruhusiwa pekee ndivyo vinavyoweza kuunganishwa. Hali ni hiyo hiyo unapounganisha ili kusoma ujumbe; msimbo wako utahitaji mfuatano wa muunganisho ulio na ufunguo wa siri pamoja na maelezo ya IoT Hub.

> 💁 Mfuatano chaguomsingi wa muunganisho unaopata una ruhusa za **iothubowner** , zinazoupa msimbo wowote unaoutumia ruhusa kamili kwenye IoT Hub. Ni vyema zaidi kuunganisha kwa kiwango cha chini kabisa cha ruhusa kinachohitajika. Hili litashughulikiwa katika somo lijalo.

Kichochezi chako kikiisha kuunganishwa, msimbo ulio ndani ya chaguo za kukokotoa utaitwa kwa kila ujumbe unaotumwa kwa IoT Hub, bila kujali ni kifaa gani kilichoutuma. Ujumbe utapitishwa kwa kichochezi kama kigezo.

### Kazi - pata mfuatano wa muunganisho wa endpoint ya Event Hub inayooana

1. Tumia amri ifuatayo kwenye terminal ya VS Code ili kupata mfuatano wa muunganisho wa endpoint ya Event Hub inayooana ya IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

1. Katika VS Code, fungua `local.settings.json` faili. Ongeza thamani ifuatayo ya ziada ndani ya sehemu ya `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Badilisha `<connection string>` kwa thamani kutoka hatua iliyotangulia. Utahitaji kuongeza koma baada ya mstari ulio juu ili JSON hii iwe halali.

### Kazi - unda kichochezi cha tukio

Sasa uko tayari kuunda kichochezi cha tukio.

1. Tumia amri ifuatayo kwenye terminal ya VS Code ukiwa ndani ya folda ya `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Hii huunda Function mpya inayoitwa `iot-hub-trigger`. Kichochezi kitaunganishwa kwenye endpoint ya Event Hub inayooana kwenye IoT Hub, kwa hivyo unaweza kutumia kichochezi cha event hub. Hakuna kichochezi mahususi cha IoT Hub.

Hii itaunda folda ndani ya folda ya `soil-moisture-trigger` inayoitwa `iot-hub-trigger` iliyo na chaguo hili la kukokotoa. Folda hii itakuwa na faili zifuatazo ndani yake:

* `__init__.py` - hii ndiyo faili ya msimbo wa Python iliyo na kichochezi, inayotumia kanuni ya kawaida ya majina ya faili za Python ili kugeuza folda hii kuwa moduli ya Python.

    Faili hii itakuwa na msimbo ufuatao:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Kiini cha kichochezi ni `main` chaguo la kukokotoa. Chaguo hili ndilo linaloitwa pamoja na matukio kutoka kwa IoT Hub. Chaguo hili la kukokotoa lina kigezo kinachoitwa `event` kilicho na `EventHubEvent`. Kila ujumbe unapotumwa kwa IoT Hub, chaguo hili la kukokotoa huitwa na ujumbe huo kupitishwa kama `event`, pamoja na sifa zinazofanana na vidokezo ulivyoona katika somo lililopita.

    The core of this function logs the event.

* `function.json` - hii ina usanidi wa kichochezi. Usanidi mkuu uko katika sehemu inayoitwa `bindings`. Binding ni neno linalomaanisha muunganisho kati ya Azure Functions na huduma nyingine za Azure. Chaguo hili la kukokotoa lina binding ya ingizo kwa event hub - huunganishwa kwenye event hub na kupokea data.

    > 💁 Unaweza pia kuwa na bindings za matokeo ili matokeo ya chaguo la kukokotoa yatumwe kwa huduma nyingine. Kwa mfano, unaweza kuongeza binding ya matokeo kwenye hifadhidata na kurudisha tukio la IoT Hub kutoka kwa chaguo la kukokotoa; litaingizwa kiotomatiki kwenye hifadhidata.

    ✅ Fanya utafiti: Soma kuhusu bindings katika [nyaraka za dhana za vichochezi na bindings za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Sehemu ya `bindings` ina usanidi wa binding. Thamani zinazokuvutia ni:

  * `"type": "eventHubTrigger"` - hii huiambia chaguo la kukokotoa kwamba linapaswa kusikiliza matukio kutoka kwa Event Hub
  * `"name": "events"` - hili ndilo jina la kigezo cha kutumia kwa matukio ya Event Hub. Linafanana na jina la kigezo katika chaguo la kukokotoa la `main` katika msimbo wa Python.
  * `"direction": "in"` - hii ni binding ya ingizo; data kutoka kwa event hub huingia kwenye chaguo la kukokotoa
  * `"connection": ""` - hii hufafanua jina la mpangilio wa kusomea mfuatano wa muunganisho. Inapoendeshwa ndani ya kompyuta yako, itasoma mpangilio huu kutoka kwenye faili ya `local.settings.json` .

    > 💁 Mfuatano wa muunganisho hauwezi kuhifadhiwa kwenye faili ya `function.json` ; lazima usomwe kutoka kwenye mipangilio. Hii ni kuzuia kufichua mfuatano wako wa muunganisho kimakosa.

1. Kwa sababu ya [hitilafu katika kiolezo cha Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` ina thamani isiyo sahihi kwa sehemu ya `cardinality` . Sasisha sehemu hii kutoka `many` hadi `one`:

    ```json
    "cardinality": "one",
    ```

1. Sasisha thamani ya `"connection"` katika faili ya `function.json` ili ielekeze kwenye thamani mpya uliyoongeza kwenye faili ya `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Kumbuka - inapaswa kuelekeza kwenye mpangilio, isiwe na mfuatano halisi wa muunganisho.

1. Mfuatano wa muunganisho una thamani ya `eventHubName` , kwa hivyo thamani ya hii katika faili ya `function.json` inapaswa kufutwa. Sasisha thamani hii iwe mfuatano tupu:

    ```json
    "eventHubName": "",
    ```

### Kazi - endesha kichochezi cha tukio

1. Hakikisha kuwa kifuatiliaji cha matukio cha IoT Hub hakiendeshwi. Ikiwa kinaendeshwa kwa wakati mmoja na programu ya Functions, programu ya Functions haitaweza kuunganishwa na kupokea matukio.

    > 💁 Programu nyingi zinaweza kuunganishwa kwenye endpoint za IoT Hub zikitumia *vikundi vya watumiaji*. Hivi vitashughulikiwa katika somo lijalo.

1. Ili kuendesha programu ya Functions, tumia amri ifuatayo kwenye terminal ya VS Code

    ```sh
    func start
    ```

    Programu ya Functions itaanza na kugundua `iot-hub-trigger` chaguo la kukokotoa. Kisha itachakata matukio yoyote yaliyotumwa kwa IoT Hub ndani ya siku iliyopita.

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

    Kila mwito wa chaguo la kukokotoa utazungukwa na kizuizi cha `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` katika matokeo, ili uweze kuona ni ujumbe mingapi iliyochakatwa katika kila mwito wa chaguo la kukokotoa.

1. Hakikisha kifaa chako cha IoT kinaendeshwa. Utaona ujumbe mpya wa unyevu wa udongo ukitokea kwenye programu ya Functions.

1. Simamisha na uanzishe upya programu ya Functions. Utaona kwamba haitachakata ujumbe uliotangulia tena; itachakata ujumbe mpya pekee.

> 💁 VS Code pia inasaidia utatuzi wa hitilafu za Functions zako. Unaweza kuweka sehemu za kusimamisha kwa kubofya ukingo ulio karibu na mwanzo wa kila mstari wa msimbo, au kuweka kishale kwenye mstari wa msimbo na kuchagua *Run -> Toggle breakpoint*, au kubonyeza `F9`. Unaweza kuzindua kitatuzi cha hitilafu kwa kuchagua *Run -> Start debugging*, kubonyeza `F5`, au kuchagua kidirisha cha *Run and debug* na kuchagua kitufe cha **Start debugging** . Kwa kufanya hivi unaweza kuona maelezo ya matukio yanayochakatwa.

#### Utatuzi wa matatizo

* Ukipata hitilafu ifuatayo:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Hakikisha Azurite inaendeshwa na umeweka `AzureWebJobsStorage` katika faili ya `local.settings.json` kuwa `UseDevelopmentStorage=true`.

* Ukipata hitilafu ifuatayo:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Hakikisha umeweka `cardinality` katika faili ya `function.json` kuwa `one`.

* Ukipata hitilafu ifuatayo:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Hakikisha umeweka `eventHubName` katika faili ya `function.json` kuwa mfuatano tupu.

## Tuma maombi ya direct method kutoka kwa msimbo usio na seva

Kufikia sasa programu yako ya Functions imekuwa ikisikiliza ujumbe kutoka kwa IoT Hub kupitia endpoint inayoendana na Event Hub. Sasa unahitaji kutuma amri kwa kifaa cha IoT. Hili hufanywa kwa kutumia muunganisho tofauti na IoT Hub kupitia *Registry Manager*. Registry Manager ni zana inayokuruhusu kuona vifaa vilivyosajiliwa kwenye IoT Hub na kuwasiliana na vifaa hivyo kwa kutuma ujumbe kutoka kwenye wingu kwenda kwenye kifaa, maombi ya direct method au kwa kusasisha twin ya kifaa. Unaweza pia kuitumia kusajili, kusasisha au kufuta vifaa vya IoT kutoka kwenye IoT Hub.

Ili kuunganishwa kwenye Registry Manager, unahitaji mfuatano wa muunganisho.

### Kazi - pata mfuatano wa muunganisho wa Registry Manager

1. Ili kupata mfuatano wa muunganisho, endesha amri ifuatayo:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Katika VS Code, fungua `local.settings.json` faili. Ongeza thamani ifuatayo ya ziada ndani ya sehemu ya `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Badilisha `<connection string>` kwa thamani kutoka hatua iliyotangulia. Utahitaji kuongeza koma baada ya mstari ulio juu ili JSON hii iwe halali.

### Kazi - tuma ombi la direct method kwa kifaa

1. SDK ya Registry Manager inapatikana kupitia kifurushi cha Pip. Ongeza mstari ufuatao kwenye faili ya `requirements.txt` ili kuongeza utegemezi wa kifurushi hiki:

    ```sh
    azure-iot-hub
    ```

1. Hakikisha terminal ya VS Code imewasha mazingira pepe, kisha endesha amri ifuatayo ili kusakinisha vifurushi vya Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Ongeza maagizo yafuatayo ya uingizaji kwenye faili ya `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Hii huingiza baadhi ya maktaba za mfumo pamoja na maktaba za kuwasiliana na Registry Manager na kutuma maombi ya direct method.

1. Ondoa msimbo ulio ndani ya `main` mbinu, lakini usiondoe mbinu yenyewe.

1. Katika mbinu ya `main` , ongeza msimbo ufuatao:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Msimbo huu hutoa mwili wa tukio ulio na ujumbe wa JSON uliotumwa na kifaa cha IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Chini ya hapa, ongeza msimbo ufuatao:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Msimbo huu hupata unyevu wa udongo kutoka kwenye ujumbe. Kisha hukagua unyevu wa udongo na, kulingana na thamani yake, huunda darasa saidizi kwa ombi la direct method la `relay_on` au `relay_off` direct method. Ombi la mbinu halihitaji payload, kwa hivyo hati tupu ya JSON hutumwa.

1. Chini ya hapa ongeza msimbo ufuatao:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Msimbo huu hupakia `REGISTRY_MANAGER_CONNECTION_STRING` kutoka kwenye faili ya `local.settings.json` . Thamani zilizo katika faili hii hupatikana kama vigeu vya mazingira, na zinaweza kusomwa kwa kutumia chaguo la kukokotoa la `os.environ` , ambalo hurudisha kamusi iliyo na vigeu vyote vya mazingira.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Ongeza msimbo ufuatao hapa chini:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Msimbo huu huagiza msimamizi wa sajili kutuma ombi la mbinu ya moja kwa moja kwa kifaa kilichotuma telemetry.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Endesha programu ya Functions, na uhakikishe kuwa kifaa chako cha IoT kinatuma data. Utaona ujumbe ukichakatwa na maombi ya mbinu za moja kwa moja yakitumwa. Sogeza kihisi cha unyevu wa udongo ndani na nje ya udongo ili kuona thamani zikibadilika na relay ikiwashwa na kuzimwa

> Unaweza kupata msimbo huu kwenye [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) folda.

## Peleka msimbo wako usiohitaji seva kwenye wingu

Msimbo wako sasa unafanya kazi kwenye kompyuta yako ya ndani, kwa hivyo hatua inayofuata ni kupeleka Functions App kwenye wingu.

### Kazi - unda rasilimali za wingu

Functions app yako inahitaji kupelekwa kwenye rasilimali ya Functions App katika Azure, ndani ya Resource Group uliyounda kwa ajili ya IoT Hub yako. Utahitaji pia kuunda Storage Account katika Azure kuchukua nafasi ya ile inayoigwa inayofanya kazi kwenye kompyuta yako ya ndani.

1. Tekeleza amri ifuatayo ili kuunda akaunti ya hifadhi:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Badilisha `<storage_name>` kwa jina la akaunti yako ya hifadhi. Jina hili linahitaji kuwa la kipekee duniani kote kwa sababu ni sehemu ya URL inayotumika kufikia akaunti ya hifadhi. Unaweza kutumia herufi ndogo na nambari pekee kwa jina hili, bila vibambo vingine, na lina kikomo cha vibambo 24. Tumia jina kama `sms` na uongeze kitambulisho cha kipekee mwishoni, kama maneno fulani ya nasibu au jina lako.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Tekeleza amri ifuatayo ili kuunda Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Badilisha `<location>` kwa eneo ulilotumia ulipounda Resource Group katika somo lililotangulia.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Kazi - pakia mipangilio ya programu yako

Ulipotengeneza Functions App yako, ulihifadhi baadhi ya mipangilio katika `local.settings.json` faili kwa ajili ya mifuatano ya muunganisho ya IoT Hub yako. Mipangilio hii inahitaji kuandikwa katika Application Settings kwenye Function App yako katika Azure ili msimbo wako uweze kuitumia.

> 🎓 Faili la `local.settings.json` hutumika kwa mipangilio ya uundaji wa ndani pekee, na halipaswi kuwekwa katika udhibiti wa msimbo chanzo, kama vile GitHub. Programu inapopelekwa kwenye wingu, Application Settings hutumiwa. Application Settings ni jozi za ufunguo na/thamani zinazopangishwa kwenye wingu na kusomwa kutoka kwa vigeu vya mazingira, ama kwenye msimbo wako au na runtime inapounganisha msimbo wako kwenye IoT Hub.

1. Tekeleza amri ifuatayo ili kuweka mpangilio wa `IOT_HUB_CONNECTION_STRING` katika Application Settings za Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Badilisha `<functions_app_name>` kwa jina ulilotumia kwa Functions App yako.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Rudia hatua iliyo hapo juu, lakini weka thamani ya `REGISTRY_MANAGER_CONNECTION_STRING` kuwa thamani inayolingana kutoka kwenye `local.settings.json` faili.

Unapoendesha amri hizi, zitatoa pia orodha ya Application Settings zote za function app. Unaweza kutumia orodha hii kuangalia kama thamani zako zimewekwa kwa usahihi.

> 💁 Utaona thamani ambayo tayari imewekwa kwa `AzureWebJobsStorage`. Katika `local.settings.json` , hii iliwekwa kuwa thamani ya kutumia kiigaji cha hifadhi cha ndani. Ulipounda Functions App, ulipitisha akaunti ya hifadhi kama kigezo, na thamani hii huwekwa kiotomatiki katika mpangilio huo.

### Kazi - peleka Functions App yako kwenye wingu

Sasa kwa kuwa Functions App iko tayari, msimbo wako unaweza kupelekwa.

1. Tekeleza amri ifuatayo kutoka kwenye terminal ya VS Code ili kuchapisha Functions App yako:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Badilisha `<functions_app_name>` kwa jina ulilotumia kwa Functions App yako.

Msimbo utafungashwa na kutumwa kwa Functions App, ambako utapelekwa na kuanzishwa. Kutakuwa na matokeo mengi kwenye koni, yatakayoishia kwa uthibitisho wa uwekaji na orodha ya functions zilizowekwa. Katika hali hii, orodha itakuwa na kichochezi pekee.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Hakikisha kifaa chako cha IoT kinafanya kazi. Badilisha viwango vya unyevu kwa kurekebisha unyevu wa udongo, au kwa kusogeza kihisi ndani na nje ya udongo. Utaona relay ikiwashwa na kuzimwa kadri unyevu wa udongo unavyobadilika.

---

## 🚀 Changamoto

Katika somo lililotangulia, ulidhibiti muda wa relay kwa kujiondoa kwenye usajili wa ujumbe wa MQTT wakati relay ilikuwa imewashwa, na kwa muda mfupi baada ya kuzimwa. Huwezi kutumia njia hii hapa - huwezi kujiondoa kwenye kichochezi cha IoT Hub.

Fikiria njia mbalimbali unazoweza kushughulikia hili katika Functions App yako.

## Jaribio baada ya somo

[Jaribio baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Mapitio na kujisomea

* Soma kuhusu kompyuta isiyohitaji seva kwenye [Ukurasa wa Kompyuta Isiyohitaji Seva kwenye Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Soma kuhusu matumizi ya serverless katika Azure, pamoja na mifano mingine, kwenye [chapisho la blogu la Azure, Go serverless for your IoT needs](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Jifunze zaidi kuhusu Azure Functions kwenye [chaneli ya YouTube ya Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Kazi ya nyumbani

[Ongeza udhibiti wa relay kwa mikono](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->