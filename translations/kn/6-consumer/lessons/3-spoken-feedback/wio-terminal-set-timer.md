# ಟೈಮರ್ ಹೊಂದಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಭಾಷಣವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಿಮ್ಮ ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್‌ಗೆ ಕರೆ ಮಾಡಿ, ಫಲಿತಾಂಶಗಳ ಆಧಾರದ ಮೇಲೆ ನಿಮ್ಮ Wio Terminal ನಲ್ಲಿ ಟೈಮರ್ ಹೊಂದಿಸುತ್ತೀರಿ.

## ಟೈಮರ್ ಹೊಂದಿಸಿ

ಭಾಷಣದಿಂದ ಪಠ್ಯಕ್ಕೆ ಮಾಡುವ ಕರೆಯಿಂದ ಮರಳುವ ಪಠ್ಯವನ್ನು LUIS ಮೂಲಕ ಸಂಸ್ಕರಿಸಿ ಟೈಮರ್‌ಗೆ ಬೇಕಾದ ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಸರ್ವರ್‌ಲೆಸ್ ಕೋಡ್‌ಗೆ ಕಳುಹಿಸಬೇಕು. ಈ ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಟೈಮರ್ ಹೊಂದಿಸಲು ಬಳಸಬಹುದು.

Arduino ನಲ್ಲಿ ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು ಬಹು ಥ್ರೆಡ್‌ಗಳಿಗೆ ಸಹಜವಾಗಿಯೇ ಬೆಂಬಲ ನೀಡುವುದಿಲ್ಲ. ಆದ್ದರಿಂದ, Python ಅಥವಾ ಇತರ ಉನ್ನತ ಮಟ್ಟದ ಭಾಷೆಗಳಲ್ಲಿ ಕೋಡ್ ಬರೆಯುವಾಗ ಕಾಣಬಹುದಾದಂತಹ ಪ್ರಮಾಣಿತ ಟೈಮರ್ ಕ್ಲಾಸ್‌ಗಳಿಲ್ಲ. ಬದಲಾಗಿ, ಕಳೆದ ಸಮಯವನ್ನು ಅಳೆಯುವ `loop` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಟೈಮರ್ ಲೈಬ್ರರಿಗಳನ್ನು ಬಳಸಬಹುದು ಮತ್ತು ಸಮಯ ಮುಗಿದಾಗ ಫಂಕ್ಷನ್‌ಗಳನ್ನು ಕರೆಯಬಹುದು.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಸರ್ವರ್‌ಲೆಸ್ ಫಂಕ್ಷನ್‌ಗೆ ಕಳುಹಿಸಿ

1. ಇನ್ನೂ ತೆರೆಯದಿದ್ದರೆ, VS Code ನಲ್ಲಿ `smart-timer` ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ತೆರೆಯಿರಿ `config.h` ಹೆಡರ್ ಫೈಲ್ ಮತ್ತು ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್‌ನ URL ಸೇರಿಸಿ:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    ಬದಲಾಯಿಸಿ `<URL>` ಹಿಂದಿನ ಪಾಠದ ಕೊನೆಯ ಹಂತದಲ್ಲಿ ಪಡೆದ ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್‌ನ URL ನಿಂದ; ಇದು ಫಂಕ್ಷನ್ ಆ್ಯಪ್ ಚಾಲನೆಯಲ್ಲಿರುವ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಯಂತ್ರದ IP ವಿಳಾಸವನ್ನು ಸೂಚಿಸಬೇಕು.

1. ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ನಲ್ಲಿ, ಅದಕ್ಕೆ `language_understanding.h`ಎಂದು ಹೆಸರಿಸಿ. LUIS ಬಳಸಿ ಗುರುತಿಸಿದ ಭಾಷಣವನ್ನು ಸೆಕೆಂಡುಗಳಾಗಿ ಪರಿವರ್ತಿಸಲು ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್‌ಗೆ ಕಳುಹಿಸುವ ಕ್ಲಾಸ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.

1. ಈ ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗಕ್ಕೆ ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ಇದು ಅಗತ್ಯವಿರುವ ಕೆಲವು ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ.

1. ಹೆಸರಿನ ಕ್ಲಾಸ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ `LanguageUnderstanding`ಮತ್ತು ಈ ಕ್ಲಾಸ್‌ನ ಒಂದು ಇನ್‌ಸ್ಟನ್ಸ್ ಅನ್ನು ಘೋಷಿಸಿ:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. ನಿಮ್ಮ ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್‌ಗೆ ಕರೆ ಮಾಡಲು, WiFi ಕ್ಲೈಂಟ್ ಅನ್ನು ಘೋಷಿಸಬೇಕು. ಕ್ಲಾಸ್‌ನ `private` ವಿಭಾಗಕ್ಕೆ ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ:

    ```cpp
    WiFiClient _client;
    ```

