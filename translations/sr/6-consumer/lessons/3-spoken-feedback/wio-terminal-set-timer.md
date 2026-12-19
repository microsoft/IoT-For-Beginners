# Подеси тајмер — Wio Terminal

У овом делу лекције позваћете свој код без сервера да бисте препознали говор и, на основу резултата, подесили тајмер на уређају Wio Terminal.

## Подеси тајмер

Текст добијен позивом за претварање говора у текст треба послати вашем коду без сервера на обраду помоћу LUIS-а, који ће вратити број секунди за тајмер. Тај број секунди може да се употреби за подешавање тајмера.

Микроконтролери у Arduino-у изворно не подржавају више нити, па не постоје стандардне класе тајмера какве можете наћи при програмирању у Python-у или другим језицима вишег нивоа. Уместо тога, можете да користите библиотеке тајмера које мере протекло време у `loop` функцији и позивају функције када време истекне.

### Задатак — пошаљите текст функцији без сервера

1. Отворите `smart-timer` пројекат у VS Code-у, ако већ није отворен.

1. Отворите `config.h` датотеку заглавља и додајте URL своје апликације функције:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-ом своје апликације функције који сте добили у претходном кораку претходне лекције; он треба да показује на IP адресу локалног рачунара на којем је покренута апликација функције.

1. Направите нову датотеку у фасцикли `src` под називом `language_understanding.h`. Она ће служити за дефинисање класе која шаље препознати говор вашој апликацији функције, где ће он помоћу LUIS-а бити претворен у секунде.

1. Додајте следеће на почетак ове датотеке:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Ово укључује неке потребне датотеке заглавља.

1. Дефинишите класу под називом `LanguageUnderstanding`и декларишите инстанцу ове класе:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Да бисте позвали апликацију функција, потребно је да декларишете WiFi клијент. Додајте следеће у `private` одељак класе:

    ```cpp
    WiFiClient _client;
    ```

1. У одељку `public` декларишите метод под називом `GetTimerDuration` за позивање апликације функција:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. У методу `GetTimerDuration` додајте следећи код за прављење JSON-а који ће бити послат апликацији функција:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ово претвара текст прослеђен методу `GetTimerDuration` у следећи JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    где је `<text>` текст прослеђен функцији.

1. Испод овога додајте следећи код за позивање апликације функција:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ово шаље POST захтев апликацији функција, прослеђује тело захтева у JSON формату и преузима код одговора.

1. Испод овога додајте следећи код:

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

    Овај код проверава код одговора. Ако је 200 (успех), број секунди за тајмер преузима се из тела одговора. У супротном, грешка се шаље на серијски монитор, а број секунди се поставља на 0.

1. Додајте следећи код на крај овог метода да бисте затворили HTTP везу и вратили број секунди:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. У датотеци `main.cpp` укључите ово ново заглавље:

    ```cpp
    #include "speech_to_text.h"
    ```

1. На крају функције `processAudio` позовите метод `GetTimerDuration` да бисте добили трајање тајмера:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Ово претвара текст добијен позивом класе `SpeechToText` у број секунди за тајмер.

### Задатак — подесите тајмер

Број секунди може да се употреби за подешавање тајмера.

1. Додајте следећу зависност библиотеке у датотеку `platformio.ini` да бисте додали библиотеку за подешавање тајмера:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Додајте директиву за укључивање ове библиотеке у датотеку `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Изнад функције `processAudio` додајте следећи код:

    ```cpp
    auto timer = timer_create_default();
    ```

    Овај код декларише тајмер под називом `timer`.

1. Испод овога додајте следећи код:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ова `say` функција ће касније претварати текст у говор, али ће за сада само исписивати прослеђени текст на серијски монитор.

1. Испод функције `say` додајте следећи код:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ово је функција повратног позива која ће бити позвана када тајмер истекне. Прослеђује јој се порука која ће се изговорити када тајмер истекне. Тајмери могу да се понављају, а то се контролише повратном вредношћу ове функције — она враћа `false`, чиме се тајмеру даје до знања да се не покреће поново.

1. Додајте следећи код на крај функције `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Овај код проверава укупан број секунди и, ако је 0, враћа се из позива функције, тако да се тајмери не подешавају. Затим претвара укупан број секунди у минуте и секунде.

1. Испод овог кода додајте следеће да бисте направили поруку која ће се изговорити када се тајмер покрене:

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

1. Испод овога додајте сличан код за прављење поруке која ће се изговорити када тајмер истекне:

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

1. Након тога изговорите поруку о покретању тајмера:

    ```cpp
    say(begin_message);
    ```

1. На крају ове функције покрените тајмер:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Ово покреће тајмер. Тајмер се подешава у милисекундама, па се укупан број секунди множи са 1.000 да би се претворио у милисекунде. Функцији `timerExpired` се прослеђује функција повратног позива, а `end_message` се прослеђује као аргумент који ће бити предат функцији повратног позива. Ова функција повратног позива прихвата само `void *` аргументе, па се стринг конвертује у одговарајући облик.

1. Коначно, тајмер треба да *откуцава*, и то се ради у функцији `loop` . Додајте следећи код на крај функције `loop` :

    ```cpp
    timer.tick();
    ```

1. Изградите овај код, отпремите га на Wio Terminal и тестирајте га преко серијског монитора. Када на серијском монитору видите `Ready` , притисните дугме C (оно са леве стране, најближе прекидачу за напајање), па говорите. Снимиће се 4 секунде звука, претворити у текст и затим послати вашој апликацији функције, а тајмер ће бити подешен. Проверите да ли је апликација функција покренута локално.

    Видећете када се тајмер покрене и када истекне.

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

> 💁 Овај код можете пронаћи у фасцикли [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Успешно сте направили програм тајмера!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->