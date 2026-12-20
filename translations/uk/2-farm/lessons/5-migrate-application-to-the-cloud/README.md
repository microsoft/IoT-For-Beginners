# Перенесіть логіку застосунку в хмару

![Огляд цього уроку у вигляді скетчноту](../../../../../translated_images/uk/lesson-9.dfe99c8e891f48e1.webp)

> Скетчнот створила [Nitya Narasimhan](https://github.com/nitya). Натисніть зображення, щоб переглянути його у збільшеному розмірі.


Цей урок було проведено в межах [серії проєкту «IoT для початківців», проєкт 2 — цифрове сільське господарство](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) від [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Керуйте пристроєм Інтернету речей за допомогою безсерверного коду](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Тест перед уроком

[Тест перед уроком](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Вступ

На попередньому уроці ви дізналися, як під’єднати моніторинг вологості ґрунту для рослин і керування реле до хмарної служби Інтернету речей. Наступний крок — перенести в хмару серверний код, який керує часом роботи реле. На цьому уроці ви дізнаєтеся, як це зробити за допомогою безсерверних функцій.

На цьому уроці ми розглянемо:

* [Що таке безсерверні обчислення?](#what-is-serverless)
* [Створення безсерверного застосунку](#create-a-serverless-application)
* [Створення тригера подій IoT Hub](#create-an-iot-hub-event-trigger)
* [Надсилання запитів прямих методів із безсерверного коду](#send-direct-method-requests-from-serverless-code)
* [Розгортання безсерверного коду в хмарі](#deploy-your-serverless-code-to-the-cloud)

## Що таке безсерверні обчислення?

Безсерверні обчислення передбачають створення невеликих блоків коду, які запускаються в хмарі у відповідь на різні події. Коли відбувається подія, запускається ваш код і отримує дані про цю подію. Події можуть надходити з різних джерел: вебзапитів, повідомлень у черзі, змін даних у базі даних або повідомлень, які пристрої Інтернету речей надсилають службі Інтернету речей.

![Події надходять від служби Інтернету речей до безсерверної служби й одночасно обробляються кількома функціями](../../../../../translated_images/uk/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Якщо ви раніше використовували тригери баз даних, уявіть це як те саме: код запускається подією, наприклад вставленням рядка.

![Коли багато подій надходять одночасно, безсерверна служба масштабується, щоб обробити їх усі паралельно](../../../../../translated_images/uk/serverless-scaling.f8c769adf0413fd1.webp)

Ваш код запускається лише тоді, коли відбувається подія; в інший час він не працює. Відбувається подія, код завантажується та запускається. Завдяки цьому безсерверні обчислення легко масштабуються: якщо багато подій відбувається одночасно, постачальник хмарних послуг може запустити вашу функцію потрібну кількість разів паралельно на доступних серверах. Недолік цього підходу полягає в тому, що для обміну даними між подіями їх потрібно зберігати десь, наприклад у базі даних, а не в пам’яті.

Ваш код записується як функція, що отримує відомості про подію як параметр. Для написання таких безсерверних функцій можна використовувати широкий спектр мов програмування.

> 🎓 Безсерверні обчислення також називають функціями як послугою (FaaS) оскільки кожен тригер події реалізовано як функцію в коді.

Попри назву, у безсерверних обчисленнях насправді використовуються сервери. Назва пояснюється тим, що розробнику не потрібно перейматися серверами, необхідними для запуску коду; важливо лише, щоб код запускався у відповідь на подію. Постачальник хмарних послуг забезпечує безсерверне *середовище виконання* яке керує виділенням серверів, мереж, сховища, процесорного часу, пам’яті та всього іншого, потрібного для запуску коду. За цією моделлю ви не платите за сервер, оскільки його немає. Натомість ви платите за час роботи коду та обсяг використаної пам’яті.

> 💰 Безсерверні обчислення — один із найдешевших способів запуску коду в хмарі. Наприклад, на момент написання цього матеріалу один постачальник хмарних послуг дозволяє всім вашим безсерверним функціям сукупно виконуватися 1 000 000 разів на місяць, перш ніж почне стягувати плату. Після цього він стягує$0.20 долара за кожен 1 000 000 запусків. Коли ваш код не працює, ви не платите.

Для розробника Інтернету речей безсерверна модель ідеальна. Ви можете написати функцію, яка викликається у відповідь на повідомлення від будь-якого пристрою Інтернету речей, підключеного до вашої розміщеної в хмарі служби Інтернету речей. Ваш код оброблятиме всі надіслані повідомлення, але працюватиме лише за потреби.

✅ Перегляньте код, який ви написали як серверний код для прослуховування повідомлень через MQTT. Як його можна запускати в хмарі за допомогою безсерверних обчислень? Як, на вашу думку, потрібно змінити код, щоб підтримати безсерверні обчислення?

> 💁 Безсерверну модель застосовують і в інших хмарних службах, а не лише для запуску коду. Наприклад, у хмарі доступні безсерверні бази даних із безсерверною моделлю оплати, за якої ви платите за кожен запит до бази даних, наприклад запит на вибірку або вставлення. Зазвичай ціна залежить від обсягу роботи, потрібної для обробки запиту. Наприклад, вибірка одного рядка за первинним ключем коштуватиме менше, ніж складна операція, що об’єднує багато таблиць і повертає тисячі рядків.

## Створення безсерверного застосунку

Безсерверна обчислювальна служба Microsoft називається Azure Functions.

![Логотип Azure Functions](../../../../../translated_images/uk/azure-functions-logo.1cfc8e3204c9c44a.webp)

У короткому відео нижче наведено огляд Azure Functions

[![Відеоогляд Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Натисніть зображення вище, щоб переглянути відео

✅ Знайдіть час, щоб ознайомитися з оглядом Azure Functions у [документації Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Щоб писати функції Azure, спершу створіть застосунок Azure Functions мовою на свій вибір. З коробки Azure Functions підтримує Python, JavaScript, TypeScript, C#, F#, Java та PowerShell. На цьому уроці ви дізнаєтеся, як написати застосунок Azure Functions мовою Python.

> 💁 Azure Functions також підтримує власні обробники, тож ви можете писати функції будь-якою мовою, що підтримує HTTP-запити, зокрема старими мовами, як-от COBOL.

Застосунки Functions складаються з одного або кількох *тригерів* — функцій, які реагують на події. В одному застосунку Functions може бути кілька тригерів, які використовують спільну конфігурацію. Наприклад, у файлі конфігурації застосунку Functions можна вказати дані для підключення до IoT Hub, і всі функції в застосунку зможуть використовувати їх для підключення та прослуховування подій.

### Завдання — інсталюйте інструменти Azure Functions

> На момент написання цього матеріалу інструменти Azure Functions для роботи з кодом ще не повністю сумісні з проєктами Python на комп’ютерах Apple Silicon. Натомість вам знадобиться Mac із процесором Intel, ПК з Windows або ПК з Linux.

Одна з чудових можливостей Azure Functions — запускати їх локально. Те саме середовище виконання, що використовується в хмарі, можна запустити на комп’ютері. Це дає змогу писати код, який реагує на повідомлення Інтернету речей, і запускати його локально. Ви навіть можете налагоджувати код під час обробки подій. Коли код вас влаштує, його можна розгорнути в хмарі.

Інструменти Azure Functions доступні у вигляді інтерфейсу командного рядка, відомого як Azure Functions Core Tools.

1. Інсталюйте основні інструменти Azure Functions, дотримуючись інструкцій у [документації Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Інсталюйте розширення Azure Functions для VS Code. Це розширення надає засоби для створення, налагодження та розгортання функцій Azure. Дивіться [документацію до розширення Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) де наведено інструкції зі встановлення цього розширення у VS Code.

Під час розгортання застосунку Azure Functions у хмарі потрібно використовувати невеликий обсяг хмарного сховища для зберігання таких даних, як файли застосунку та журнали. Під час локального запуску застосунку Functions також потрібно підключатися до хмарного сховища, але замість справжнього хмарного сховища можна використовувати емулятор сховища під назвою [Azurite](https://github.com/Azure/Azurite). Він працює локально, але імітує хмарне сховище.

> 🎓 В Azure сховище, яке використовує Azure Functions, називається обліковим записом Azure Storage. У таких облікових записах можна зберігати файли, двійкові об’єкти, дані в таблицях або дані в чергах. Один обліковий запис сховища можна використовувати для кількох застосунків, наприклад застосунку Functions і вебзастосунку.

1. Azurite — це застосунок Node.js, тому потрібно інсталювати Node.js. Інструкції із завантаження та встановлення можна знайти на [вебсайті Node.js](https://nodejs.org/). Якщо ви користуєтеся Mac, його також можна інсталювати за допомогою [Homebrew](https://formulae.brew.sh/formula/node).

1. Інсталюйте Azurite за допомогою такої команди (`npm` це інструмент, який інсталюється разом із Node.js):

    ```sh
    npm install -g azurite
    ```

1. Створіть папку з назвою `azurite` для зберігання даних Azurite:

    ```sh
    mkdir azurite
    ```

1. Запустіть Azurite, передавши йому шлях до цієї нової папки:

    ```sh
    azurite --location azurite
    ```

    Емулятор сховища Azurite запуститься й буде готовий до підключення локального середовища виконання Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Завдання — створіть проєкт Azure Functions

Інтерфейс командного рядка Azure Functions можна використовувати для створення нового застосунку Functions.

1. Створіть папку для застосунку Functions і перейдіть до неї. Назвіть її `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Створіть віртуальне середовище Python у цій папці:

    ```sh
    python3 -m venv .venv
    ```

1. Активуйте віртуальне середовище:

    * У Windows:
        * Якщо ви використовуєте командний рядок або командний рядок у Windows Terminal, виконайте:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Якщо ви використовуєте PowerShell, виконайте:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * У macOS або Linux виконайте:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Ці команди потрібно запускати з того самого розташування, звідки ви запускали команду для створення віртуального середовища. Вам ніколи не потрібно переходити до папки `.venv` ; завжди запускайте команду активації, а також команди для встановлення пакетів або запуску коду з папки, у якій ви створили віртуальне середовище.

1. Виконайте таку команду, щоб створити застосунок Functions у цій папці:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    У поточній папці буде створено три файли:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. У файлі `local.settings.json` міститься параметр облікового запису сховища, який використовуватиме застосунок Functions. За замовчуванням цей параметр порожній, тому його потрібно задати. Щоб підключитися до локального емулятора сховища Azurite, задайте таке значення:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Інсталюйте необхідні пакети Pip за допомогою файлу requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Необхідні пакети Pip мають бути зазначені в цьому файлі, щоб під час розгортання застосунку Functions у хмарі середовище виконання могло інсталювати потрібні пакети.

1. Щоб перевірити, чи все працює належним чином, можна запустити середовище виконання Functions. Для цього виконайте таку команду:

    ```sh
    func start
    ```

    Ви побачите, що середовище виконання запускається й повідомляє, що не знайдено жодної функції завдання (тригерів).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Якщо з’явиться сповіщення брандмауера, надайте доступ, оскільки `func` застосунку потрібен дозвіл на читання та запис у мережі.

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
    > Ці попередження можна ігнорувати, якщо застосунок Functions запускається належним чином і виводить список запущених функцій. Як зазначено в [цьому запитанні на Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) його можна ігнорувати.

1. Зупиніть застосунок Functions, натиснувши `ctrl+c`.

1. Відкрийте поточну папку у VS Code: відкрийте VS Code і виберіть цю папку або виконайте таку команду:

    ```sh
    code .
    ```

    VS Code виявить проєкт Functions і покаже сповіщення з таким текстом:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Сповіщення](../../../../../translated_images/uk/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Переконайтеся, що віртуальне середовище Python запущене в терміналі VS Code. За потреби завершіть його роботу та запустіть знову.

## Створення тригера подій IoT Hub

Програма Functions — це оболонка вашого безсерверного коду. Щоб реагувати на події IoT Hub, можна додати до цієї програми тригер IoT Hub. Цей тригер має підключитися до потоку повідомлень, які надсилаються до IoT Hub, і реагувати на них. Щоб отримати цей потік повідомлень, тригер має підключитися до *кінцевої точки, сумісної з Event Hubs*.

IoT Hub базується на іншій службі Azure, яка називається Azure Event Hubs. Event Hubs — це служба, що дає змогу надсилати й отримувати повідомлення. IoT Hub розширює її можливості, додаючи функції для пристроїв IoT. Підключення для читання повідомлень з IoT Hub працює так само, як і під час використання Event Hubs.

✅ Проведіть дослідження: прочитайте огляд Event Hubs у [документації Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Чим базові функції відрізняються від IoT Hub?

Щоб пристрій IoT підключився до IoT Hub, він має використовувати секретний ключ, який гарантує, що підключатися можуть лише дозволені пристрої. Те саме стосується підключення для читання повідомлень: вашому коду знадобиться рядок підключення із секретним ключем і відомостями про IoT Hub.

> 💁 Рядок підключення за замовчуванням, який ви отримуєте, має дозволи **iothubowner** , що надає будь-якому коду, який його використовує, повний доступ до IoT Hub. В ідеалі слід підключатися з мінімально необхідним рівнем дозволів. Це буде розглянуто в наступному уроці.

Щойно тригер підключиться, код усередині функції викликатиметься для кожного повідомлення, надісланого до IoT Hub, незалежно від того, який пристрій його надіслав. Повідомлення передаватиметься тригеру як параметр.

### Завдання — отримати рядок підключення до кінцевої точки, сумісної з Event Hubs

1. Виконайте в терміналі VS Code наведену нижче команду, щоб отримати рядок підключення до кінцевої точки IoT Hub, сумісної з Event Hubs:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Замініть `<hub_name>` на назву, яку ви використали для свого IoT Hub.

1. У VS Code відкрийте файл `local.settings.json` файл. Додайте наведене нижче значення всередину розділу `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Замініть `<connection string>` значенням із попереднього кроку. Щоб це був коректний JSON, після попереднього рядка потрібно додати кому.

### Завдання — створити тригер подій

Тепер можна створити тригер подій.

1. Виконайте в терміналі VS Code наведену нижче команду з папки `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Буде створено нову функцію з назвою `iot-hub-trigger`. Тригер підключиться до кінцевої точки IoT Hub, сумісної з Event Hubs, тому можна використовувати тригер Event Hub. Окремого тригера IoT Hub немає.

У папці `soil-moisture-trigger` буде створено папку `iot-hub-trigger` з цією функцією. Усередині цієї папки будуть такі файли:

* `__init__.py` — файл із кодом Python, що містить тригер і використовує стандартну конвенцію іменування файлів Python для перетворення цієї папки на модуль Python.

    Цей файл міститиме такий код:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Основою тригера є функція `main` . Саме ця функція викликається для обробки подій з IoT Hub. Вона має параметр із назвою `event` , який містить `EventHubEvent`. Щоразу, коли до IoT Hub надсилається повідомлення, ця функція викликається, а повідомлення передається як `event`, разом із властивостями, які відповідають анотаціям, розглянутим у попередньому уроці.

    The core of this function logs the event.

* `function.json` — файл, який містить конфігурацію тригера. Основна конфігурація міститься в розділі `bindings`. Прив’язка — це з’єднання між Azure Functions та іншими службами Azure. Ця функція має вхідну прив’язку до event hub: вона підключається до нього й отримує дані.

    > 💁 Також можна використовувати вихідні прив’язки, щоб надсилати результат функції до іншої служби. Наприклад, можна додати вихідну прив’язку до бази даних і повертати з функції подію IoT Hub — її буде автоматично додано до бази даних.

    ✅ Проведіть дослідження: дізнайтеся більше про прив’язки в документації [«Основні поняття тригерів і прив’язок Azure Functions»](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Розділ `bindings` містить конфігурацію прив’язки. Важливі такі значення:

  * `"type": "eventHubTrigger"` — указує функції, що їй потрібно прослуховувати події з Event Hub
  * `"name": "events"` — назва параметра, який потрібно використовувати для подій Event Hub. Вона має відповідати назві параметра у функції `main` у коді Python.
  * `"direction": "in"` — це вхідна прив’язка; дані з event hub надходять у функцію
  * `"connection": ""` — визначає назву параметра, з якого зчитується рядок підключення. Під час локального запуску цей параметр зчитуватиметься з файлу `local.settings.json` .

    > 💁 Рядок підключення не можна зберігати у файлі `function.json` , його потрібно зчитувати з параметрів. Це допоможе уникнути випадкового розголошення рядка підключення.

1. Через [помилку в шаблоні Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), у `function.json` неправильне значення поля `cardinality` . Змініть це поле з `many` на `one`:

    ```json
    "cardinality": "one",
    ```

1. Змініть значення параметра `"connection"` у файлі `function.json` , щоб воно вказувало на нове значення, додане до файлу `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Пам’ятайте: тут потрібно вказати параметр, а не сам рядок підключення.

1. Рядок підключення містить значення `eventHubName` , тому значення цього параметра у файлі `function.json` потрібно очистити. Замініть його на порожній рядок:

    ```json
    "eventHubName": "",
    ```

### Завдання — запустити тригер подій

1. Переконайтеся, що монітор подій IoT Hub не запущений. Якщо він працюватиме одночасно з програмою Functions, програма Functions не зможе підключитися й отримувати події.

    > 💁 Кілька програм можуть підключатися до кінцевих точок IoT Hub, використовуючи різні *групи споживачів*. . Це буде розглянуто в наступному уроці.

1. Щоб запустити програму Functions, виконайте в терміналі VS Code наведену нижче команду

    ```sh
    func start
    ```

    Програма Functions запуститься й виявить функцію `iot-hub-trigger` . Потім вона обробить усі події, надіслані до IoT Hub протягом останньої доби.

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

    Кожен виклик функції буде оточено блоком `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` у виводі, тож ви зможете побачити, скільки повідомлень було оброблено під час кожного виклику функції.

1. Переконайтеся, що пристрій IoT працює. У програмі Functions з’являтимуться нові повідомлення про вологість ґрунту.

1. Зупиніть і перезапустіть програму Functions. Ви побачите, що вона не оброблятиме повідомлення, які вже було оброблено раніше, а лише нові повідомлення.

> 💁 VS Code також підтримує налагодження програм Functions. Точки зупинки можна встановити, клацнувши на полі біля початку кожного рядка коду або розмістивши курсор на рядку коду й вибравши *«Виконати» —> «Перемкнути точку зупинки»*, або натиснувши `F9`. Запустити налагоджувач можна, вибравши *«Виконати» —> «Почати налагодження»*, натиснувши `F5`або вибравши панель *«Виконання та налагодження»* і натиснувши кнопку **«Почати налагодження»** . Так ви зможете переглянути подробиці оброблюваних подій.

#### Усунення неполадок

* Якщо з’явиться така помилка:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Переконайтеся, що Azurite запущено, а для параметра `AzureWebJobsStorage` у файлі `local.settings.json` встановлено значення `UseDevelopmentStorage=true`.

* Якщо з’явиться така помилка:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Переконайтеся, що для параметра `cardinality` у файлі `function.json` встановлено значення `one`.

* Якщо з’явиться така помилка:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Переконайтеся, що для параметра `eventHubName` у файлі `function.json` встановлено порожній рядок.

## Надсилання запитів до прямих методів із безсерверного коду

Досі ваша програма Functions отримувала повідомлення з IoT Hub через кінцеву точку, сумісну з Event Hubs. Тепер потрібно надсилати команди пристрою IoT. Для цього використовується інше підключення до IoT Hub через *Registry Manager*. Registry Manager — це засіб, який дає змогу переглядати пристрої, зареєстровані в IoT Hub, і взаємодіяти з ними: надсилати повідомлення з хмари на пристрій, запити до прямих методів або оновлювати двійник пристрою. Також за його допомогою можна реєструвати, оновлювати й видаляти пристрої IoT в IoT Hub.

Щоб підключитися до Registry Manager, потрібен рядок підключення.

### Завдання — отримати рядок підключення до Registry Manager

1. Щоб отримати рядок підключення, виконайте наведену нижче команду:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Замініть `<hub_name>` на назву, яку ви використали для свого IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. У VS Code відкрийте файл `local.settings.json` файл. Додайте наведене нижче значення всередину розділу `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Замініть `<connection string>` значенням із попереднього кроку. Щоб це був коректний JSON, після попереднього рядка потрібно додати кому.

### Завдання — надіслати пристрою запит до прямого методу

1. SDK для Registry Manager доступний у вигляді пакета Pip. Додайте до файлу `requirements.txt` наведений нижче рядок, щоб додати залежність від цього пакета:

    ```sh
    azure-iot-hub
    ```

1. Переконайтеся, що в терміналі VS Code активовано віртуальне середовище, і виконайте наведену нижче команду, щоб установити пакети Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Додайте до файлу `__init__.py` наведені нижче імпорти:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Це імпортує деякі системні бібліотеки, а також бібліотеки для взаємодії з Registry Manager і надсилання запитів до прямих методів.

1. Видаліть код із методу `main` , але залиште сам метод.

1. У методі `main` додайте наведений нижче код:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Цей код отримує тіло події, яке містить повідомлення JSON, надіслане пристроєм IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Нижче додайте наведений код:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Цей код отримує з повідомлення показник вологості ґрунту. Потім він перевіряє його значення та, залежно від результату, створює допоміжний клас для запиту до прямого методу `relay_on` або `relay_off` прямого методу. Запит методу не потребує корисного навантаження, тому надсилається порожній документ JSON.

1. Нижче додайте наведений код:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Цей код завантажує `REGISTRY_MANAGER_CONNECTION_STRING` із файлу `local.settings.json` . Значення з цього файлу доступні як змінні середовища, які можна прочитати за допомогою функції `os.environ` , що повертає словник усіх змінних середовища.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Нижче додайте такий код:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Цей код указує диспетчеру реєстру надіслати запит прямого методу пристрою, який надіслав телеметрію.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Запустіть застосунок Functions і переконайтеся, що ваш пристрій IoT надсилає дані. Ви побачите, як обробляються повідомлення та надсилаються запити прямих методів. Переміщуйте датчик вологості ґрунту в ґрунт і з нього, щоб побачити, як змінюються значення та вмикається й вимикається реле

> 💁 Цей код можна знайти в папці [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Розгортання безсерверного коду в хмарі

Тепер ваш код працює локально, тож наступний крок — розгорнути застосунок Functions у хмарі.

### Завдання — створення хмарних ресурсів

Ваш застосунок Functions потрібно розгорнути в ресурсі Functions App в Azure, який розміщуватиметься в групі ресурсів, створеній для вашого IoT Hub. Вам також знадобиться обліковий запис сховища, створений в Azure, щоб замінити емулятор, запущений локально.

1. Виконайте таку команду, щоб створити обліковий запис сховища:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Замініть `<storage_name>` на назву облікового запису сховища. Вона має бути унікальною в усьому світі, оскільки є частиною URL-адреси, яка використовується для доступу до облікового запису сховища. Для цієї назви можна використовувати лише малі літери та цифри, без інших символів; її довжина не може перевищувати 24 символи. Використайте, наприклад, `sms` і додайте в кінці унікальний ідентифікатор, наприклад кілька випадкових слів або своє ім’я.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Виконайте таку команду, щоб створити застосунок Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Замініть `<location>` на розташування, яке ви вибрали під час створення групи ресурсів на попередньому уроці.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Завдання — завантаження параметрів програми

Під час розробки застосунку Functions ви зберегли деякі параметри у файлі `local.settings.json` для рядків підключення до вашого IoT Hub. Їх потрібно записати в параметри програми у вашому застосунку Function App в Azure, щоб їх міг використовувати код.

> 🎓 Файл `local.settings.json` призначений лише для параметрів локальної розробки, і його не слід додавати до системи керування вихідним кодом, наприклад GitHub. Після розгортання в хмарі використовуються параметри програми. Параметри програми — це пари ключ/значення, що зберігаються в хмарі та зчитуються зі змінних середовища безпосередньо у вашому коді або середовищем виконання під час підключення коду до IoT Hub.

1. Виконайте таку команду, щоб задати параметр `IOT_HUB_CONNECTION_STRING` у параметрах програми застосунку Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Замініть `<functions_app_name>` на назву, яку ви вибрали для свого застосунку Functions App.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Повторіть попередній крок, але задайте значення `REGISTRY_MANAGER_CONNECTION_STRING` відповідним значенням із вашого файлу `local.settings.json` .

Після виконання цих команд також буде виведено список усіх параметрів програми для застосунку Function App. Скористайтеся ним, щоб перевірити, чи правильно задано значення.

> 💁 Ви побачите, що значення вже задано для параметра `AzureWebJobsStorage`. У вашому файлі `local.settings.json` це значення було задано для використання локального емулятора сховища. Під час створення застосунку Functions App ви передали обліковий запис сховища як параметр, і це значення встановлюється автоматично для цього параметра.

### Завдання — розгортання застосунку Functions App у хмарі

Тепер, коли застосунок Functions App готовий, можна розгорнути ваш код.

1. Виконайте таку команду в терміналі VS Code, щоб опублікувати застосунок Functions App:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Замініть `<functions_app_name>` на назву, яку ви вибрали для свого застосунку Functions App.

Код буде запаковано та надіслано до застосунку Functions App, де його буде розгорнуто й запущено. У консолі з’явиться багато виведених даних, наприкінці — підтвердження розгортання та список розгорнутих функцій. У цьому випадку список міститиме лише тригер.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Переконайтеся, що ваш пристрій IoT працює. Змінюйте рівень вологості, регулюючи вологість ґрунту або переміщуючи датчик у ґрунт і з нього. Ви побачите, як реле вмикається та вимикається зі зміною вологості ґрунту.

---

## 🚀 Завдання-поглиблення

На попередньому уроці ви керували часом роботи реле, відписуючись від повідомлень MQTT, поки реле було ввімкнене, а також ще деякий час після його вимкнення. Тут цей спосіб не спрацює — ви не можете скасувати підписку тригера IoT Hub.

Подумайте про різні способи реалізації цього в застосунку Functions App.

## Тест після лекції

[Тест після лекції](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Огляд і самостійне навчання

* Дізнайтеся більше про безсерверні обчислення на сторінці [Безсерверні обчислення у Вікіпедії](https://wikipedia.org/wiki/Serverless_computing)
* Дізнайтеся про використання безсерверних обчислень в Azure та перегляньте додаткові приклади в дописі блогу [Безсерверні обчислення для ваших потреб IoT — допис у блозі Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Дізнайтеся більше про Azure Functions на [YouTube-каналі Azure Functions](https://www.youtube.com/c/AzureFunctions)

## Завдання

[Додайте ручне керування реле](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->