1. ಕ್ಲಾಸ್‌ನ `public` ವಿಭಾಗದಲ್ಲಿ, ಹೆಸರಿನ ಮೆಥಡ್ ಅನ್ನು ಘೋಷಿಸಿ `GetTimerDuration` ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್‌ಗೆ ಕರೆ ಮಾಡಲು:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. ಕ್ಲಾಸ್‌ನ `GetTimerDuration` ಮೆಥಡ್‌ನಲ್ಲಿ, ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್‌ಗೆ ಕಳುಹಿಸಬೇಕಾದ JSON ರಚಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    ಇದು `GetTimerDuration` ಮೆಥಡ್‌ಗೆ ನೀಡಿದ ಪಠ್ಯವನ್ನು ಕೆಳಗಿನ JSON ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ:

    ```json
    {
        "text" : "<text>"
    }
    ```

    ಇಲ್ಲಿ `<text>` ಫಂಕ್ಷನ್‌ಗೆ ನೀಡಿದ ಪಠ್ಯವಾಗಿದೆ.

1. ಇದರ ಕೆಳಗೆ, ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್‌ಗೆ ಕರೆ ಮಾಡಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ಇದು JSON ಬಾಡಿಯನ್ನು ಕಳುಹಿಸಿ ಪ್ರತಿಕ್ರಿಯೆ ಕೋಡ್ ಪಡೆಯುವಂತೆ, ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್‌ಗೆ POST ವಿನಂತಿ ಮಾಡುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಪ್ರತಿಕ್ರಿಯೆ ಕೋಡ್ ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಅದು 200 ಆಗಿದ್ದರೆ (ಯಶಸ್ಸು), ಪ್ರತಿಕ್ರಿಯೆಯ ಬಾಡಿಯಿಂದ ಸಮಯಕ್ಕೆ ಬೇಕಾದ ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯಲಾಗುತ್ತದೆ. ಇಲ್ಲವಾದರೆ, ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ದೋಷವನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು 0 ಎಂದು ಹೊಂದಿಸಲಾಗುತ್ತದೆ.

1. HTTP ಸಂಪರ್ಕವನ್ನು ಮುಚ್ಚಿ ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಹಿಂತಿರುಗಿಸಲು ಈ ಮೆಥಡ್‌ನ ಕೊನೆಯಲ್ಲಿ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. ಫೈಲ್‌ನಲ್ಲಿ `main.cpp` ಈ ಹೊಸ ಹೆಡರ್ ಸೇರಿಸಿ:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ `processAudio` ಫಂಕ್ಷನ್‌ನ ಅವಧಿಯನ್ನು ಪಡೆಯಲು `GetTimerDuration` ಮೆಥಡ್‌ಗೆ ಕರೆ ಮಾಡಿ:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    ಇದು ಕರೆಯಿಂದ ಬಂದ ಪಠ್ಯವನ್ನು `SpeechToText` ಕ್ಲಾಸ್ ಬಳಸಿ ಟೈಮರ್‌ಗೆ ಬೇಕಾದ ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.

### ಕಾರ್ಯ - ಟೈಮರ್ ಹೊಂದಿಸಿ

ಟೈಮರ್ ಹೊಂದಿಸಲು ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಬಹುದು.

1. ಕೆಳಗಿನ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಯನ್ನು `platformio.ini` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ; ಇದು ಟೈಮರ್ ಹೊಂದಿಸುವ ಲೈಬ್ರರಿಯನ್ನು ಸೇರಿಸುತ್ತದೆ:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. ಈ ಲೈಬ್ರರಿಗಾಗಿ include ನಿರ್ದೇಶನವನ್ನು `main.cpp` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

    ```cpp
    #include <arduino-timer.h>
    ```

