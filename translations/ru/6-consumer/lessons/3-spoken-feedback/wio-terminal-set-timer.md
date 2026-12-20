# Установить таймер — Wio Terminal

В этой части урока вы вызовете свой бессерверный код, чтобы распознать речь, а затем установите таймер на Wio Terminal на основе полученных результатов.

## Установить таймер

Текст, полученный в результате преобразования речи в текст, нужно отправить в бессерверный код для обработки с помощью LUIS, чтобы получить количество секунд для таймера. Это число секунд можно использовать для установки таймера.

В микроконтроллерах изначально нет поддержки нескольких потоков в Arduino, поэтому в них нет стандартных классов таймера, которые могут встречаться при программировании на Python или других языках высокого уровня. Вместо этого можно использовать библиотеки таймеров, которые измеряют прошедшее время в `loop` и вызывают функции по истечении времени.

### Задача — отправить текст в бессерверную функцию

1. Откройте `smart-timer` проект в VS Code, если он ещё не открыт.

1. Откройте `config.h` файл заголовка и добавьте URL-адрес приложения-функции:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-адресом приложения-функции, полученным на предыдущем шаге прошлого урока. Укажите IP-адрес локального компьютера, на котором запущено приложение-функция.

1. Создайте новый файл в папке `src` под названием `language_understanding.h`. Он понадобится для определения класса, который отправляет распознанную речь в приложение-функцию, чтобы преобразовать её в количество секунд с помощью LUIS.

1. Добавьте в начало этого файла следующий код:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Здесь подключаются необходимые файлы заголовков.

1. Определите класс с именем `LanguageUnderstanding`и объявите экземпляр этого класса:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Чтобы вызвать приложение-функцию, нужно объявить WiFi-клиент. Добавьте следующий код в `private` раздел класса:

    ```cpp
    WiFiClient _client;
    ```

1. В разделе `public` объявите метод с именем `GetTimerDuration` для вызова приложения-функции:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. В методе `GetTimerDuration` добавьте следующий код для формирования JSON, который будет отправлен приложению-функции:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Этот код преобразует текст, переданный в метод `GetTimerDuration` в следующий JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    где `<text>` — это текст, переданный функции.

1. Ниже добавьте следующий код для вызова приложения-функции:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Этот код отправляет POST-запрос приложению-функции с телом JSON и получает код ответа.

1. Ниже добавьте следующий код:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Этот код проверяет код ответа. Если он равен 200 (— успех), то количество секунд для таймера извлекается из тела ответа. В противном случае в монитор последовательного порта выводится сообщение об ошибке, а количество секунд устанавливается равным 0.

1. Добавьте следующий код в конец этого метода, чтобы закрыть HTTP-соединение и вернуть количество секунд:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. В файле `main.cpp` подключите этот новый файл заголовка:

    ```cpp
    #include "speech_to_text.h"
    ```

1. В конце функции `processAudio` вызовите метод `GetTimerDuration` для получения длительности таймера:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Этот код преобразует текст, полученный при вызове класса `SpeechToText` в количество секунд для таймера.

### Задача — установить таймер

Количество секунд можно использовать для установки таймера.

1. Добавьте следующую зависимость библиотеки в файл `platformio.ini` чтобы добавить библиотеку для установки таймера:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Добавьте директиву include для этой библиотеки в файл `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Перед функцией `processAudio` добавьте следующий код:

    ```cpp
    auto timer = timer_create_default();
    ```

    Этот код объявляет таймер с именем `timer`.

1. Ниже добавьте следующий код:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Эта функция `say` в дальнейшем будет преобразовывать текст в речь, но пока она просто выводит переданный текст в монитор последовательного порта.

1. Ниже функции `say` добавьте следующий код:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Это функция обратного вызова, которая будет вызвана по истечении таймера. Ей передаётся сообщение, которое нужно произнести по истечении таймера. Таймеры могут повторяться, и это можно настроить с помощью возвращаемого значения этой функции — `false`, чтобы указать таймеру, что его не нужно запускать снова.

1. Добавьте следующий код в конец функции `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Этот код проверяет общее количество секунд и, если оно равно 0, завершает выполнение функции, не устанавливая таймеры. Затем он преобразует общее количество секунд в минуты и секунды.

1. Ниже этого кода добавьте следующий фрагмент, чтобы создать сообщение о запуске таймера:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Ниже добавьте похожий код для создания сообщения об истечении таймера:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. После этого выведите сообщение о запуске таймера:

    ```cpp
    say(begin_message);
    ```

1. В конце этой функции запустите таймер:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Этот код запускает таймер. Таймер задаётся в миллисекундах, поэтому общее количество секунд умножается на 1000 для преобразования в миллисекунды. Функция `timerExpired` передаётся в качестве функции обратного вызова, а `end_message` передаётся как аргумент для этой функции. Эта функция обратного вызова принимает только `void *` аргументы, поэтому строка преобразуется соответствующим образом.

1. Наконец, таймер должен *отсчитывать время*, , для этого в функции `loop` . Добавьте следующий код в конец функции `loop` :

    ```cpp
    timer.tick();
    ```

1. Соберите этот код, загрузите его на Wio Terminal и проверьте работу через монитор последовательного порта. Когда вы увидите `Ready` в мониторе последовательного порта, нажмите кнопку C (ту, что находится слева, ближе всего к переключателю питания), и говорите. Будет записано 4 секунды аудио, затем оно преобразуется в текст и отправится в приложение-функцию, после чего будет установлен таймер. Убедитесь, что приложение-функция запущено локально.

    Вы увидите сообщение о запуске таймера, а затем — о его завершении.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Этот код можно найти в папке [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Программа таймера успешно выполнена!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->