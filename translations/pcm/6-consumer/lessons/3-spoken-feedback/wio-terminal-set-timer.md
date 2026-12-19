# Set timer - Wio Terminal

For dis part of di lesson, you go call your serverless code make e understand di speech, then set timer for your Wio Terminal based on di result.

## Set timer

Di text wey come back from di speech-to-text call need to go to your serverless code make LUIS process am and return di number of seconds for di timer. You fit use dis number of seconds to set timer.

Microcontrollers no get native support for multiple threads for Arduino, so no standard timer classes dey like di ones wey you fit find wen you dey code for Python or oda higher-level languages. Instead, you fit use timer libraries wey dey measure di time wey don pass inside di `loop` function, and call functions wen di time don reach.

### Task - send di text to di serverless function

1. Open di `smart-timer` project for VS Code if e never open already.

1. Open di `config.h` header file and add di URL for your function app:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Replace `<URL>` am wit di URL for your function app wey you get for di last step of di last lesson, wey point to di IP address of your local machine wey dey run di function app.

1. Create new file inside di `src` folder wey dem call `language_understanding.h`. Dem go use am to define class wey go send di recognized speech to your function app make dem convert am to seconds wit LUIS.

1. Add dis one for di top of dis file:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Dis one include some header files wey you need.

1. Define class wey dem call `LanguageUnderstanding`, and declare one instance of dis class:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. To call your functions app, you need to declare WiFi client. Add dis one to di `private` section of di class:

    ```cpp
    WiFiClient _client;
    ```

1. For di `public` section, declare method wey dem call `GetTimerDuration` to call di functions app:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. For di `GetTimerDuration` method, add dis code to build di JSON wey you go send to di functions app:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Dis one convert di text wey dem pass to di `GetTimerDuration` method enter dis JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    wey `<text>` na di text wey dem pass to di function.

1. Under dis one, add dis code to make di functions app call:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Dis one make POST request to di functions app, send di JSON body and collect di response code.

1. Add dis code under dis one:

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

    Dis code check di response code. If e be 200 (success), den e go collect di number of seconds for di timer from di response body. If no be so, e go send error to di serial monitor and set di number of seconds to 0.

1. Add dis code for di end of dis method to close di HTTP connection and return di number of seconds:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. For di `main.cpp` file, include dis new header:

    ```cpp
    #include "speech_to_text.h"
    ```

1. For di end of di `processAudio` function, call di `GetTimerDuration` method to get di timer duration:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Dis one convert di text from di call to di `SpeechToText` class enter di number of seconds for di timer.

### Task - set timer

You fit use di number of seconds to set timer.

1. Add dis library dependency to di `platformio.ini` file to add library wey go set timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Add include directive for dis library to di `main.cpp` file:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Above di `processAudio` function, add dis code:

    ```cpp
    auto timer = timer_create_default();
    ```

    Dis code declare timer wey dem call `timer`.

1. Under dis one, add dis code:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Dis `say` function go eventually convert text to speech, but for now e go only write di text wey dem pass am to di serial monitor.

1. Under di `say` function, add dis code:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Dis na callback function wey dem go call wen timer expire. Dem go pass am message to talk wen di timer expire. Timer fit repeat, and you fit control dis wit di return value of dis callback - dis one return `false`, to tell di timer make e no run again.

1. Add dis code for di end of di `processAudio` function:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Dis code check di total number of seconds, and if e be 0, e go return from di function call so dem no go set any timer. E den convert di total number of seconds enter minutes and seconds.

1. Under dis code, add dis one to create message wey go talk wen di timer start:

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

1. Under dis one, add similar code to create message wey go talk wen di timer don expire:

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

1. After dis, talk di message say di timer don start:

    ```cpp
    say(begin_message);
    ```

1. For di end of dis function, start di timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Dis one start di timer. Dem set di timer wit milliseconds, so dem multiply di total number of seconds by 1,000 to convert am to milliseconds. Di `timerExpired` function dey passed as di callback, and dem dey pass di `end_message` as argument wey go pass to di callback. Dis callback only take `void *` arguments, so dem convert di string make e fit.

1. Last, di timer need to *tick*, and dem do dis inside di `loop` function. Add dis code for di end of di `loop` function:

    ```cpp
    timer.tick();
    ```

1. Build dis code, upload am to your Wio Terminal and test am through di serial monitor. Once you see `Ready` for di serial monitor, press di C button (di one for di left side, wey dey nearest to di power switch), and talk. Dem go capture 4 seconds of audio, convert am to text, den send am to your function app, and set timer. Make sure say your functions app dey run locally.

    You go see wen di timer start, and wen e end.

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

> 💁 You fit find dis code inside di [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) folder.

😀 Your timer program work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->