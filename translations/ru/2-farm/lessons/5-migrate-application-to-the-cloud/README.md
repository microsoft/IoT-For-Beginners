# Перенесите логику приложения в облако

![Обзор этого урока в виде скетчноута](../../../../../translated_images/ru/lesson-9.dfe99c8e891f48e1.webp)

> Скетчноут: [Нитья Нарасимхан](https://github.com/nitya). Нажмите на изображение, чтобы увеличить его.


Этот урок был проведен в рамках серии [«IoT для начинающих. Проект 2 — цифровое сельское хозяйство»](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) от [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Управление устройством IoT с помощью бессерверного кода](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Тест перед уроком

[Тест перед уроком](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Введение

На прошлом уроке вы узнали, как подключить мониторинг влажности почвы и управление реле на вашем устройстве к облачному сервису IoT. Следующий шаг — перенести в облако серверный код, управляющий временем включения реле. На этом уроке вы узнаете, как это сделать с помощью бессерверных функций.

На этом уроке мы рассмотрим:

* [Что такое бессерверные вычисления?](#what-is-serverless)
* [Создание бессерверного приложения](#create-a-serverless-application)
* [Создание триггера событий IoT Hub](#create-an-iot-hub-event-trigger)
* [Отправка запросов прямого вызова метода из бессерверного кода](#send-direct-method-requests-from-serverless-code)
* [Развертывание бессерверного кода в облаке](#deploy-your-serverless-code-to-the-cloud)

## Что такое бессерверные вычисления?

Бессерверные вычисления подразумевают создание небольших блоков кода, которые выполняются в облаке в ответ на события разных типов. Когда происходит событие, запускается ваш код, которому передаются сведения об этом событии. Источником таких событий могут быть самые разные вещи: веб-запросы, сообщения в очереди, изменения данных в базе данных или сообщения, отправленные устройствами IoT в сервис IoT.

![События передаются из сервиса IoT в бессерверный сервис и обрабатываются одновременно несколькими функциями](../../../../../translated_images/ru/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Если вы раньше использовали триггеры баз данных, можете считать, что здесь работает тот же принцип: код запускается событием, например добавлением строки.

![Когда одновременно поступает много событий, бессерверный сервис масштабируется, чтобы обрабатывать их все параллельно](../../../../../translated_images/ru/serverless-scaling.f8c769adf0413fd1.webp)

Ваш код запускается только при наступлении события; в остальное время он не работает. Происходит событие, код загружается и выполняется. Благодаря этому бессерверные системы легко масштабируются: если одновременно происходит много событий, поставщик облачных услуг может запустить вашу функцию необходимое количество раз на любых доступных ему серверах. Недостаток такого подхода в том, что для обмена информацией между событиями ее нужно где-то сохранять, например в базе данных, а не хранить в памяти.

Ваш код оформляется как функция, получающая сведения о событии в качестве параметра. Для написания таких бессерверных функций можно использовать множество языков программирования.

> 🎓 Бессерверные вычисления также называют функциями как услугой (FaaS) поскольку обработчик каждого события реализован в виде функции в коде.

Несмотря на название, в бессерверных вычислениях действительно используются серверы. Такое название объясняется тем, что разработчику не нужно заботиться о серверах, необходимых для выполнения кода: важно лишь, чтобы код запускался в ответ на событие. Поставщик облачных услуг предоставляет бессерверную *среду выполнения* которая управляет выделением серверов, сетей, хранилищ, процессорного времени, памяти и всего остального, что требуется для выполнения кода. При такой модели вы не платите за серверы, поскольку серверов в вашем распоряжении нет. Вместо этого вы платите за время выполнения кода и объем используемой памяти.

> 💰 Бессерверные вычисления — один из самых дешевых способов запускать код в облаке. Например, на момент написания этого материала один из поставщиков облачных услуг позволяет всем вашим бессерверным функциям в совокупности выполняться 1 000 000 раз в месяц бесплатно, а затем$взимает 0,20 доллара США за каждые 1 000 000 выполнений. Когда код не выполняется, платить не нужно.

Для разработчика IoT бессерверная модель идеально подходит. Вы можете написать функцию, которая будет вызываться в ответ на сообщения от любого устройства IoT, подключенного к вашему облачному сервису IoT. Ваш код будет обрабатывать все отправленные сообщения, но запускаться только при необходимости.

✅ Вспомните код, который вы написали на сервере для прослушивания сообщений MQTT. Как он мог бы работать в облаке с помощью бессерверных вычислений? Как, по-вашему, нужно изменить код, чтобы поддержать бессерверную модель?

> 💁 Бессерверная модель распространяется и на другие облачные сервисы, а не только на выполнение кода. Например, в облаке доступны бессерверные базы данных с бессерверной моделью оплаты: вы платите за каждый запрос к базе данных, например выборку или вставку, обычно в зависимости от объема работы, необходимой для обработки запроса. Так, один запрос на выборку строки по первичному ключу будет стоить дешевле, чем сложная операция с объединением множества таблиц и возвратом тысяч строк.

## Создание бессерверного приложения

Бессерверный сервис Microsoft называется Azure Functions.

![Логотип Azure Functions](../../../../../translated_images/ru/azure-functions-logo.1cfc8e3204c9c44a.webp)

В коротком видео ниже представлен обзор Azure Functions

[![Обзорное видео Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Нажмите на изображение выше, чтобы посмотреть видео

✅ Изучите обзор Azure Functions в [документации Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Чтобы написать Azure Functions, сначала создайте приложение Azure Functions на выбранном вами языке. Azure Functions изначально поддерживает Python, JavaScript, TypeScript, C#, F#, Java и Powershell. На этом уроке вы узнаете, как написать приложение Azure Functions на Python.

> 💁 Azure Functions также поддерживает пользовательские обработчики, поэтому вы можете писать функции на любом языке, поддерживающем HTTP-запросы, в том числе на устаревших языках, таких как COBOL.

Приложения Functions состоят из одного или нескольких *триггеров* — функций, реагирующих на события. В одном приложении Functions может быть несколько триггеров, использующих общие настройки. Например, в файле конфигурации приложения Functions можно указать данные для подключения к IoT Hub, и все функции приложения смогут использовать их для подключения и прослушивания событий.

### Задание — установка инструментов Azure Functions

> На момент написания этого материала инструменты Azure Functions для проектов Python работают на компьютерах Apple Silicon не полностью. Вместо этого потребуется компьютер Mac с процессором Intel, ПК с Windows или ПК с Linux.

Одно из больших преимуществ Azure Functions — возможность запускать функции локально. Ту же среду выполнения, что используется в облаке, можно запустить на своем компьютере. Это позволяет писать код, реагирующий на сообщения IoT, и запускать его локально. Можно даже отлаживать код по мере обработки событий. Когда код будет готов, его можно развернуть в облаке.

Инструменты Azure Functions доступны в виде интерфейса командной строки, который называется Azure Functions Core Tools.

1. Установите основные инструменты Azure Functions, следуя инструкциям в [документации Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Установите расширение Azure Functions для VS Code. Оно позволяет создавать, отлаживать и развертывать функции Azure. Инструкции приведены в [документации расширения Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) по установке этого расширения в VS Code.

При развертывании приложения Azure Functions в облаке ему потребуется небольшой объем облачного хранилища для таких данных, как файлы приложения и журналы. При локальном запуске приложения Functions подключение к хранилищу тоже необходимо, но вместо настоящего облачного хранилища можно использовать эмулятор под названием [Azurite](https://github.com/Azure/Azurite). Он запускается локально, но работает как облачное хранилище.

> 🎓 В Azure для Azure Functions используется хранилище Azure Storage Account. В таких учетных записях можно хранить файлы, большие двоичные объекты, данные в таблицах или данные в очередях. Одну учетную запись хранилища можно использовать совместно для нескольких приложений, например приложения Functions и веб-приложения.

1. Azurite — это приложение Node.js, поэтому сначала нужно установить Node.js. Инструкции по скачиванию и установке доступны на [сайте Node.js](https://nodejs.org/). На компьютере Mac его также можно установить с помощью [Homebrew](https://formulae.brew.sh/formula/node).

1. Установите Azurite с помощью следующей команды (`npm` — это инструмент, который устанавливается вместе с Node.js):

    ```sh
    npm install -g azurite
    ```

1. Создайте папку с именем `azurite` для хранения данных Azurite:

    ```sh
    mkdir azurite
    ```

1. Запустите Azurite, указав эту новую папку:

    ```sh
    azurite --location azurite
    ```

    Запустится эмулятор хранилища Azurite, и локальная среда выполнения Functions сможет подключиться к нему.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Задание — создание проекта Azure Functions

С помощью интерфейса командной строки Azure Functions можно создать приложение Functions.

1. Создайте папку для приложения Functions и перейдите в нее. Назовите ее `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Создайте виртуальную среду Python в этой папке:

    ```sh
    python3 -m venv .venv
    ```

1. Активируйте виртуальную среду:

    * В Windows:
        * Если вы используете командную строку или командную строку в Windows Terminal, выполните:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Если вы используете PowerShell, выполните:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * В macOS или Linux выполните:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Эти команды нужно выполнять из той же папки, в которой вы выполнили команду создания виртуальной среды. Переходить в папку `.venv` не нужно: всегда выполняйте команду активации, команды установки пакетов и команды запуска кода из папки, в которой вы создали виртуальную среду.

1. Выполните следующую команду, чтобы создать приложение Functions в этой папке:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    В текущей папке будут созданы три файла:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. В `local.settings.json` файле задан параметр учетной записи хранилища, которую будет использовать приложение Functions. По умолчанию это значение пустое, поэтому его нужно задать. Чтобы подключиться к локальному эмулятору хранилища Azurite, укажите следующее значение:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Установите необходимые пакеты Pip с помощью файла requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Необходимые пакеты Pip должны быть указаны в этом файле, чтобы при развертывании приложения Functions в облаке среда выполнения могла установить нужные пакеты.

1. Чтобы проверить, что все работает правильно, запустите среду выполнения Functions. Для этого выполните следующую команду:

    ```sh
    func start
    ```

    Вы увидите, как запустится среда выполнения и сообщит, что не удалось найти триггеры функций (событий).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Если появится уведомление брандмауэра, разрешите доступ, поскольку `func` приложению необходимо иметь возможность читать данные из сети и записывать их в нее.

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
    > Эти предупреждения можно игнорировать, если приложение Functions запустилось правильно и в списке указаны работающие функции. Как упоминается в [этом вопросе на форуме Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) , предупреждение можно игнорировать.

1. Остановите приложение Functions, нажав `ctrl+c`.

1. Откройте текущую папку в VS Code: либо запустите VS Code и откройте эту папку, либо выполните следующую команду:

    ```sh
    code .
    ```

    VS Code обнаружит проект Functions и покажет уведомление с текстом:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Уведомление](../../../../../translated_images/ru/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Убедитесь, что виртуальная среда Python запущена в терминале VS Code. При необходимости завершите её и запустите снова.

## Создание триггера событий IoT Hub

Приложение Functions — это оболочка для вашего бессерверного кода. Чтобы реагировать на события IoT Hub, можно добавить в это приложение триггер IoT Hub. Этот триггер должен подключиться к потоку сообщений, отправляемых в IoT Hub, и обрабатывать их. Чтобы получать этот поток сообщений, триггер должен подключиться к конечной точке IoT Hub, совместимой с *концентраторами событий*.

IoT Hub основан на другой службе Azure, которая называется Azure Event Hubs. Event Hubs — это служба, позволяющая отправлять и получать сообщения; IoT Hub расширяет её возможности функциями для устройств IoT. Подключение для чтения сообщений из IoT Hub выполняется так же, как при использовании Event Hubs.

✅ Изучите вопрос: прочитайте обзор Event Hubs в документации [по Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Чем базовые возможности отличаются от IoT Hub?

Чтобы подключиться к IoT Hub, устройству IoT требуется секретный ключ, который гарантирует, что смогут подключаться только разрешённые устройства. То же относится к подключению для чтения сообщений: вашему коду понадобится строка подключения с секретным ключом и сведениями об IoT Hub.

> 💁 Строка подключения по умолчанию, которую вы получаете, имеет разрешения **iothubowner** , предоставляющие любому использующему её коду полный доступ к IoT Hub. В идеале следует подключаться с минимально необходимым уровнем разрешений. Это будет рассмотрено в следующем уроке.

После подключения триггера код внутри функции будет вызываться для каждого сообщения, отправленного в IoT Hub, независимо от того, какое устройство его отправило. Сообщение будет передано триггеру в качестве параметра.

### Задание — получить строку подключения к конечной точке, совместимой с Event Hub

1. Выполните в терминале VS Code следующую команду, чтобы получить строку подключения к конечной точке IoT Hub, совместимой с Event Hub:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Замените `<hub_name>` на имя, которое вы задали для IoT Hub.

1. В VS Code откройте файл `local.settings.json` . Добавьте следующее значение внутрь раздела `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Замените `<connection string>` значением из предыдущего шага. Чтобы получился допустимый JSON, после предыдущей строки нужно добавить запятую.

### Задание — создать триггер событий

Теперь можно создать триггер событий.

1. Выполните в терминале VS Code следующую команду из папки `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Будет создана новая функция с именем `iot-hub-trigger`. Триггер подключится к конечной точке IoT Hub, совместимой с Event Hub, поэтому можно использовать триггер Event Hub. Специального триггера IoT Hub нет.

Внутри папки `soil-moisture-trigger` будет создана папка `iot-hub-trigger` , содержащая эту функцию. В этой папке будут следующие файлы:

* `__init__.py` — это файл с кодом Python, содержащий триггер; имя файла соответствует стандартному соглашению Python, согласно которому папка становится модулем Python.

    В этом файле будет следующий код:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Основная часть триггера — это функция `main` . Именно эта функция вызывается при поступлении событий из IoT Hub. У неё есть параметр с именем `event` , который содержит `EventHubEvent`. Каждый раз при отправке сообщения в IoT Hub эта функция вызывается, и сообщение передаётся в качестве `event`, а также передаются свойства, соответствующие аннотациям, которые вы видели в предыдущем уроке.

    The core of this function logs the event.

* `function.json` — содержит конфигурацию триггера. Основная конфигурация находится в разделе `bindings`. Привязка — это подключение между Azure Functions и другими службами Azure. У этой функции есть входная привязка к Event Hub: она подключается к Event Hub и получает данные.

    > 💁 Можно также использовать выходные привязки, чтобы отправлять результат функции в другую службу. Например, можно добавить выходную привязку к базе данных и вернуть из функции событие IoT Hub — оно будет автоматически добавлено в базу данных.

    ✅ Изучите вопрос: прочитайте о привязках в документации [«Основные понятия триггеров и привязок Azure Functions»](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    В разделе `bindings` содержится конфигурация привязки. Нас интересуют следующие значения:

  * `"type": "eventHubTrigger"` — указывает функции, что ей нужно прослушивать события из Event Hub
  * `"name": "events"` — имя параметра для событий Event Hub. Оно совпадает с именем параметра в функции `main` в коде Python.
  * `"direction": "in"` — это входная привязка; данные из Event Hub поступают в функцию
  * `"connection": ""` — задаёт имя параметра, из которого нужно получить строку подключения. При локальном запуске значение будет прочитано из файла `local.settings.json` .

    > 💁 Строку подключения нельзя хранить в файле `function.json` , её нужно считывать из параметров. Это необходимо, чтобы случайно не раскрыть строку подключения.

1. Из-за [ошибки в шаблоне Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), у параметра `function.json` неверное значение для поля `cardinality` . Измените это поле: вместо `many` укажите `one`:

    ```json
    "cardinality": "one",
    ```

1. Измените значение параметра `"connection"` в файле `function.json` , чтобы он указывал на новое значение, добавленное в файл `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Помните: здесь должна быть ссылка на параметр, а не сама строка подключения.

1. Строка подключения содержит значение `eventHubName` , поэтому соответствующее значение в файле `function.json` нужно очистить. Задайте для него пустую строку:

    ```json
    "eventHubName": "",
    ```

### Задание — запустить триггер событий

1. Убедитесь, что монитор событий IoT Hub не запущен. Если он работает одновременно с приложением Functions, приложение Functions не сможет подключиться и получать события.

    > 💁 К конечным точкам IoT Hub могут подключаться несколько приложений, используя разные *группы потребителей*. . Они рассматриваются в одном из следующих уроков.

1. Чтобы запустить приложение Functions, выполните в терминале VS Code следующую команду

    ```sh
    func start
    ```

    Приложение Functions запустится и обнаружит функцию `iot-hub-trigger` . Затем оно обработает все события, отправленные в IoT Hub за прошедшие сутки.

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

    Каждый вызов функции будет обрамлён блоком `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` в выводе, чтобы было видно, сколько сообщений обработано за каждый вызов функции.

1. Убедитесь, что устройство IoT работает. В приложении Functions появятся новые сообщения о влажности почвы.

1. Остановите и снова запустите приложение Functions. Вы увидите, что оно не обрабатывает сообщения, обработанные ранее, а обрабатывает только новые.

> 💁 VS Code также поддерживает отладку приложений Functions. Точки останова можно установить, щёлкнув на поле слева от начала строки кода, или поместив курсор на строку кода и выбрав *«Выполнить» —> «Переключить точку останова»*, либо нажав `F9`. Запустить отладчик можно, выбрав *«Выполнить» —> «Начать отладку»*, нажав `F5`или выбрав панель *«Выполнение и отладка»* и нажав кнопку **«Начать отладку»** . Так можно просматривать сведения об обрабатываемых событиях.

#### Устранение неполадок

* Если вы получили следующую ошибку:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Убедитесь, что Azurite запущен и в файле `AzureWebJobsStorage` указано значение `local.settings.json` в файле `UseDevelopmentStorage=true`.

* Если вы получили следующую ошибку:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Убедитесь, что для параметра `cardinality` в файле `function.json` задано значение `one`.

* Если вы получили следующую ошибку:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Убедитесь, что для параметра `eventHubName` в файле `function.json` задана пустая строка.

## Отправка запросов прямого вызова метода из бессерверного кода

До этого момента приложение Functions прослушивало сообщения из IoT Hub через конечную точку, совместимую с Event Hub. Теперь нужно отправлять команды устройству IoT. Для этого используется другое подключение к IoT Hub — через *диспетчер реестра*. Диспетчер реестра позволяет просматривать устройства, зарегистрированные в IoT Hub, и взаимодействовать с ними: отправлять сообщения из облака на устройство, запросы прямого вызова метода или обновлять двойник устройства. С его помощью также можно регистрировать, обновлять и удалять устройства IoT в IoT Hub.

Для подключения к диспетчеру реестра потребуется строка подключения.

### Задание — получить строку подключения диспетчера реестра

1. Чтобы получить строку подключения, выполните следующую команду:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Замените `<hub_name>` на имя, которое вы задали для IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. В VS Code откройте файл `local.settings.json` . Добавьте следующее значение внутрь раздела `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Замените `<connection string>` значением из предыдущего шага. Чтобы получился допустимый JSON, после предыдущей строки нужно добавить запятую.

### Задание — отправить устройству запрос прямого вызова метода

1. SDK для диспетчера реестра доступен в виде пакета Pip. Добавьте следующую строку в файл `requirements.txt` , чтобы добавить зависимость от этого пакета:

    ```sh
    azure-iot-hub
    ```

1. Убедитесь, что в терминале VS Code активирована виртуальная среда, и выполните следующую команду, чтобы установить пакеты Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Добавьте следующие импорты в файл `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Этот код импортирует некоторые системные библиотеки, а также библиотеки для взаимодействия с диспетчером реестра и отправки запросов прямого вызова метода.

1. Удалите код из метода `main` , но сам метод оставьте.

1. В методе `main` добавьте следующий код:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Этот код извлекает тело события, содержащее JSON-сообщение, отправленное устройством IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Ниже добавьте следующий код:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Этот код извлекает из сообщения значение влажности почвы. Затем проверяет его и в зависимости от значения создаёт вспомогательный класс для запроса прямого вызова метода `relay_on` или `relay_off` . Запросу метода не нужны данные полезной нагрузки, поэтому отправляется пустой документ JSON.

1. Ниже добавьте следующий код:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Этот код загружает `REGISTRY_MANAGER_CONNECTION_STRING` из файла `local.settings.json` . Значения из этого файла доступны в виде переменных среды; их можно получить с помощью функции `os.environ` , которая возвращает словарь со всеми переменными среды.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Ниже добавьте следующий код:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Этот код указывает диспетчеру реестра отправить запрос прямого метода устройству, которое отправило телеметрию.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Запустите приложение Functions и убедитесь, что ваше устройство IoT отправляет данные. Вы увидите, как обрабатываются сообщения и отправляются запросы прямых методов. Перемещайте датчик влажности почвы внутрь и наружу, чтобы увидеть, как меняются значения и реле включается и выключается

> 💁 Этот код можно найти в папке [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Развертывание бессерверного кода в облаке

Теперь ваш код работает локально, поэтому следующий шаг — развернуть приложение Functions в облаке.

### Задача — создать облачные ресурсы

Ваше приложение Functions нужно развернуть в ресурсе Functions App в Azure, который находится в группе ресурсов, созданной для IoT Hub. Кроме того, в Azure потребуется создать учетную запись хранения, которая заменит эмулируемую учетную запись, используемую локально.

1. Выполните следующую команду, чтобы создать учетную запись хранения:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Замените `<storage_name>` на имя учетной записи хранения. Оно должно быть уникальным во всем мире, поскольку входит в URL-адрес, используемый для доступа к учетной записи хранения. Для этого имени можно использовать только строчные буквы и цифры, без других символов; длина ограничена 24 символами. Используйте, например, `sms` и добавьте в конец уникальный идентификатор — например, случайное слово или свое имя.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Выполните следующую команду, чтобы создать приложение Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Замените `<location>` на расположение, выбранное при создании группы ресурсов на предыдущем уроке.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Задача — загрузить параметры приложения

При разработке приложения Functions вы сохранили некоторые параметры в файле `local.settings.json` для строк подключения к IoT Hub. Их нужно записать в параметры приложения в Function App в Azure, чтобы код мог их использовать.

> 🎓 Файл `local.settings.json` предназначен только для локальных параметров разработки, и его не следует добавлять в систему контроля исходного кода, например GitHub. При развертывании в облаке используются параметры приложения. Параметры приложения — это пары ключ/значение, размещенные в облаке. Они считываются из переменных среды в вашем коде или средой выполнения при подключении кода к IoT Hub.

1. Выполните следующую команду, чтобы задать параметр `IOT_HUB_CONNECTION_STRING` в параметрах приложения Function App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Замените `<functions_app_name>` на имя, выбранное для приложения Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Повторите предыдущий шаг, но задайте значение параметра `REGISTRY_MANAGER_CONNECTION_STRING` соответствующим значением из файла `local.settings.json` .

При выполнении этих команд также будет выведен список всех параметров приложения для Function App. С его помощью можно проверить, правильно ли заданы значения.

> 💁 Вы увидите, что для параметра `AzureWebJobsStorage`уже задано значение. В файле `local.settings.json` ему было присвоено значение, используемое локальным эмулятором хранилища. При создании приложения Functions вы передали учетную запись хранения в качестве параметра, и это значение автоматически задается для данного параметра.

### Задача — развернуть приложение Functions в облаке

Теперь, когда приложение Functions готово, можно развернуть код.

1. Выполните следующую команду в терминале VS Code, чтобы опубликовать приложение Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Замените `<functions_app_name>` на имя, выбранное для приложения Functions.

Код будет упакован и отправлен в приложение Functions, где его развернут и запустят. В консоли появится много сообщений, в конце — подтверждение развертывания и список развернутых функций. В данном случае в списке будет только триггер.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Убедитесь, что устройство IoT работает. Меняйте уровень влажности почвы, изменяя ее влажность или перемещая датчик внутрь и наружу. По мере изменения влажности почвы вы увидите, как реле включается и выключается.

---

## 🚀 Задание

На предыдущем уроке вы управляли временем работы реле, отписываясь от сообщений MQTT, пока реле было включено, и еще некоторое время после его выключения. Здесь этот способ использовать нельзя — вы не можете отписаться от триггера IoT Hub.

Подумайте, как еще можно было бы решить эту задачу в приложении Functions.

## Тест после лекции

[Тест после лекции](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Повторение и самостоятельное изучение

* Узнайте больше о бессерверных вычислениях на странице [«Бессерверные вычисления» в Википедии](https://wikipedia.org/wiki/Serverless_computing)
* Прочитайте об использовании бессерверных технологий в Azure и дополнительных примерах в записи блога [«Бессерверные технологии для задач IoT» в блоге Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Узнайте больше об Azure Functions на канале [Azure Functions на YouTube](https://www.youtube.com/c/AzureFunctions)

## Задание

[Добавьте ручное управление реле](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->