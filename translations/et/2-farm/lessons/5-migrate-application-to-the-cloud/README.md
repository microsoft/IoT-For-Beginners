# Rakenduse loogika pilve migreerimine

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-9.dfe99c8e891f48e1.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pilti.


See õppetund oli osa sarjast [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) mida korraldas [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Juhi oma IoT-seadet serverita koodi abil](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Sissejuhatus

Eelmises õppetunnis õppisite ühendama taimede mullaniiskuse jälgimise ja relee juhtimise pilvepõhise IoT-teenusega. Järgmine samm on relee ajastust juhtiva serverikoodi pilve viimine. Selles õppetunnis saate teada, kuidas seda serverita funktsioonide abil teha.

Selles õppetunnis käsitleme järgmist:

* [Mis on serverita arhitektuur?](#what-is-serverless)
* [Serverita rakenduse loomine](#create-a-serverless-application)
* [IoT Hubi sündmusepäästiku loomine](#create-an-iot-hub-event-trigger)
* [Otsemeetodi päringute saatmine serverita koodist](#send-direct-method-requests-from-serverless-code)
* [Serverita koodi pilve juurutamine](#deploy-your-serverless-code-to-the-cloud)

## Mis on serverita arhitektuur?

Serverita arhitektuur ehk serverita andmetöötlus tähendab väikeste koodiplokkide loomist, mida käitatakse pilves eri tüüpi sündmustele reageerimiseks. Sündmuse toimumisel käivitatakse teie kood ja sellele edastatakse sündmuse andmed. Sündmused võivad olla väga erinevad: näiteks veebipäringud, järjekorda lisatud sõnumid, andmebaasiandmete muudatused või IoT-seadmete IoT-teenusele saadetud sõnumid.

![Sündmused liiguvad IoT-teenusest serverita teenusesse, kus mitu funktsiooni töötleb neid samal ajal](../../../../../translated_images/et/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Kui olete varem andmebaasi päästikuid kasutanud, võite mõelda sellest kui samast asjast: kood käivitub sündmuse, näiteks rea lisamise peale.

![Kui korraga saadetakse palju sündmusi, suurendab serverita teenus võimsust, et töödelda need kõik samal ajal](../../../../../translated_images/et/serverless-scaling.f8c769adf0413fd1.webp)

Teie kood käivitatakse ainult sündmuse toimumisel; muul ajal ei hoita seda töös. Sündmus toimub, teie kood laaditakse ja käivitatakse. Seetõttu on serverita lahendus väga hästi skaleeritav: kui korraga toimub palju sündmusi, saab pilveteenuse pakkuja käivitada teie funktsiooni nii mitu korda, kui vaja, korraga kõigis saadaolevates serverites. Puuduseks on see, et kui teil on vaja sündmuste vahel teavet jagada, peate selle mällu salvestamise asemel talletama kuhugi, näiteks andmebaasi.

Teie kood kirjutatakse funktsioonina, mis saab sündmuse üksikasjad parameetrina. Nende serverita funktsioonide kirjutamiseks saate kasutada mitmesuguseid programmeerimiskeeli.

> 🎓 Serverita arhitektuuri nimetatakse ka funktsioonidena pakutavaks teenuseks (FaaS) sest iga sündmusepäästik rakendatakse koodis funktsioonina.

Vaatamata nimele kasutab serverita lahendus tegelikult servereid. Nimetus tuleneb sellest, et arendajana ei pea te muretsema koodi käitamiseks vajalike serverite pärast; oluline on vaid see, et teie kood käivitatakse sündmusele reageerimiseks. Pilveteenuse pakkuja serverita *käituskeskkond* haldab serverite eraldamist, võrku, salvestusruumi, protsessorit, mälu ja kõike muud, mida teie koodi käitamiseks vaja läheb. Selle mudeli puhul ei maksa te teenuse eest serveri kaupa, sest serverit pole teie jaoks eraldi. Selle asemel maksate koodi käitamise aja ja kasutatud mälumahu eest.

> 💰 Serverita lahendus on üks odavamaid viise koodi pilves käitamiseks. Näiteks lubab üks pilveteenuse pakkuja selle teksti kirjutamise ajal kõigil teie serverita funktsioonidel käivituda kokku 1 000 000 korda kuus, enne kui hakkab tasu küsima; seejärel küsib ta iga 1 000 000 käivitamise eest$0,20 USA dollarit. Kui teie kood ei tööta, ei pea te maksma.

IoT-arendajana sobib serverita mudel suurepäraselt. Saate kirjutada funktsiooni, mis käivitatakse vastusena sõnumitele, mida saadab mis tahes teie pilves majutatud IoT-teenusega ühendatud IoT-seade. Teie kood töötleb kõik saadetud sõnumid, kuid töötab ainult siis, kui seda vaja on.

✅ Vaadake üle kood, mille kirjutasite serverikoodina, mis kuulab MQTT kaudu saabuvaid sõnumeid. Kuidas saaks seda serverita lahenduse abil pilves käitada? Kuidas tuleks teie arvates koodi serverita andmetöötluse toetamiseks muuta?

> 💁 Serverita mudel laieneb lisaks koodi käitamisele ka muudele pilveteenustele. Näiteks on pilves saadaval serverita andmebaasid, mille puhul maksate andmebaasile tehtud päringute, näiteks päringu või lisamise, eest. Tavaliselt sõltub hind päringu töötlemiseks vajalikust tööst. Näiteks maksab ühe rea valimine primaarvõtme alusel vähem kui keerukas toiming, mis ühendab palju tabeleid ja tagastab tuhandeid ridu.

## Serverita rakenduse loomine

Microsofti serverita andmetöötluse teenuse nimi on Azure Functions.

![Azure Functionsi logo](../../../../../translated_images/et/azure-functions-logo.1cfc8e3204c9c44a.webp)

Allolev lühivideo annab ülevaate Azure Functionsist

[![Azure Functionsi tutvustusvideo](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Video vaatamiseks klõpsake ülalolevat pilti

✅ Uurige veidi lähemalt ja lugege Azure Functionsi ülevaadet [Microsoft Azure Functionsi dokumentatsioonist](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functionsi kirjutamiseks alustate Azure Functionsi rakendusega teie valitud keeles. Vaikimisi toetab Azure Functions Pythoni, JavaScripti, TypeScripti, C#, F#, Java ja PowerShelli. Selles õppetunnis saate teada, kuidas kirjutada Azure Functionsi rakendus Pythonis.

> 💁 Azure Functions toetab ka kohandatud töötlejaid, nii et saate funktsioone kirjutada mis tahes keeles, mis toetab HTTP-päringuid, sealhulgas vanemates keeltes, näiteks COBOL-is.

Functionsi rakendused koosnevad ühest või mitmest *päästikust* – funktsioonidest, mis reageerivad sündmustele. Ühes Functionsi rakenduses võib olla mitu päästikut, mis kasutavad sama konfiguratsiooni. Näiteks saate Functionsi rakenduse konfiguratsioonifaili lisada IoT Hubi ühenduse andmed, mida kõik rakenduse funktsioonid saavad kasutada ühenduse loomiseks ja sündmuste kuulamiseks.

### Ülesanne – Azure Functionsi tööriistade installimine

> Selle teksti kirjutamise ajal ei tööta Azure Functionsi kooditööriistad Pythoniga Apple Siliconi arvutites täielikult. Selle asemel peate kasutama Inteli protsessoriga Maci, Windowsi arvutit või Linuxi arvutit.

Azure Functionsi üks suurepäraseid omadusi on võimalus käitada neid kohapeal. Pilves kasutatavat käituskeskkonda saab käitada ka teie arvutis, nii et saate kirjutada IoT-sõnumitele reageerivat koodi ja käitada seda kohapeal. Saate koodi isegi sündmuste töötlemise ajal siluda. Kui olete koodiga rahul, saab selle pilve juurutada.

Azure Functionsi tööriistad on saadaval käsurealiidesena, mille nimi on Azure Functions Core Tools.

1. Installige Azure Functions Core Tools, järgides juhiseid [Azure Functions Core Toolsi dokumentatsioonis](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Installige VS Code'i Azure Functionsi laiendus. See laiendus võimaldab Azure Functionsi rakendusi luua, siluda ja juurutada. Juhised leiate [Azure Functionsi laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) laienduse VS Code'i installimise juhiste jaoks.

Azure Functionsi rakenduse pilve juurutamisel vajab see vähesel määral pilvesalvestusruumi, kuhu talletada näiteks rakenduse- ja logifaile. Kui käitate Functionsi rakendust kohapeal, peate ikkagi pilvesalvestusega ühenduse looma, kuid päris pilvesalvestuse asemel saate kasutada salvestusemulaatorit nimega [Azurite](https://github.com/Azure/Azurite). See töötab kohapeal, kuid toimib nagu pilvesalvestus.

> 🎓 Azure'is kasutab Azure Functions salvestuseks Azure Storage'i kontot. Nendele kontodele saab salvestada faile, bloob-e, tabeliandmeid ja järjekordi. Ühte salvestuskontot saab jagada mitme rakenduse vahel, näiteks Functionsi rakenduse ja veebirakenduse vahel.

1. Azurite on Node.js-i rakendus, seega peate installima Node.js-i. Allalaadimis- ja installimisjuhised leiate [Node.js-i veebisaidilt](https://nodejs.org/). Kui kasutate Maci, saate selle installida ka [Homebrew' abil](https://formulae.brew.sh/formula/node).

1. Installige Azurite järgmise käsuga (`npm` on tööriist, mis installitakse koos Node.js-iga):

    ```sh
    npm install -g azurite
    ```

1. Looge kaust nimega `azurite` Azurite'i jaoks, kuhu andmeid salvestada:

    ```sh
    mkdir azurite
    ```

1. Käivitage Azurite, andes sellele uue kausta:

    ```sh
    azurite --location azurite
    ```

    Azurite'i salvestusemulaator käivitub ja on valmis kohaliku Functionsi käituskeskkonnaga ühenduse loomiseks.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Ülesanne – Azure Functionsi projekti loomine

Azure Functionsi käsurealiidese abil saab luua uue Functionsi rakenduse.

1. Looge Functionsi rakenduse jaoks kaust ja liikuge sinna. Pange sellele nimeks `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Looge sellesse kausta Pythoni virtuaalkeskkond:

    ```sh
    python3 -m venv .venv
    ```

1. Aktiveerige virtuaalkeskkond:

    * Windowsis:
        * Kui kasutate käsuviipa või Windows Terminali käsuviipa, käivitage:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kui kasutate PowerShelli, käivitage:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS-is või Linuxis käivitage:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Need käsud tuleb käivitada samast asukohast, kus käivitasite virtuaalkeskkonna loomise käsu. Te ei pea kunagi liikuma `.venv` kausta; aktiveerimiskäsk ning kõik pakettide installimise või koodi käitamise käsud tuleb alati käivitada kaustast, kus virtuaalkeskkonna lõite.

1. Käivitage järgmine käsk, et luua sellesse kausta Functionsi rakendus:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    See loob praegusesse kausta kolm faili:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Failis `local.settings.json` on Functionsi rakenduse kasutatava salvestuskonto säte. Vaikimisi on see tühi ja tuleb seega määrata. Azurite'i kohaliku salvestusemulaatoriga ühenduse loomiseks määrake väärtuseks järgmine:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Installige vajalikud Pipi paketid requirements-faili abil:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Vajalikud Pipi paketid peavad olema selles failis kirjas, et käituskeskkond saaks Functionsi rakenduse pilve juurutamisel tagada õigete pakettide installimise.

1. Kõige toimimise kontrollimiseks saate käivitada Functionsi käituskeskkonna. Selleks käivitage järgmine käsk:

    ```sh
    func start
    ```

    Näete, kuidas käituskeskkond käivitub ja teatab, et ei leidnud ühtegi tööfunktsiooni (päästikut).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Kui kuvatakse tulemüüri teade, andke juurdepääs, sest `func` rakendus peab saama teie võrgust lugeda ja sinna kirjutada.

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
    > Neid teateid võite eirata, kui Functionsi rakendus käivitub õigesti ja loetleb töötavad funktsioonid. Nagu mainitud [selles Microsoft Docsi küsimuste ja vastuste postituses](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) võib selle eirata.

1. Peatage Functionsi rakendus, vajutades `ctrl+c`.

1. Avage praegune kaust VS Code'is, kas avades VS Code'i ja seejärel selle kausta või käivitades järgmise käsu:

    ```sh
    code .
    ```

    VS Code tuvastab teie Functionsi projekti ja kuvab teate:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Teade](../../../../../translated_images/et/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Veendu, et Pythoni virtuaalkeskkond töötaks VS Code'i terminalis. Vajaduse korral peata see ja käivita uuesti.

## IoT Hubi sündmuse päästiku loomine

Functions-rakendus on serverita koodi kest. IoT Hubi sündmustele reageerimiseks saad sellesse rakendusse lisada IoT Hubi päästiku. See päästik peab looma ühenduse IoT Hubi saadetavate sõnumite vooga ja neile reageerima. Sõnumivoo kättesaamiseks peab päästik looma ühenduse IoT Hubi *Event Hubiga ühilduva lõpp-punktiga*.

IoT Hub põhineb teisel Azure'i teenusel nimega Azure Event Hubs. Event Hubs on teenus, mis võimaldab sõnumeid saata ja vastu võtta; IoT Hub laiendab seda, lisades IoT-seadmete funktsioonid. IoT Hubist sõnumite lugemiseks ühendutakse samamoodi nagu Event Hubsi kasutamisel.

✅ Uuri asja: loe Event Hubsi ülevaadet [Azure Event Hubsi dokumentatsioonist](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Kuidas võrreldakse selle põhifunktsioone IoT Hubiga?

IoT-seadme ühendamiseks IoT Hubiga peab see kasutama salajast võtit, mis tagab, et ühenduda saavad ainult lubatud seadmed. Sama kehtib sõnumite lugemiseks ühenduse loomisel: sinu kood vajab ühendusstringi, mis sisaldab salajast võtit ja IoT Hubi üksikasju.

> 💁 Vaikimisi saadav ühendusstring annab **iothubowner** õigused, mis annavad seda kasutavale koodile IoT Hubis kõik õigused. Ideaalis peaksid ühenduse looma väikseima vajaliku õigustasemega. Seda käsitletakse järgmises õppetunnis.

Kui päästik on ühenduse loonud, käivitatakse funktsiooni sees olev kood iga IoT Hubi saadetud sõnumi puhul, sõltumata sellest, milline seade selle saatis. Sõnum edastatakse päästikule parameetrina.

### Ülesanne – Event Hubiga ühilduva lõpp-punkti ühendusstringi hankimine

1. IoT Hubi Event Hubiga ühilduva lõpp-punkti ühendusstringi hankimiseks käivita VS Code'i terminalis järgmine käsk:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Asenda `<hub_name>` see IoT Hubi nimega, mida kasutasid.

1. Ava VS Code'is `local.settings.json` fail. Lisa jaotisesse `Values` järgmine väärtus:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Asenda `<connection string>` see eelmises etapis saadud väärtusega. Kehtiva JSON-i saamiseks pead lisama eelmise rea järele koma.

### Ülesanne – sündmusepäästiku loomine

Nüüd saad sündmusepäästiku luua.

1. Käivita VS Code'i terminalis järgmine käsk kaustas `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    See loob uue funktsiooni nimega `iot-hub-trigger`. Päästik loob ühenduse IoT Hubi Event Hubiga ühilduva lõpp-punktiga, seega saad kasutada Event Hubi päästikut. Spetsiaalset IoT Hubi päästikut pole.

See loob kausta `soil-moisture-trigger` sisse kausta nimega `iot-hub-trigger` , mis sisaldab seda funktsiooni. Selles kaustas on järgmised failid:

* `__init__.py` – see on päästikut sisaldav Pythoni koodifail; kaustast tehakse Pythoni moodul standardse Pythoni failinimede tava kohaselt.

    See fail sisaldab järgmist koodi:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Päästiku keskmes on `main` funktsioon. Seda funktsiooni kutsutakse välja IoT Hubist saabuvate sündmustega. Sellel funktsioonil on parameeter nimega `event` , mis sisaldab `EventHubEvent`. Iga kord, kui IoT Hubile sõnum saadetakse, kutsutakse see funktsioon välja ja sõnum edastatakse sellele kui `event`, koos atribuutidega, mis vastavad eelmises õppetunnis nähtud annotatsioonidele.

    The core of this function logs the event.

* `function.json` – see sisaldab päästiku konfiguratsiooni. Peamine konfiguratsioon asub jaotises nimega `bindings`. Seoseks nimetatakse ühendust Azure Functionsi ja muude Azure'i teenuste vahel. Sellel funktsioonil on sisendseos Event Hubiga – see loob ühenduse Event Hubiga ja võtab vastu andmeid.

    > 💁 Saad kasutada ka väljundseoseid, et saata funktsiooni väljund teisele teenusele. Näiteks võid lisada andmebaasi väljundseose ja tagastada funktsioonist IoT Hubi sündmuse, mis lisatakse automaatselt andmebaasi.

    ✅ Uuri asja: loe seoste kohta [Azure Functionsi päästikute ja seoste kontseptsioonide dokumentatsioonist](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Jaotis `bindings` sisaldab seose konfiguratsiooni. Olulised väärtused on järgmised:

  * `"type": "eventHubTrigger"` – see määrab, et funktsioon peab kuulama Event Hubi sündmusi
  * `"name": "events"` – see on Event Hubi sündmuste jaoks kasutatav parameetri nimi. See vastab Pythoni koodis oleva `main` funktsiooni parameetri nimele.
  * `"direction": "in"` – see on sisendseos, mille kaudu jõuavad Event Hubi andmed funktsiooni
  * `"connection": ""` – see määrab sätte nime, kust ühendusstringi lugeda. Kohalikul käivitamisel loetakse see säte failist `local.settings.json` .

    > 💁 Ühendusstringi ei saa salvestada faili `function.json` , vaid see tuleb lugeda sätetest. Nii väldid ühendusstringi kogemata avalikustamist.

1. Seoses [Azure Functionsi malli veaga](https://github.com/Azure/azure-functions-templates/issues/1250), on `function.json` välja väärtus vale `cardinality` väljal. Muuda selle välja väärtus väärtusest `many` väärtuseks `one`:

    ```json
    "cardinality": "one",
    ```

1. Muuda väärtust `"connection"` failis `function.json` nii, et see viitaks uuele väärtusele, mille lisasid faili `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Pea meeles – see peab viitama sättele, mitte sisaldama tegelikku ühendusstringi.

1. Ühendusstring sisaldab väärtust `eventHubName` , seega tuleb selle väärtus failis `function.json` tühjendada. Määra selle väärtuseks tühi string:

    ```json
    "eventHubName": "",
    ```

### Ülesanne – sündmusepäästiku käivitamine

1. Veendu, et IoT Hubi sündmuste monitor ei töötaks. Kui see töötab samal ajal Functions-rakendusega, ei saa Functions-rakendus ühendust luua ega sündmusi tarbida.

    > 💁 IoT Hubi lõpp-punktidega võib ühenduda mitu rakendust, kasutades erinevaid *tarbijarühmi*. . Neid käsitletakse ühes hilisemas õppetunnis.

1. Functions-rakenduse käivitamiseks käivita VS Code'i terminalis järgmine käsk

    ```sh
    func start
    ```

    Functions-rakendus käivitub ja leiab üles funktsiooni `iot-hub-trigger` . Seejärel töötleb see kõiki sündmusi, mis on viimase päeva jooksul IoT Hubile saadetud.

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

    Iga funktsiooni väljakutse ümbritseb väljundis `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` plokk, nii et näed, mitu sõnumit iga funktsiooni väljakutse käigus töödeldi.

1. Veendu, et IoT-seade töötaks. Functions-rakenduses näed uusi mulla niiskuse sõnumeid.

1. Peata ja käivita Functions-rakendus uuesti. Näed, et varasemaid sõnumeid uuesti ei töödelda – töödeldakse ainult uusi sõnumeid.

> 💁 VS Code toetab ka Functions-rakenduste silumist. Saad määrata katkestuspunkte, klõpsates koodirea alguse kõrval oleval äärel või asetades kursori koodireale ja valides *Käivita –> Lülita katkestuspunkt sisse/välja*, või vajutades `F9`. Siluri saad käivitada, valides *Käivita –> Alusta silumist*, vajutades `F5`või valides paani *Käivita ja silu* ning seejärel nupu **Alusta silumist** . Nii saad vaadata töödeldavate sündmuste üksikasju.

#### Tõrkeotsing

* Kui näed järgmist tõrget:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Kontrolli, kas Azurite töötab ja kas oled määranud väärtuse `AzureWebJobsStorage` failis `local.settings.json` väärtuseks `UseDevelopmentStorage=true`.

* Kui näed järgmist tõrget:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Kontrolli, kas oled määranud väärtuse `cardinality` failis `function.json` väärtuseks `one`.

* Kui näed järgmist tõrget:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Kontrolli, kas oled määranud väärtuse `eventHubName` failis `function.json` tühjaks stringiks.

## Otseste meetodipäringute saatmine serverita koodist

Seni kuulab sinu Functions-rakendus IoT Hubi sõnumeid Event Hubiga ühilduva lõpp-punkti kaudu. Nüüd tuleb IoT-seadmele käske saata. Selleks kasutatakse IoT Hubiga teistsugust ühendust, mis luuakse *registrihalduri*. kaudu. Registrihaldur on tööriist, mis võimaldab vaadata, millised seadmed on IoT Hubis registreeritud, ning nendega suhelda, saates pilvest seadmesse sõnumeid, otseste meetodite päringuid või värskendades seadme kaksikut. Selle abil saab IoT Hubis ka IoT-seadmeid registreerida, värskendada või kustutada.

Registrihalduriga ühenduse loomiseks vajad ühendusstringi.

### Ülesanne – registrihalduri ühendusstringi hankimine

1. Ühendusstringi hankimiseks käivita järgmine käsk:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Asenda `<hub_name>` see IoT Hubi nimega, mida kasutasid.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Ava VS Code'is `local.settings.json` fail. Lisa jaotisesse `Values` järgmine väärtus:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Asenda `<connection string>` see eelmises etapis saadud väärtusega. Kehtiva JSON-i saamiseks pead lisama eelmise rea järele koma.

### Ülesanne – seadmele otsese meetodipäringu saatmine

1. Registrihalduri SDK on saadaval Pipi paketina. Lisa sõltuvuse lisamiseks sellest paketist järgmine rida faili `requirements.txt` :

    ```sh
    azure-iot-hub
    ```

1. Veendu, et VS Code'i terminalis oleks virtuaalkeskkond aktiveeritud, ja käivita Pipi pakettide installimiseks järgmine käsk:

    ```sh
    pip install -r requirements.txt
    ```

1. Lisa faili `__init__.py` järgmised impordid:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    See impordib mõned süsteemiteegid ning teegid registrihalduriga suhtlemiseks ja otseste meetodipäringute saatmiseks.

1. Eemalda meetodi `main` sees olev kood, kuid jäta meetod ise alles.

1. Lisa meetodisse `main` järgmine kood:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    See kood eraldab sündmuse sisu, mis sisaldab IoT-seadme saadetud JSON-sõnumit.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Lisa selle alla järgmine kood:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    See kood hangib sõnumist mulla niiskuse. Seejärel kontrollib mulla niiskust ja loob olenevalt väärtusest abiklassi otsese meetodipäringu jaoks, mis käivitab meetodi `relay_on` või `relay_off` otsese meetodi. Meetodipäring ei vaja kasulikku koormust, seega saadetakse tühi JSON-dokument.

1. Lisa selle alla järgmine kood:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    See kood laadib väärtuse `REGISTRY_MANAGER_CONNECTION_STRING` failist `local.settings.json` . Selles failis olevad väärtused tehakse kättesaadavaks keskkonnamuutujatena ja neid saab lugeda funktsiooniga `os.environ` , mis tagastab kõigi keskkonnamuutujate sõnastiku.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Lisa selle alla järgmine kood:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    See kood käsib registrihalduril saata otsemeetodi päringu telemeetria saatnud seadmele.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Käivita Functionsi rakendus ja veendu, et sinu IoT-seade saadab andmeid. Näed, kuidas sõnumeid töödeldakse ja otsemeetodi päringuid saadetakse. Liiguta mulla niiskusandurit mullas sisse ja välja, et näha väärtuste muutumist ning relee sisse- ja väljalülitumist

> 💁 Selle koodi leiad kaustast [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Juuruta serverless-kood pilve

Sinu kood töötab nüüd kohalikult, seega tuleb järgmisena juurutada Functionsi rakendus pilve.

### Ülesanne – loo pilveressursid

Sinu Functionsi rakendus tuleb juurutada Azure'is asuvale Functions Appi ressursile, mis paikneb IoT Hubi jaoks loodud ressursirühmas. Samuti tuleb Azure'is luua salvestuskonto, mis asendab emuleeritud kontot, mida kasutad kohalikult.

1. Käivita salvestuskonto loomiseks järgmine käsk:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Asenda `<storage_name>` salvestuskonto nimega. See peab olema üleilmselt kordumatu, sest sellest saab osa salvestuskontole juurdepääsuks kasutatavast URL-ist. Nimes võib kasutada ainult väiketähti ja numbreid, muid märke mitte, ning see võib olla kuni 24 märki pikk. Kasuta näiteks nime `sms` ja lisa lõppu kordumatu tunnus, näiteks mõned suvalised sõnad või oma nimi.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Käivita Function Appi loomiseks järgmine käsk:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Asenda `<location>` asukohaga, mida kasutasid eelmises õppetunnis ressursirühma loomisel.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Ülesanne – laadi üles rakenduse sätted

Functionsi rakenduse arendamisel salvestasid mõned sätted faili `local.settings.json` IoT Hubi ühendusstringide jaoks. Need tuleb kirjutada Azure'is sinu Function Appi rakenduse sätetesse, et sinu kood saaks neid kasutada.

> 🎓 Fail `local.settings.json` on mõeldud ainult kohaliku arenduse sätete jaoks ning seda ei tohiks lisada lähtekoodi versioonihaldusesse, näiteks GitHubi. Pilve juurutamisel kasutatakse rakenduse sätteid. Rakenduse sätted on pilves talletatavad võtme/väärtuse paarid, mida loetakse keskkonnamuutujatest kas sinu koodis või käitusajal, kui kood ühendub IoT Hubiga.

1. Käivita järgmine käsk, et määrata `IOT_HUB_CONNECTION_STRING` säte Functionsi rakenduse rakenduse sätetes:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Asenda `<functions_app_name>` nimega, mida kasutasid oma Functionsi rakenduse jaoks.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Korda ülaltoodud sammu, kuid määra `REGISTRY_MANAGER_CONNECTION_STRING` väärtuseks vastav väärtus failist `local.settings.json` .

Nende käskude käivitamisel kuvatakse ka Function Appi kõigi rakenduse sätete loend. Selle abil saad kontrollida, kas väärtused on õigesti määratud.

> 💁 Näed, et väärtus on juba määratud koodile `AzureWebJobsStorage`. Sinu `local.settings.json` failis oli see määratud väärtusele, mida kasutatakse kohaliku salvestusruumi emulaatoriga. Function Appi loomisel edastasid salvestuskonto parameetrina ja see määratakse selle sätte alla automaatselt.

### Ülesanne – juuruta oma Functionsi rakendus pilve

Nüüd, kui Functionsi rakendus on valmis, saab sinu koodi juurutada.

1. Käivita VS Code'i terminalis järgmine käsk, et avaldada Functionsi rakendus:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Asenda `<functions_app_name>` nimega, mida kasutasid oma Functionsi rakenduse jaoks.

Kood pakitakse kokku ja saadetakse Functionsi rakendusse, kus see juurutatakse ja käivitatakse. Konsoolis kuvatakse palju väljundit, mis lõpeb juurutamise kinnituse ja juurutatud funktsioonide loendiga. Antud juhul sisaldab loend ainult päästikut.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Veendu, et sinu IoT-seade töötab. Muuda niiskustaset mulla niiskust reguleerides või andurit mullas sisse ja välja liigutades. Näed, kuidas relee mulla niiskuse muutudes sisse ja välja lülitub.

---

## 🚀 Väljakutse

Eelmises õppetunnis haldasid relee ajastust, lõpetades MQTT-sõnumite tellimuse ajaks, mil relee oli sisse lülitatud, ja lühikeseks ajaks pärast selle väljalülitamist. Siin ei saa seda meetodit kasutada – IoT Hubi päästiku tellimust ei saa tühistada.

Mõtle, kuidas saaksid seda Functionsi rakenduses teisiti lahendada.

## Loengu lõpu viktoriin

[Loengu lõpu viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Ülevaade ja iseseisev õpe

* Loe serverless-arvutuse kohta lehelt [Serverless Computing Vikipeedias](https://wikipedia.org/wiki/Serverless_computing)
* Loe serverless-tehnoloogia kasutamise kohta Azure'is, sh täiendavaid näiteid, artiklist [Azure'i ajaveebipostitus serverless-lahendustest IoT vajadusteks](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Saa Azure Functionsist rohkem teada [Azure Functions YouTube'i kanalilt](https://www.youtube.com/c/AzureFunctions)

## Kodutöö

[Lisa relee käsitsi juhtimine](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->