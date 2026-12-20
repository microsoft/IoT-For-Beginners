# Преобразование текста в речь — Wio Terminal

В этой части урока вы преобразуете текст в речь, чтобы устройство могло отвечать голосом.

## Преобразование текста в речь

SDK речевых служб, который вы использовали в предыдущем уроке для преобразования речи в текст, можно использовать и для преобразования текста обратно в речь.

## Получение списка голосов

При запросе речи необходимо указать голос, который нужно использовать, поскольку речь можно генерировать разными голосами. Для каждого языка поддерживается несколько голосов, и список поддерживаемых голосов для каждого языка можно получить с помощью SDK речевых служб. Здесь вступают в силу ограничения микроконтроллеров: вызов для получения списка голосов, поддерживаемых службами преобразования текста в речь, возвращает документ JSON размером более 77 КБ — слишком большой для обработки на Wio Terminal. На момент написания полный список содержал 215 голосов, каждый из которых описан документом JSON, например:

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

Этот JSON относится к голосу **Aria** у которого есть несколько вариантов звучания. Для преобразования текста в речь требуется только краткое имя, `en-US-AriaNeural`.

Вместо загрузки и декодирования всего этого списка на микроконтроллере необходимо написать дополнительный бессерверный код, который получит список голосов для используемого языка. Затем этот код можно вызвать с Wio Terminal. После этого программа сможет выбрать подходящий голос из списка, например первый найденный.

### Задание — создать бессерверную функцию для получения списка голосов

1. Откройте `smart-timer-trigger` проект в VS Code и откройте терминал, убедившись, что активирована виртуальная среда. Если это не так, закройте терминал и создайте его заново.

1. Откройте файл `local.settings.json` и добавьте параметры для ключа API речевой службы и региона:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Замените `<key>` ключом API ресурса речевой службы. Замените `<location>` регионом, выбранным при создании ресурса речевой службы.

1. Добавьте в это приложение новый триггер HTTP с именем `get-voices` с помощью следующей команды, выполнив её в терминале VS Code в корневой папке проекта приложения functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Эта команда создаст триггер HTTP с именем `get-voices`.

1. Замените содержимое файла `__init__.py` в папке `get-voices` следующим кодом:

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

    Этот код отправляет HTTP-запрос к конечной точке для получения голосов. Список голосов представляет собой большой блок JSON со всеми языками, поэтому из него выбираются голоса для языка, указанного в теле запроса, затем извлекаются краткие имена и возвращаются в виде списка JSON. Краткое имя — это значение, необходимое для преобразования текста в речь, поэтому возвращается только оно.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Запустите приложение function локально. Затем его можно вызвать с помощью такой программы, как curl, так же, как вы проверяли триггер HTTP `text-to-timer` . Не забудьте передать язык в теле запроса в формате JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Замените `<language>` своим языком, например `en-GB`, или `zh-CN`.

