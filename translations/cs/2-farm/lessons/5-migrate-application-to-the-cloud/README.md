# Migrace logiky aplikace do cloudu

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.


Tato lekce byla součástí série [Projekt IoT pro začátečníky 2 – Digitální zemědělství](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ovládání zařízení IoT pomocí bezserverového kódu](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Úvod

V minulé lekci jste se naučili připojit monitorování vlhkosti půdy a ovládání relé k cloudové službě IoT. Dalším krokem je přesunout kód serveru, který řídí časování relé, do cloudu. V této lekci se naučíte, jak to udělat pomocí bezserverových funkcí.

V této lekci se budeme věnovat těmto tématům:

* [Co znamená bezserverový?](#what-is-serverless)
* [Vytvoření bezserverové aplikace](#create-a-serverless-application)
* [Vytvoření spouštěče událostí IoT Hub](#create-an-iot-hub-event-trigger)
* [Odesílání požadavků přímé metody z bezserverového kódu](#send-direct-method-requests-from-serverless-code)
* [Nasazení bezserverového kódu do cloudu](#deploy-your-serverless-code-to-the-cloud)

## Co znamená bezserverový?

Bezserverové výpočty neboli serverless computing zahrnují vytváření malých bloků kódu, které se spouštějí v cloudu v reakci na různé typy událostí. Když k události dojde, spustí se váš kód a předají se mu údaje o této události. Tyto události mohou mít mnoho různých podob, například webové požadavky, zprávy zařazené do fronty, změny dat v databázi nebo zprávy odeslané zařízeními IoT do služby IoT.

![Události odesílané ze služby IoT do bezserverové služby a současně zpracovávané několika spuštěnými funkcemi](../../../../../translated_images/cs/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Pokud jste už někdy používali spouštěče databáze, můžete si to představit jako totéž: kód se spustí při události, například při vložení řádku.

![Když je současně odesláno mnoho událostí, bezserverová služba navýší kapacitu, aby je všechny zpracovala současně](../../../../../translated_images/cs/serverless-scaling.f8c769adf0413fd1.webp)

Váš kód se spustí pouze tehdy, když nastane událost; jindy není nijak udržován v běhu. Nastane událost, kód se načte a spustí. Díky tomu se bezserverové řešení velmi dobře škáluje – pokud ve stejnou chvíli nastane mnoho událostí, poskytovatel cloudu může vaši funkci spustit tolikrát, kolikrát potřebujete, a to současně na libovolných dostupných serverech. Nevýhodou je, že pokud potřebujete sdílet informace mezi událostmi, musíte je uložit někam, například do databáze, místo abyste je uchovávali v paměti.

Váš kód je napsán jako funkce, která jako parametr přijímá podrobnosti o události. Tyto bezserverové funkce můžete psát v široké škále programovacích jazyků.

> 🎓 Bezserverové řešení se také označuje jako funkce jako služba (FaaS) protože každý spouštěč události je implementován jako funkce v kódu.

Navzdory názvu bezserverové řešení ve skutečnosti servery používá. Název vychází z toho, že vás jako vývojáře nezajímají servery potřebné ke spuštění kódu; zajímá vás pouze to, že se váš kód spustí v reakci na událost. Poskytovatel cloudu nabízí bezserverové *běhové prostředí* které spravuje přidělování serverů, sítě, úložiště, procesoru, paměti a všeho dalšího potřebného ke spuštění kódu. Tento model znamená, že za službu nemůžete platit za jednotlivé servery, protože žádný server nemáte. Místo toho platíte za dobu běhu kódu a množství použité paměti.

> 💰 Bezserverové řešení patří mezi nejlevnější způsoby spouštění kódu v cloudu. Například v době psaní tohoto textu jeden poskytovatel cloudu umožňuje, aby se všechny vaše bezserverové funkce dohromady spustily 1 000 000krát za měsíc, než vám začne účtovat poplatky; poté účtuje$0,20 USD za každých 1 000 000 spuštění. Když váš kód neběží, neplatíte.

Pro vývojáře IoT je bezserverový model ideální. Můžete napsat funkci, která se zavolá v reakci na zprávy odeslané z libovolného zařízení IoT připojeného k vaší cloudové službě IoT. Váš kód zpracuje všechny odeslané zprávy, ale poběží jen tehdy, když je potřeba.

✅ Vraťte se ke kódu, který jste napsali jako serverový kód naslouchající zprávám přes MQTT. Jak by mohl běžet v cloudu pomocí bezserverového řešení? Jak by podle vás bylo možné kód upravit, aby podporoval bezserverové výpočty?

> 💁 Bezserverový model se kromě spouštění kódu rozšiřuje i do dalších cloudových služeb. V cloudu jsou například k dispozici bezserverové databáze s bezserverovým cenovým modelem, kdy platíte za každý požadavek vůči databázi, například dotaz nebo vložení dat; cena se obvykle odvíjí od množství práce potřebné ke zpracování požadavku. Například jednoduchý výběr jednoho řádku podle primárního klíče stojí méně než složitá operace spojující mnoho tabulek a vracející tisíce řádků.

## Vytvoření bezserverové aplikace

Bezserverová výpočetní služba společnosti Microsoft se jmenuje Azure Functions.

![Logo Azure Functions](../../../../../translated_images/cs/azure-functions-logo.1cfc8e3204c9c44a.webp)

Následující krátké video představuje Azure Functions

[![Video s přehledem služby Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kliknutím na obrázek výše přehrajete video

✅ Chvilku si věnujte průzkumu a přečtěte si přehled Azure Functions v [dokumentaci Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Při psaní aplikací Azure Functions nejprve vytvoříte aplikaci Azure Functions v jazyce podle svého výběru. Azure Functions ve výchozím nastavení podporuje Python, JavaScript, TypeScript, C#, F#, Javu a PowerShell. V této lekci se naučíte psát aplikaci Azure Functions v Pythonu.

> 💁 Azure Functions podporuje také vlastní obslužné rutiny, takže můžete psát funkce v libovolném jazyce, který podporuje požadavky HTTP, včetně starších jazyků, jako je COBOL.

Aplikace Functions se skládají z jednoho nebo více *spouštěčů* – funkcí, které reagují na události. V jedné aplikaci Functions můžete mít několik spouštěčů, které sdílejí společnou konfiguraci. Například v konfiguračním souboru aplikace Functions můžete uvést údaje pro připojení k IoT Hubu a všechny funkce v aplikaci je mohou použít k připojení a naslouchání událostem.

### Úkol – instalace nástrojů Azure Functions

> V době psaní tohoto textu nástroje Azure Functions pro práci s kódem nefungují s projekty Pythonu na počítačích Apple Silicon zcela spolehlivě. Budete muset použít Mac s procesorem Intel, počítač s Windows nebo počítač s Linuxem.

Jednou ze skvělých vlastností Azure Functions je možnost spouštět je místně. Na vašem počítači lze spustit stejné běhové prostředí jako v cloudu, takže můžete psát kód, který reaguje na zprávy IoT, a spouštět ho místně. Při zpracování událostí můžete svůj kód dokonce ladit. Až budete s kódem spokojeni, můžete ho nasadit do cloudu.

Nástroje Azure Functions jsou dostupné jako CLI známé pod názvem Azure Functions Core Tools.

1. Nainstalujte základní nástroje Azure Functions podle pokynů v [dokumentaci Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Nainstalujte rozšíření Azure Functions pro VS Code. Toto rozšíření podporuje vytváření, ladění a nasazování funkcí Azure. Pokyny najdete v [dokumentaci k rozšíření Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) kde najdete pokyny k instalaci tohoto rozšíření ve VS Code.

Při nasazení aplikace Azure Functions do cloudu musí používat malé množství cloudového úložiště k ukládání věcí, jako jsou soubory aplikace a protokoly. Když aplikaci Functions spouštíte místně, stále se musíte připojit ke cloudovému úložišti, ale místo skutečného cloudového úložiště můžete použít emulátor úložiště s názvem [Azurite](https://github.com/Azure/Azurite). Běží místně, ale funguje jako cloudové úložiště.

> 🎓 V Azure používá Azure Functions úložiště Azure Storage Account. Tyto účty mohou ukládat soubory, objekty blob, data v tabulkách nebo data ve frontách. Jeden účet úložiště můžete sdílet mezi několika aplikacemi, například aplikací Functions a webovou aplikací.

1. Azurite je aplikace Node.js, takže budete muset nainstalovat Node.js. Pokyny ke stažení a instalaci najdete na [webu Node.js](https://nodejs.org/). Pokud používáte Mac, můžete ho nainstalovat také pomocí [Homebrew](https://formulae.brew.sh/formula/node).

1. Nainstalujte Azurite pomocí následujícího příkazu (`npm` je nástroj, který se nainstaluje při instalaci Node.js):

    ```sh
    npm install -g azurite
    ```

1. Vytvořte složku s názvem `azurite` kterou bude Azurite používat k ukládání dat:

    ```sh
    mkdir azurite
    ```

1. Spusťte Azurite a předejte mu tuto novou složku:

    ```sh
    azurite --location azurite
    ```

    Emulátor úložiště Azurite se spustí a bude připraven k připojení místního běhového prostředí Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Úkol – vytvoření projektu Azure Functions

Rozhraní příkazového řádku Azure Functions lze použít k vytvoření nové aplikace Functions.

1. Vytvořte složku pro aplikaci Functions a přejděte do ní. Pojmenujte ji `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Vytvořte v této složce virtuální prostředí Pythonu:

    ```sh
    python3 -m venv .venv
    ```

1. Aktivujte virtuální prostředí:

    * V systému Windows:
        * Pokud používáte příkazový řádek nebo příkazový řádek v prostředí Windows Terminal, spusťte:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Pokud používáte PowerShell, spusťte:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V systému macOS nebo Linux spusťte:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tyto příkazy spusťte ze stejného umístění, ve kterém jste spustili příkaz pro vytvoření virtuálního prostředí. Nikdy nebudete muset přecházet do složky `.venv` ; příkaz activate i příkazy pro instalaci balíčků nebo spuštění kódu vždy spouštějte ze složky, ve které jste virtuální prostředí vytvořili.

1. Spuštěním následujícího příkazu vytvořte v této složce aplikaci Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    V aktuální složce se vytvoří tři soubory:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Soubor `local.settings.json` obsahuje nastavení účtu úložiště, který bude aplikace Functions používat. Ve výchozím nastavení je toto nastavení prázdné, takže je nutné ho vyplnit. Chcete-li se připojit k místnímu emulátoru úložiště Azurite, nastavte tuto hodnotu takto:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Nainstalujte potřebné balíčky Pip pomocí souboru requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Požadované balíčky Pip musí být uvedeny v tomto souboru, aby běhové prostředí při nasazení aplikace Functions do cloudu mohlo zajistit instalaci správných balíčků.

1. Chcete-li ověřit, že vše funguje správně, můžete spustit běhové prostředí Functions. Spusťte následující příkaz:

    ```sh
    func start
    ```

    Uvidíte, že se běhové prostředí spustí a oznámí, že nenašlo žádné funkce úloh (spouštěče).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Pokud se zobrazí oznámení brány firewall, povolte přístup, protože `func` aplikace potřebuje číst z vaší sítě a zapisovat do ní.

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
    > Tato upozornění můžete ignorovat, pokud se aplikace Functions spustí správně a zobrazí spuštěné funkce. Jak je uvedeno v [této otázce na Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) lze je ignorovat.

1. Zastavte aplikaci Functions stisknutím `ctrl+c`.

1. Otevřete aktuální složku ve VS Code – buď spuštěním VS Code a následným otevřením této složky, nebo spuštěním následujícího příkazu:

    ```sh
    code .
    ```

    VS Code rozpozná váš projekt Functions a zobrazí oznámení s textem:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Oznámení](../../../../../translated_images/cs/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Ujistěte se, že je v terminálu VS Code aktivní virtuální prostředí Pythonu. V případě potřeby ho ukončete a znovu spusťte.

## Vytvoření triggeru pro události IoT Hubu

Aplikace Functions tvoří základ vašeho bezserverového kódu. Chcete-li reagovat na události IoT Hubu, můžete do ní přidat trigger IoT Hubu. Tento trigger se musí připojit k proudu zpráv odesílaných do IoT Hubu a reagovat na ně. Aby mohl tento proud zpráv získat, musí se připojit ke koncovému bodu IoT Hubu *kompatibilnímu s Event Hubem*.

IoT Hub je založen na jiné službě Azure s názvem Azure Event Hubs. Event Hubs umožňuje odesílat a přijímat zprávy; IoT Hub ji rozšiřuje o funkce pro zařízení IoT. Ke čtení zpráv z IoT Hubu se připojujete stejně jako při použití Event Hubs.

✅ Proveďte průzkum: Přečtěte si přehled služby Event Hubs v [dokumentaci Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Jaké jsou její základní funkce ve srovnání s IoT Hubem?

Aby se zařízení IoT mohlo připojit k IoT Hubu, musí použít tajný klíč, který zajišťuje, že se mohou připojit pouze povolená zařízení. Totéž platí pro připojení ke čtení zpráv: váš kód bude potřebovat připojovací řetězec obsahující tajný klíč a údaje o IoT Hubu.

> 💁 Výchozí připojovací řetězec, který získáte, má oprávnění **iothubowner** a poskytuje tak veškerému kódu, který jej používá, úplná oprávnění k IoT Hubu. V ideálním případě byste se měli připojovat s nejnižší potřebnou úrovní oprávnění. Tomu se bude věnovat další lekce.

Jakmile se trigger připojí, kód uvnitř funkce se zavolá pro každou zprávu odeslanou do IoT Hubu bez ohledu na to, které zařízení ji odeslalo. Zpráva se triggeru předá jako parametr.

### Úkol – získání připojovacího řetězce koncového bodu kompatibilního s Event Hubem

1. V terminálu VS Code spusťte následující příkaz, kterým získáte připojovací řetězec koncového bodu IoT Hubu kompatibilního s Event Hubem:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svůj IoT Hub.

1. Ve VS Code otevřete soubor `local.settings.json` . Do části `Values` přidejte následující hodnotu:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Nahraďte `<connection string>` hodnotou z předchozího kroku. Aby byl JSON platný, budete muset za předchozí řádek přidat čárku.

### Úkol – vytvoření triggeru událostí

Nyní můžete vytvořit trigger událostí.

1. V terminálu VS Code spusťte z následující složky příkaz `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Tím se vytvoří nová funkce s názvem `iot-hub-trigger`. Trigger se připojí ke koncovému bodu IoT Hubu kompatibilnímu s Event Hubem, takže můžete použít trigger Event Hubu. Samostatný trigger IoT Hubu neexistuje.

Tím se ve složce `soil-moisture-trigger` vytvoří složka s názvem `iot-hub-trigger` , která obsahuje tuto funkci. Tato složka bude obsahovat následující soubory:

* `__init__.py` – soubor s kódem Pythonu obsahující trigger; používá standardní konvenci pojmenování souborů Pythonu, aby se složka stala modulem Pythonu.

    Tento soubor bude obsahovat následující kód:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Jádrem triggeru je funkce `main` . Právě tato funkce se volá s událostmi z IoT Hubu. Funkce má parametr s názvem `event` , který obsahuje `EventHubEvent`. Pokaždé, když je do IoT Hubu odeslána zpráva, zavolá se tato funkce a zpráva se jí předá jako `event`spolu s vlastnostmi, které odpovídají anotacím z minulé lekce.

    The core of this function logs the event.

* `function.json` – obsahuje konfiguraci triggeru. Hlavní konfigurace se nachází v části nazvané `bindings`. Binding neboli vazba označuje propojení mezi Azure Functions a dalšími službami Azure. Tato funkce má vstupní vazbu na Event Hub – připojuje se k němu a přijímá data.

    > 💁 Můžete také použít výstupní vazby, které odešlou výstup funkce jiné službě. Můžete například přidat výstupní vazbu na databázi a z funkce vrátit událost IoT Hubu, která se pak automaticky vloží do databáze.

    ✅ Proveďte průzkum: Přečtěte si o vazbách v [dokumentaci základních pojmů triggerů a vazeb Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Část `bindings` obsahuje konfiguraci vazby. Důležité jsou následující hodnoty:

  * `"type": "eventHubTrigger"` – říká funkci, že má naslouchat událostem z Event Hubu
  * `"name": "events"` – název parametru používaného pro události Event Hubu. Odpovídá názvu parametru ve funkci `main` v kódu Pythonu.
  * `"direction": "in"` – jde o vstupní vazbu, data z Event Hubu přicházejí do funkce
  * `"connection": ""` – určuje název nastavení, ze kterého se má načíst připojovací řetězec. Při místním spuštění se toto nastavení načte ze souboru `local.settings.json` .

    > 💁 Připojovací řetězec nelze uložit do souboru `function.json` , musí se načíst z nastavení. Tím se zabrání jeho neúmyslnému odhalení.

1. Kvůli [chybě v šabloně Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)má `function.json` nesprávnou hodnotu v poli `cardinality` . Změňte hodnotu tohoto pole z `many` na `one`:

    ```json
    "cardinality": "one",
    ```

1. Změňte hodnotu `"connection"` v souboru `function.json` tak, aby odkazovala na novou hodnotu přidanou do souboru `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Pamatujte – musí odkazovat na nastavení, nikoli obsahovat samotný připojovací řetězec.

1. Připojovací řetězec obsahuje hodnotu `eventHubName` , proto je nutné příslušnou hodnotu v souboru `function.json` vymazat. Změňte ji na prázdný řetězec:

    ```json
    "eventHubName": "",
    ```

### Úkol – spuštění triggeru událostí

1. Ujistěte se, že není spuštěn monitor událostí IoT Hubu. Pokud běží současně s aplikací Functions, aplikace Functions se nebude moci připojit a přijímat události.

    > 💁 Ke koncovým bodům IoT Hubu se může připojit více aplikací pomocí různých *skupin příjemců*. Ty jsou popsány v pozdější lekci.

1. Aplikaci Functions spustíte následujícím příkazem v terminálu VS Code:

    ```sh
    func start
    ```

    Aplikace Functions se spustí a najde funkci `iot-hub-trigger` . Poté zpracuje všechny události, které byly do IoT Hubu odeslány během posledního dne.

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

    Každé volání funkce bude ve výstupu ohraničeno blokem `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` , takže uvidíte, kolik zpráv bylo při každém volání funkce zpracováno.

1. Ujistěte se, že vaše zařízení IoT běží. V aplikaci Functions se začnou zobrazovat nové zprávy o vlhkosti půdy.

1. Zastavte a znovu spusťte aplikaci Functions. Uvidíte, že předchozí zprávy již znovu nezpracuje, ale zpracuje pouze nové.

> 💁 VS Code podporuje také ladění aplikací Functions. Zarážky můžete nastavit kliknutím na okraj u začátku řádku kódu nebo umístěním kurzoru na řádek kódu a výběrem *Spustit –> Přepnout zarážku*, případně stisknutím `F9`. Ladicí program můžete spustit výběrem *Spustit –> Spustit ladění*, stisknutím `F5`nebo výběrem panelu *Spustit a ladit* a kliknutím na tlačítko **Spustit ladění** . Tak můžete zobrazit podrobnosti o zpracovávaných událostech.

#### Řešení problémů

* Pokud se zobrazí následující chyba:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Zkontrolujte, že je spuštěn Azurite a že jste nastavili `AzureWebJobsStorage` v souboru `local.settings.json` na `UseDevelopmentStorage=true`.

* Pokud se zobrazí následující chyba:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Zkontrolujte, že jste nastavili `cardinality` v souboru `function.json` na `one`.

* Pokud se zobrazí následující chyba:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Zkontrolujte, že jste nastavili `eventHubName` v souboru `function.json` na prázdný řetězec.

## Odesílání požadavků na přímé metody z bezserverového kódu

Vaše aplikace Functions zatím naslouchá zprávám z IoT Hubu pomocí koncového bodu kompatibilního s Event Hubem. Nyní potřebujete odesílat příkazy zařízení IoT. K tomu se používá jiné připojení k IoT Hubu prostřednictvím nástroje *Registry Manager*. Registry Manager umožňuje zobrazit zařízení registrovaná v IoT Hubu a komunikovat s nimi odesíláním zpráv z cloudu do zařízení, požadavků na přímé metody nebo aktualizací dvojčete zařízení. Můžete jej také použít k registraci, aktualizaci či odstranění zařízení IoT v IoT Hubu.

K připojení k nástroji Registry Manager potřebujete připojovací řetězec.

### Úkol – získání připojovacího řetězce pro Registry Manager

1. Připojovací řetězec získáte spuštěním následujícího příkazu:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svůj IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Ve VS Code otevřete soubor `local.settings.json` . Do části `Values` přidejte následující hodnotu:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Nahraďte `<connection string>` hodnotou z předchozího kroku. Aby byl JSON platný, budete muset za předchozí řádek přidat čárku.

### Úkol – odeslání požadavku na přímou metodu zařízení

1. SDK pro Registry Manager je dostupné prostřednictvím balíčku Pip. Chcete-li přidat závislost na tomto balíčku, přidejte do souboru `requirements.txt` následující řádek:

    ```sh
    azure-iot-hub
    ```

1. Ujistěte se, že je v terminálu VS Code aktivováno virtuální prostředí, a spusťte následující příkaz pro instalaci balíčků Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Do souboru `__init__.py` přidejte následující importy:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Tím se importují některé systémové knihovny a také knihovny pro komunikaci s nástrojem Registry Manager a odesílání požadavků na přímé metody.

1. Odstraňte kód uvnitř metody `main` , ale samotnou metodu zachovejte.

1. Do metody `main` přidejte následující kód:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Tento kód získá tělo události, které obsahuje zprávu JSON odeslanou zařízením IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Pod něj přidejte následující kód:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Tento kód získá ze zprávy vlhkost půdy. Poté ji zkontroluje a podle její hodnoty vytvoří pomocnou třídu pro požadavek na přímou metodu `relay_on` nebo `relay_off` . Požadavek na metodu nepotřebuje datový obsah, proto se odešle prázdný dokument JSON.

1. Pod něj přidejte následující kód:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Tento kód načte `REGISTRY_MANAGER_CONNECTION_STRING` ze souboru `local.settings.json` . Hodnoty v tomto souboru jsou dostupné jako proměnné prostředí a lze je číst pomocí funkce `os.environ` , která vrací slovník všech proměnných prostředí.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Níže přidejte následující kód:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Tento kód říká správci registru, aby odeslal požadavek na přímou metodu zařízení, které odeslalo telemetrii.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Spusťte aplikaci Functions a ujistěte se, že vaše zařízení IoT odesílá data. Uvidíte zpracovávané zprávy a odesílané požadavky na přímé metody. Pohybujte senzorem půdní vlhkosti dovnitř a ven z půdy, abyste viděli, jak se hodnoty mění a relé se zapíná a vypíná.

> 💁 Tento kód najdete ve složce [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Nasazení bezserverového kódu do cloudu

Váš kód nyní funguje místně, dalším krokem je tedy nasadit aplikaci Functions do cloudu.

### Úkol – vytvoření cloudových prostředků

Vaši aplikaci Functions je třeba nasadit do prostředku Functions App v Azure, který se nachází ve skupině prostředků vytvořené pro vaše IoT Hub. Budete také potřebovat účet úložiště vytvořený v Azure, který nahradí emulovaný účet spuštěný místně.

1. Účet úložiště vytvoříte spuštěním následujícího příkazu:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Nahraďte `<storage_name>` názvem svého účtu úložiště. Musí být globálně jedinečný, protože tvoří součást adresy URL používané pro přístup k účtu úložiště. Název může obsahovat pouze malá písmena a číslice, žádné jiné znaky, a jeho délka je omezena na 24 znaků. Použijte například `sms` a na konec přidejte jedinečný identifikátor, například několik náhodných slov nebo své jméno.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Aplikaci Function App vytvoříte spuštěním následujícího příkazu:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků v předchozí lekci.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Úkol – nahrání nastavení aplikace

Při vývoji aplikace Functions jste uložili některá nastavení do souboru `local.settings.json` pro připojovací řetězce vašeho IoT Hub. Tato nastavení je třeba zapsat do nastavení aplikace ve vaší aplikaci Functions v Azure, aby je váš kód mohl používat.

> 🎓 Soubor `local.settings.json` slouží pouze k nastavení pro místní vývoj a neměli byste ho ukládat do systému správy zdrojového kódu, jako je GitHub. Při nasazení do cloudu se používá nastavení aplikace. Nastavení aplikace jsou páry klíčů/a hodnot hostované v cloudu, které se načítají z proměnných prostředí buď ve vašem kódu, nebo modulem runtime při připojování kódu k IoT Hub.

1. Následujícím příkazem nastavte hodnotu `IOT_HUB_CONNECTION_STRING` v nastavení aplikace pro aplikaci Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Nahraďte `<functions_app_name>` názvem, který jste použili pro svou aplikaci Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Zopakujte výše uvedený krok, ale nastavte hodnotu `REGISTRY_MANAGER_CONNECTION_STRING` na odpovídající hodnotu z vašeho souboru `local.settings.json` .

Po spuštění těchto příkazů se také zobrazí seznam všech nastavení aplikace pro aplikaci Functions. Můžete tak ověřit, zda jsou vaše hodnoty nastaveny správně.

> 💁 Uvidíte, že hodnota pro `AzureWebJobsStorage`je již nastavena. V souboru `local.settings.json` byla nastavena hodnota pro použití místního emulátoru úložiště. Při vytváření aplikace Functions jste jako parametr předali účet úložiště, který se automaticky nastaví v tomto nastavení.

### Úkol – nasazení aplikace Functions do cloudu

Nyní, když je aplikace Functions připravena, lze nasadit váš kód.

1. Aplikaci Functions publikujte spuštěním následujícího příkazu v terminálu VS Code:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Nahraďte `<functions_app_name>` názvem, který jste použili pro svou aplikaci Functions.

Kód se zabalí a odešle do aplikace Functions, kde bude nasazen a spuštěn. V konzoli se zobrazí spousta výstupů, které skončí potvrzením nasazení a seznamem nasazených funkcí. V tomto případě bude seznam obsahovat pouze trigger.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Ujistěte se, že vaše zařízení IoT běží. Změňte úroveň vlhkosti úpravou vlhkosti půdy nebo pohybováním senzorem dovnitř a ven z půdy. Uvidíte, jak se relé zapíná a vypíná podle změn vlhkosti půdy.

---

## 🚀 Výzva

V předchozí lekci jste řídili časování relé odhlášením z odběru zpráv MQTT, když bylo relé zapnuté, a ještě krátkou dobu po jeho vypnutí. Zde tuto metodu použít nemůžete – trigger IoT Hub nemůžete odhlásit.

Zamyslete se nad různými způsoby, jak byste to mohli řešit ve své aplikaci Functions.

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Opakování a samostudium

* Přečtěte si o bezserverových výpočtech na stránce [Serverless Computing na Wikipedii](https://wikipedia.org/wiki/Serverless_computing)
* Přečtěte si o používání bezserverových řešení v Azure včetně dalších příkladů v příspěvku na blogu [Go serverless for your IoT needs Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Další informace o Azure Functions najdete na [kanálu YouTube Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Zadání

[Přidání ručního ovládání relé](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->