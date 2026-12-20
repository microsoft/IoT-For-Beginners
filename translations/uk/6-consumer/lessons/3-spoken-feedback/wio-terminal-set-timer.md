# Установлення таймера — Wio Terminal

У цій частині уроку ви викличете свій безсерверний код, щоб розпізнати мовлення, а потім установите таймер на Wio Terminal на основі отриманих результатів.

## Установлення таймера

Текст, отриманий у результаті перетворення мовлення на текст, потрібно надіслати до безсерверного коду для обробки за допомогою LUIS, щоб отримати кількість секунд для таймера. Це число можна використати для встановлення таймера.

Мікроконтролери не мають вбудованої підтримки багатопотоковості в Arduino, тому стандартних класів таймера, які можна зустріти під час програмування на Python чи інших мовах високого рівня, немає. Натомість можна використовувати бібліотеки таймерів, які вимірюють час, що минув, за допомогою функції `loop` і викликають функції, коли час спливає.

### Завдання — надіслати текст до безсерверної функції

1. Відкрийте `smart-timer` проєкт у VS Code, якщо він ще не відкритий.

1. Відкрийте `config.h` файл заголовка й додайте URL-адресу свого застосунку-функції:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Замініть `<URL>` на URL-адресу свого застосунку-функції, отриману на попередньому кроці минулого уроку. Вона має вказувати на IP-адресу локального комп’ютера, на якому запущено застосунок-функцію.

1. Створіть новий файл у `src` теці під назвою `language_understanding.h`. Цей файл використовуватиметься для визначення класу, який надсилатиме розпізнане мовлення до застосунку-функції для перетворення на секунди за допомогою LUIS.

1. Додайте на початок цього файлу такий код:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Цей код підключає потрібні файли заголовків.

1. Визначте клас під назвою `LanguageUnderstanding`і оголосіть екземпляр цього класу:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Щоб викликати застосунок-функцію, потрібно оголосити клієнт WiFi. Додайте до `private` секції класу такий код:

    ```cpp
    WiFiClient _client;
    ```

1. У `public` секції оголосіть метод під назвою `GetTimerDuration` для виклику застосунку-функції:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. У методі `GetTimerDuration` додайте такий код для формування JSON, який буде надіслано до застосунку-функції:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Цей код перетворює текст, переданий методу `GetTimerDuration` на такий JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    де `<text>` — це текст, переданий функції.

1. Нижче додайте такий код для виклику застосунку-функції:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Цей код надсилає запит POST до застосунку-функції, передає тіло запиту у форматі JSON і отримує код відповіді.

1. Нижче додайте такий код:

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

    Цей код перевіряє код відповіді. Якщо він дорівнює 200 ((успіх)), кількість секунд для таймера отримується з тіла відповіді. Інакше на послідовний монітор надсилається повідомлення про помилку, а кількість секунд встановлюється на 0.

1. Додайте такий код у кінці цього методу, щоб закрити HTTP-з’єднання й повернути кількість секунд:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. У файлі `main.cpp` додайте цей новий файл заголовка:

    ```cpp
    #include "speech_to_text.h"
    ```

1. У кінці функції `processAudio` викличте метод `GetTimerDuration` для отримання тривалості таймера:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Цей код перетворює текст, отриманий у результаті виклику класу `SpeechToText` на кількість секунд для таймера.

### Завдання — установити таймер

Кількість секунд можна використати для встановлення таймера.

1. Додайте до файлу `platformio.ini` таку залежність бібліотеки, щоб додати бібліотеку для встановлення таймера:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Додайте директиву include для цієї бібліотеки до файлу `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Перед функцією `processAudio` додайте такий код:

    ```cpp
    auto timer = timer_create_default();
    ```

    Цей код оголошує таймер під назвою `timer`.

1. Нижче додайте такий код:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ця `say` функція згодом перетворюватиме текст на мовлення, але поки що вона просто виводитиме переданий текст на послідовний монітор.

1. Нижче функції `say` додайте такий код:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Це функція зворотного виклику, яка викликатиметься після спрацювання таймера. Їй передається повідомлення, яке потрібно озвучити після спрацювання таймера. Таймери можуть повторюватися, і це можна налаштувати за допомогою значення, яке повертає ця функція зворотного виклику. Вона повертає `false`, щоб указати таймеру не запускатися знову.

1. Додайте такий код у кінці функції `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Цей код перевіряє загальну кількість секунд і, якщо вона дорівнює 0, завершує виконання функції, не встановлюючи таймерів. Потім він перетворює загальну кількість секунд на хвилини та секунди.

1. Нижче цього коду додайте такий код, щоб створити повідомлення про запуск таймера:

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

1. Нижче додайте подібний код, щоб створити повідомлення про завершення таймера:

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

1. Після цього виведіть повідомлення про запуск таймера:

    ```cpp
    say(begin_message);
    ```

1. Наприкінці цієї функції запустіть таймер:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Це запускає таймер. Значення таймера задається в мілісекундах, тому загальна кількість секунд множиться на 1000 для перетворення на мілісекунди. Функція `timerExpired` передається як функція зворотного виклику, а `end_message` передається як аргумент для передачі функції зворотного виклику. Ця функція зворотного виклику приймає лише `void *` аргументи, тому рядок перетворюється відповідним чином.

1. Нарешті, таймер має *відраховувати час*, і це робить функція `loop` . Додайте такий код у кінці функції `loop` :

    ```cpp
    timer.tick();
    ```

1. Зберіть цей код, завантажте його на Wio Terminal і перевірте роботу через послідовний монітор. Щойно побачите `Ready` на послідовному моніторі, натисніть кнопку C (ту, що ліворуч, найближчу до перемикача живлення), і говоріть. Буде записано 4 секунди аудіо, перетворено їх на текст і надіслано до застосунку-функції, після чого встановиться таймер. Переконайтеся, що застосунок-функція запущений локально.

    Ви побачите, коли таймер запуститься і коли завершиться.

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

> 💁 Цей код можна знайти в теці [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Програму таймера успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->