> 💁 Этот код можно найти в папке [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задание — получить голос на Wio Terminal

1. Откройте `smart-timer` проект в VS Code, если он ещё не открыт.

1. Откройте файл `config.h` заголовка и добавьте URL-адрес приложения function:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-адресом триггера HTTP `get-voices` в приложении function. Он будет таким же, как значение для `TEXT_TO_TIMER_FUNCTION_URL`, но с именем функции `get-voices` вместо `text-to-timer`.

1. Создайте новый файл в папке `src` с именем `text_to_speech.h`. В нём будет определён класс для преобразования текста в речь.

1. Добавьте следующие директивы include в начало нового файла `text_to_speech.h` :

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

1. Добавьте ниже следующий код, чтобы объявить класс `TextToSpeech` и его экземпляр, который можно будет использовать в остальной части приложения:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Для вызова приложения functions необходимо объявить клиент WiFi. Добавьте следующий код в раздел `private` класса:

    ```cpp
    WiFiClient _client;
    ```

1. В разделе `private` добавьте поле для выбранного голоса:

    ```cpp
    String _voice;
    ```

1. В раздел `public` добавьте функцию `init` , которая получит первый голос:

    ```cpp
    void init()
    {
    }
    ```

1. Чтобы получить голоса, приложению function нужно отправить документ JSON с указанием языка. Добавьте следующий код в функцию `init` , чтобы создать этот документ JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Затем создайте объект `HTTPClient`, а после этого используйте его для вызова приложения functions и получения списка голосов, отправив документ JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ниже добавьте код для проверки кода ответа и, если он равен 200 (успешно), извлеките список голосов и получите первый голос из списка:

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

1. После этого закройте соединение HTTP-клиента:

    ```cpp
    httpClient.end();
    ```

1. Откройте файл `main.cpp` и добавьте в его начало следующую директиву include, чтобы подключить новый файл заголовка:

    ```cpp
    #include "text_to_speech.h"
    ```

1. В функции `setup` , сразу после вызова `speechToText.init();`, добавьте следующий код для инициализации класса `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Соберите этот код, загрузите его на Wio Terminal и проверьте работу через монитор последовательного порта. Убедитесь, что приложение function запущено.

    Вы увидите список доступных голосов, полученный от приложения function, а также выбранный голос.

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

## Преобразование текста в речь

Выбрав голос, можно использовать его для преобразования текста в речь. Ограничения по памяти, связанные с голосами, действуют и при преобразовании речи в текст, поэтому речь необходимо записывать на SD-карту, чтобы затем воспроизвести её через ReSpeaker.

> 💁 В предыдущих уроках этого проекта вы использовали флеш-память для хранения речи, записанной с микрофона. В этом уроке используется SD-карта, поскольку воспроизводить аудио с неё проще с помощью аудиобиблиотек Seeed.

Также необходимо учитывать ещё одно ограничение: доступные аудиоданные речевой службы и поддерживаемые Wio Terminal форматы. В отличие от полноценных компьютеров, аудиобиблиотеки для микроконтроллеров могут поддерживать очень ограниченный набор аудиоформатов. Например, библиотека Seeed Arduino Audio, которая воспроизводит звук через ReSpeaker, поддерживает аудио только с частотой дискретизации 44,1 кГц. Службы речи Azure могут предоставлять аудио в нескольких форматах, но ни в одном из них не используется эта частота дискретизации: доступны только 8, 16, 24 и 48 кГц. Это означает, что аудио необходимо преобразовать к частоте 44,1 кГц, а для такой операции требуется больше ресурсов, чем есть у Wio Terminal, особенно памяти.

Когда требуется обрабатывать данные подобным образом, часто лучше использовать бессерверный код, особенно если данные получены через веб-запрос. Wio Terminal может вызвать бессерверную функцию и передать ей текст для преобразования. Эта функция может обратиться к речевой службе для преобразования текста в речь, а также изменить частоту дискретизации аудио до требуемой. Затем она может вернуть аудио в формате, подходящем для сохранения на SD-карту и воспроизведения через ReSpeaker на Wio Terminal.

### Задание — создать бессерверную функцию для преобразования текста в речь

1. Откройте `smart-timer-trigger` проект в VS Code и откройте терминал, убедившись, что активирована виртуальная среда. Если это не так, закройте терминал и создайте его заново.

1. Добавьте в это приложение новый триггер HTTP с именем `text-to-speech` с помощью следующей команды, выполнив её в терминале VS Code в корневой папке проекта приложения functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Эта команда создаст триггер HTTP с именем `text-to-speech`.

1. В пакете [librosa](https://librosa.org) Pip есть функции для изменения частоты дискретизации аудио, поэтому добавьте его в файл `requirements.txt` :

    ```sh
    librosa
    ```

    Добавив пакет, установите его с помощью следующей команды в терминале VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Если вы используете Linux, в том числе Raspberry Pi OS, возможно, потребуется установить `libsndfile` с помощью следующей команды:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Для преобразования текста в речь нельзя использовать ключ API речи напрямую. Вместо этого нужно запросить токен доступа, используя ключ API для аутентификации запроса токена. Откройте файл `__init__.py` из папки `text-to-speech` и замените весь его код следующим:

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

    Здесь определяются константы региона и ключа речи, которые будут считываться из параметров. Затем определяется функция `get_access_token` , которая получает токен доступа для речевой службы.

1. Ниже добавьте следующий код:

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

    Здесь определяется триггер HTTP, преобразующий текст в речь. Он извлекает текст для преобразования, язык и голос из JSON-тела запроса, формирует SSML для запроса речи, а затем вызывает соответствующий REST API, используя токен доступа для аутентификации. Этот вызов REST API возвращает аудио в виде монофонического WAV-файла с глубиной 16 бит и частотой 48 кГц, формат которого задаётся значением `playback_format`, передаваемым в вызове REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Запустите приложение function локально или разверните его в облаке. Затем его можно вызвать с помощью такой программы, как curl, так же, как вы проверяли триггер HTTP `text-to-timer` . Не забудьте передать язык, голос и текст в теле запроса в формате JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Замените `<language>` своим языком, например `en-GB`, или `zh-CN`. Замените `<voice>` голосом, который хотите использовать. Замените `<text>` текстом, который хотите преобразовать в речь. Результат можно сохранить в файл и воспроизвести с помощью любого аудиоплеера, поддерживающего WAV-файлы.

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

    Эта команда сохранит аудио в файл `hello.wav` в текущей папке.

> 💁 Этот код можно найти в папке [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задание — получить речь на Wio Terminal

1. Откройте `smart-timer` проект в VS Code, если он ещё не открыт.

1. Откройте файл `config.h` заголовка и добавьте URL-адрес приложения function:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-адресом триггера HTTP `text-to-speech` в приложении function. Он будет таким же, как значение для `TEXT_TO_TIMER_FUNCTION_URL`, но с именем функции `text-to-speech` вместо `text-to-timer`.

1. Откройте файл `text_to_speech.h` заголовка и добавьте следующий метод в раздел `public` класса `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. В метод `convertTextToSpeech` добавьте следующий код для создания JSON, который будет отправлен в приложение function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Этот код записывает язык, голос и текст в документ JSON, а затем сериализует его в строку.

1. Ниже добавьте следующий код для вызова приложения function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Здесь создаётся объект HTTPClient, а затем выполняется POST-запрос с документом JSON к триггеру HTTP для преобразования текста в речь.

1. Если вызов выполнен успешно, необработанные двоичные данные, возвращённые приложением function, можно передавать в файл на SD-карте. Добавьте следующий код:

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

    Этот код проверяет ответ и, если он равен 200 (успешно), двоичные данные передаются в файл в корне SD-карты с именем `SPEECH.WAV`.

1. В конце этого метода закройте соединение HTTP:

    ```cpp
    httpClient.end();
    ```

1. Текст, который нужно произнести, теперь можно преобразовать в аудио. В файле `main.cpp` добавьте следующую строку в конец функции `say` для преобразования произносимого текста в аудио:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Задача — воспроизвести аудио на Wio Terminal

**Скоро**

## Развертывание приложения функций в облаке

Причина локального запуска приложения функций заключается в том, что пакет `librosa` Pip для Linux зависит от библиотеки, которая не установлена по умолчанию. Её необходимо установить, прежде чем приложение функций сможет запуститься. Приложения функций работают бессерверно: у вас нет серверов, которыми можно управлять, поэтому установить эту библиотеку заранее невозможно.

Вместо этого разверните приложение функций с помощью контейнера Docker. Облако развертывает этот контейнер, когда ему нужно запустить новый экземпляр приложения функций (например, когда спрос превышает доступные ресурсы или приложение функций долго не использовалось и было остановлено).

Инструкции по настройке приложения функций и его развертыванию с помощью Docker приведены в документации [по созданию функции в Linux с использованием пользовательского контейнера на Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

После развертывания приложения можно изменить код для Wio Terminal, чтобы он обращался к этой функции:

1. Добавьте сертификат Azure Functions в `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Замените все директивы включения `<WiFiClient.h>` на `<WiFiClientSecure.h>`.

1. Замените все `WiFiClient` поля на `WiFiClientSecure`.

1. В каждом классе, в котором есть поле `WiFiClientSecure` добавьте конструктор и задайте сертификат в этом конструкторе:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->