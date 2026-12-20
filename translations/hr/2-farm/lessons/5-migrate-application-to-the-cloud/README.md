# Migrirajte logiku aplikacije u oblak

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.


Ova je lekcija održana u sklopu serije [IoT za početnike, projekt 2 – digitalna poljoprivreda](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) na [Microsoft Reactoru](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Upravljajte IoT uređajem pomoću koda bez poslužitelja](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Uvod

U prethodnoj ste lekciji naučili kako povezati nadzor vlažnosti tla u vašoj biljci i upravljanje relejem s IoT uslugom u oblaku. Sljedeći je korak premjestiti poslužiteljski kod koji upravlja vremenom uključivanja releja u oblak. U ovoj ćete lekciji naučiti kako to učiniti pomoću funkcija bez poslužitelja.

U ovoj ćemo lekciji obraditi:

* [Što znači „bez poslužitelja”?](#what-is-serverless)
* [Izradite aplikaciju bez poslužitelja](#create-a-serverless-application)
* [Izradite okidač događaja za IoT Hub](#create-an-iot-hub-event-trigger)
* [Šaljite zahtjeve izravnih metoda iz koda bez poslužitelja](#send-direct-method-requests-from-serverless-code)
* [Implementirajte kod bez poslužitelja u oblak](#deploy-your-serverless-code-to-the-cloud)

## Što znači „bez poslužitelja”?

Računalstvo bez poslužitelja podrazumijeva izradu malih blokova koda koji se pokreću u oblaku kao odgovor na različite vrste događaja. Kada se događaj dogodi, pokreće se vaš kod kojem se prosljeđuju podaci o događaju. Ti događaji mogu potjecati iz mnogih izvora, uključujući web-zahtjeve, poruke stavljene u red čekanja, promjene podataka u bazi podataka ili poruke koje IoT uređaji šalju IoT usluzi.

![Događaji koji se šalju iz IoT usluge u uslugu bez poslužitelja, a više funkcija obrađuje ih istodobno](../../../../../translated_images/hr/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ako ste prije upotrebljavali okidače baze podataka, možete to zamisliti kao istu stvar: događaj, primjerice umetanje retka, pokreće kod.

![Kada se istodobno pošalje mnogo događaja, usluga bez poslužitelja povećava kapacitet kako bi ih sve istodobno obradila](../../../../../translated_images/hr/serverless-scaling.f8c769adf0413fd1.webp)

Vaš se kod pokreće samo kada se dogodi događaj; u drugim trenucima ništa ga ne održava aktivnim. Događaj se dogodi, vaš se kod učita i pokrene. Zbog toga se računalstvo bez poslužitelja može vrlo lako skalirati: ako se istodobno dogodi mnogo događaja, davatelj usluge u oblaku može pokrenuti vašu funkciju onoliko puta koliko je potrebno, istodobno i na bilo kojem od dostupnih poslužitelja. Nedostatak je to što, ako trebate dijeliti informacije između događaja, morate ih spremiti na neko mjesto, primjerice u bazu podataka, umjesto da ih pohranjujete u memoriji.

Kod pišete kao funkciju koja kao parametar prima pojedinosti o događaju. Za pisanje tih funkcija bez poslužitelja možete upotrijebiti velik izbor programskih jezika.

> 🎓 Računalstvo bez poslužitelja naziva se i funkcijama kao uslugom (FaaS) jer se svaki okidač događaja implementira kao funkcija u kodu.

Unatoč nazivu, računalstvo bez poslužitelja zapravo koristi poslužitelje. Naziv se temelji na tome što vas kao razvojnog inženjera ne zanimaju poslužitelji potrebni za pokretanje koda; važno vam je samo da se kod pokrene kao odgovor na događaj. Davatelj usluge u oblaku osigurava *izvedbeno okruženje* koje upravlja dodjeljivanjem poslužitelja, umrežavanjem, pohranom, procesorom, memorijom i svim ostalim što je potrebno za pokretanje vašeg koda. Ovaj model znači da uslugu ne možete plaćati po poslužitelju jer poslužitelj ne postoji kao zasebna jedinica. Umjesto toga plaćate vrijeme izvođenja koda i količinu upotrijebljene memorije.

> 💰 Računalstvo bez poslužitelja jedan je od najjeftinijih načina pokretanja koda u oblaku. Primjerice, u trenutku pisanja ovog teksta jedan davatelj usluge u oblaku omogućuje da se sve vaše funkcije bez poslužitelja ukupno izvrše 1 000 000 puta mjesečno prije nego što počne naplaćivati, a nakon toga naplaćuje$0.20 USD za svakih 1 000 000 izvršavanja. Kada se vaš kod ne izvodi, ne plaćate.

Model bez poslužitelja idealan je za IoT razvojne inženjere. Možete napisati funkciju koja se poziva kao odgovor na poruke poslane s bilo kojeg IoT uređaja povezanog s vašom IoT uslugom u oblaku. Vaš će kod obraditi sve poslane poruke, ali će se izvoditi samo kada je to potrebno.

✅ Prisjetite se koda koji ste napisali kao poslužiteljski kod za slušanje poruka putem MQTT-a. Kako bi se taj kod mogao izvoditi u oblaku bez poslužitelja? Što mislite, kako bi se kod mogao izmijeniti da podržava računalstvo bez poslužitelja?

> 💁 Model bez poslužitelja primjenjuje se i na druge usluge u oblaku, a ne samo na pokretanje koda. Primjerice, u oblaku su dostupne baze podataka bez poslužitelja s modelom naplate prema kojem plaćate svaki zahtjev upućen bazi podataka, kao što je upit ili umetanje, obično na temelju količine rada potrebne za obradu zahtjeva. Primjerice, jedan odabir retka prema primarnom ključu stajat će manje od složene operacije koja spaja više tablica i vraća tisuće redaka.

## Izradite aplikaciju bez poslužitelja

Microsoftova usluga za računalstvo bez poslužitelja zove se Azure Functions.

![Logotip servisa Azure Functions](../../../../../translated_images/hr/azure-functions-logo.1cfc8e3204c9c44a.webp)

U kratkom videozapisu u nastavku nalazi se pregled servisa Azure Functions

[![Videozapis s pregledom servisa Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kliknite sliku iznad da biste pogledali videozapis

✅ Odvojite trenutak za istraživanje i pročitajte pregled servisa Azure Functions u [dokumentaciji za Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Da biste pisali funkcije Azure Functions, najprije izradite aplikaciju Azure Functions na jeziku po svom izboru. Azure Functions odmah po instalaciji podržava Python, JavaScript, TypeScript, C#, F#, Java i Powershell. U ovoj ćete lekciji naučiti kako napisati aplikaciju Azure Functions u Pythonu.

> 💁 Azure Functions podržava i prilagođene rukovatelje, pa funkcije možete pisati na bilo kojem jeziku koji podržava HTTP zahtjeve, uključujući starije jezike kao što je COBOL.

Aplikacije Functions sastoje se od jednog ili više *okidača* – funkcija koje reagiraju na događaje. U jednoj aplikaciji Functions možete imati više okidača koji dijele zajedničku konfiguraciju. Primjerice, u konfiguracijskoj datoteci aplikacije Functions možete navesti podatke za povezivanje s IoT Hubom, a sve funkcije u aplikaciji mogu ih upotrebljavati za povezivanje i slušanje događaja.

### Zadatak – instalirajte alate za Azure Functions

> U trenutku pisanja ovog teksta alati za kodiranje Azure Functions ne rade u potpunosti na računalima Apple Silicon za projekte u Pythonu. Umjesto toga trebat ćete upotrijebiti Mac s Intelovim procesorom, računalo sa sustavom Windows ili računalo sa sustavom Linux.

Jedna je od izvrsnih značajki servisa Azure Functions to što ih možete pokretati lokalno. Isto izvedbeno okruženje koje se upotrebljava u oblaku može se pokrenuti na vašem računalu, pa možete pisati kod koji reagira na IoT poruke i pokretati ga lokalno. Možete čak i otklanjati pogreške u kodu dok obrađuje događaje. Kada budete zadovoljni kodom, možete ga implementirati u oblak.

Alati za Azure Functions dostupni su kao CLI poznat pod nazivom Azure Functions Core Tools.

1. Instalirajte osnovne alate Azure Functions slijedeći upute u [dokumentaciji za Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Instalirajte proširenje Azure Functions za VS Code. To proširenje omogućuje stvaranje, otklanjanje pogrešaka i implementaciju funkcija Azure Functions. Pogledajte [dokumentaciju za proširenje Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) za upute o instalaciji tog proširenja u VS Code.

Kada aplikaciju Azure Functions implementirate u oblak, potrebno je upotrijebiti malu količinu pohrane u oblaku za pohranu datoteka aplikacije, zapisnika i sličnog. Kada aplikaciju Functions pokrećete lokalno, i dalje se morate povezati s pohranom u oblaku, no umjesto stvarne pohrane u oblaku možete upotrijebiti emulator pohrane pod nazivom [Azurite](https://github.com/Azure/Azurite). Pokreće se lokalno, ali se ponaša poput pohrane u oblaku.

> 🎓 U Azureu Azure Functions upotrebljava pohranu u sklopu računa za pohranu Azure Storage. Ti računi mogu pohranjivati datoteke, blobove, podatke u tablicama ili podatke u redovima čekanja. Jedan račun za pohranu možete dijeliti između više aplikacija, primjerice aplikacije Functions i web-aplikacije.

1. Azurite je aplikacija Node.js, stoga ćete morati instalirati Node.js. Upute za preuzimanje i instalaciju možete pronaći na [web-mjestu Node.js](https://nodejs.org/). Ako upotrebljavate Mac, možete ga instalirati i putem [Homebrew](https://formulae.brew.sh/formula/node).

1. Instalirajte Azurite sljedećom naredbom (`npm` je alat koji se instalira uz Node.js):

    ```sh
    npm install -g azurite
    ```

1. Izradite mapu pod nazivom `azurite` koju će Azurite upotrijebiti za pohranu podataka:

    ```sh
    mkdir azurite
    ```

1. Pokrenite Azurite i proslijedite mu tu novu mapu:

    ```sh
    azurite --location azurite
    ```

    Pokrenut će se emulator pohrane Azurite i bit će spreman za povezivanje s lokalnim izvedbenim okruženjem Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Zadatak – izradite projekt Azure Functions

CLI za Azure Functions možete upotrijebiti za izradu nove aplikacije Functions.

1. Izradite mapu za aplikaciju Functions i otvorite je. Nazovite je `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. U toj mapi izradite virtualno okruženje za Python:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivirajte virtualno okruženje:

    * U sustavu Windows:
        * Ako upotrebljavate naredbeni redak ili naredbeni redak u sklopu Windows Terminala, pokrenite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ako upotrebljavate PowerShell, pokrenite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * U sustavu macOS ili Linux pokrenite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te naredbe pokrenite s istog mjesta s kojeg ste pokrenuli naredbu za izradu virtualnog okruženja. Nikada nećete morati prijeći u mapu `.venv` ; uvijek pokrenite naredbu za aktivaciju i sve naredbe za instaliranje paketa ili pokretanje koda iz mape u kojoj ste izradili virtualno okruženje.

1. Pokrenite sljedeću naredbu da biste u ovoj mapi izradili aplikaciju Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Time će se u trenutačnoj mapi izraditi tri datoteke:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Datoteka `local.settings.json` sadrži postavku računa za pohranu koji će upotrebljavati aplikacija Functions. Ta je postavka prema zadanim postavkama prazna, pa je morate postaviti. Da biste se povezali s lokalnim emulatorom pohrane Azurite, postavite tu vrijednost na sljedeće:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Instalirajte potrebne pakete Pip pomoću datoteke requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Potrebni paketi Pip moraju biti navedeni u toj datoteci kako bi izvedbeno okruženje prilikom implementacije aplikacije Functions u oblak moglo instalirati odgovarajuće pakete.

1. Da biste provjerili radi li sve ispravno, možete pokrenuti izvedbeno okruženje Functions. Pokrenite sljedeću naredbu:

    ```sh
    func start
    ```

    Vidjet ćete kako se izvedbeno okruženje pokreće i javlja da nije pronašlo nijednu funkciju posla (okidače).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ako se pojavi obavijest vatrozida, dopustite pristup jer `func` aplikacija mora moći čitati podatke s vaše mreže i zapisivati ih na nju.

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
    > Možete zanemariti te poruke ako se aplikacija Functions ispravno pokrene i prikaže popis aktivnih funkcija. Kao što je navedeno u [ovom pitanju na Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) poruku možete zanemariti.

1. Zaustavite aplikaciju Functions pritiskom na `ctrl+c`.

1. Otvorite trenutačnu mapu u VS Codeu: otvorite VS Code pa tu mapu ili pokrenite sljedeće:

    ```sh
    code .
    ```

    VS Code prepoznat će vaš projekt Functions i prikazati obavijest s tekstom:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Obavijest](../../../../../translated_images/hr/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Provjerite je li virtualno okruženje Pythona pokrenuto u terminalu VS Codea. Po potrebi ga zaustavite i ponovno pokrenite.

## Izradite okidač događaja za IoT Hub

Aplikacija Functions ljuska je vašeg koda bez poslužitelja. Da biste reagirali na događaje IoT Huba, toj aplikaciji možete dodati okidač za IoT Hub. Taj se okidač mora povezati sa strujom poruka koje se šalju u IoT Hub i reagirati na njih. Da bi dobio tu struju poruka, okidač se mora povezati s *krajnjom točkom kompatibilnom s Event Hubom*.

IoT Hub temelji se na drugoj usluzi Azure koja se zove Azure Event Hubs. Event Hubs je usluga koja omogućuje slanje i primanje poruka, a IoT Hub proširuje tu uslugu i dodaje značajke za IoT uređaje. Način povezivanja radi čitanja poruka iz IoT Huba jednak je načinu na koji biste se povezali da upotrebljavate Event Hubs.

✅ Istražite: pročitajte pregled usluge Event Hubs u dokumentaciji za [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Kako se osnovne značajke razlikuju od IoT Huba?

Da bi se IoT uređaj povezao s IoT Hubom, mora upotrijebiti tajni ključ koji osigurava da se mogu povezati samo dopušteni uređaji. Isto vrijedi i za povezivanje radi čitanja poruka: vašem će kodu trebati niz za povezivanje koji sadrži tajni ključ i pojedinosti o IoT Hubu.

> 💁 Zadani niz za povezivanje koji dobijete ima dozvole **iothubowner** , koje svakom kodu koji ga upotrebljava daju potpune dozvole za IoT Hub. Idealno bi bilo povezivati se uz najnižu potrebnu razinu dozvola. To će biti obrađeno u sljedećoj lekciji.

Nakon povezivanja okidača, kod unutar funkcije pozivat će se za svaku poruku poslanu u IoT Hub, neovisno o tome koji ju je uređaj poslao. Poruka će se okidaču proslijediti kao parametar.

### Zadatak – dohvati niz za povezivanje s krajnjom točkom kompatibilnom s Event Hubom

1. U terminalu VS Codea pokrenite sljedeću naredbu da biste dohvatili niz za povezivanje s krajnjom točkom IoT Huba kompatibilnom s Event Hubom:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj IoT Hub.

1. U VS Codeu otvorite `local.settings.json` datoteku. Dodajte sljedeću dodatnu vrijednost u odjeljak `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Zamijenite `<connection string>` vrijednošću iz prethodnog koraka. Morat ćete dodati zarez nakon prethodnog retka da bi ovo bio valjan JSON.

### Zadatak – izradite okidač događaja

Sada ste spremni izraditi okidač događaja.

1. U terminalu VS Codea pokrenite sljedeću naredbu iz mape `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Time se stvara nova funkcija pod nazivom `iot-hub-trigger`. Okidač će se povezati s krajnjom točkom IoT Huba kompatibilnom s Event Hubom, pa možete upotrijebiti okidač za Event Hub. Ne postoji poseban okidač za IoT Hub.

Time će se stvoriti mapa unutar mape `soil-moisture-trigger` pod nazivom `iot-hub-trigger` koja sadrži tu funkciju. Ta će mapa sadržavati sljedeće datoteke:

* `__init__.py` - ovo je datoteka koda Pythona koja sadrži okidač i upotrebljava standardnu konvenciju imenovanja datoteka Pythona kako bi se ova mapa pretvorila u modul Pythona.

    Ova će datoteka sadržavati sljedeći kod:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Jezgra okidača je funkcija `main` . Upravo se ta funkcija poziva s događajima iz IoT Huba. Ta funkcija ima parametar pod nazivom `event` koji sadrži `EventHubEvent`. Svaki put kad se poruka pošalje u IoT Hub, poziva se ta funkcija i ta se poruka prosljeđuje kao `event`, zajedno sa svojstvima koja odgovaraju napomenama koje ste vidjeli u prethodnoj lekciji.

    The core of this function logs the event.

* `function.json` - ovo sadrži konfiguraciju okidača. Glavna konfiguracija nalazi se u odjeljku pod nazivom `bindings`. Povezivanje (binding) je naziv za vezu između servisa Azure Functions i drugih usluga Azure. Ova funkcija ima ulazno povezivanje s event hubom – povezuje se s event hubom i prima podatke.

    > 💁 Možete imati i izlazna povezivanja, tako da se izlaz funkcije šalje drugoj usluzi. Primjerice, možete dodati izlazno povezivanje s bazom podataka i vratiti događaj IoT Huba iz funkcije, a on će se automatski umetnuti u bazu podataka.

    ✅ Istražite: pročitajte o povezivanjima u dokumentaciji [Koncepti okidača i povezivanja za Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Odjeljak `bindings` sadrži konfiguraciju povezivanja. Važne su sljedeće vrijednosti:

  * `"type": "eventHubTrigger"` - ovo funkciji govori da mora slušati događaje iz Event Huba
  * `"name": "events"` - ovo je naziv parametra koji treba upotrijebiti za događaje iz Event Huba. Odgovara nazivu parametra u funkciji `main` u kodu Pythona.
  * `"direction": "in"` - ovo je ulazno povezivanje; podaci iz event huba ulaze u funkciju
  * `"connection": ""` - ovim se definira naziv postavke iz koje treba pročitati niz za povezivanje. Pri lokalnom pokretanju ta će se postavka čitati iz datoteke `local.settings.json` .

    > 💁 Niz za povezivanje ne može se pohraniti u datoteku `function.json` ; mora se pročitati iz postavki. Time se sprječava slučajno otkrivanje niza za povezivanje.

1. Zbog [pogreške u predlošku Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), datoteka `function.json` ima pogrešnu vrijednost polja `cardinality` . Promijenite vrijednost tog polja iz `many` u `one`:

    ```json
    "cardinality": "one",
    ```

1. Ažurirajte vrijednost polja `"connection"` u datoteci `function.json` tako da upućuje na novu vrijednost koju ste dodali u datoteku `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Imajte na umu – ovo treba upućivati na postavku, a ne sadržavati stvarni niz za povezivanje.

1. Niz za povezivanje sadrži vrijednost `eventHubName` , pa vrijednost za to polje u datoteci `function.json` treba izbrisati. Postavite je na prazan niz:

    ```json
    "eventHubName": "",
    ```

### Zadatak – pokrenite okidač događaja

1. Provjerite da monitor događaja IoT Huba nije pokrenut. Ako se istodobno pokreće s aplikacijom Functions, aplikacija Functions neće se moći povezati ni preuzimati događaje.

    > 💁 Više aplikacija može se povezati s krajnjim točkama IoT Huba pomoću različitih *grupa potrošača*. O njima će biti riječi u kasnijoj lekciji.

1. Da biste pokrenuli aplikaciju Functions, pokrenite sljedeću naredbu u terminalu VS Codea

    ```sh
    func start
    ```

    Aplikacija Functions pokrenut će se i pronaći funkciju `iot-hub-trigger` . Zatim će obraditi sve događaje koji su poslani u IoT Hub tijekom prethodnog dana.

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

    Svaki poziv funkcije bit će omeđen blokom `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` u izlazu, pa ćete moći vidjeti koliko je poruka obrađeno u svakom pozivu funkcije.

1. Provjerite je li vaš IoT uređaj pokrenut. Vidjet ćete da se u aplikaciji Functions pojavljuju nove poruke o vlažnosti tla.

1. Zaustavite i ponovno pokrenite aplikaciju Functions. Vidjet ćete da više neće ponovno obrađivati prethodne poruke, već samo nove.

> 💁 VS Code podržava i otklanjanje pogrešaka u aplikacijama Functions. Točke prekida možete postaviti klikom na rub uz početak svakog retka koda ili postavljanjem pokazivača na redak koda i odabirom mogućnosti *Pokretanje –> Uključi/isključi točku prekida*, ili pritiskom na `F9`. Program za ispravljanje pogrešaka možete pokrenuti odabirom mogućnosti *Pokretanje –> Pokreni ispravljanje pogrešaka*, pritiskom na `F5`ili odabirom okna *Pokretanje i ispravljanje pogrešaka* i odabirom gumba **Pokreni ispravljanje pogrešaka** . Tako možete vidjeti pojedinosti o događajima koji se obrađuju.

#### Otklanjanje poteškoća

* Ako dobijete sljedeću pogrešku:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Provjerite je li Azurite pokrenut i jeste li postavili vrijednost `AzureWebJobsStorage` u datoteci `local.settings.json` na `UseDevelopmentStorage=true`.

* Ako dobijete sljedeću pogrešku:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Provjerite jeste li postavili vrijednost `cardinality` u datoteci `function.json` na `one`.

* Ako dobijete sljedeću pogrešku:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Provjerite jeste li postavili vrijednost `eventHubName` u datoteci `function.json` na prazan niz.

## Šaljite zahtjeve za izravne metode iz koda bez poslužitelja

Dosad je vaša aplikacija Functions slušala poruke iz IoT Huba putem krajnje točke kompatibilne s Event Hubom. Sada trebate slati naredbe IoT uređaju. To se radi putem druge veze s IoT Hubom, koristeći *Upravitelj registra*. Upravitelj registra alat je koji omogućuje pregled uređaja registriranih u IoT Hubu te komunikaciju s tim uređajima slanjem poruka iz oblaka na uređaj, zahtjeva za izravne metode ili ažuriranjem blizanca uređaja. Možete ga upotrijebiti i za registraciju, ažuriranje ili brisanje IoT uređaja iz IoT Huba.

Da biste se povezali s Upraviteljem registra, potreban vam je niz za povezivanje.

### Zadatak – dohvatite niz za povezivanje s Upraviteljem registra

1. Da biste dohvatili niz za povezivanje, pokrenite sljedeću naredbu:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. U VS Codeu otvorite `local.settings.json` datoteku. Dodajte sljedeću dodatnu vrijednost u odjeljak `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Zamijenite `<connection string>` vrijednošću iz prethodnog koraka. Morat ćete dodati zarez nakon prethodnog retka da bi ovo bio valjan JSON.

### Zadatak – pošaljite zahtjev za izravnu metodu uređaju

1. SDK za Upravitelj registra dostupan je putem paketa Pip. Dodajte sljedeći redak u datoteku `requirements.txt` da biste dodali ovisnost o tom paketu:

    ```sh
    azure-iot-hub
    ```

1. Provjerite je li virtualno okruženje aktivirano u terminalu VS Codea pa pokrenite sljedeću naredbu da biste instalirali pakete Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Dodajte sljedeće naredbe za uvoz u datoteku `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Time se uvoze neke sistemske biblioteke, kao i biblioteke za interakciju s Upraviteljem registra i slanje zahtjeva za izravne metode.

1. Uklonite kod iz metode `main` , ali zadržite samu metodu.

1. U metodi `main` dodajte sljedeći kod:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Ovaj kod izdvaja tijelo događaja koje sadrži JSON poruku koju je poslao IoT uređaj.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Ispod toga dodajte sljedeći kod:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Ovaj kod dohvaća vlažnost tla iz poruke. Zatim provjerava vlažnost tla i, ovisno o vrijednosti, stvara pomoćnu klasu za zahtjev za izravnu metodu za `relay_on` ili `relay_off` izravnu metodu. Zahtjev metode ne treba sadržavati podatkovni sadržaj, pa se šalje prazan JSON dokument.

1. Ispod toga dodajte sljedeći kod:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Ovaj kod učitava `REGISTRY_MANAGER_CONNECTION_STRING` iz datoteke `local.settings.json` . Vrijednosti u toj datoteci dostupne su kao varijable okruženja, a mogu se čitati pomoću funkcije `os.environ` , koja vraća rječnik svih varijabli okruženja.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Ispod toga dodajte sljedeći kod:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Ovaj kod govori upravitelju registra da pošalje zahtjev za izravnu metodu uređaju koji je poslao telemetriju.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Pokrenite aplikaciju Functions i provjerite šalje li vaš IoT uređaj podatke. Vidjet ćete kako se poruke obrađuju i šalju zahtjevi za izravnu metodu. Pomičite senzor vlažnosti tla u tlo i izvan njega da biste vidjeli kako se vrijednosti mijenjaju, a relej uključuje i isključuje.

> 💁 Ovaj kod možete pronaći u mapi [koda/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Implementacija koda bez poslužitelja u oblaku

Vaš kod sada radi lokalno, pa je sljedeći korak implementacija aplikacije Functions u oblaku.

### Zadatak – stvaranje resursa u oblaku

Aplikaciju Functions potrebno je implementirati u resurs Functions App u Azureu, unutar grupe resursa koju ste stvorili za svoj IoT Hub. Trebat ćete stvoriti i račun za pohranu u Azureu koji će zamijeniti emulirani račun koji se izvodi lokalno.

1. Pokrenite sljedeću naredbu da biste stvorili račun za pohranu:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Zamijenite `<storage_name>` nazivom svojeg računa za pohranu. Naziv mora biti globalno jedinstven jer je dio URL-a koji se upotrebljava za pristup računu za pohranu. Za taj naziv možete upotrijebiti samo mala slova i brojeve, bez drugih znakova, a ograničen je na 24 znaka. Upotrijebite nešto poput `sms` i na kraju dodajte jedinstveni identifikator, primjerice nekoliko nasumičnih riječi ili svoje ime.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Pokrenite sljedeću naredbu da biste stvorili aplikaciju Function:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili pri stvaranju grupe resursa u prethodnoj lekciji.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Zadatak – prijenos postavki aplikacije

Tijekom razvoja aplikacije Functions pohranili ste neke postavke u datoteku `local.settings.json` za nizove za povezivanje s vašim IoT Hubom. Te postavke treba zapisati u postavke aplikacije u aplikaciji Functions u Azureu kako bi ih vaš kod mogao upotrebljavati.

> 🎓 Datoteka `local.settings.json` služi samo za postavke lokalnog razvoja i ne bi je trebalo predavati u sustav za upravljanje izvornim kodom, kao što je GitHub. Pri implementaciji u oblak upotrebljavaju se postavke aplikacije. Postavke aplikacije su parovi ključ/– vrijednost koji se nalaze u oblaku i čitaju iz varijabli okruženja, bilo u vašem kodu bilo u izvoznom okruženju prilikom povezivanja koda s IoT Hubom.

1. Pokrenite sljedeću naredbu da biste postavili `IOT_HUB_CONNECTION_STRING` postavku u postavkama aplikacije Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Zamijenite `<functions_app_name>` nazivom koji ste upotrijebili za svoju aplikaciju Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ponovite prethodni korak, ali postavite vrijednost od `REGISTRY_MANAGER_CONNECTION_STRING` na odgovarajuću vrijednost iz datoteke `local.settings.json` .

Kada pokrenete ove naredbe, prikazat će se i popis svih postavki aplikacije za aplikaciju Functions. Taj popis možete upotrijebiti da biste provjerili jesu li vrijednosti ispravno postavljene.

> 💁 Vidjet ćete da je vrijednost već postavljena za `AzureWebJobsStorage`. U datoteci `local.settings.json` bila je postavljena vrijednost za upotrebu lokalnog emulatora pohrane. Prilikom stvaranja aplikacije Functions proslijedili ste račun za pohranu kao parametar, a ta se vrijednost automatski postavlja u ovoj postavci.

### Zadatak – implementacija aplikacije Functions u oblaku

Sada kada je aplikacija Functions spremna, možete implementirati svoj kod.

1. Pokrenite sljedeću naredbu u terminalu VS Codea da biste objavili aplikaciju Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Zamijenite `<functions_app_name>` nazivom koji ste upotrijebili za svoju aplikaciju Functions App.

Kod će se zapakirati i poslati u aplikaciju Functions App, gdje će biti implementiran i pokrenut. Prikazat će se mnogo izlaznih podataka u konzoli, a završit će potvrdom implementacije i popisom implementiranih funkcija. U ovom će slučaju popis sadržavati samo okidač.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Provjerite radi li vaš IoT uređaj. Promijenite razinu vlage podešavanjem vlažnosti tla ili pomicanjem senzora u tlo i izvan njega. Vidjet ćete kako se relej uključuje i isključuje s promjenom vlažnosti tla.

---

## 🚀 Izazov

U prethodnoj ste lekciji upravljali vremenom rada releja tako što ste se odjavili s MQTT poruka dok je relej bio uključen, kao i kratko vrijeme nakon njegova isključivanja. Ovdje ne možete upotrijebiti tu metodu – ne možete se odjaviti s okidača IoT Huba.

Razmislite o različitim načinima na koje biste to mogli riješiti u svojoj aplikaciji Functions.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Ponavljanje i samostalno učenje

* Pročitajte više o računalstvu bez poslužitelja na stranici [Računalstvo bez poslužitelja na Wikipediji](https://wikipedia.org/wiki/Serverless_computing)
* Pročitajte o upotrebi računalstva bez poslužitelja u Azureu, uključujući dodatne primjere, u objavi na blogu [Go serverless for your IoT needs na Azureovu blogu](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Saznajte više o Azure Functions na [YouTube kanalu Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Zadatak

[Dodavanje ručnog upravljanja relejem](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->