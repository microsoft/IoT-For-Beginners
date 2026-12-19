# Preselite logiko aplikacije v oblak

![Pregledna sketchnote ilustracija te lekcije](../../../../../translated_images/sl/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.


Ta lekcija je bila predstavljena v okviru serije [Projekt 2 za začetnike na področju interneta stvari – digitalno kmetijstvo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Upravljajte napravo IoT s kodo brez strežnika](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Uvod

V prejšnji lekciji ste se naučili povezati spremljanje vlažnosti zemlje v rastlini in upravljanje releja s storitvijo IoT v oblaku. Naslednji korak je, da strežniško kodo, ki upravlja časovno krmiljenje releja, premaknete v oblak. V tej lekciji se boste naučili, kako to storiti s funkcijami brez strežnika.

V tej lekciji bomo obravnavali:

* [Kaj pomeni brez strežnika?](#what-is-serverless)
* [Ustvarjanje aplikacije brez strežnika](#create-a-serverless-application)
* [Ustvarjanje sprožilca dogodkov za IoT Hub](#create-an-iot-hub-event-trigger)
* [Pošiljanje zahtev za neposredno metodo iz kode brez strežnika](#send-direct-method-requests-from-serverless-code)
* [Uvajanje kode brez strežnika v oblak](#deploy-your-serverless-code-to-the-cloud)

## Kaj pomeni brez strežnika?

Brezstrežniško računalništvo vključuje ustvarjanje majhnih blokov kode, ki se izvajajo v oblaku kot odziv na različne vrste dogodkov. Ko pride do dogodka, se vaša koda zažene in prejme podatke o dogodku. Ti dogodki lahko izvirajo iz različnih virov, vključno s spletnimi zahtevami, sporočili, dodanimi v čakalno vrsto, spremembami podatkov v zbirki podatkov ali sporočili, ki jih naprave IoT pošljejo storitvi IoT.

![Dogodki, poslani iz storitve IoT v storitev brez strežnika, ki jih hkrati obdeluje več funkcij](../../../../../translated_images/sl/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Če ste že uporabljali sprožilce zbirke podatkov, si lahko to predstavljate kot isto stvar: kodo, ki se sproži ob dogodku, na primer ob vstavitvi vrstice.

![Ko je hkrati poslanih veliko dogodkov, se storitev brez strežnika razširi, da jih vse obdela sočasno](../../../../../translated_images/sl/serverless-scaling.f8c769adf0413fd1.webp)

Vaša koda se zažene samo ob dogodku; sicer ne teče. Zgodi se dogodek, vaša koda se naloži in zažene. Zaradi tega je brezstrežniška arhitektura zelo prilagodljiva: če se hkrati zgodi veliko dogodkov, lahko ponudnik oblaka vašo funkcijo zažene tolikokrat, kot je potrebno, in sicer sočasno na vseh razpoložljivih strežnikih. Slabost tega pristopa je, da morate informacije, ki jih želite deliti med dogodki, shraniti nekje, na primer v zbirki podatkov, namesto da bi jih hranili v pomnilniku.

Koda je zapisana kot funkcija, ki kot parameter prejme podrobnosti o dogodku. Za pisanje teh funkcij brez strežnika lahko uporabite številne programske jezike.

> 🎓 Brezstrežniški pristop se imenuje tudi funkcije kot storitev (FaaS) saj se vsak sprožilec dogodka izvede kot funkcija v kodi.

Kljub imenu brezstrežniško računalništvo dejansko uporablja strežnike. Ime izhaja iz tega, da vas kot razvijalca ne skrbijo strežniki, potrebni za izvajanje vaše kode; pomembno je le, da se koda zažene kot odziv na dogodek. Ponudnik oblaka zagotavlja brezstrežniško *izvajalno okolje* ki upravlja dodeljevanje strežnikov, omrežje, shrambo, CPE, pomnilnik in vse drugo, kar je potrebno za izvajanje vaše kode. Pri tem modelu storitve ne plačujete na strežnik, saj strežnika ni. Namesto tega plačate glede na čas izvajanja kode in količino uporabljenega pomnilnika.

> 💰 Brezstrežniški pristop je eden najcenejših načinov izvajanja kode v oblaku. Ob pisanju tega besedila je na primer pri enem ponudniku oblaka mogoče vse vaše funkcije brez strežnika zagnati skupaj 1.000.000-krat na mesec, preden vam začnejo zaračunavati; nato zaračunajo$0,20 USD za vsakih 1.000.000 izvajanj. Ko se vaša koda ne izvaja, ne plačujete.

Za razvijalce IoT je brezstrežniški model idealen. Napišete lahko funkcijo, ki se pokliče kot odziv na sporočila, poslana iz katere koli naprave IoT, povezane z vašo storitvijo IoT v oblaku. Vaša koda obdela vsa poslana sporočila, vendar teče samo takrat, ko je to potrebno.

✅ Oglejte si kodo, ki ste jo napisali kot strežniško kodo za poslušanje sporočil prek MQTT. Kako bi jo lahko izvajali v oblaku z brezstrežniškim pristopom? Kako bi po vašem mnenju spremenili kodo, da bi podpirala brezstrežniško računalništvo?

> 💁 Brezstrežniški model se poleg izvajanja kode širi tudi na druge storitve v oblaku. V oblaku so na primer na voljo brezstrežniške zbirke podatkov, pri katerih plačate za vsako zahtevo, izvedeno nad zbirko podatkov, na primer poizvedbo ali vstavljanje, običajno pa je cena odvisna od količine dela, potrebnega za obdelavo zahteve. Na primer, en sam izbor vrstice po primarnem ključu bo stal manj kot zapletena operacija, ki združuje veliko tabel in vrne na tisoče vrstic.

## Ustvarjanje aplikacije brez strežnika

Microsoftova storitev za brezstrežniško računalništvo se imenuje Azure Functions.

![Logotip Azure Functions](../../../../../translated_images/sl/azure-functions-logo.1cfc8e3204c9c44a.webp)

Spodnji kratek videoposnetek ponuja pregled storitve Azure Functions

[![Pregledni videoposnetek o Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

✅ Vzemite si trenutek za raziskovanje in preberite pregled storitve Azure Functions v [dokumentaciji za Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Če želite pisati funkcije Azure Functions, najprej ustvarite aplikacijo Azure Functions v izbranem jeziku. Azure Functions že takoj podpira Python, JavaScript, TypeScript, C#, F#, Java in Powershell. V tej lekciji se boste naučili napisati aplikacijo Azure Functions v Pythonu.

> 💁 Azure Functions podpira tudi upravljalnike po meri, zato lahko funkcije pišete v katerem koli jeziku, ki podpira zahteve HTTP, tudi v starejših jezikih, kot je COBOL.

Aplikacije Functions so sestavljene iz enega ali več *sprožilcev* – funkcij, ki se odzivajo na dogodke. V eni aplikaciji Functions imate lahko več sprožilcev, ki uporabljajo skupno konfiguracijo. V konfiguracijski datoteki aplikacije Functions lahko na primer shranite podatke za povezavo z IoT Hubom, vse funkcije v aplikaciji pa jih lahko uporabijo za povezovanje in poslušanje dogodkov.

### Naloga – namestitev orodij Azure Functions

> V času pisanja ta besedila orodja za Azure Functions ne delujejo v celoti v računalnikih Apple Silicon pri projektih Python. Namesto tega boste morali uporabiti računalnik Mac s procesorjem Intel, računalnik Windows ali računalnik Linux.

Odlična lastnost storitve Azure Functions je, da jo lahko izvajate lokalno. V računalniku lahko zaženete isto izvajalno okolje kot v oblaku, zato lahko pišete kodo, ki se odziva na sporočila IoT, in jo izvajate lokalno. Kodo lahko celo razhroščujete med obdelavo dogodkov. Ko boste s kodo zadovoljni, jo lahko uvedete v oblak.

Orodja Azure Functions so na voljo kot CLI, imenovan Azure Functions Core Tools.

1. Namestite osnovna orodja Azure Functions po navodilih v [dokumentaciji za Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Namestite razširitev Azure Functions za VS Code. Ta razširitev omogoča ustvarjanje, razhroščevanje in uvajanje funkcij Azure. Navodila najdete v [dokumentaciji za razširitev Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) za navodila za namestitev te razširitve v VS Code.

Ko aplikacijo Azure Functions uvedete v oblak, mora uporabljati majhno količino shrambe v oblaku za shranjevanje stvari, kot so datoteke aplikacije in dnevniške datoteke. Ko aplikacijo Functions izvajate lokalno, se morate še vedno povezati s shrambo v oblaku, vendar lahko namesto prave shrambe v oblaku uporabite emulator shrambe, imenovan [Azurite](https://github.com/Azure/Azurite). Ta se izvaja lokalno, vendar deluje kot shramba v oblaku.

> 🎓 V Azureju je shramba, ki jo uporablja Azure Functions, račun Azure Storage. V teh računih lahko shranjujete datoteke, blob-e, podatke v tabelah ali podatke v čakalnih vrstah. En račun za shrambo lahko delite med več aplikacijami, na primer med aplikacijo Functions in spletno aplikacijo.

1. Azurite je aplikacija Node.js, zato boste morali namestiti Node.js. Navodila za prenos in namestitev najdete na [spletnem mestu Node.js](https://nodejs.org/). Če uporabljate Mac, ga lahko namestite tudi prek [Homebrew](https://formulae.brew.sh/formula/node).

1. Namestite Azurite z naslednjim ukazom (`npm` je orodje, ki se namesti ob namestitvi Node.js):

    ```sh
    npm install -g azurite
    ```

1. Ustvarite mapo z imenom `azurite` za shranjevanje podatkov, ki jih bo uporabljal Azurite:

    ```sh
    mkdir azurite
    ```

1. Zaženite Azurite in mu posredujte to novo mapo:

    ```sh
    azurite --location azurite
    ```

    Emulator shrambe Azurite se bo zagnal in bo pripravljen na povezavo z lokalnim izvajalnim okoljem Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Naloga – ustvarjanje projekta Azure Functions

CLI za Azure Functions lahko uporabite za ustvarjanje nove aplikacije Functions.

1. Ustvarite mapo za aplikacijo Functions in se pomaknite vanjo. Poimenujte jo `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. V tej mapi ustvarite navidezno okolje Python:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivirajte navidezno okolje:

    * V sistemu Windows:
        * Če uporabljate ukazni poziv ali ukazni poziv v terminalu Windows, zaženite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Če uporabljate PowerShell, zaženite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V sistemu macOS ali Linux zaženite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te ukaze morate zagnati na istem mestu, kjer ste zagnali ukaz za ustvarjanje navideznega okolja. Nikoli se vam ne bo treba pomakniti v mapo `.venv` ; ukaz za aktiviranje ter ukaze za namestitev paketov ali zagon kode vedno zaženite iz mape, v kateri ste ustvarili navidezno okolje.

1. Zaženite naslednji ukaz, da v tej mapi ustvarite aplikacijo Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    S tem boste v trenutni mapi ustvarili tri datoteke:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Datoteka `local.settings.json` vsebuje nastavitev računa za shrambo, ki ga bo uporabljala aplikacija Functions. Privzeta vrednost te nastavitve je prazna, zato jo morate nastaviti. Če se želite povezati z lokalnim emulatorjem shrambe Azurite, nastavite to vrednost tako:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Namestite potrebne pakete Pip z datoteko requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Zahtevani paketi Pip morajo biti navedeni v tej datoteki, da lahko izvajalno okolje ob uvedbi aplikacije Functions v oblak poskrbi za namestitev ustreznih paketov.

1. Če želite preveriti, ali vse deluje pravilno, lahko zaženete izvajalno okolje Functions. To storite z naslednjim ukazom:

    ```sh
    func start
    ```

    Videli boste, da se izvajalno okolje zažene in sporoči, da ni našlo nobene sprožilne funkcije (dogodkov).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Če se prikaže obvestilo požarnega zidu, odobrite dostop, saj `func` mora aplikacija imeti možnost branja in pisanja v vaše omrežje.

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
    > Ta opozorila lahko prezrete, če se aplikacija Functions pravilno zažene in prikaže delujoče funkcije. Kot je omenjeno v [tem vprašanju na forumu Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) ga lahko prezrete.

1. Zaustavite aplikacijo Functions s pritiskom na `ctrl+c`.

1. Odprite trenutno mapo v VS Code tako, da zaženete VS Code in nato odprete to mapo, ali pa zaženite naslednji ukaz:

    ```sh
    code .
    ```

    VS Code bo zaznal vaš projekt Functions in prikazal obvestilo z besedilom:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Obvestilo](../../../../../translated_images/sl/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Prepričajte se, da se v terminalu VS Code izvaja navidezno okolje Python. Po potrebi ga ustavite in znova zaženite.

## Ustvarite sprožilec dogodkov IoT Hub

Aplikacija Functions je ogrodje vaše brezstrežniške kode. Za odzivanje na dogodke IoT Hub lahko v to aplikacijo dodate sprožilec IoT Hub. Ta se mora povezati s tokom sporočil, poslanih v IoT Hub, in se nanje odzivati. Za dostop do tega toka se mora sprožilec povezati s končno točko IoT Hub, *združljivo z Event Hub*.

IoT Hub temelji na drugi storitvi Azure, imenovani Azure Event Hubs. Event Hubs omogoča pošiljanje in prejemanje sporočil, IoT Hub pa jo razširja s funkcijami za naprave IoT. Za branje sporočil iz IoT Hub se povežete enako kot pri uporabi Event Hubs.

✅ Raziščite: Preberite pregled storitve Event Hubs v [dokumentaciji Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Kako se osnovne funkcije primerjajo s storitvijo IoT Hub?

Da se naprava IoT lahko poveže z IoT Hub, mora uporabiti skrivni ključ, ki zagotavlja, da se lahko povežejo samo dovoljene naprave. Enako velja pri povezovanju za branje sporočil: vaša koda bo potrebovala povezovalni niz, ki vsebuje skrivni ključ in podatke o IoT Hub.

> 💁 Privzeti povezovalni niz, ki ga prejmete, ima dovoljenja **iothubowner** kar vsaki kodi, ki ga uporablja, daje vsa dovoljenja za IoT Hub. Najbolje je, da se povežete z najmanjšim potrebnim obsegom dovoljenj. To bo obravnavano v naslednji lekciji.

Ko se sprožilec poveže, se bo koda v funkciji poklicala za vsako sporočilo, poslano v IoT Hub, ne glede na to, katera naprava ga je poslala. Sporočilo bo sprožilcu posredovano kot parameter.

### Naloga – pridobite povezovalni niz končne točke, združljive z Event Hub

1. V terminalu VS Code zaženite naslednji ukaz, da pridobite povezovalni niz končne točke IoT Hub, združljive z Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

1. V VS Code odprite datoteko `local.settings.json` . V razdelek `Values` dodajte naslednjo vrednost:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Zamenjajte `<connection string>` z vrednostjo iz prejšnjega koraka. Za zgornjo vrstico boste morali dodati vejico, da bo JSON veljaven.

### Naloga – ustvarite sprožilec dogodkov

Zdaj lahko ustvarite sprožilec dogodkov.

1. V terminalu VS Code iz mape `soil-moisture-trigger` zaženite naslednji ukaz:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    S tem ustvarite novo funkcijo z imenom `iot-hub-trigger`. Sprožilec se bo povezal s končno točko IoT Hub, združljivo z Event Hub, zato lahko uporabite sprožilec Event Hub. Posebnega sprožilca IoT Hub ni.

S tem boste v mapi `soil-moisture-trigger` ustvarili mapo z imenom `iot-hub-trigger` , ki vsebuje to funkcijo. V njej bodo naslednje datoteke:

* `__init__.py` – to je datoteka s kodo Python, ki vsebuje sprožilec. Uporablja standardno konvencijo poimenovanja datotek Python, s katero mapa postane modul Python.

    Ta datoteka bo vsebovala naslednjo kodo:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Jedro sprožilca je funkcija `main` . Ta funkcija se pokliče z dogodki iz IoT Hub. Ima parameter z imenom `event` , ki vsebuje objekt `EventHubEvent`. Vsakič, ko je sporočilo poslano v IoT Hub, se ta funkcija pokliče in sporočilo posreduje kot `event`, skupaj z lastnostmi, ki so enake opombam iz prejšnje lekcije.

    The core of this function logs the event.

* `function.json` – vsebuje konfiguracijo sprožilca. Glavna konfiguracija je v razdelku `bindings`. Vezava je izraz za povezavo med Azure Functions in drugimi storitvami Azure. Ta funkcija ima vhodno vezavo na Event Hub: poveže se z njim in prejema podatke.

    > 💁 Uporabite lahko tudi izhodne vezave, tako da se izhod funkcije pošlje drugi storitvi. Na primer, lahko dodate izhodno vezavo na zbirko podatkov in iz funkcije vrnete dogodek IoT Hub, ki bo nato samodejno vstavljen v zbirko podatkov.

    ✅ Raziščite: Več o vezavah preberite v [dokumentaciji o konceptih sprožilcev in vezav Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Razdelek `bindings` vsebuje konfiguracijo vezave. Pomembne so naslednje vrednosti:

  * `"type": "eventHubTrigger"` – funkciji pove, da mora poslušati dogodke iz Event Hub
  * `"name": "events"` – to je ime parametra za dogodke Event Hub. Ujema se z imenom parametra v funkciji `main` v kodi Python.
  * `"direction": "in"` – to je vhodna vezava; podatki iz Event Hub prihajajo v funkcijo
  * `"connection": ""` – določa ime nastavitve, iz katere se prebere povezovalni niz. Pri lokalnem izvajanju se ta nastavitev prebere iz datoteke `local.settings.json` .

    > 💁 Povezovalnega niza ni mogoče shraniti v datoteko `function.json` , temveč ga je treba prebrati iz nastavitev. Tako preprečite, da bi ga pomotoma razkrili.

1. Zaradi [napake v predlogi Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)ima `function.json` napačno vrednost v polju `cardinality` . Vrednost tega polja spremenite iz `many` v `one`:

    ```json
    "cardinality": "one",
    ```

1. Posodobite vrednost `"connection"` v datoteki `function.json` tako, da kaže na novo vrednost, ki ste jo dodali v datoteko `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Ne pozabite: to mora kazati na nastavitev in ne sme vsebovati dejanskega povezovalnega niza.

1. Povezovalni niz vsebuje vrednost `eventHubName` , zato je treba vrednost za to v datoteki `function.json` izprazniti. Nastavite jo na prazen niz:

    ```json
    "eventHubName": "",
    ```

### Naloga – zaženite sprožilec dogodkov

1. Prepričajte se, da nadzornik dogodkov IoT Hub ni zagnan. Če se izvaja hkrati z aplikacijo Functions, se ta ne bo mogla povezati in porabljati dogodkov.

    > 💁 Več aplikacij se lahko poveže s končnimi točkami IoT Hub z različnimi *skupinami porabnikov*. Te so obravnavane v poznejši lekciji.

1. Za zagon aplikacije Functions v terminalu VS Code zaženite naslednji ukaz

    ```sh
    func start
    ```

    Aplikacija Functions se bo zagnala in odkrila funkcijo `iot-hub-trigger` . Nato bo obdelala vse dogodke, ki so bili v preteklem dnevu že poslani v IoT Hub.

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

    Vsak klic funkcije bo v izhodu obdan z blokom `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` , tako da boste lahko videli, koliko sporočil je bilo obdelanih pri posameznem klicu funkcije.

1. Prepričajte se, da vaša naprava IoT deluje. V aplikaciji Functions boste videli nova sporočila o vlažnosti tal.

1. Ustavite aplikacijo Functions in jo znova zaženite. Videli boste, da prejšnjih sporočil ne bo znova obdelala, temveč bo obdelala samo nova.

> 💁 VS Code podpira tudi razhroščevanje aplikacij Functions. Prekinitvene točke lahko nastavite tako, da kliknete ob robu na začetku vrstice kode ali postavite kazalec v vrstico kode in izberete *Run -> Toggle breakpoint*, ali pritisnete `F9`. Razhroščevalnik lahko zaženete tako, da izberete *Run -> Start debugging*, pritisnete `F5`ali izberete podokno *Run and debug* in nato gumb **Start debugging** . Tako si lahko ogledate podrobnosti dogodkov, ki se obdelujejo.

#### Odpravljanje težav

* Če se prikaže naslednja napaka:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Preverite, ali se Azurite izvaja in ali ste vrednost `AzureWebJobsStorage` v datoteki `local.settings.json` nastavili na `UseDevelopmentStorage=true`.

* Če se prikaže naslednja napaka:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Preverite, ali ste vrednost `cardinality` v datoteki `function.json` nastavili na `one`.

* Če se prikaže naslednja napaka:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Preverite, ali ste vrednost `eventHubName` v datoteki `function.json` nastavili na prazen niz.

## Pošiljanje zahtev za neposredne metode iz brezstrežniške kode

Doslej je vaša aplikacija Functions poslušala sporočila iz IoT Hub prek končne točke, združljive z Event Hub. Zdaj morate napravi IoT poslati ukaze. To storite z drugo povezavo do IoT Hub prek orodja *Registry Manager*. Registry Manager je orodje, s katerim lahko vidite, katere naprave so registrirane v IoT Hub, in z njimi komunicirate s pošiljanjem sporočil iz oblaka v napravo, zahtev za neposredne metode ali s posodabljanjem dvojčka naprave. Uporabite ga lahko tudi za registracijo, posodabljanje ali brisanje naprav IoT v IoT Hub.

Za povezavo z Registry Manager potrebujete povezovalni niz.

### Naloga – pridobite povezovalni niz za Registry Manager

1. Za pridobitev povezovalnega niza zaženite naslednji ukaz:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. V VS Code odprite datoteko `local.settings.json` . V razdelek `Values` dodajte naslednjo vrednost:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Zamenjajte `<connection string>` z vrednostjo iz prejšnjega koraka. Za zgornjo vrstico boste morali dodati vejico, da bo JSON veljaven.

### Naloga – pošljite napravi zahtevo za neposredno metodo

1. SDK za Registry Manager je na voljo kot paket Pip. V datoteko `requirements.txt` dodajte naslednjo vrstico, da dodate odvisnost od tega paketa:

    ```sh
    azure-iot-hub
    ```

1. Prepričajte se, da je v terminalu VS Code aktivirano navidezno okolje, in za namestitev paketov Pip zaženite naslednji ukaz:

    ```sh
    pip install -r requirements.txt
    ```

1. V datoteko `__init__.py` dodajte naslednje uvoze:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    S tem uvozite nekatere sistemske knjižnice ter knjižnice za delo z Registry Manager in pošiljanje zahtev za neposredne metode.

1. Odstranite kodo iz metode `main` , vendar metodo ohranite.

1. V metodo `main` dodajte naslednjo kodo:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Ta koda izlušči telo dogodka, ki vsebuje sporočilo JSON, poslano iz naprave IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Pod to kodo dodajte naslednje:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Ta koda iz sporočila pridobi vlažnost tal. Nato jo preveri in glede na vrednost ustvari pomožni razred za zahtevo za neposredno metodo `relay_on` ali `relay_off` . Zahteva za metodo ne potrebuje koristnega tovora, zato se pošlje prazen dokument JSON.

1. Pod to kodo dodajte naslednje:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Ta koda naloži `REGISTRY_MANAGER_CONNECTION_STRING` iz datoteke `local.settings.json` . Vrednosti v tej datoteki so na voljo kot spremenljivke okolja, ki jih je mogoče prebrati s funkcijo `os.environ` , ki vrne slovar vseh spremenljivk okolja.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Pod to dodajte naslednjo kodo:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Ta koda upravljalniku registra naroča, naj zahtevo za neposredno metodo pošlje napravi, ki je poslala telemetrijo.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Zaženite aplikacijo Functions in se prepričajte, da vaša naprava IoT pošilja podatke. Videli boste obdelavo sporočil in pošiljanje zahtev za neposredne metode. Premikajte senzor vlažnosti tal v zemljo in iz nje ter opazujte spreminjanje vrednosti in vklapljanje ter izklapljanje releja.

> 💁 To kodo najdete v mapi [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Namestitev kode brez strežnika v oblak

Vaša koda zdaj deluje lokalno, zato je naslednji korak namestitev aplikacije Functions v oblak.

### Naloga – ustvarjanje virov v oblaku

Aplikacijo Functions morate namestiti v vir aplikacije Functions v Azure, ki se nahaja znotraj skupine virov, ustvarjene za vaše središče IoT. Ustvariti boste morali tudi račun za shranjevanje v Azure, ki bo nadomestil emuliranega, ki se izvaja lokalno.

1. Zaženite naslednji ukaz, da ustvarite račun za shranjevanje:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Zamenjajte `<storage_name>` z imenom za svoj račun za shranjevanje. To mora biti enolično po vsem svetu, saj je del URL-ja, ki se uporablja za dostop do računa za shranjevanje. Ime lahko vsebuje samo male črke in številke, brez drugih znakov, omejeno pa je na 24 znakov. Uporabite na primer `sms` in na konec dodajte enolični identifikator, na primer nekaj naključnih besed ali svoje ime.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Zaženite naslednji ukaz, da ustvarite aplikacijo Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju skupine virov v prejšnji lekciji.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Naloga – prenos nastavitev aplikacije

Pri razvoju aplikacije Functions ste nekatere nastavitve shranili v datoteko `local.settings.json` za povezovalne nize do središča IoT. Te nastavitve je treba zapisati med nastavitve aplikacije v aplikaciji Function v Azure, da jih lahko uporablja vaša koda.

> 🎓 Datoteka `local.settings.json` je namenjena samo nastavitvam za lokalni razvoj, zato je ne smete dodati v sistem za nadzor različic izvorne kode, kot je GitHub. Pri namestitvi v oblak se uporabljajo nastavitve aplikacije. Nastavitve aplikacije so pari ključ/vrednost, ki gostujejo v oblaku in se berejo iz spremenljivk okolja, bodisi v vaši kodi bodisi med izvajanjem, ko se koda povezuje s središčem IoT.

1. Zaženite naslednji ukaz, da nastavite nastavitev `IOT_HUB_CONNECTION_STRING` v nastavitvah aplikacije Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Zamenjajte `<functions_app_name>` z imenom, ki ste ga uporabili za aplikacijo Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ponovite zgornji korak, vendar nastavite vrednost možnosti `REGISTRY_MANAGER_CONNECTION_STRING` na ustrezno vrednost iz vaše `local.settings.json` datoteke.

Ko zaženete te ukaze, bodo izpisali tudi seznam vseh nastavitev aplikacije za aplikacijo Function. S tem lahko preverite, ali so vrednosti pravilno nastavljene.

> 💁 Videli boste, da je vrednost za `AzureWebJobsStorage`že nastavljena. V vaši `local.settings.json` datoteki je bila ta nastavljena tako, da uporablja lokalni emulator shrambe. Pri ustvarjanju aplikacije Functions ste kot parameter podali račun za shranjevanje, ta vrednost pa se samodejno nastavi v tej nastavitvi.

### Naloga – namestitev aplikacije Functions v oblak

Zdaj, ko je aplikacija Functions pripravljena, lahko namestite svojo kodo.

1. Zaženite naslednji ukaz v terminalu VS Code, da objavite aplikacijo Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Zamenjajte `<functions_app_name>` z imenom, ki ste ga uporabili za aplikacijo Functions.

Koda bo zapakirana in poslana v aplikacijo Functions, kjer bo nameščena in zagnana. V konzoli bo prikazan obsežen izpis, ki se bo končal s potrditvijo namestitve in seznamom nameščenih funkcij. V tem primeru bo seznam vseboval samo sprožilec.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Prepričajte se, da vaša naprava IoT deluje. Spreminjajte vlažnost tako, da prilagajate vlažnost tal ali premikate senzor v zemljo in iz nje. Ko se vlažnost tal spreminja, boste videli vklapljanje in izklapljanje releja.

---

## 🚀 Izziv

V prejšnji lekciji ste časovno krmilili rele tako, da ste se odjavili od sporočil MQTT, ko je bil rele vklopljen, in še nekaj časa po njegovem izklopu. Te metode tukaj ne morete uporabiti – sprožilca središča IoT se ne morete odjaviti.

Razmislite o različnih načinih, kako bi to lahko uredili v aplikaciji Functions.

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Pregled in samostojno učenje

* Več o računalništvu brez strežnika preberite na strani [Računalništvo brez strežnika na Wikipediji](https://wikipedia.org/wiki/Serverless_computing)
* Preberite več o uporabi storitev brez strežnika v Azure, vključno z dodatnimi primeri, v objavi na blogu [Uporabite storitve brez strežnika za svoje potrebe IoT](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Več o Azure Functions izveste na kanalu [Azure Functions na YouTubu](https://www.youtube.com/c/AzureFunctions)

## Naloga

[Dodajte ročno krmiljenje releja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->