# Настройване на таймер – Wio Terminal

В тази част на урока ще извикате безсървърния си код, за да разпознаете речта, и ще настроите таймер на Wio Terminal въз основа на резултатите.

## Настройване на таймер

Текстът, получен от заявката за преобразуване на реч в текст, трябва да бъде изпратен до безсървърния ви код, за да бъде обработен от LUIS и да върне броя секунди за таймера. Този брой секунди може да се използва за настройване на таймер.

Микроконтролерите нямат вградена поддръжка за множество нишки в Arduino, затова няма стандартни класове за таймери, каквито може да срещнете при програмиране на Python или други езици от високо ниво. Вместо това можете да използвате библиотеки за таймери, които измерват изминалото време във `loop` функцията и извикват функции, когато времето изтече.

### Задача – изпращане на текста към безсървърната функция

1. Отворете `smart-timer` проекта във VS Code, ако още не е отворен.

1. Отворете `config.h` заглавния файл и добавете URL адреса на приложението си за функции:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Заменете `<URL>` с URL адреса на приложението си за функции, който получихте в последната стъпка на предишния урок, и го насочете към IP адреса на локалната машина, на която работи приложението за функции.

1. Създайте нов файл в папката `src` с име `language_understanding.h`. Той ще се използва за дефиниране на клас, който изпраща разпознатата реч към приложението ви за функции, за да бъде преобразувана в секунди чрез LUIS.

1. Добавете следното в началото на този файл:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Това включва някои необходими заглавни файлове.

1. Дефинирайте клас с име `LanguageUnderstanding`и декларирайте екземпляр на този клас:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. За да извикате приложението си за функции, трябва да декларирате WiFi клиент. Добавете следното към `private` частта на класа:

    ```cpp
    WiFiClient _client;
    ```

1. В `public` частта декларирайте метод с име `GetTimerDuration` за извикване на приложението за функции:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. В `GetTimerDuration` метода добавете следния код, за да създадете JSON, който ще бъде изпратен до приложението за функции:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Този код преобразува текста, подаден на `GetTimerDuration` метода, в следния JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    където `<text>` е текстът, подаден на функцията.

1. Под него добавете следния код, за да извикате приложението за функции:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Това изпраща POST заявка до приложението за функции, като предава JSON тялото и получава кода на отговора.

1. След това добавете следния код:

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

    Този код проверява кода на отговора. Ако той е 200 ((успех)), броят секунди за таймера се извлича от тялото на отговора. В противен случай към серийния монитор се изпраща грешка, а броят секунди се задава на 0.

1. Добавете следния код в края на този метод, за да затворите HTTP връзката и да върнете броя секунди:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Във файла `main.cpp` включете този нов заглавен файл:

    ```cpp
    #include "speech_to_text.h"
    ```

1. В края на `processAudio` функцията извикайте метода `GetTimerDuration` за да получите продължителността на таймера:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Това преобразува текста от извикването на `SpeechToText` класа в броя секунди за таймера.

### Задача – настройване на таймер

Броят секунди може да се използва за настройване на таймер.

1. Добавете следната зависимост за библиотеката към `platformio.ini` файла, за да добавите библиотека за настройване на таймер:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Добавете директива include за тази библиотека към `main.cpp` файла:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Над `processAudio` функцията добавете следния код:

    ```cpp
    auto timer = timer_create_default();
    ```

    Този код декларира таймер с име `timer`.

1. По-долу добавете следния код:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Тази `say` функция в крайна сметка ще преобразува текста в реч, но засега само ще записва подадения текст в серийния монитор.

1. Под `say` функцията добавете следния код:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Това е функция за обратно извикване, която ще бъде извикана, когато таймерът изтече. На нея се подава съобщение, което да се произнесе при изтичането на таймера. Таймерите могат да се повтарят, а това се управлява от върнатата стойност на тази функция за обратно извикване — тя връща `false`, за да укаже на таймера да не се стартира отново.

1. Добавете следния код в края на `processAudio` функцията:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Този код проверява общия брой секунди и ако той е 0, излиза от извикването на функцията, така че таймери не се настройват. След това преобразува общия брой секунди в минути и секунди.

1. Под този код добавете следното, за да създадете съобщение, което да се произнесе при стартиране на таймера:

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

1. Под него добавете подобен код, за да създадете съобщение, което да се произнесе при изтичане на таймера:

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

1. След това произнесете съобщението за стартиране на таймера:

    ```cpp
    say(begin_message);
    ```

1. В края на тази функция стартирайте таймера:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Това задейства таймера. Таймерът се настройва в милисекунди, затова общият брой секунди се умножава по 1 000, за да се преобразува в милисекунди. Функцията `timerExpired` се подава като функция за обратно извикване, а `end_message` се подава като аргумент, който се предава на функцията за обратно извикване. Тази функция приема само `void *` аргумента, затова низът се преобразува по подходящ начин.

1. Накрая таймерът трябва да *отброява*, и това се прави във `loop` функцията. Добавете следния код в края на `loop` функцията:

    ```cpp
    timer.tick();
    ```

1. Компилирайте този код, качете го на Wio Terminal и го изпробвайте чрез серийния монитор. Когато видите `Ready` в серийния монитор, натиснете бутона C (този отляво, най-близо до превключвателя на захранването), и говорете. Ще бъдат записани 4 секунди аудио, то ще бъде преобразувано в текст и след това изпратено до приложението ви за функции, а таймерът ще бъде настроен. Уверете се, че приложението ви за функции работи локално.

    Ще видите кога таймерът стартира и кога изтича.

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

> 💁 Можете да намерите този код в папката [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) папка.

😀 Програмата ви за таймер работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->