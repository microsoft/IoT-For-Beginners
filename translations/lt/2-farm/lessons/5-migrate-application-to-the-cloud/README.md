# Perkelkite programos logiką į debesį

![Šios pamokos grafinė santrauka](../../../../../translated_images/lt/lesson-9.dfe99c8e891f48e1.webp)

> Grafinę santrauką sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.


Ši pamoka buvo dėstoma kaip dalis [„IoT for Beginners“ projekto 2 dalies „Skaitmeninė žemdirbystė“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) iš [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Valdykite savo IoT įrenginį naudodami beserverį kodą](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Įvadas

Praeitoje pamokoje išmokote prijungti augalų dirvožemio drėgmės stebėjimo ir relės valdymo sistemą prie debesijos IoT paslaugos. Kitas žingsnis – perkelti į debesį serverio kodą, valdantį relės laiką. Šioje pamokoje išmoksite tai padaryti naudodami beserveres funkcijas.

Šioje pamokoje aptarsime:

* [Kas yra beserverė architektūra?](#what-is-serverless)
* [Sukurkite beserverę programą](#create-a-serverless-application)
* [Sukurkite IoT Hub įvykių trigerį](#create-an-iot-hub-event-trigger)
* [Siųskite tiesioginių metodų užklausas iš beserverio kodo](#send-direct-method-requests-from-serverless-code)
* [Įdiekite beserverį kodą debesyje](#deploy-your-serverless-code-to-the-cloud)

## Kas yra beserverė architektūra?

Beserverė architektūra arba beserveris skaičiavimas – tai nedidelių kodo blokų, vykdomų debesyje reaguojant į įvairių rūšių įvykius, kūrimas. Įvykus įvykiui, vykdomas jūsų kodas, kuriam perduodami su įvykiu susiję duomenys. Įvykiai gali kilti dėl daugybės priežasčių: žiniatinklio užklausų, į eilę įtrauktų pranešimų, duomenų bazės duomenų pakeitimų arba IoT įrenginių IoT paslaugai siunčiamų pranešimų.

![Įvykiai siunčiami iš IoT paslaugos beserverei paslaugai ir vienu metu apdorojami kelių funkcijų](../../../../../translated_images/lt/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Jei anksčiau naudojote duomenų bazės trigerius, galite įsivaizduoti, kad tai tas pats principas: kodas sužadinamas įvykio, pavyzdžiui, eilutės įterpimo.

![Kai vienu metu siunčiama daug įvykių, beserverė paslauga išplečiama, kad visi jie būtų apdorojami vienu metu](../../../../../translated_images/lt/serverless-scaling.f8c769adf0413fd1.webp)

Jūsų kodas vykdomas tik įvykus įvykiui; kitu metu jis neveikia. Įvyksta įvykis, jūsų kodas įkeliamas ir vykdomas. Dėl to beserverė architektūra yra itin lengvai plečiama – jei vienu metu įvyksta daug įvykių, debesijos paslaugų teikėjas gali vienu metu vykdyti jūsų funkciją tiek kartų, kiek reikia, naudodamas turimus serverius. Trūkumas tas, kad jei reikia dalytis informacija tarp įvykių, ją reikia išsaugoti kur nors, pavyzdžiui, duomenų bazėje, o ne laikyti atmintyje.

Jūsų kodas rašomas kaip funkcija, kuri gauna įvykio informaciją kaip parametrą. Šioms beserverėms funkcijoms kurti galite naudoti daugybę programavimo kalbų.

> 🎓 Beserverė architektūra dar vadinama funkcijomis kaip paslauga (FaaS) nes kiekvienas įvykio trigeris kode įgyvendinamas kaip funkcija.

Nepaisant pavadinimo, beserverė architektūra iš tiesų naudoja serverius. Taip vadinama todėl, kad jums, kaip kūrėjui, nerūpi, kokių serverių reikia jūsų kodui vykdyti; jums svarbu tik tai, kad kodas būtų vykdomas reaguojant į įvykį. Debesijos paslaugų teikėjas turi beserverę *vykdymo aplinką* kuri valdo serverių paskirstymą, tinklą, saugyklą, procesorių, atmintį ir visa kita, ko reikia jūsų kodui vykdyti. Taikant šį modelį, už paslaugą negalite mokėti už kiekvieną serverį, nes serveris nėra priskirtas. Vietoj to mokate už kodo vykdymo laiką ir sunaudotos atminties kiekį.

> 💰 Beserverė architektūra yra vienas pigiausių būdų vykdyti kodą debesyje. Pavyzdžiui, šio teksto rašymo metu vienas debesijos paslaugų teikėjas leidžia visoms jūsų beserverėms funkcijoms per mėnesį bendrai įvykdyti 1 000 000 kartų, kol pradedamas taikyti mokestis, o vėliau ima$0.20 JAV dolerio už kiekvieną 1 000 000 įvykdymų. Kai jūsų kodas nevykdomas, nemokate.

IoT kūrėjui beserveris modelis yra idealus. Galite parašyti funkciją, kuri iškviečiama reaguojant į pranešimus, siunčiamus iš bet kurio prie jūsų debesyje esančios IoT paslaugos prijungto IoT įrenginio. Jūsų kodas apdoros visus siunčiamus pranešimus, bet veiks tik tada, kai to reikės.

✅ Peržiūrėkite kodą, kurį parašėte kaip serverio kodą, klausantį pranešimų per MQTT. Kaip jis galėtų veikti debesyje, naudojant beserverę architektūrą? Kaip, jūsų manymu, kodą reikėtų pakeisti, kad jis palaikytų beserverį skaičiavimą?

> 💁 Beserveris modelis taikomas ir kitoms debesijos paslaugoms, ne tik kodui vykdyti. Pavyzdžiui, debesyje siūlomos beserverės duomenų bazės, kurių kainodara pagrįsta užklausomis duomenų bazei, pavyzdžiui, užklausomis ar įrašymais. Paprastai kaina priklauso nuo užklausos aptarnavimui reikalingo darbo. Pavyzdžiui, vienos eilutės atranka pagal pirminį raktą kainuos mažiau nei sudėtinga operacija, sujungianti daug lentelių ir grąžinanti tūkstančius eilučių.

## Sukurkite beserverę programą

„Microsoft“ beserverio skaičiavimo paslauga vadinama „Azure Functions“.

![„Azure Functions“ logotipas](../../../../../translated_images/lt/azure-functions-logo.1cfc8e3204c9c44a.webp)

Toliau pateiktame trumpame vaizdo įraše apžvelgiama „Azure Functions“

[![„Azure Functions“ apžvalgos vaizdo įrašas](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

✅ Skirkite šiek tiek laiko ir perskaitykite „Azure Functions“ apžvalgą [„Microsoft Azure Functions“ dokumentacijoje](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Norėdami rašyti „Azure Functions“ funkcijas, pradėkite nuo „Azure Functions“ programos, pasirinkę norimą kalbą. Pagal numatytuosius nustatymus „Azure Functions“ palaiko Python, JavaScript, TypeScript, C#, F#, Java ir Powershell. Šioje pamokoje išmoksite kurti „Azure Functions“ programą su Python.

> 💁 „Azure Functions“ taip pat palaiko pasirinktines apdorojimo programas, todėl funkcijas galite rašyti bet kuria kalba, palaikančia HTTP užklausas, įskaitant senesnes kalbas, pavyzdžiui, COBOL.

„Functions“ programas sudaro vienas ar daugiau *trigerių* – funkcijų, reaguojančių į įvykius. Vienoje „Functions“ programoje gali būti keli trigeriai, naudojantys bendrą konfigūraciją. Pavyzdžiui, „Functions“ programos konfigūracijos faile galite nurodyti „IoT Hub“ prisijungimo duomenis, o visos programos funkcijos galės jais naudotis, kad prisijungtų ir klausytųsi įvykių.

### Užduotis – įdiekite „Azure Functions“ įrankius

> Šio teksto rašymo metu „Azure Functions“ kodo įrankiai dar neveikia tinkamai su Python projektais „Apple Silicon“ kompiuteriuose. Vietoj jų reikės naudoti „Intel“ procesorių turintį „Mac“, „Windows“ arba „Linux“ kompiuterį.

Viena iš puikių „Azure Functions“ funkcijų yra galimybė jas vykdyti vietoje. Kompiuteryje galima paleisti tą pačią vykdymo aplinką, kuri naudojama debesyje, todėl galite rašyti kodą, reaguojantį į IoT pranešimus, ir vykdyti jį vietoje. Galite net derinti kodą, kol apdorojami įvykiai. Kai būsite patenkinti savo kodu, galėsite jį įdiegti debesyje.

„Azure Functions“ įrankiai pateikiami kaip CLI, vadinama „Azure Functions Core Tools“.

1. Įdiekite „Azure Functions Core Tools“ vadovaudamiesi instrukcijomis, pateiktomis [„Azure Functions Core Tools“ dokumentacijoje](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Įdiekite „Azure Functions“ plėtinį, skirtą VS Code. Šis plėtinys leidžia kurti, derinti ir diegti „Azure Functions“. Žr. [„Azure Functions“ plėtinio dokumentaciją](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) jo diegimo VS Code instrukcijų.

Kai „Azure Functions“ programą įdiegiate debesyje, jai reikia nedidelės debesijos saugyklos dalies, kurioje būtų saugomi, pavyzdžiui, programos ir žurnalo failai. Kai „Functions“ programą vykdote vietoje, vis tiek reikia prisijungti prie debesijos saugyklos, tačiau vietoj tikros debesijos saugyklos galite naudoti saugyklos emuliatorių, vadinamą [Azurite](https://github.com/Azure/Azurite). Jis veikia vietoje, bet imituoja debesijos saugyklą.

> 🎓 „Azure“ aplinkoje saugykla, kurią naudoja „Azure Functions“, yra „Azure Storage Account“. Šiose paskyrose galima saugoti failus, objektus, lentelių duomenis arba eilių duomenis. Vieną saugyklos paskyrą galite bendrinti tarp daugelio programų, pavyzdžiui, „Functions“ programos ir žiniatinklio programos.

1. „Azurite“ yra Node.js programa, todėl reikės įdiegti Node.js. Atsisiuntimo ir diegimo instrukcijas rasite [Node.js svetainėje](https://nodejs.org/). Jei naudojate „Mac“, galite ją įdiegti ir naudodami [Homebrew](https://formulae.brew.sh/formula/node).

1. Įdiekite „Azurite“ naudodami šią komandą (`npm` yra įrankis, įdiegiamas kartu su Node.js):

    ```sh
    npm install -g azurite
    ```

1. Sukurkite aplanką, pavadintą `azurite` kuriame „Azurite“ saugos duomenis:

    ```sh
    mkdir azurite
    ```

1. Paleiskite „Azurite“, nurodydami šį naują aplanką:

    ```sh
    azurite --location azurite
    ```

    „Azurite“ saugyklos emuliatorius bus paleistas ir paruoštas prisijungti prie vietinės „Functions“ vykdymo aplinkos.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Užduotis – sukurkite „Azure Functions“ projektą

„Azure Functions“ CLI galima naudoti naujai „Functions“ programai sukurti.

1. Sukurkite aplanką „Functions“ programai ir pereikite į jį. Pavadinkite jį `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Šiame aplanke sukurkite Python virtualiąją aplinką:

    ```sh
    python3 -m venv .venv
    ```

1. Suaktyvinkite virtualiąją aplinką:

    * „Windows“ sistemoje:
        * Jei naudojate komandų eilutę arba komandų eilutę per „Windows Terminal“, vykdykite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jei naudojate „PowerShell“, vykdykite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * „macOS“ arba „Linux“ sistemoje vykdykite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Šias komandas reikia vykdyti iš tos pačios vietos, kurioje vykdėte virtualiosios aplinkos kūrimo komandą. Niekada nereikės pereiti į aplanką `.venv` ; aktyvinimo komandą ir visas paketų diegimo ar kodo vykdymo komandas visada vykdykite iš aplanko, kuriame sukūrėte virtualiąją aplinką.

1. Vykdykite šią komandą, kad šiame aplanke sukurtumėte „Functions“ programą:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Dabartiniame aplanke bus sukurti trys failai:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Faile `local.settings.json` yra „Functions“ programos naudojamos saugyklos paskyros nuostata. Pagal numatytuosius nustatymus ji tuščia, todėl ją reikia nustatyti. Norėdami prisijungti prie vietinio „Azurite“ saugyklos emuliatoriaus, nustatykite šią reikšmę:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Įdiekite reikiamus Pip paketus naudodami reikalavimų failą:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Reikalingi Pip paketai turi būti nurodyti šiame faile, kad įdiegus „Functions“ programą debesyje vykdymo aplinka galėtų užtikrinti, jog bus įdiegti tinkami paketai.

1. Norėdami patikrinti, ar viskas veikia tinkamai, galite paleisti „Functions“ vykdymo aplinką. Tam vykdykite šią komandą:

    ```sh
    func start
    ```

    Pamatysite, kad vykdymo aplinka paleidžiama ir praneša, jog nerado jokių funkcijų užduočių (trigerių).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Jei pasirodo užkardos pranešimas, suteikite prieigą, nes `func` programai reikia skaityti ir rašyti jūsų tinkle.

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
    > Šiuos įspėjimus galite ignoruoti, jei „Functions“ programa paleidžiama tinkamai ir pateikia veikiančių funkcijų sąrašą. Kaip minėta [šiame klausime „Microsoft Docs“ klausimų ir atsakymų svetainėje](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) įspėjimą galima ignoruoti.

1. Sustabdykite „Functions“ programą paspausdami `ctrl+c`.

1. Atidarykite dabartinį aplanką VS Code: paleiskite VS Code ir atidarykite šį aplanką arba vykdykite šią komandą:

    ```sh
    code .
    ```

    VS Code aptiks jūsų „Functions“ projektą ir parodys pranešimą:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Pranešimas](../../../../../translated_images/lt/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Įsitikinkite, kad VS Code terminale veikia „Python“ virtualioji aplinka. Jei reikia, ją išjunkite ir paleiskite iš naujo.

## IoT Hub įvykių aktyviklio kūrimas

„Functions“ programėlė yra jūsų serverless kodo pagrindas. Kad galėtumėte reaguoti į IoT Hub įvykius, prie šios programėlės galite pridėti IoT Hub aktyviklį. Šis aktyviklis turi prisijungti prie pranešimų srauto, siunčiamo į IoT Hub, ir į juos reaguoti. Kad gautų šį pranešimų srautą, aktyviklis turi prisijungti prie IoT Hub *su įvykių centru suderinamo galinio taško*.

IoT Hub pagrįstas kita „Azure“ paslauga, vadinama „Azure Event Hubs“. „Event Hubs“ yra paslauga, leidžianti siųsti ir gauti pranešimus, o IoT Hub ją išplečia, pridėdamas daiktų interneto įrenginiams skirtų funkcijų. Prisijungimas prie IoT Hub, norint skaityti pranešimus, yra toks pat kaip naudojant „Event Hubs“.

✅ Pasidomėkite: perskaitykite „Event Hubs“ apžvalgą, pateiktą [„Azure Event Hubs“ dokumentacijoje](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Kuo pagrindinės funkcijos panašios į IoT Hub funkcijas ir kuo skiriasi?

Kad daiktų interneto įrenginys galėtų prisijungti prie IoT Hub, jis turi naudoti slaptąjį raktą, kuris užtikrina, kad prisijungti galėtų tik leidimą turintys įrenginiai. Tas pats taikoma prisijungiant prie pranešimų skaitymo: jūsų kodui reikės ryšio eilutės, kurioje yra slaptasis raktas ir IoT Hub informacija.

> 💁 Numatytojoje gautoje ryšio eilutėje suteikiamos **iothubowner** teisės, kurios suteikia bet kuriam ją naudojančiam kodui visas IoT Hub teises. Geriausia jungtis naudojant mažiausio lygio būtinas teises. Tai bus aptarta kitoje pamokoje.

Kai aktyviklis prisijungs, funkcijos viduje esantis kodas bus iškviečiamas kiekvienam į IoT Hub siunčiamam pranešimui, neatsižvelgiant į tai, kuris įrenginys jį išsiuntė. Pranešimas aktyvikliui bus perduodamas kaip parametras.

### Užduotis – gauti su įvykių centru suderinamo galinio taško ryšio eilutę

1. VS Code terminale įvykdykite šią komandą, kad gautumėte IoT Hub su įvykių centru suderinamo galinio taško ryšio eilutę:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` į savo IoT Hub pavadinimą.

1. VS Code atidarykite `local.settings.json` failą. Įtraukite šią papildomą reikšmę į `Values` sekciją:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Pakeiskite `<connection string>` ankstesniame veiksme gauta reikšme. Kad tai būtų tinkamas JSON, po ankstesnės eilutės turėsite pridėti kablelį.

### Užduotis – sukurti įvykių aktyviklį

Dabar galite sukurti įvykių aktyviklį.

1. VS Code terminale, būdami `soil-moisture-trigger` aplanke, įvykdykite šią komandą:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Taip sukuriama nauja funkcija, pavadinta `iot-hub-trigger`. Aktyviklis prisijungs prie IoT Hub su įvykių centru suderinamo galinio taško, todėl galite naudoti įvykių centro aktyviklį. Specialaus IoT Hub aktyviklio nėra.

Taip aplanke `soil-moisture-trigger` bus sukurtas aplankas pavadinimu `iot-hub-trigger` , kuriame yra ši funkcija. Šiame aplanke bus šie failai:

* `__init__.py` – tai „Python“ kodo failas, kuriame yra aktyviklis; aplankui paversti „Python“ moduliu naudojama standartinė „Python“ failų vardų suteikimo tvarka.

    Šiame faile bus toks kodas:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Pagrindinė aktyviklio dalis yra `main` funkcija. Būtent ši funkcija iškviečiama gavus IoT Hub įvykius. Ši funkcija turi parametrą, pavadintą `event` , kuriame yra `EventHubEvent`Kiekvieną kartą, kai į IoT Hub siunčiamas pranešimas, ši funkcija iškviečiama ir tas pranešimas perduodamas kaip `event`kartu su ypatybėmis, atitinkančiomis anotacijas, kurias matėte ankstesnėje pamokoje.

    The core of this function logs the event.

* `function.json` – jame yra aktyviklio konfigūracija. Pagrindinė konfigūracija yra sekcijoje, pavadintoje `bindings`. Susiejimas – tai „Azure Functions“ ir kitų „Azure“ paslaugų ryšys. Ši funkcija turi įvesties susiejimą su įvykių centru – ji prisijungia prie įvykių centro ir gauna duomenis.

    > 💁 Taip pat galima naudoti išvesties susiejimus, kad funkcijos išvestis būtų siunčiama į kitą paslaugą. Pavyzdžiui, galite pridėti išvesties susiejimą su duomenų baze ir grąžinti iš funkcijos IoT Hub įvykį – jis bus automatiškai įterptas į duomenų bazę.

    ✅ Pasidomėkite: perskaitykite apie susiejimus dokumentacijoje [„Azure Functions“ aktyviklių ir susiejimų sąvokos](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Sekcijoje `bindings` pateikiama susiejimo konfigūracija. Svarbios šios reikšmės:

  * `"type": "eventHubTrigger"` – nurodo funkcijai klausytis įvykių iš įvykių centro
  * `"name": "events"` – tai parametro, naudojamo įvykių centro įvykiams, pavadinimas. Jis sutampa su parametro pavadinimu `main` funkcijoje „Python“ kode.
  * `"direction": "in"` – tai įvesties susiejimas; duomenys iš įvykių centro perduodami funkcijai
  * `"connection": ""` – nurodo parametro, iš kurio reikia nuskaityti ryšio eilutę, pavadinimą. Veikiant vietoje, šis parametras bus nuskaitomas iš failo `local.settings.json` .

    > 💁 Ryšio eilutės negalima saugoti faile `function.json` , ją reikia nuskaityti iš parametrų. Taip išvengsite netyčinio ryšio eilutės atskleidimo.

1. Dėl [„Azure Functions“ šablono klaidos](https://github.com/Azure/azure-functions-templates/issues/1250), lauke `function.json` nurodyta neteisinga reikšmė laukui `cardinality` . Pakeiskite šį lauką iš reikšmės `many` į reikšmę `one`:

    ```json
    "cardinality": "one",
    ```

1. Pakeiskite reikšmę `"connection"` faile `function.json` į naują reikšmę, kurią įtraukėte į `local.settings.json` failą:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Atminkite – čia turi būti nurodytas parametras, o ne pati ryšio eilutė.

1. Ryšio eilutėje yra reikšmė `eventHubName` , todėl šios reikšmės reikšmę faile `function.json` reikia išvalyti. Pakeiskite ją tuščia eilute:

    ```json
    "eventHubName": "",
    ```

### Užduotis – paleisti įvykių aktyviklį

1. Įsitikinkite, kad IoT Hub įvykių stebėjimo priemonė neveikia. Jei ji veikia tuo pačiu metu kaip „Functions“ programėlė, ši programėlė negalės prisijungti ir gauti įvykių.

    > 💁 Kelios programėlės gali prisijungti prie IoT Hub galinių taškų naudodamos skirtingas *vartotojų grupes*. Jos aptariamos vėlesnėje pamokoje.

1. Norėdami paleisti „Functions“ programėlę, VS Code terminale įvykdykite šią komandą:

    ```sh
    func start
    ```

    „Functions“ programėlė bus paleista ir aptiks funkciją `iot-hub-trigger` . Tada ji apdoros visus per pastarąją dieną į IoT Hub jau išsiųstus įvykius.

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

    Kiekvienas funkcijos iškvietimas išvestyje bus apgaubtas `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` bloku, todėl galėsite matyti, kiek pranešimų apdorota kiekvieno funkcijos iškvietimo metu.

1. Įsitikinkite, kad jūsų IoT įrenginys veikia. „Functions“ programėlėje matysite naujus dirvožemio drėgmės pranešimus.

1. Sustabdykite ir iš naujo paleiskite „Functions“ programėlę. Pamatysite, kad ji pakartotinai neapdoros anksčiau gautų pranešimų – apdoros tik naujus.

> 💁 VS Code taip pat palaiko „Functions“ derinimą. Galite nustatyti pertraukos taškus spustelėdami šalia kiekvienos kodo eilutės pradžios esančią paraštę arba padėję žymeklį ant kodo eilutės ir pasirinkę *Vykdyti –> Perjungti pertraukos tašką*, arba paspausdami `F9`. Derintuvą galite paleisti pasirinkę *Vykdyti –> Pradėti derinimą*, paspausdami `F5`arba pasirinkę *derinimo sritį* ir mygtuką **Pradėti derinimą** . Taip galėsite peržiūrėti apdorojamų įvykių informaciją.

#### Trikčių šalinimas

* Jei rodoma ši klaida:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Patikrinkite, ar veikia „Azurite“ ir ar faile `AzureWebJobsStorage` nustatėte `local.settings.json` reikšmę `UseDevelopmentStorage=true`.

* Jei rodoma ši klaida:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Patikrinkite, ar faile `cardinality` nustatėte `function.json` reikšmę `one`.

* Jei rodoma ši klaida:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Patikrinkite, ar faile `eventHubName` nustatėte `function.json` tuščią eilutę.

## Tiesioginių metodų užklausų siuntimas iš serverless kodo

Iki šiol „Functions“ programėlė klausėsi IoT Hub pranešimų naudodama su įvykių centru suderinamą galinį tašką. Dabar reikia siųsti komandas į IoT įrenginį. Tam naudojamas kitas ryšys su IoT Hub per *registro tvarkytuvę*. Registro tvarkytuvė yra įrankis, leidžiantis peržiūrėti, kurie įrenginiai užregistruoti IoT Hub, ir su jais susisiekti siunčiant pranešimus iš debesies į įrenginį, tiesioginių metodų užklausas arba atnaujinant įrenginio dvynį. Taip pat ja galima registruoti, atnaujinti arba ištrinti IoT įrenginius IoT Hub.

Norint prisijungti prie registro tvarkytuvės, reikia ryšio eilutės.

### Užduotis – gauti registro tvarkytuvės ryšio eilutę

1. Norėdami gauti ryšio eilutę, įvykdykite šią komandą:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` į savo IoT Hub pavadinimą.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code atidarykite `local.settings.json` failą. Įtraukite šią papildomą reikšmę į `Values` sekciją:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Pakeiskite `<connection string>` ankstesniame veiksme gauta reikšme. Kad tai būtų tinkamas JSON, po ankstesnės eilutės turėsite pridėti kablelį.

### Užduotis – siųsti įrenginiui tiesioginio metodo užklausą

1. Registro tvarkytuvės SDK pasiekiamas kaip „Pip“ paketas. Įtraukite šią eilutę į `requirements.txt` failą, kad pridėtumėte šio paketo priklausomybę:

    ```sh
    azure-iot-hub
    ```

1. Įsitikinkite, kad VS Code terminale aktyvinta virtualioji aplinka, ir įvykdykite šią komandą „Pip“ paketams įdiegti:

    ```sh
    pip install -r requirements.txt
    ```

1. Įtraukite šiuos importus į `__init__.py` failą:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Taip importuojamos kelios sistemos bibliotekos, taip pat bibliotekos, skirtos sąveikauti su registro tvarkytuve ir siųsti tiesioginių metodų užklausas.

1. Pašalinkite kodą iš `main` metodo, bet palikite patį metodą.

1. Metode `main` įtraukite šį kodą:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Šis kodas ištraukia įvykio turinį, kuriame yra IoT įrenginio atsiųstas JSON pranešimas.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Po šiuo kodu įtraukite šį kodą:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Šis kodas iš pranešimo gauna dirvožemio drėgmės reikšmę. Tada jis patikrina dirvožemio drėgmę ir, atsižvelgdamas į reikšmę, sukuria pagalbinę tiesioginio metodo užklausos klasę, skirtą metodui `relay_on` arba `relay_off` tiesioginiam metodui. Metodo užklausai nereikia duomenų turinio, todėl siunčiamas tuščias JSON dokumentas.

1. Po šiuo kodu įtraukite šį kodą:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Šis kodas įkelia `REGISTRY_MANAGER_CONNECTION_STRING` iš failo `local.settings.json` . Šiame faile esančios reikšmės prieinamos kaip aplinkos kintamieji; jas galima nuskaityti naudojant funkciją `os.environ` , kuri grąžina visų aplinkos kintamųjų žodyną.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Po tuo pridėkite šį kodą:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Šis kodas nurodo registrų tvarkytuvui siųsti tiesioginio metodo užklausą į įrenginį, kuris išsiuntė telemetrijos duomenis.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Paleiskite Functions programą ir įsitikinkite, kad jūsų IoT įrenginys siunčia duomenis. Matysite apdorojamus pranešimus ir siunčiamas tiesioginio metodo užklausas. Kiškite dirvožemio drėgmės jutiklį į dirvožemį ir ištraukite jį, kad pamatytumėte, kaip keičiasi reikšmės, o relė įsijungia ir išsijungia.

> 💁 Šį kodą rasite aplanke [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Įdiekite savo serverless kodą debesyje

Dabar jūsų kodas veikia vietinėje aplinkoje, todėl kitas žingsnis – įdiegti Functions programą debesyje.

### Užduotis – sukurti debesijos išteklius

Jūsų Functions programą reikia įdiegti į Azure esantį Functions App išteklių, kuris bus jūsų IoT Hub sukurtos išteklių grupės viduje. Taip pat Azure turėsite sukurti saugyklos paskyrą, kuri pakeis vietinėje aplinkoje veikiantį emuliatorių.

1. Vykdykite šią komandą, kad sukurtumėte saugyklos paskyrą:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Pakeiskite `<storage_name>` saugyklos paskyros pavadinimu. Jis turi būti unikalus visame pasaulyje, nes tampa saugyklos paskyrai pasiekti naudojamo URL dalimi. Šiam pavadinimui galima naudoti tik mažąsias raides ir skaičius, jokių kitų simbolių, o jo ilgis negali viršyti 24 simbolių. Naudokite, pavyzdžiui, `sms` ir pabaigoje pridėkite unikalų identifikatorių, pavyzdžiui, atsitiktinių žodžių ar savo vardą.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Vykdykite šią komandą, kad sukurtumėte Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Pakeiskite `<location>` vieta, kurią naudojote kurdami išteklių grupę ankstesnėje pamokoje.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Užduotis – įkelti programos parametrus

Kurdami savo Functions programą, išsaugojote kelis parametrus `local.settings.json` faile, skirtame IoT Hub ryšio eilutėms. Juos reikia įrašyti į Azure esančios Function App programos parametrus, kad jūsų kodas galėtų juos naudoti.

> 🎓 `local.settings.json` failas skirtas tik vietinės aplinkos kūrimo parametrams, todėl jo nereikėtų įtraukti į šaltinio kodo valdymo sistemą, pvz., GitHub. Įdiegus debesyje naudojami programos parametrai. Programos parametrai yra debesyje saugomos rakto/reikšmės poros; jie nuskaitomi iš aplinkos kintamųjų jūsų kode arba vykdymo aplinkoje, kai kodas jungiasi prie IoT Hub.

1. Vykdykite šią komandą, kad nustatytumėte `IOT_HUB_CONNECTION_STRING` parametrą Function App programos parametruose:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Pakeiskite `<functions_app_name>` pavadinimu, kurį naudojote savo Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Pakartokite ankstesnį veiksmą, bet nustatykite `REGISTRY_MANAGER_CONNECTION_STRING` reikšmę pagal atitinkamą reikšmę iš jūsų `local.settings.json` failo.

Vykdant šias komandas taip pat bus pateiktas visų Function App programos parametrų sąrašas. Jį galite naudoti norėdami patikrinti, ar reikšmės nustatytos teisingai.

> 💁 Matysite, kad reikšmė jau nustatyta parametrui `AzureWebJobsStorage`. Jūsų `local.settings.json` faile šiai reikšmei buvo nustatytas vietinės saugyklos emuliatorius. Kurdami Functions App, kaip parametrą nurodėte saugyklos paskyrą, todėl ši reikšmė automatiškai nustatoma šiam parametrui.

### Užduotis – įdiegti Functions App debesyje

Dabar, kai Functions App paruošta, galite įdiegti savo kodą.

1. Vykdykite šią komandą iš VS Code terminalo, kad publikuotumėte savo Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Pakeiskite `<functions_app_name>` pavadinimu, kurį naudojote savo Functions App.

Kodas bus supakuotas ir nusiųstas į Functions App, kur bus įdiegtas ir paleistas. Konsolėje bus pateikta daug išvesties, o pabaigoje – diegimo patvirtinimas ir įdiegtų funkcijų sąrašas. Šiuo atveju sąraše bus tik trigeris.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Įsitikinkite, kad jūsų IoT įrenginys veikia. Pakeiskite drėgmės lygį reguliuodami dirvožemio drėgnumą arba kišdami jutiklį į dirvožemį ir ištraukdami jį. Matysite, kaip keičiantis dirvožemio drėgnumui relė įsijungia ir išsijungia.

---

## 🚀 Iššūkis

Ankstesnėje pamokoje relės veikimo laiką valdėte atsisakydami MQTT pranešimų prenumeratos, kol relė buvo įjungta ir dar trumpą laiką po jos išjungimo. Čia šio būdo naudoti negalite – negalite atsisakyti IoT Hub trigerio prenumeratos.

Pagalvokite, kaip kitaip galėtumėte tai valdyti savo Functions App.

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie serverless computing skaitykite [Wikipedia puslapyje apie serverless computing](https://wikipedia.org/wiki/Serverless_computing)
* Skaitykite apie serverless naudojimą Azure platformoje ir daugiau pavyzdžių rasite [Azure tinklaraščio įraše „Go serverless for your IoT needs“](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Daugiau apie Azure Functions sužinokite [Azure Functions YouTube kanale](https://www.youtube.com/c/AzureFunctions)

## Užduotis

[Pridėkite rankinį relės valdymą](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->