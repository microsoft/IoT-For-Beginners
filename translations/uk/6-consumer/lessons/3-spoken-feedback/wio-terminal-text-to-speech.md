# Перетворення тексту на мовлення — Wio Terminal

У цій частині уроку ви перетворите текст на мовлення, щоб надавати усний зворотний зв’язок.

## Перетворення тексту на мовлення

SDK служб мовлення, який ви використовували в попередньому уроці для перетворення мовлення на текст, можна використовувати й для перетворення тексту назад на мовлення.

## Отримання списку голосів

Під час запиту мовлення потрібно вказати голос, який слід використовувати, оскільки мовлення можна згенерувати різними голосами. Кожна мова підтримує низку різних голосів, і список підтримуваних голосів для кожної мови можна отримати за допомогою SDK служб мовлення. Тут даються взнаки обмеження мікроконтролерів: виклик для отримання списку голосів, підтримуваних службами перетворення тексту на мовлення, повертає документ JSON розміром понад 77 КБ — надто великий, щоб його міг обробити Wio Terminal. На момент написання цього тексту повний список містить 215 голосів, кожен із яких описано документом JSON, подібним до такого:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

Цей JSON описує голос **Aria** , який має кілька стилів голосу. Для перетворення тексту на мовлення потрібне лише коротке ім’я — `en-US-AriaNeural`.

Замість того щоб завантажувати й декодувати весь цей список на мікроконтролері, потрібно написати додатковий безсерверний код, який отримуватиме список голосів для потрібної мови. Цей код викликатиметься з Wio Terminal. Потім ваш код зможе вибрати відповідний голос зі списку, наприклад перший знайдений.

### Завдання — створити безсерверну функцію для отримання списку голосів

1. Відкрийте свій `smart-timer-trigger` проєкт у VS Code і відкрийте термінал, переконавшись, що віртуальне середовище активовано. Якщо це не так, закрийте термінал і створіть його заново.

1. Відкрийте файл `local.settings.json` і додайте параметри ключа API та розташування служби мовлення:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Замініть `<key>` на ключ API ресурсу служби мовлення. Замініть `<location>` на розташування, яке ви вказали під час створення ресурсу служби мовлення.

1. Додайте до цього застосунку новий тригер HTTP під назвою `get-voices` за допомогою такої команди, введеної в терміналі VS Code у кореневій папці проєкту застосунку Functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Це створить тригер HTTP під назвою `get-voices`.

1. Замініть вміст файла `__init__.py` у папці `get-voices` на наведений нижче:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Цей код надсилає HTTP-запит до кінцевої точки для отримання голосів. Список голосів — це великий блок JSON із голосами для всіх мов, тому з нього відбираються голоси для мови, переданої в тілі запиту. Потім витягується коротке ім’я та повертається як список JSON. Коротке ім’я — це значення, потрібне для перетворення тексту на мовлення, тому повертається лише воно.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Запустіть застосунок Functions локально. Потім можна викликати його за допомогою такого інструмента, як curl, так само, як ви тестували свій `text-to-timer` тригер HTTP. Не забудьте передати мову в тілі запиту у форматі JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Замініть `<language>` на свою мову, наприклад `en-GB`, або `zh-CN`.