1. ಫಂಕ್ಷನ್‌ನ `processAudio` ಮೇಲೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    auto timer = timer_create_default();
    ```

    ಈ ಕೋಡ್ ಎಂಬ ಟೈಮರ್ ಅನ್ನು ಘೋಷಿಸುತ್ತದೆ `timer`.

1. ಇದರ ಕೆಳಗೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ಈ `say` ಫಂಕ್ಷನ್ ಅಂತಿಮವಾಗಿ ಪಠ್ಯವನ್ನು ಭಾಷಣವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ; ಆದರೆ ಸದ್ಯಕ್ಕೆ ನೀಡಲಾದ ಪಠ್ಯವನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಬರೆಯುತ್ತದೆ.

1. ಫಂಕ್ಷನ್‌ನ `say` ಕೆಳಗೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    ಇದು ಟೈಮರ್ ಅವಧಿ ಮುಗಿದಾಗ ಕರೆಯಲಾಗುವ ಕಾಲ್‌ಬ್ಯಾಕ್ ಫಂಕ್ಷನ್. ಟೈಮರ್ ಅವಧಿ ಮುಗಿದಾಗ ಹೇಳಬೇಕಾದ ಸಂದೇಶವನ್ನು ಇದಕ್ಕೆ ನೀಡಲಾಗುತ್ತದೆ. ಟೈಮರ್‌ಗಳನ್ನು ಮರುಕಳಿಸುವಂತೆ ಮಾಡಬಹುದು; ಈ ಕಾಲ್‌ಬ್ಯಾಕ್‌ನ ಮರಳುವ ಮೌಲ್ಯದಿಂದ ಅದನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು. ಇದು ಹಿಂತಿರುಗಿಸುವುದು `false`, ಇದರಿಂದ ಟೈಮರ್ ಮತ್ತೆ ಚಾಲನೆಯಾಗಬಾರದು ಎಂದು ಸೂಚಿಸುತ್ತದೆ.

1. ಫಂಕ್ಷನ್‌ನ `processAudio` ಕೊನೆಯಲ್ಲಿ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    ಈ ಕೋಡ್ ಒಟ್ಟು ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. ಅದು 0 ಆಗಿದ್ದರೆ, ಯಾವುದೇ ಟೈಮರ್ ಹೊಂದಿಸದಂತೆ ಫಂಕ್ಷನ್ ಕರೆಯಿಂದ ಹಿಂತಿರುಗುತ್ತದೆ. ನಂತರ ಒಟ್ಟು ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು ನಿಮಿಷಗಳು ಮತ್ತು ಸೆಕೆಂಡುಗಳಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.

1. ಈ ಕೋಡ್‌ನ ಕೆಳಗೆ, ಟೈಮರ್ ಪ್ರಾರಂಭವಾದಾಗ ಹೇಳಬೇಕಾದ ಸಂದೇಶವನ್ನು ರಚಿಸಲು ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ:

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

1. ಇದರ ಕೆಳಗೆ, ಟೈಮರ್ ಅವಧಿ ಮುಗಿದಾಗ ಹೇಳಬೇಕಾದ ಸಂದೇಶವನ್ನು ರಚಿಸಲು ಇದೇ ರೀತಿಯ ಕೋಡ್ ಸೇರಿಸಿ:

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

1. ಇದರ ನಂತರ, ಟೈಮರ್ ಪ್ರಾರಂಭದ ಸಂದೇಶವನ್ನು ಹೇಳಿ:

    ```cpp
    say(begin_message);
    ```

1. ಈ ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ, ಟೈಮರ್ ಪ್ರಾರಂಭಿಸಿ:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    ಇದು ಟೈಮರ್ ಅನ್ನು ಚಾಲನೆಗೊಳಿಸುತ್ತದೆ. ಟೈಮರ್ ಅನ್ನು ಮಿಲಿಸೆಕೆಂಡುಗಳಲ್ಲಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ, ಮಿಲಿಸೆಕೆಂಡುಗಳಿಗೆ ಪರಿವರ್ತಿಸಲು ಒಟ್ಟು ಸೆಕೆಂಡುಗಳ ಸಂಖ್ಯೆಯನ್ನು 1,000 ರಿಂದ ಗುಣಿಸಲಾಗುತ್ತದೆ. ಈ `timerExpired` ಫಂಕ್ಷನ್ ಅನ್ನು ಕಾಲ್‌ಬ್ಯಾಕ್ ಆಗಿ ನೀಡಲಾಗುತ್ತದೆ ಮತ್ತು `end_message` ಕಾಲ್‌ಬ್ಯಾಕ್‌ಗೆ ನೀಡಬೇಕಾದ ಆರ್ಗ್ಯುಮೆಂಟ್ ಆಗಿ ನೀಡಲಾಗುತ್ತದೆ. ಈ ಕಾಲ್‌ಬ್ಯಾಕ್ ಕೇವಲ `void *` ಆರ್ಗ್ಯುಮೆಂಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಸ್ವೀಕರಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು ಸೂಕ್ತವಾಗಿ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ.

1. ಕೊನೆಗೆ, ಟೈಮರ್ *ಟಿಕ್ ಮಾಡಬೇಕು*, ಮತ್ತು ಇದನ್ನು `loop` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ ಮಾಡಲಾಗುತ್ತದೆ. ಇದರ ಕೊನೆಯಲ್ಲಿ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `loop` ಫಂಕ್ಷನ್:

    ```cpp
    timer.tick();
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ಬಿಲ್ಡ್ ಮಾಡಿ, ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ. ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ `Ready` ಕಾಣಿಸಿಕೊಂಡ ನಂತರ, C ಬಟನ್ ಒತ್ತಿ (ಅಂದರೆ, ಎಡಭಾಗದಲ್ಲಿರುವ, ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಅತ್ಯಂತ ಹತ್ತಿರದ ಬಟನ್)ಮತ್ತು ಮಾತನಾಡಿ. 4 ಸೆಕೆಂಡುಗಳ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿದು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸಿದ ಬಳಿಕ, ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಟೈಮರ್ ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಫಂಕ್ಷನ್ಸ್ ಆ್ಯಪ್ ಸ್ಥಳೀಯವಾಗಿ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    ಟೈಮರ್ ಯಾವಾಗ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ ಮತ್ತು ಯಾವಾಗ ಮುಗಿಯುತ್ತದೆ ಎಂಬುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ.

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು: [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ಫೋಲ್ಡರ್.

😀 ನಿಮ್ಮ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->