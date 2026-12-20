# Преместете логиката на приложението си в облака

![Общ преглед на урока в скицирана бележка](../../../../../translated_images/bg/lesson-9.dfe99c8e891f48e1.webp)

> Скицата е от [Nitya Narasimhan](https://github.com/nitya). Щракнете върху изображението за по-голяма версия.


Този урок беше представен като част от [поредицата IoT for Beginners, проект 2 – цифрово земеделие](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) от [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Управлявайте IoT устройството си с безсървърен код](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Тест преди урока

[Тест преди урока](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Въведение

В предишния урок научихте как да свържете наблюдението на влажността на почвата на растенията и управлението на релето с базирана в облака IoT услуга. Следващата стъпка е да преместите в облака сървърния код, който управлява времето на работа на релето. В този урок ще научите как да направите това с помощта на безсървърни функции.

В този урок ще разгледаме:

* [Какво означава безсървърно?](#what-is-serverless)
* [Създаване на безсървърно приложение](#create-a-serverless-application)
* [Създаване на тригер за събития от IoT Hub](#create-an-iot-hub-event-trigger)
* [Изпращане на заявки за директни методи от безсървърен код](#send-direct-method-requests-from-serverless-code)
* [Разгръщане на безсървърния код в облака](#deploy-your-serverless-code-to-the-cloud)

## Какво означава безсървърно?

Безсървърните изчисления включват създаването на малки блокове код, които се изпълняват в облака в отговор на различни видове събития. Когато настъпи събитието, кодът ви се изпълнява и получава данни за събитието. Тези събития могат да бъдат от най-различни източници, включително уеб заявки, съобщения, поставени в опашка, промени в данни в база данни или съобщения, изпратени до IoT услуга от IoT устройства.

![Събития, изпращани от IoT услуга към безсървърна услуга и обработвани едновременно от множество изпълнявани функции](../../../../../translated_images/bg/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Ако вече сте използвали тригери в база данни, можете да си представите това като същото — код, задействан от събитие, например вмъкване на ред.

![Когато много събития се изпращат едновременно, безсървърната услуга мащабира капацитета си, за да ги обработи всички едновременно](../../../../../translated_images/bg/serverless-scaling.f8c769adf0413fd1.webp)

Кодът ви се изпълнява само когато настъпи събитието; през останалото време нищо не поддържа кода ви активен. Събитието настъпва, кодът ви се зарежда и изпълнява. Това прави безсървърните решения изключително мащабируеми — ако много събития настъпят едновременно, доставчикът на облачни услуги може да изпълни функцията ви толкова пъти едновременно, колкото е необходимо, на всички налични сървъри. Недостатъкът е, че ако трябва да споделяте информация между събитията, ще трябва да я запазвате някъде, например в база данни, вместо да я съхранявате в паметта.

Кодът ви е написан като функция, която получава подробности за събитието като параметър. Можете да използвате широк набор от езици за програмиране, за да пишете тези безсървърни функции.

> 🎓 Безсървърните решения се наричат още функции като услуга (FaaS) тъй като всеки тригер за събитие се реализира като функция в кода.

Въпреки името си, безсървърните решения всъщност използват сървъри. Името произлиза от факта, че като разработчик не е нужно да се грижите за сървърите, необходими за изпълнението на кода ви — важното е само той да се изпълнява в отговор на събитие. Доставчикът на облачни услуги осигурява безсървърна *среда за изпълнение* която управлява разпределянето на сървъри, мрежи, хранилище, процесорно време, памет и всичко останало, необходимо за изпълнението на кода ви. При този модел не плащате за сървър, тъй като няма отделен сървър. Вместо това плащате за времето, през което се изпълнява кодът ви, и за използваното количество памет.

> 💰 Безсървърните решения са един от най-евтините начини за изпълнение на код в облака. Например, към момента на писане един доставчик на облачни услуги позволява всички ваши безсървърни функции да бъдат изпълнени общо 1 000 000 пъти месечно, преди да започне да ви таксува, а след това таксува по$0.20 за всеки 1 000 000 изпълнения. Когато кодът ви не се изпълнява, не плащате.

За разработчиците на IoT безсървърният модел е идеален. Можете да напишете функция, която се извиква в отговор на съобщения, изпратени от всяко IoT устройство, свързано с хостваната в облака IoT услуга. Кодът ви ще обработва всички изпратени съобщения, но ще се изпълнява само когато е необходимо.

✅ Прегледайте кода, който написахте като сървърен код за прослушване на съобщения през MQTT. Как би могъл да се изпълнява в облака с помощта на безсървърни решения? Как мислите, че трябва да се промени кодът, за да поддържа безсървърни изчисления?

> 💁 Безсървърният модел се разпространява и към други облачни услуги, освен тези за изпълнение на код. Например в облака се предлагат безсървърни бази данни с модел на таксуване, при който плащате за всяка заявка към базата данни, например заявка за извличане или вмъкване, обикновено според обема работа, необходим за обслужването ѝ. Например, извличането на един ред по първичен ключ струва по-малко от сложна операция, която свързва много таблици и връща хиляди редове.

## Създаване на безсървърно приложение

Услугата на Microsoft за безсървърни изчисления се нарича Azure Functions.

![Логото на Azure Functions](../../../../../translated_images/bg/azure-functions-logo.1cfc8e3204c9c44a.webp)

Краткото видео по-долу представя Azure Functions

[![Обзорно видео за Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Щракнете върху изображението по-горе, за да гледате видео

✅ Отделете малко време за проучване и прочетете общия преглед на Azure Functions в [документацията на Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

За да пишете Azure Functions, започвате с приложение Azure Functions на избрания от вас език. По подразбиране Azure Functions поддържа Python, JavaScript, TypeScript, C#, F#, Java и Powershell. В този урок ще научите как да напишете приложение Azure Functions на Python.

> 💁 Azure Functions поддържа и персонализирани обработчици, така че можете да пишете функциите си на всеки език, който поддържа HTTP заявки, включително по-стари езици като COBOL.

Приложенията Functions се състоят от един или повече *тригери* — функции, които реагират на събития. В едно приложение Functions можете да имате няколко тригера, които споделят обща конфигурация. Например в конфигурационния файл на приложението Functions можете да зададете данните за свързване с IoT Hub, а всички функции в приложението могат да ги използват, за да се свързват и да прослушват събития.

### Задача — инсталиране на инструментите на Azure Functions

> Към момента на писане инструментите за код на Azure Functions не работят напълно на Apple Silicon с проекти на Python. Вместо това ще трябва да използвате Mac с процесор Intel, компютър с Windows или компютър с Linux.

Едно от големите предимства на Azure Functions е, че можете да ги изпълнявате локално. Същата среда за изпълнение, която се използва в облака, може да се стартира на компютъра ви. Така можете да пишете код, който реагира на IoT съобщения, и да го изпълнявате локално. Можете дори да отстранявате грешки в кода, докато се обработват събития. Когато сте доволни от кода си, можете да го разгърнете в облака.

Инструментите на Azure Functions се предлагат като CLI, наречен Azure Functions Core Tools.

1. Инсталирайте основните инструменти на Azure Functions, като следвате инструкциите в [документацията за Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Инсталирайте разширението Azure Functions за VS Code. То предоставя поддръжка за създаване, отстраняване на грешки и разгръщане на функции на Azure. Вижте [документацията за разширението Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) за инструкции как да инсталирате това разширение във VS Code.

Когато разгръщате приложението Azure Functions в облака, то трябва да използва малко облачно хранилище за съхраняване на неща като файловете на приложението и регистрационните файлове. Когато изпълнявате приложението Functions локално, все пак трябва да се свържете с облачно хранилище, но вместо да използвате истинско облачно хранилище, можете да използвате емулатор на хранилище, наречен [Azurite](https://github.com/Azure/Azurite). Той се изпълнява локално, но действа като облачно хранилище.

> 🎓 В Azure хранилището, използвано от Azure Functions, е Azure Storage Account. Тези акаунти могат да съхраняват файлове, блобове, данни в таблици или данни в опашки. Един акаунт за съхранение може да се споделя между много приложения, например приложение Functions и уеб приложение.

1. Azurite е приложение Node.js, затова ще трябва да инсталирате Node.js. Инструкциите за изтегляне и инсталиране са на [уебсайта на Node.js](https://nodejs.org/). Ако използвате Mac, можете да го инсталирате и чрез [Homebrew](https://formulae.brew.sh/formula/node).

1. Инсталирайте Azurite със следната команда (`npm` е инструмент, който се инсталира заедно с Node.js):

    ```sh
    npm install -g azurite
    ```

1. Създайте папка с име `azurite` която Azurite да използва за съхраняване на данни:

    ```sh
    mkdir azurite
    ```

1. Стартирайте Azurite и му посочете тази нова папка:

    ```sh
    azurite --location azurite
    ```

    Емулаторът за съхранение Azurite ще се стартира и ще е готов за свързване с локалната среда за изпълнение на Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Задача — създаване на проект Azure Functions

CLI на Azure Functions може да се използва за създаване на ново приложение Functions.

1. Създайте папка за приложението Functions и отворете тази папка. Наречете я `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Създайте виртуална среда на Python в тази папка:

    ```sh
    python3 -m venv .venv
    ```

1. Активирайте виртуалната среда:

    * В Windows:
        * Ако използвате командния ред или командния ред в Windows Terminal, изпълнете:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ако използвате PowerShell, изпълнете:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * В macOS или Linux изпълнете:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Тези команди трябва да се изпълняват от същото местоположение, от което сте изпълнили командата за създаване на виртуалната среда. Никога няма да се налага да отваряте папката `.venv` ; винаги изпълнявайте командата за активиране, както и командите за инсталиране на пакети или изпълнение на код, от папката, в която сте създали виртуалната среда.

1. Изпълнете следната команда, за да създадете приложение Functions в тази папка:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    Така в текущата папка ще бъдат създадени три файла:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Файлът `local.settings.json` съдържа настройка за акаунта за съхранение, който ще използва приложението Functions. По подразбиране тази настройка е празна и трябва да бъде зададена. За да се свържете с локалния емулатор на хранилище Azurite, задайте следната стойност:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Инсталирайте необходимите Pip пакети с помощта на файла с изискванията:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Необходимите Pip пакети трябва да са посочени в този файл, така че при разгръщане на приложението Functions в облака средата за изпълнение да може да инсталира правилните пакети.

1. За да проверите дали всичко работи правилно, можете да стартирате средата за изпълнение на Functions. Изпълнете следната команда:

    ```sh
    func start
    ```

    Ще видите как средата за изпълнение се стартира и съобщава, че не са открити тригери на функции за задания (тригери).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Ако се появи известие от защитната стена, разрешете достъп, тъй като `func` приложението трябва да може да чете и записва в мрежата ви.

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
    > Можете да ги игнорирате, стига приложението Functions да се стартира правилно и да покаже изпълняваните функции. Както е посочено в [този въпрос в Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) можете да го игнорирате.

1. Спрете приложението Functions, като натиснете `ctrl+c`.

1. Отворете текущата папка във VS Code — или като стартирате VS Code и след това отворите тази папка, или като изпълните следната команда:

    ```sh
    code .
    ```

    VS Code ще разпознае проекта Functions и ще покаже известие със следния текст:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Известието](../../../../../translated_images/bg/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Уверете се, че виртуалната среда на Python работи в терминала на VS Code. Спрете я и я стартирайте отново, ако е необходимо.

## Създаване на тригер за събития на IoT Hub

Приложението Functions е обвивката на вашия безсървърен код. За да реагирате на събития от IoT Hub, можете да добавите тригер за IoT Hub към това приложение. Този тригер трябва да се свърже с потока от съобщения, изпращани към IoT Hub, и да реагира на тях. За да получи този поток от съобщения, тригерът трябва да се свърже с *съвместимата с Event Hub крайна точка*.

IoT Hub се основава на друга услуга на Azure, наречена Azure Event Hubs. Event Hubs е услуга, която ви позволява да изпращате и получавате съобщения; IoT Hub разширява тази функционалност, като добавя възможности за IoT устройства. Начинът за свързване и прочитане на съобщения от IoT Hub е същият като при използване на Event Hubs.

✅ Проучете темата: Прочетете общия преглед на Event Hubs в [документацията за Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Как се сравняват основните възможности с тези на IoT Hub?

За да се свърже IoT устройство с IoT Hub, то трябва да използва таен ключ, който гарантира, че могат да се свързват само разрешени устройства. Същото важи и при свързване за прочитане на съобщения: кодът ви ще се нуждае от низ за връзка, съдържащ таен ключ, както и подробности за IoT Hub.

> 💁 Низът за връзка по подразбиране, който получавате, има разрешения **iothubowner** които дават на всеки код, използващ го, пълни разрешения в IoT Hub. В идеалния случай трябва да се свързвате с най-ниското необходимо ниво на разрешения. Това ще бъде разгледано в следващия урок.

След като тригерът се свърже, кодът във функцията ще се извиква за всяко съобщение, изпратено към IoT Hub, независимо от устройството, което го е изпратило. Съобщението ще бъде предадено на тригера като параметър.

### Задача – получаване на низа за връзка към съвместимата с Event Hub крайна точка

1. В терминала на VS Code изпълнете следната команда, за да получите низа за връзка към съвместимата с Event Hub крайна точка на IoT Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Заменете `<hub_name>` с името, което сте използвали за вашия IoT Hub.

1. Във VS Code отворете файла `local.settings.json` . Добавете следната допълнителна стойност в раздела `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Заменете `<connection string>` със стойността от предишната стъпка. Трябва да добавите запетая след предишния ред, за да се получи валиден JSON.

### Задача – създаване на тригер за събития

Сега сте готови да създадете тригера за събития.

1. В терминала на VS Code изпълнете следната команда от папката `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Това създава нова функция, наречена `iot-hub-trigger`. Тригерът ще се свърже със съвместимата с Event Hub крайна точка на IoT Hub, затова можете да използвате тригер за Event Hub. Няма отделен тригер специално за IoT Hub.

Това ще създаде папка в папката `soil-moisture-trigger` с име `iot-hub-trigger` която съдържа тази функция. В тази папка ще има следните файлове:

* `__init__.py` - това е файлът с код на Python, който съдържа тригера и използва стандартната конвенция за именуване на файлове в Python, за да превърне тази папка в модул на Python.

    Този файл ще съдържа следния код:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Ядрото на тригера е функцията `main` . Именно тази функция се извиква със събитията от IoT Hub. Тази функция има параметър, наречен `event` който съдържа `EventHubEvent`. Всеки път, когато се изпрати съобщение към IoT Hub, тази функция се извиква и съобщението се предава като `event`заедно със свойства, съответстващи на анотациите, които видяхте в предишния урок.

    The core of this function logs the event.

* `function.json` - това съдържа конфигурацията на тригера. Основната конфигурация е в раздел, наречен `bindings`. Обвързване е терминът за връзка между Azure Functions и други услуги на Azure. Тази функция има входящо обвързване с event hub – свързва се с event hub и получава данни.

    > 💁 Можете да имате и изходящи обвързвания, така че изходът от функция да се изпраща към друга услуга. Например можете да добавите изходящо обвързване към база данни и да върнете събитието от IoT Hub от функцията; то автоматично ще бъде добавено в базата данни.

    ✅ Проучете темата: Прочетете за обвързванията в документацията за [концепциите за тригери и обвързвания в Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Разделът `bindings` включва конфигурацията на обвързването. Интерес представляват следните стойности:

  * `"type": "eventHubTrigger"` - това указва на функцията, че трябва да слуша за събития от Event Hub
  * `"name": "events"` - това е името на параметъра, който да се използва за събитията от Event Hub. То съвпада с името на параметъра във функцията `main` в кода на Python.
  * `"direction": "in"` - това е входящо обвързване; данните от event hub постъпват във функцията
  * `"connection": ""` - това определя името на настройката, от която да се прочете низът за връзка. При локално изпълнение тази настройка ще се прочете от файла `local.settings.json` .

    > 💁 Низът за връзка не може да се съхранява във файла `function.json` , а трябва да се прочете от настройките. Така се предотвратява случайното разкриване на низа за връзка.

1. Поради [грешка в шаблона на Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), `function.json` има неправилна стойност за полето `cardinality` . Променете стойността на това поле от `many` на `one`:

    ```json
    "cardinality": "one",
    ```

1. Актуализирайте стойността на `"connection"` във файла `function.json` така че да сочи към новата стойност, която добавихте във файла `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Не забравяйте – тук трябва да посочите настройката, а не да зададете самия низ за връзка.

1. Низът за връзка съдържа стойността `eventHubName` , затова стойността за нея във файла `function.json` трябва да бъде изчистена. Задайте празен низ за тази стойност:

    ```json
    "eventHubName": "",
    ```

### Задача – изпълнение на тригера за събития

1. Уверете се, че мониторът на събитията на IoT Hub не работи. Ако той работи едновременно с приложението Functions, приложението Functions няма да може да се свърже и да обработва събития.

    > 💁 Няколко приложения могат да се свързват към крайните точки на IoT Hub, като използват различни *потребителски групи*. Те ще бъдат разгледани в следващ урок.

1. За да стартирате приложението Functions, изпълнете следната команда от терминала на VS Code

    ```sh
    func start
    ```

    Приложението Functions ще се стартира и ще открие функцията `iot-hub-trigger` . След това ще обработи всички събития, изпратени към IoT Hub през последния ден.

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

    Всяко извикване на функцията ще бъде оградено от блок `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` в изхода, за да можете да видите колко съобщения са били обработени при всяко извикване на функцията.

1. Уверете се, че IoT устройството ви работи. В приложението Functions ще се появят нови съобщения за влажността на почвата.

1. Спрете и рестартирайте приложението Functions. Ще видите, че то няма да обработва отново предишни съобщения, а ще обработва само новите.

> 💁 VS Code поддържа и отстраняване на грешки във Functions. Можете да зададете точки на прекъсване, като щракнете върху полето до началото на всеки ред код или поставите курсора върху ред с код и изберете *Изпълнение –> Превключване на точка на прекъсване*, или натиснете `F9`. Можете да стартирате програмата за отстраняване на грешки, като изберете *Изпълнение –> Стартиране на отстраняването на грешки*, натиснете `F5`или изберете панела *Изпълнение и отстраняване на грешки* и след това бутона **Стартиране на отстраняването на грешки** . Така ще можете да видите подробностите за обработваните събития.

#### Отстраняване на неизправности

* Ако получите следната грешка:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Проверете дали Azurite работи и дали сте задали стойността `AzureWebJobsStorage` във файла `local.settings.json` на `UseDevelopmentStorage=true`.

* Ако получите следната грешка:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Проверете дали сте задали стойността `cardinality` във файла `function.json` на `one`.

* Ако получите следната грешка:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Проверете дали сте задали стойността `eventHubName` във файла `function.json` на празен низ.

## Изпращане на заявки за директни методи от безсървърен код

Досега приложението Functions слушаше съобщения от IoT Hub чрез съвместимата с Event Hub крайна точка. Сега трябва да изпращате команди към IoT устройството. Това става чрез друга връзка към IoT Hub посредством *Registry Manager*. Registry Manager е инструмент, който ви позволява да виждате кои устройства са регистрирани в IoT Hub и да комуникирате с тях чрез изпращане на съобщения от облака към устройството, заявки за директни методи или актуализиране на съответстващия близнак на устройството. Можете също да го използвате, за да регистрирате, актуализирате или изтривате IoT устройства от IoT Hub.

За да се свържете с Registry Manager, ви е необходим низ за връзка.

### Задача – получаване на низа за връзка към Registry Manager

1. За да получите низа за връзка, изпълнете следната команда:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Заменете `<hub_name>` с името, което сте използвали за вашия IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. Във VS Code отворете файла `local.settings.json` . Добавете следната допълнителна стойност в раздела `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Заменете `<connection string>` със стойността от предишната стъпка. Трябва да добавите запетая след предишния ред, за да се получи валиден JSON.

### Задача – изпращане на заявка за директен метод към устройство

1. SDK за Registry Manager е достъпен чрез пакет Pip. Добавете следния ред във файла `requirements.txt` , за да добавите зависимост от този пакет:

    ```sh
    azure-iot-hub
    ```

1. Уверете се, че виртуалната среда е активирана в терминала на VS Code, и изпълнете следната команда, за да инсталирате пакетите Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Добавете следните импортирания във файла `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Това импортира някои системни библиотеки, както и библиотеките за работа с Registry Manager и изпращане на заявки за директни методи.

1. Премахнете кода от метода `main` , но оставете самия метод.

1. В метода `main` добавете следния код:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Този код извлича тялото на събитието, което съдържа JSON съобщението, изпратено от IoT устройството.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Под него добавете следния код:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Този код получава влажността на почвата от съобщението. След това проверява влажността на почвата и в зависимост от стойността създава помощен клас за заявката за директен метод за `relay_on` или `relay_off` директния метод. Заявката за метод не се нуждае от полезен товар, затова се изпраща празен JSON документ.

1. Под това добавете следния код:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Този код зарежда `REGISTRY_MANAGER_CONNECTION_STRING` из файла `local.settings.json` . Стойностите в този файл стават достъпни като променливи на средата и могат да бъдат прочетени чрез функцията `os.environ` , която връща речник с всички променливи на средата.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Под това добавете следния код:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Този код указва на мениджъра на регистъра да изпрати заявката за директен метод до устройството, което е изпратило телеметричните данни.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Стартирайте приложението Functions и се уверете, че устройството ви IoT изпраща данни. Ще виждате как съобщенията се обработват и се изпращат заявки за директен метод. Премествайте сензора за влажност на почвата навътре и навън от почвата, за да видите как стойностите се променят и релето се включва и изключва

> 💁 Можете да намерите този код в папката [код/функции](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Разгръщане на безсървърния ви код в облака

Кодът ви вече работи локално, затова следващата стъпка е да разгърнете приложението Functions в облака.

### Задача — създаване на облачните ресурси

Приложението Functions трябва да бъде разгърнато в ресурс от тип Functions App в Azure, в групата ресурси, която създадохте за IoT Hub. Освен това в Azure трябва да създадете акаунт за съхранение, който да замени емулирания акаунт, работещ локално.

1. Изпълнете следната команда, за да създадете акаунт за съхранение:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Заменете `<storage_name>` с име за акаунта си за съхранение. То трябва да бъде уникално в глобален мащаб, тъй като е част от URL адреса, използван за достъп до акаунта за съхранение. Името може да съдържа само малки букви и цифри, без други символи, и не може да е по-дълго от 24 знака. Използвайте нещо като `sms` и добавете накрая уникален идентификатор, например произволни думи или името си.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Изпълнете следната команда, за да създадете приложение Functions:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Заменете `<location>` с местоположението, което сте използвали при създаването на групата ресурси в предишния урок.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Задача — качване на настройките на приложението

При разработването на приложението Functions сте съхранили някои настройки във файла `local.settings.json` за низовете за връзка с IoT Hub. Те трябва да бъдат записани в настройките на приложението в приложението Functions в Azure, за да може кодът ви да ги използва.

> 🎓 Файлът `local.settings.json` е предназначен само за локални настройки за разработка и не бива да се добавя към системи за контрол на версиите на изходния код, като GitHub. При разгръщане в облака се използват настройките на приложението. Настройките на приложението са двойки ключ/стойност, хоствани в облака, които се четат от променливи на средата — от кода ви или от средата за изпълнение при свързването на кода с IoT Hub.

1. Изпълнете следната команда, за да зададете `IOT_HUB_CONNECTION_STRING` настройката в настройките на приложението Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Заменете `<functions_app_name>` с името, което сте използвали за приложението Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Повторете горната стъпка, но задайте стойността на `REGISTRY_MANAGER_CONNECTION_STRING` на съответната стойност от файла `local.settings.json` .

Когато изпълните тези команди, те ще изведат и списък с всички настройки на приложението за приложението Functions. Можете да го използвате, за да проверите дали стойностите ви са зададени правилно.

> 💁 Ще видите, че за `AzureWebJobsStorage`вече е зададена стойност. Във файла `local.settings.json` тази стойност беше зададена за използване на локалния емулатор за съхранение. При създаването на приложението Functions сте подали акаунта за съхранение като параметър и тази настройка се задава автоматично.

### Задача — разгръщане на приложението Functions в облака

След като приложението Functions е готово, можете да разгърнете кода си.

1. Изпълнете следната команда от терминала на VS Code, за да публикувате приложението Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Заменете `<functions_app_name>` с името, което сте използвали за приложението Functions.

Кодът ще бъде пакетиран и изпратен до приложението Functions, където ще бъде разгърнат и стартиран. В конзолата ще има доста изходни данни, които завършват с потвърждение за разгръщането и списък на разгърнатите функции. В този случай списъкът ще съдържа само тригера.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Уверете се, че устройството ви IoT работи. Променяйте нивото на влажност, като регулирате влажността на почвата или местите сензора навътре и навън от почвата. Ще виждате как релето се включва и изключва при промяна на влажността на почвата.

---

## 🚀 Предизвикателство

В предишния урок управлявахте времето на работа на релето, като прекратявахте абонамента за MQTT съобщения, докато релето беше включено и за кратко след изключването му. Тук не можете да използвате този метод — не можете да прекратите абонамента за IoT Hub тригера.

Помислете за различни начини да се справите с това в приложението Functions.

## Тест след лекцията

[Тест след лекцията](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Преглед и самостоятелно учене

* Научете повече за безсървърните изчисления на [страницата за безсървърните изчисления в Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* Прочетете за използването на безсървърни решения в Azure и разгледайте още примери в [публикацията в блога на Azure „Go serverless for your IoT needs“](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Научете повече за Azure Functions в [YouTube канала на Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Задание

[Добавяне на ръчно управление на релето](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->