> 💁 Цей код можна знайти в папці [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Завдання — отримати голос із Wio Terminal

1. Відкрийте `smart-timer` проєкт у VS Code, якщо його ще не відкрито.

1. Відкрийте файл `config.h` заголовка й додайте URL-адресу свого застосунку Functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Замініть `<URL>` на URL-адресу тригера HTTP `get-voices` у своєму застосунку Functions. Вона буде такою самою, як значення для `TEXT_TO_TIMER_FUNCTION_URL`, але з назвою функції `get-voices` замість `text-to-timer`.

1. Створіть у папці `src` новий файл із назвою `text_to_speech.h`. Він слугуватиме для визначення класу перетворення тексту на мовлення.

1. Додайте наведені нижче директиви include на початок нового файла `text_to_speech.h` :

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Додайте наведений нижче код, щоб оголосити клас `TextToSpeech` і його екземпляр, який можна буде використовувати в решті застосунку:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Щоб викликати застосунок Functions, потрібно оголосити клієнт WiFi. Додайте наведене нижче до розділу `private` класу:

    ```cpp
    WiFiClient _client;
    ```

1. У розділі `private` додайте поле для вибраного голосу:

    ```cpp
    String _voice;
    ```

1. До розділу `public` додайте функцію `init` , яка отримуватиме перший голос:

    ```cpp
    void init()
    {
    }
    ```

1. Щоб отримати голоси, потрібно надіслати в застосунок Functions документ JSON із мовою. Додайте наведений нижче код до функції `init` , щоб створити цей документ JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Далі створіть `HTTPClient`, а потім скористайтеся ним, щоб викликати застосунок Functions і отримати голоси, надіславши документ JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Нижче додайте код для перевірки коду відповіді, і якщо він дорівнює 200 ((успіх)), витягніть список голосів і отримайте з нього перший голос:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Після цього завершіть з’єднання HTTP-клієнта:

    ```cpp
    httpClient.end();
    ```

1. Відкрийте файл `main.cpp` і додайте наведену нижче директиву include на початку, щоб підключити цей новий файл заголовка:

    ```cpp
    #include "text_to_speech.h"
    ```

1. У функції `setup` , після виклику `speechToText.init();`, додайте наведений нижче код, щоб ініціалізувати клас `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Зберіть цей код, завантажте його на Wio Terminal і перевірте роботу через послідовний монітор. Переконайтеся, що застосунок Functions запущено.

    Ви побачите список доступних голосів, повернутий застосунком Functions, а також вибраний голос.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Перетворення тексту на мовлення

Вибравши голос, можна використовувати його для перетворення тексту на мовлення. Обмеження пам’яті, які стосуються голосів, також діють під час перетворення мовлення на текст, тому мовлення потрібно записати на SD-карту, щоб потім відтворити його через ReSpeaker.

> 💁 У попередніх уроках цього проєкту ви використовували флешпам’ять для збереження мовлення, записаного з мікрофона. У цьому уроці використовується SD-карта, оскільки відтворювати аудіо з неї за допомогою аудіобібліотек Seeed простіше.

Також потрібно врахувати інше обмеження: доступні аудіодані служби мовлення та формати, підтримувані Wio Terminal. На відміну від повноцінних комп’ютерів, аудіобібліотеки для мікроконтролерів можуть підтримувати дуже мало аудіоформатів. Наприклад, бібліотека Seeed Arduino Audio, яка може відтворювати звук через ReSpeaker, підтримує аудіо лише з частотою дискретизації 44,1 кГц. Служби мовлення Azure можуть надавати аудіо в різних форматах, але жоден із них не використовує цю частоту дискретизації: доступні лише 8, 16, 24 і 48 кГц. Це означає, що аудіо потрібно передискретизувати до 44,1 кГц, а для цього Wio Terminal бракує ресурсів, особливо пам’яті.

Якщо потрібно обробляти такі дані, часто краще скористатися безсерверним кодом, особливо коли дані отримуються через вебзапит. Wio Terminal може викликати безсерверну функцію й передавати їй текст для перетворення. Безсерверна функція може викликати службу мовлення для перетворення тексту на мовлення, а також передискретизувати аудіо до потрібної частоти. Потім вона може повернути аудіо у форматі, потрібному Wio Terminal, щоб зберегти його на SD-карті та відтворити через ReSpeaker.

### Завдання — створити безсерверну функцію для перетворення тексту на мовлення

1. Відкрийте свій `smart-timer-trigger` проєкт у VS Code і відкрийте термінал, переконавшись, що віртуальне середовище активовано. Якщо це не так, закрийте термінал і створіть його заново.

1. Додайте до цього застосунку новий тригер HTTP під назвою `text-to-speech` за допомогою такої команди, введеної в терміналі VS Code у кореневій папці проєкту застосунку Functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Це створить тригер HTTP під назвою `text-to-speech`.

1. У пакеті [librosa](https://librosa.org) Pip є функції для передискретизації аудіо, тож додайте його до файла `requirements.txt` :

    ```sh
    librosa
    ```

    Після цього встановіть пакети Pip за допомогою наведеної нижче команди в терміналі VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Якщо ви використовуєте Linux, зокрема Raspberry Pi OS, можливо, потрібно буде встановити `libsndfile` за допомогою такої команди:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Для перетворення тексту на мовлення не можна безпосередньо використовувати ключ API служби мовлення. Натомість потрібно запросити маркер доступу, використовуючи ключ API для автентифікації запиту маркера доступу. Відкрийте файл `__init__.py` з папки `text-to-speech` і замініть у ньому весь код наведеним нижче:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Тут визначаються константи розташування та ключа мовлення, які зчитуватимуться з параметрів. Далі визначається функція `get_access_token` , яка отримуватиме маркер доступу для служби мовлення.

1. Нижче додайте такий код:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Тут визначається тригер HTTP, який перетворює текст на мовлення. Він отримує з тіла JSON-запиту текст для перетворення, мову та голос, формує SSML для запиту мовлення, а потім викликає відповідний REST API з автентифікацією за допомогою маркера доступу. Цей виклик REST API повертає аудіо у вигляді монофонічного WAV-файла з розрядністю 16 біт і частотою 48 кГц, що визначається значенням `playback_format`, яке передається у виклику REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Запустіть застосунок Functions локально або розгорніть його в хмарі. Потім можна викликати його за допомогою такого інструмента, як curl, так само, як ви тестували свій `text-to-timer` тригер HTTP. Не забудьте передати мову, голос і текст у тілі запиту у форматі JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Замініть `<language>` на свою мову, наприклад `en-GB`, або `zh-CN`. Замініть `<voice>` на голос, який хочете використовувати. Замініть `<text>` на текст, який потрібно перетворити на мовлення. Результат можна зберегти у файл і відтворити будь-яким аудіопрогравачем, що підтримує WAV-файли.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Це збереже аудіо у файл `hello.wav` у поточній папці.

> 💁 Цей код можна знайти в папці [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Завдання — отримати мовлення з Wio Terminal

1. Відкрийте `smart-timer` проєкт у VS Code, якщо його ще не відкрито.

1. Відкрийте файл `config.h` заголовка й додайте URL-адресу свого застосунку Functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Замініть `<URL>` на URL-адресу тригера HTTP `text-to-speech` у своєму застосунку Functions. Вона буде такою самою, як значення для `TEXT_TO_TIMER_FUNCTION_URL`, але з назвою функції `text-to-speech` замість `text-to-timer`.

1. Відкрийте файл `text_to_speech.h` заголовка й додайте наведений нижче метод до розділу `public` класу `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. До методу `convertTextToSpeech` додайте наведений нижче код для створення JSON, який буде надіслано до застосунку Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Цей код записує мову, голос і текст у документ JSON, а потім серіалізує його в рядок.

1. Нижче додайте наведений код для виклику застосунку Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Цей код створює HTTPClient, а потім надсилає POST-запит із документом JSON до тригера HTTP перетворення тексту на мовлення.

1. Якщо виклик успішний, необроблені двійкові дані, повернуті викликом застосунку Functions, можна передати до файла на SD-карті. Додайте для цього наведений нижче код:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Цей код перевіряє відповідь, і якщо вона дорівнює 200 ((успіх)), двійкові дані передаються у файл у кореневій папці SD-карти з назвою `SPEECH.WAV`.

1. Наприкінці цього методу закрийте HTTP-з’єднання:

    ```cpp
    httpClient.end();
    ```

1. Текст, який потрібно озвучити, тепер можна перетворити на аудіо. У `main.cpp` файлі додайте такий рядок у кінець `say` функції, щоб перетворити текст для озвучення на аудіо:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Завдання — відтворення аудіо з Wio Terminal

**Незабаром**

## Розгортання застосунку Functions у хмарі

Причина локального запуску застосунку Functions полягає в тому, що `librosa` пакет Pip у Linux залежить від бібліотеки, яка не встановлюється за замовчуванням і яку потрібно встановити, перш ніж зможе запуститися застосунок Functions. Застосунки Functions працюють без серверів — немає серверів, якими можна керувати самостійно, тож немає можливості заздалегідь установити цю бібліотеку.

Натомість застосунок Functions потрібно розгорнути за допомогою контейнера Docker. Цей контейнер розгортається хмарою щоразу, коли потрібно запустити новий екземпляр застосунку Functions (наприклад, коли попит перевищує доступні ресурси або якщо застосунок Functions довго не використовувався й його зупинили).

Інструкції з налаштування застосунку Functions і розгортання за допомогою Docker можна знайти в [документації Microsoft Docs «Створення функції в Linux за допомогою користувацького контейнера»](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Після розгортання можна змінити код Wio Terminal, щоб він звертався до цієї функції:

1. Додайте сертифікат Azure Functions до `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Замініть усі директиви включення `<WiFiClient.h>` на `<WiFiClientSecure.h>`.

1. Змініть усі `WiFiClient` поля на `WiFiClientSecure`.

1. У кожному класі, який має `WiFiClientSecure` поле, додайте конструктор і встановіть сертифікат у цьому конструкторі:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->