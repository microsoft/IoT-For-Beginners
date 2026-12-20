# Ilipat ang lohika ng iyong application sa cloud

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.


Itinuro ang araling ito bilang bahagi ng [serye ng IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) mula sa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Kontrolin ang iyong IoT device gamit ang serverless code](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Panimula

Sa nakaraang aralin, natutuhan mo kung paano ikonekta ang pagsubaybay sa halumigmig ng lupa ng iyong halaman at kontrol ng relay sa isang serbisyong IoT na nakabatay sa cloud. Ang susunod na hakbang ay ilipat sa cloud ang server code na kumokontrol sa pagtiyempo ng relay. Sa araling ito, matututuhan mo kung paano ito gawin gamit ang mga serverless function.

Tatalakayin natin sa araling ito ang:

* [Ano ang serverless?](#what-is-serverless)
* [Gumawa ng serverless application](#create-a-serverless-application)
* [Gumawa ng trigger ng kaganapan sa IoT Hub](#create-an-iot-hub-event-trigger)
* [Magpadala ng mga kahilingan para sa direct method mula sa serverless code](#send-direct-method-requests-from-serverless-code)
* [I-deploy ang iyong serverless code sa cloud](#deploy-your-serverless-code-to-the-cloud)

## Ano ang serverless?

Ang serverless, o serverless computing, ay kinabibilangan ng paggawa ng maliliit na bloke ng code na pinapatakbo sa cloud bilang tugon sa iba't ibang uri ng kaganapan. Kapag nangyari ang kaganapan, tatakbo ang iyong code at bibigyan ito ng data tungkol sa kaganapan. Maaaring magmula ang mga kaganapang ito sa maraming bagay, kabilang ang mga web request, mensaheng inilalagay sa queue, pagbabago sa data sa database, o mga mensaheng ipinapadala ng mga IoT device sa isang serbisyong IoT.

![Mga kaganapang ipinapadala mula sa isang serbisyong IoT patungo sa isang serverless service, at pinoproseso nang sabay-sabay ng maraming function na tumatakbo](../../../../../translated_images/tl/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Kung nakagamit ka na ng mga database trigger, maaari mong isipin na pareho ito: pinapatakbo ang code ng isang kaganapan, gaya ng pagpasok ng row.

![Kapag maraming kaganapan ang ipinadala nang sabay-sabay, pinalalawak ng serverless service ang kapasidad nito para mapatakbo ang lahat ng ito nang sabay-sabay](../../../../../translated_images/tl/serverless-scaling.f8c769adf0413fd1.webp)

Tumatakbo lang ang iyong code kapag nangyari ang kaganapan; walang nagpapanatili sa pagpapatakbo ng iyong code sa ibang oras. Nangyayari ang kaganapan, nilo-load at pinapatakbo ang iyong code. Dahil dito, napakadaling palawakin ng serverless—kung maraming kaganapan ang mangyari nang sabay-sabay, mapapatakbo ng cloud provider ang iyong function nang maraming ulit hangga't kailangan, nang sabay-sabay sa anumang mga server na mayroon ito. Ang kapalit nito ay kung kailangan mong magbahagi ng impormasyon sa pagitan ng mga kaganapan, kailangan mo itong i-save sa isang lugar gaya ng database sa halip na itago sa memory.

Isinusulat ang iyong code bilang function na tumatanggap ng mga detalye tungkol sa kaganapan bilang parameter. Maraming iba't ibang programming language ang maaari mong gamitin sa pagsulat ng mga serverless function na ito.

> 🎓 Tinatawag din ang serverless na Functions as a service (FaaS) dahil ipinapatupad bilang function sa code ang bawat trigger ng kaganapan.

Sa kabila ng pangalan nito, gumagamit talaga ng mga server ang serverless. Ang dahilan ng pangalang ito ay hindi mo kailangang alalahanin bilang developer ang mga server na kailangan para patakbuhin ang iyong code; ang mahalaga lang sa iyo ay tumakbo ang iyong code bilang tugon sa isang kaganapan. Ang cloud provider ang naglalaan ng serverless *runtime* na namamahala sa paglalaan ng mga server, networking, storage, CPU, memory, at lahat ng iba pang kailangan para patakbuhin ang iyong code. Dahil sa modelong ito, hindi ka nagbabayad kada server para sa serbisyo, dahil walang server na nakatalaga sa iyo. Sa halip, nagbabayad ka batay sa tagal ng pagpapatakbo ng iyong code at sa dami ng memory na ginamit.

> 💰 Isa ang serverless sa pinakamurang paraan para magpatakbo ng code sa cloud. Halimbawa, sa panahon ng pagsulat nito, pinapayagan ng isang cloud provider na magpatakbo nang pinagsama-sama ng lahat ng iyong serverless function nang 1,000,000 beses kada buwan bago ka singilin. Pagkatapos nito, naniningil sila ng US$0.20 sa bawat 1,000,000 pagpapatakbo. Kapag hindi tumatakbo ang iyong code, wala kang babayaran.

Para sa isang IoT developer, mainam ang serverless model. Maaari kang sumulat ng function na tinatawag bilang tugon sa mga mensaheng ipinapadala ng anumang IoT device na nakakonekta sa iyong IoT service na naka-host sa cloud. Pangangasiwaan ng iyong code ang lahat ng ipinadalang mensahe, pero tatakbo lang ito kapag kailangan.

✅ Balikan ang code na isinulat mo bilang server code para makinig sa mga mensahe sa MQTT. Paano ito maaaring tumakbo sa cloud gamit ang serverless? Sa palagay mo, paano mababago ang code para masuportahan ang serverless computing?

> 💁 Lumalawak ang paggamit ng serverless model sa iba pang serbisyo ng cloud, bukod sa pagpapatakbo ng code. Halimbawa, may mga serverless database sa cloud na gumagamit ng serverless na modelo ng pagpepresyo kung saan nagbabayad ka kada kahilingang ginagawa sa database, gaya ng query o insert. Karaniwang nakabatay ang presyo sa dami ng trabahong kailangan para tugunan ang kahilingan. Halimbawa, mas mura ang isang select ng isang row gamit ang primary key kaysa sa komplikadong operasyong nagdurugtong ng maraming table at nagbabalik ng libo-libong row.

## Gumawa ng serverless application

Azure Functions ang tawag sa serbisyo ng Microsoft para sa serverless computing.

![Logo ng Azure Functions](../../../../../translated_images/tl/azure-functions-logo.1cfc8e3204c9c44a.webp)

Nagbibigay ng pangkalahatang-ideya ng Azure Functions ang maikling video sa ibaba

[![Video ng pangkalahatang-ideya ng Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 I-click ang larawan sa itaas para manood ng video

✅ Maglaan ng sandali para magsaliksik at basahin ang pangkalahatang-ideya ng Azure Functions sa [dokumentasyon ng Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Para magsulat ng Azure Functions, magsimula sa isang Azure Functions app gamit ang wikang gusto mo. Kaagad pa lang, sinusuportahan na ng Azure Functions ang Python, JavaScript, TypeScript, C#, F#, Java, at Powershell. Sa araling ito, matututuhan mo kung paano sumulat ng Azure Functions app sa Python.

> 💁 Sinusuportahan din ng Azure Functions ang mga custom handler para maisulat mo ang iyong mga function sa anumang wikang sumusuporta sa mga HTTP request, kabilang ang mga mas lumang wika gaya ng COBOL.

Binubuo ang mga Functions app ng isa o higit pang *trigger* —mga function na tumutugon sa mga kaganapan. Maaari kang magkaroon ng maraming trigger sa iisang Functions app, at iisang configuration ang ginagamit ng lahat. Halimbawa, maaari mong ilagay sa configuration file ng iyong Functions app ang mga detalye ng koneksyon sa iyong IoT Hub, at magagamit ito ng lahat ng function sa app para kumonekta at makinig sa mga kaganapan.

### Gawain - i-install ang mga tool ng Azure Functions

> Sa panahon ng pagsulat nito, hindi pa ganap na gumagana ang mga tool para sa Azure Functions code sa Apple Silicon kapag Python project ang ginagamit. Kakailanganin mong gumamit ng Mac na may Intel processor, Windows PC, o Linux PC sa halip.

Isang magandang katangian ng Azure Functions ang kakayahan mong patakbuhin ito nang lokal. Maaari ring patakbuhin sa iyong computer ang runtime na ginagamit sa cloud, kaya makakasulat ka ng code na tumutugon sa mga IoT message at mapapatakbo ito nang lokal. Maaari mo ring i-debug ang iyong code habang pinangangasiwaan ang mga kaganapan. Kapag nasiyahan ka na sa iyong code, maaari mo itong i-deploy sa cloud.

Makukuha ang mga tool ng Azure Functions bilang CLI na tinatawag na Azure Functions Core Tools.

1. I-install ang mga pangunahing tool ng Azure Functions sa pamamagitan ng pagsunod sa mga tagubilin sa [dokumentasyon ng Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. I-install ang extension ng Azure Functions para sa VS Code. Nagbibigay ang extension na ito ng suporta para sa paggawa, pag-debug, at pag-deploy ng Azure Functions. Sumangguni sa [dokumentasyon ng extension ng Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) para sa mga tagubilin sa pag-install ng extension na ito sa VS Code.

Kapag ini-deploy mo sa cloud ang iyong Azure Functions app, kailangan nito ng kaunting cloud storage para mag-imbak ng mga bagay gaya ng mga file ng application at log file. Kapag pinapatakbo mo nang lokal ang iyong Functions app, kailangan mo pa ring kumonekta sa cloud storage. Gayunman, sa halip na gumamit ng aktuwal na cloud storage, maaari kang gumamit ng storage emulator na tinatawag na [Azurite](https://github.com/Azure/Azurite). Lokal itong tumatakbo pero kumikilos na parang cloud storage.

> 🎓 Sa Azure, Azure Storage Account ang tawag sa storage na ginagamit ng Azure Functions. Nakakapag-imbak ang mga account na ito ng mga file, blob, data sa mga table, o data sa mga queue. Maaari mong ibahagi ang isang storage account sa maraming app, gaya ng Functions app at web app.

1. Node.js app ang Azurite, kaya kakailanganin mong mag-install ng Node.js. Makikita mo ang mga tagubilin sa pag-download at pag-install sa [website ng Node.js](https://nodejs.org/). Kung Mac ang gamit mo, maaari mo rin itong i-install mula sa [Homebrew](https://formulae.brew.sh/formula/node).

1. I-install ang Azurite gamit ang sumusunod na command (`npm` ay isang tool na nai-install kasabay ng pag-install ng Node.js):

    ```sh
    npm install -g azurite
    ```

1. Gumawa ng folder na tinatawag na `azurite` para magamit ito ng Azurite sa pag-iimbak ng data:

    ```sh
    mkdir azurite
    ```

1. Patakbuhin ang Azurite at ipasa rito ang bagong folder na ito:

    ```sh
    azurite --location azurite
    ```

    Magsisimula ang Azurite storage emulator at magiging handa itong konektahan ng lokal na Functions runtime.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Gawain - gumawa ng Azure Functions project

Magagamit ang Azure Functions CLI sa paggawa ng bagong Functions app.

1. Gumawa ng folder para sa iyong Functions app at pumunta rito. Pangalanan itong `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Gumawa ng Python virtual environment sa folder na ito:

    ```sh
    python3 -m venv .venv
    ```

1. I-activate ang virtual environment:

    * Sa Windows:
        * Kung Command Prompt ang ginagamit mo, o Command Prompt sa pamamagitan ng Windows Terminal, patakbuhin ang:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Kung PowerShell ang ginagamit mo, patakbuhin ang:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * Sa macOS o Linux, patakbuhin ang:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Dapat patakbuhin ang mga command na ito mula sa lokasyong pinatakbuhan mo ng command para gumawa ng virtual environment. Hindi mo kailangang pumunta sa folder na `.venv` ; dapat mong palaging patakbuhin ang activate command at anumang command para mag-install ng mga package o magpatakbo ng code mula sa folder kung saan mo ginawa ang virtual environment.

1. Patakbuhin ang sumusunod na command para gumawa ng Functions app sa folder na ito:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Gagawa ito ng tatlong file sa kasalukuyang folder:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Ang `local.settings.json` file ay naglalaman ng setting para sa storage account na gagamitin ng Functions app. Bilang default, blangko ang setting na ito kaya kailangan mo itong itakda. Para kumonekta sa lokal na Azurite storage emulator, itakda ito sa sumusunod na value:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. I-install ang mga kinakailangang Pip package gamit ang requirements file:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Kailangang nasa file na ito ang mga kinakailangang Pip package para matiyak ng runtime na mai-install ang mga tamang package kapag na-deploy na sa cloud ang Functions app.

1. Para matiyak na gumagana nang tama ang lahat, maaari mong simulan ang Functions runtime. Patakbuhin ang sumusunod na command:

    ```sh
    func start
    ```

    Makikita mong magsisimula ang runtime at mag-uulat na wala itong nahanap na job function (trigger).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Kung may lumabas na abiso tungkol sa firewall, payagan ang access dahil kailangan ng `func` application na makabasa at makapagsulat sa iyong network.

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
    > Maaari mong balewalain ang mga ito basta't nagsisimula nang tama ang Functions app at inililista nito ang mga tumatakbong function. Gaya ng nabanggit sa [tanong na ito sa Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) maaari itong balewalain.

1. Ihinto ang Functions app sa pamamagitan ng pagpindot sa `ctrl+c`.

1. Buksan ang kasalukuyang folder sa VS Code. Maaari mong buksan ang VS Code at pagkatapos ay buksan ang folder na ito, o patakbuhin ang sumusunod:

    ```sh
    code .
    ```

    Matutukoy ng VS Code ang iyong Functions project at magpapakita ito ng abisong nagsasabing:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Ang abiso](../../../../../translated_images/tl/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Tiyaking tumatakbo ang Python virtual environment sa terminal ng VS Code. Ihinto ito at i-restart kung kinakailangan.

## Gumawa ng IoT Hub event trigger

Ang Functions app ang balangkas ng iyong serverless code. Para tumugon sa mga event ng IoT Hub, maaari kang magdagdag ng IoT Hub trigger sa app na ito. Kailangang kumonekta ang trigger na ito sa stream ng mga mensaheng ipinapadala sa IoT Hub at tumugon sa mga ito. Para makuha ang stream ng mga mensaheng ito, kailangang kumonekta ang iyong trigger sa mga *endpoint na tugma sa Event Hub*.

Nakabatay ang IoT Hub sa isa pang serbisyo ng Azure na tinatawag na Azure Event Hubs. Serbisyo ang Event Hubs na nagbibigay-daan sa iyong magpadala at tumanggap ng mga mensahe; pinalawak ito ng IoT Hub upang magdagdag ng mga feature para sa mga IoT device. Pareho ang paraan ng pagkonekta mo para magbasa ng mga mensahe mula sa IoT Hub at ng paraang gagamitin mo kung Event Hubs ang ginagamit mo.

✅ Magsaliksik: Basahin ang pangkalahatang-ideya ng Event Hubs sa [dokumentasyon ng Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Paano maihahambing ang mga pangunahing feature nito sa IoT Hub?

Para makakonekta ang isang IoT device sa IoT Hub, kailangan nitong gumamit ng lihim na key na tumitiyak na mga pinapahintulutang device lang ang makakakonekta. Ganoon din kapag kumokonekta para magbasa ng mga mensahe; kakailanganin ng iyong code ang isang connection string na naglalaman ng lihim na key, kasama ang mga detalye ng IoT Hub.

> 💁 Ang default na connection string na makukuha mo ay may mga pahintulot na **iothubowner** , na nagbibigay ng buong pahintulot sa IoT Hub sa anumang code na gumagamit nito. Mas mainam na kumonekta gamit ang pinakamababang antas ng mga pahintulot na kailangan. Tatalakayin ito sa susunod na aralin.

Kapag nakakonekta na ang iyong trigger, tatawagin ang code sa loob ng function para sa bawat mensaheng ipinadala sa IoT Hub, anuman ang device na nagpadala nito. Ipasa sa trigger ang mensahe bilang parameter.

### Gawain - kunin ang connection string ng endpoint na tugma sa Event Hub

1. Patakbuhin ang sumusunod na command sa terminal ng VS Code para makuha ang connection string ng endpoint ng IoT Hub na tugma sa Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

1. Sa VS Code, buksan ang `local.settings.json` file. Idagdag ang sumusunod na value sa loob ng `Values` seksyon:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Palitan ang `<connection string>` ng value mula sa naunang hakbang. Kakailanganin mong magdagdag ng kuwit pagkatapos ng linya sa itaas para maging wastong JSON ito.

### Gawain - gumawa ng event trigger

Handa ka na ngayong gumawa ng event trigger.

1. Patakbuhin ang sumusunod na command mula sa loob ng folder na `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Gumagawa ito ng bagong Function na tinatawag na `iot-hub-trigger`. Kokonekta ang trigger sa endpoint ng IoT Hub na tugma sa Event Hub, kaya maaari kang gumamit ng event hub trigger. Walang partikular na IoT Hub trigger.

Gagawa ito ng folder sa loob ng folder na `soil-moisture-trigger` na tatawaging `iot-hub-trigger` na naglalaman ng function na ito. Magkakaroon ang folder na ito ng mga sumusunod na file:

* `__init__.py` - ito ang Python code file na naglalaman ng trigger. Ginagamit nito ang karaniwang kombensiyon sa pagpapangalan ng Python file para gawing Python module ang folder na ito.

    Maglalaman ang file na ito ng sumusunod na code:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Ang ubod ng trigger ay ang `main` function. Ang function na ito ang tinatawag kasama ng mga event mula sa IoT Hub. May parameter ang function na ito na tinatawag na `event` na naglalaman ng isang `EventHubEvent`. Sa tuwing may ipapadalang mensahe sa IoT Hub, tatawagin ang function na ito at ipapasa ang mensaheng iyon bilang `event`, kasama ang mga property na kapareho ng mga annotation na nakita mo sa nakaraang aralin.

    The core of this function logs the event.

* `function.json` - naglalaman ito ng configuration para sa trigger. Nasa seksyong tinatawag na `bindings`ang pangunahing configuration. Ang binding ay tawag sa koneksyon sa pagitan ng Azure Functions at iba pang serbisyo ng Azure. May input binding ang function na ito sa isang event hub - kumokonekta ito sa event hub at tumatanggap ng data.

    > 💁 Maaari ka ring magkaroon ng mga output binding para maipadala ang output ng isang function sa ibang serbisyo. Halimbawa, maaari kang magdagdag ng output binding sa isang database at ibalik ang event ng IoT Hub mula sa function; awtomatiko itong ilalagay sa database.

    ✅ Magsaliksik: Magbasa tungkol sa mga binding sa [dokumentasyon ng mga konsepto ng Azure Functions triggers at bindings](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Kasama sa seksyong `bindings` ang configuration para sa binding. Ang mga value na mahalaga ay:

  * `"type": "eventHubTrigger"` - sinasabi nito sa function na kailangan nitong makinig sa mga event mula sa isang Event Hub
  * `"name": "events"` - ito ang pangalan ng parameter na gagamitin para sa mga event ng Event Hub. Tumutugma ito sa pangalan ng parameter sa `main` function sa Python code.
  * `"direction": "in"` - input binding ito; pumapasok sa function ang data mula sa event hub
  * `"connection": ""` - tinutukoy nito ang pangalan ng setting na pagmumulan ng connection string. Kapag tumatakbo nang lokal, babasahin nito ang setting na ito mula sa `local.settings.json` file.

    > 💁 Hindi maaaring itago ang connection string sa `function.json` file; kailangang kunin ito mula sa mga setting. Ginagawa ito para hindi mo aksidenteng mailantad ang iyong connection string.

1. Dahil sa [isang bug sa template ng Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), mali ang value ng `function.json` para sa field na `cardinality` . Baguhin ang field na ito mula sa `many` sa `one`:

    ```json
    "cardinality": "one",
    ```

1. I-update ang value ng `"connection"` sa `function.json` file para tumukoy ito sa bagong value na idinagdag mo sa `local.settings.json` file:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Tandaan - kailangang tumukoy ito sa setting, hindi maglaman ng aktuwal na connection string.

1. Naglalaman ang connection string ng value na `eventHubName` , kaya kailangang i-clear ang value nito sa `function.json` file. I-update ang value na ito bilang walang laman na string:

    ```json
    "eventHubName": "",
    ```

### Gawain - patakbuhin ang event trigger

1. Tiyaking hindi tumatakbo ang IoT Hub event monitor. Kung sabay itong tumatakbo sa Functions app, hindi makakakonekta at makakagamit ng mga event ang Functions app.

    > 💁 Maaaring kumonekta ang maraming app sa mga endpoint ng IoT Hub gamit ang magkakaibang *consumer group*. Tatalakayin ang mga ito sa susunod na aralin.

1. Para patakbuhin ang Functions app, patakbuhin ang sumusunod na command mula sa terminal ng VS Code

    ```sh
    func start
    ```

    Magsisimulang tumakbo ang Functions app at matutuklasan nito ang function na `iot-hub-trigger` . Pagkatapos, ipoproseso nito ang anumang event na naipadala na sa IoT Hub sa nakalipas na araw.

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

    Bawat pagtawag sa function ay mapapalibutan ng isang `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` block sa output, para makita mo kung ilang mensahe ang naproseso sa bawat pagtawag sa function.

1. Tiyaking tumatakbo ang iyong IoT device. Makakakita ka ng mga bagong mensahe tungkol sa moisture ng lupa na lumalabas sa Functions app.

1. Ihinto at i-restart ang Functions app. Makikita mong hindi nito muling ipoproseso ang mga naunang mensahe; mga bagong mensahe lang ang ipoproseso nito.

> 💁 Sinusuportahan din ng VS Code ang pag-debug ng iyong Functions. Maaari kang magtakda ng mga breakpoint sa pamamagitan ng pag-click sa gilid sa tabi ng simula ng bawat linya ng code, o paglalagay ng cursor sa isang linya ng code at pagpili sa *Run -> Toggle breakpoint*, o pagpindot sa `F9`. Maaari mong ilunsad ang debugger sa pamamagitan ng pagpili sa *Run -> Start debugging*, pagpindot sa `F5`, o pagpili sa pane na *Run and debug* at pagpili sa button na **Start debugging** . Sa ganitong paraan, makikita mo ang mga detalye ng mga event na pinoproseso.

#### Pag-troubleshoot

* Kung makuha mo ang sumusunod na error:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Tiyaking tumatakbo ang Azurite at itinakda mo ang `AzureWebJobsStorage` sa `local.settings.json` file bilang `UseDevelopmentStorage=true`.

* Kung makuha mo ang sumusunod na error:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Tiyaking itinakda mo ang `cardinality` sa `function.json` file bilang `one`.

* Kung makuha mo ang sumusunod na error:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Tiyaking itinakda mo ang `eventHubName` sa `function.json` file bilang walang laman na string.

## Magpadala ng mga direct method request mula sa serverless code

Sa ngayon, nakikinig ang iyong Functions app sa mga mensahe mula sa IoT Hub gamit ang endpoint na tugma sa Event Hub. Kailangan mo na ngayong magpadala ng mga command sa IoT device. Ginagawa ito sa pamamagitan ng paggamit ng ibang koneksyon sa IoT Hub gamit ang *Registry Manager*. Tool ang Registry Manager na nagbibigay-daan sa iyong makita kung aling mga device ang nakarehistro sa IoT Hub at makipag-ugnayan sa mga device na iyon sa pamamagitan ng pagpapadala ng mga cloud-to-device message, direct method request, o pag-update ng device twin. Magagamit mo rin ito para magrehistro, mag-update, o magtanggal ng mga IoT device mula sa IoT Hub.

Para kumonekta sa Registry Manager, kailangan mo ng connection string.

### Gawain - kunin ang connection string ng Registry Manager

1. Para makuha ang connection string, patakbuhin ang sumusunod na command:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Sa VS Code, buksan ang `local.settings.json` file. Idagdag ang sumusunod na value sa loob ng `Values` seksyon:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Palitan ang `<connection string>` ng value mula sa naunang hakbang. Kakailanganin mong magdagdag ng kuwit pagkatapos ng linya sa itaas para maging wastong JSON ito.

### Gawain - magpadala ng direct method request sa isang device

1. Makukuha ang SDK para sa Registry Manager sa pamamagitan ng Pip package. Idagdag ang sumusunod na linya sa `requirements.txt` file para idagdag ang dependency sa package na ito:

    ```sh
    azure-iot-hub
    ```

1. Tiyaking aktibo ang virtual environment sa terminal ng VS Code, at patakbuhin ang sumusunod na command para i-install ang mga Pip package:

    ```sh
    pip install -r requirements.txt
    ```

1. Idagdag ang mga sumusunod na import sa `__init__.py` file:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Ini-import nito ang ilang system library, pati na ang mga library para makipag-ugnayan sa Registry Manager at magpadala ng mga direct method request.

1. Alisin ang code sa loob ng method na `main` , ngunit panatilihin ang mismong method.

1. Sa method na `main` , idagdag ang sumusunod na code:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Kinukuha ng code na ito ang body ng event na naglalaman ng JSON message na ipinadala ng IoT device.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Sa ibaba nito, idagdag ang sumusunod na code:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Kinukuha ng code na ito ang moisture ng lupa mula sa mensahe. Pagkatapos, sinusuri nito ang moisture ng lupa at, depende sa value, gumagawa ng helper class para sa direct method request para sa `relay_on` o `relay_off` direct method. Hindi nangangailangan ng payload ang method request, kaya isang walang lamang JSON document ang ipinapadala.

1. Idagdag ang sumusunod na code sa ibaba nito:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Nilo-load ng code na ito ang `REGISTRY_MANAGER_CONNECTION_STRING` mula sa `local.settings.json` file. Ginagawang available ang mga value sa file na ito bilang mga environment variable, at mababasa ang mga ito gamit ang function na `os.environ` , na nagbabalik ng dictionary ng lahat ng environment variable.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Sa ibaba nito, idagdag ang sumusunod na code:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Sinasabi ng code na ito sa registry manager na ipadala ang kahilingan sa direct method sa device na nagpadala ng telemetry.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Patakbuhin ang Functions app at tiyaking nagpapadala ng data ang iyong IoT device. Makikita mo ang pagproseso sa mga mensahe at pagpapadala ng mga kahilingan sa direct method. Igalaw papasok at palabas ng lupa ang sensor ng halumigmig ng lupa upang makita ang pagbabago ng mga halaga at ang pag-on at pag-off ng relay.

> 💁 Makikita mo ang code na ito sa [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) na folder.

## I-deploy sa cloud ang iyong serverless code

Gumagana na ngayon ang iyong code nang lokal, kaya ang susunod na hakbang ay i-deploy sa cloud ang Functions App.

### Gawain - gumawa ng mga cloud resource

Kailangang i-deploy ang iyong Functions app sa isang Functions App resource sa Azure, na nasa loob ng Resource Group na ginawa mo para sa iyong IoT Hub. Kakailanganin mo ring gumawa ng Storage Account sa Azure upang ipalit sa ginagaya mong account na pinapatakbo nang lokal.

1. Patakbuhin ang sumusunod na command upang gumawa ng storage account:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Palitan ang `<storage_name>` ng pangalan para sa iyong storage account. Kailangang natatangi ito sa buong mundo dahil bahagi ito ng URL na ginagamit upang ma-access ang storage account. Maliliit na titik at numero lamang ang puwede mong gamitin sa pangalang ito; walang ibang character, at hanggang 24 na character lang ito. Gumamit ng tulad ng `sms` at magdagdag ng natatanging identifier sa dulo, gaya ng ilang salitang pinili nang sapalaran o ng iyong pangalan.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Patakbuhin ang sumusunod na command upang gumawa ng Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang Resource Group sa nakaraang aralin.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Gawain - i-upload ang mga setting ng iyong application

Noong binuo mo ang iyong Functions App, nag-imbak ka ng ilang setting sa `local.settings.json` file para sa mga connection string ng iyong IoT Hub. Kailangang maisulat ang mga ito sa Application Settings ng iyong Function App sa Azure upang magamit ng iyong code.

> 🎓 Ang `local.settings.json` file ay para lamang sa mga setting ng lokal na development, at hindi dapat isama ang mga ito sa source code control, gaya ng GitHub. Kapag na-deploy na sa cloud, Application Settings ang ginagamit. Ang Application Settings ay mga pares ng susi at/halaga na naka-host sa cloud at kinukuha mula sa mga variable ng environment, sa iyong code man o ng runtime kapag ikinokonekta ang iyong code sa IoT Hub.

1. Patakbuhin ang sumusunod na command upang itakda ang `IOT_HUB_CONNECTION_STRING` setting sa Application Settings ng Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Palitan ang `<functions_app_name>` ng pangalang ginamit mo para sa iyong Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Ulitin ang hakbang sa itaas, ngunit itakda ang halaga ng `REGISTRY_MANAGER_CONNECTION_STRING` sa katumbas na halaga mula sa iyong `local.settings.json` file.

Kapag pinatakbo mo ang mga command na ito, maglalabas din ang mga ito ng listahan ng lahat ng Application Settings para sa function app. Magagamit mo ito upang tingnan kung tama ang pagkakatakda ng iyong mga halaga.

> Makakakita ka ng halagang nakatakda na para sa `AzureWebJobsStorage`. Sa iyong `local.settings.json` file, itinakda ito sa halagang gagamitin ng lokal na storage emulator. Noong ginawa mo ang Functions App, ipinasa mo ang storage account bilang parameter, at awtomatikong itinatakda ito sa setting na ito.

### Gawain - i-deploy sa cloud ang iyong Functions App

Ngayong handa na ang Functions App, maaari nang i-deploy ang iyong code.

1. Patakbuhin ang sumusunod na command mula sa terminal ng VS Code upang i-publish ang iyong Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Palitan ang `<functions_app_name>` ng pangalang ginamit mo para sa iyong Functions App.

Ipa-package ang code at ipapadala ito sa Functions App, kung saan ito ide-deploy at sisimulan. Maraming lalabas na output sa console, na magtatapos sa kumpirmasyon ng deployment at listahan ng mga na-deploy na function. Sa kasong ito, trigger lang ang laman ng listahan.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Tiyaking tumatakbo ang iyong IoT device. Baguhin ang antas ng halumigmig sa pamamagitan ng pagsasaayos sa halumigmig ng lupa o paggalaw ng sensor papasok at palabas ng lupa. Makikita mong mag-o-on at mag-o-off ang relay habang nagbabago ang halumigmig ng lupa.

---

## 🚀 Hamon

Sa nakaraang aralin, inayos mo ang tiyempo ng relay sa pamamagitan ng pag-unsubscribe sa mga mensahe ng MQTT habang naka-on ang relay at sa maikling panahon matapos itong i-off. Hindi mo magagamit dito ang paraang ito — hindi mo maaaring i-unsubscribe ang trigger ng iyong IoT Hub.

Pag-isipan ang iba't ibang paraan kung paano mo ito mapangangasiwaan sa iyong Functions App.

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa tungkol sa serverless computing sa [pahina ng Serverless Computing sa Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Magbasa tungkol sa paggamit ng serverless sa Azure, kasama ang ilan pang halimbawa, sa [artikulo sa blog ng Azure na Go serverless for your IoT needs](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Matuto pa tungkol sa Azure Functions sa [YouTube channel ng Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Takdang-aralin

[Magdagdag ng manu-manong kontrol sa relay](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->