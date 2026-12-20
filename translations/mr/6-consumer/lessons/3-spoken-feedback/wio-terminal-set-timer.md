# टायमर सेट करा - Wio Terminal

या धड्याच्या भागात, भाषण समजून घेण्यासाठी तुम्ही तुमचा serverless कोड कॉल कराल आणि मिळालेल्या परिणामांनुसार तुमच्या Wio Terminal वर टायमर सेट कराल.

## टायमर सेट करा

speech-to-text कॉलमधून परत येणारा मजकूर प्रक्रिया करण्यासाठी तुमच्या serverless कोडकडे पाठवणे आवश्यक आहे. हा मजकूर LUIS द्वारे प्रक्रिया केल्यानंतर टायमरकरिता सेकंदांची संख्या मिळते. या सेकंदांच्या संख्येचा उपयोग टायमर सेट करण्यासाठी करता येतो.

Arduino मध्ये microcontrollers ना अनेक threads साठी अंगभूत समर्थन नसते, त्यामुळे Python किंवा इतर उच्च-स्तरीय भाषांमध्ये कोड लिहिताना आढळतात तसे मानक timer classes उपलब्ध नसतात. त्याऐवजी, गेलेला वेळ मोजण्यासाठी तुम्ही timer libraries वापरू शकता `loop` फंक्शन वापरून, आणि वेळ संपल्यावर फंक्शन्स कॉल करून.

### कार्य - मजकूर serverless function कडे पाठवा

1. उघडा `smart-timer` प्रकल्प VS Code मध्ये, तो आधीपासून उघडा नसल्यास.

1. उघडा `config.h` header फाइल आणि तुमच्या function app ची URL जोडा:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    बदला `<URL>` मागील धड्याच्या शेवटच्या टप्प्यात मिळालेल्या तुमच्या function app च्या URL ने. ही URL तुमच्या मशीनच्या IP पत्त्याकडे निर्देश करणारी असावी, जिथे function app चालू आहे.

1. मध्ये एक नवीन फाइल तयार करा `src` फोल्डरमध्ये, तिचे नाव ठेवा `language_understanding.h`. या फाइलचा उपयोग ओळखलेले भाषण तुमच्या function app कडे पाठवण्यासाठी एक class परिभाषित करण्यासाठी केला जाईल, जिथे LUIS वापरून त्याचे सेकंदांमध्ये रूपांतर केले जाईल.

1. या फाइलच्या सुरुवातीला पुढील गोष्टी जोडा:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    यामुळे आवश्यक header फाइल्स समाविष्ट होतात.

1. नावाचा एक class परिभाषित करा `LanguageUnderstanding`, आणि या class चे एक instance घोषित करा:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. तुमचे functions app कॉल करण्यासाठी, तुम्हाला WiFi client घोषित करावा लागेल. पुढील गोष्ट जोडा `private` class च्या section मध्ये:

    ```cpp
    WiFiClient _client;
    ```

1. च्या `public` section मध्ये, नावाची एक method घोषित करा `GetTimerDuration` functions app कॉल करण्यासाठी:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. च्या `GetTimerDuration` method मध्ये, functions app कडे पाठवण्यासाठी JSON तयार करणारा पुढील कोड जोडा:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    हा कोड, कडे पाठवलेला मजकूर `GetTimerDuration` method मधून पुढील JSON मध्ये रूपांतरित करतो:

    ```json
    {
        "text" : "<text>"
    }
    ```

    जिथे `<text>` हा function कडे पाठवलेला मजकूर आहे.

1. याच्या खाली, functions app कॉल करण्यासाठी पुढील कोड जोडा:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यामुळे JSON body पाठवून आणि प्रतिसाद कोड मिळवून functions app कडे POST request पाठवली जाते.

1. याच्या खाली पुढील कोड जोडा:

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

    हा कोड प्रतिसाद कोड तपासतो. तो 200 (यशस्वी)असेल, तर प्रतिसाद body मधून टायमरसाठी सेकंदांची संख्या मिळवली जाते. अन्यथा, serial monitor वर त्रुटी पाठवली जाते आणि सेकंदांची संख्या 0 वर सेट केली जाते.

1. HTTP connection बंद करण्यासाठी आणि सेकंदांची संख्या परत करण्यासाठी या method च्या शेवटी पुढील कोड जोडा:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. च्या `main.cpp` फाइलमध्ये, हा नवीन header समाविष्ट करा:

    ```cpp
    #include "speech_to_text.h"
    ```

1. च्या शेवटी `processAudio` function, कॉल करा `GetTimerDuration` टायमरचा कालावधी मिळवण्यासाठी method:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    यामुळे कॉलमधील मजकूर `SpeechToText` class टायमरकरिता सेकंदांच्या संख्येत रूपांतरित होतो.

### कार्य - टायमर सेट करा

टायमर सेट करण्यासाठी सेकंदांच्या संख्येचा उपयोग करता येतो.

1. पुढील library dependency जोडा `platformio.ini` टायमर सेट करण्यासाठी library जोडणारी फाइल:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. या library साठी include directive जोडा `main.cpp` फाइलमध्ये:

    ```cpp
    #include <arduino-timer.h>
    ```

1. च्या `processAudio` function च्या वर, पुढील कोड जोडा:

    ```cpp
    auto timer = timer_create_default();
    ```

    हा कोड नावाचा टायमर घोषित करतो `timer`.

1. याच्या खाली पुढील कोड जोडा:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    हे `say` function पुढे मजकूराचे भाषणात रूपांतर करेल; पण आत्ता ते दिलेला मजकूर फक्त serial monitor वर लिहील.

1. च्या `say` function च्या खाली, पुढील कोड जोडा:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    हे callback function आहे, जे टायमरची मुदत संपल्यावर कॉल केले जाईल. टायमरची मुदत संपल्यावर सांगण्यासाठी याला एक संदेश दिला जातो. टायमर पुन्हा चालू शकतात आणि या callback चे return value ते नियंत्रित करू शकते - हे `false`परत करते, ज्यामुळे टायमरला पुन्हा चालू न होण्यास सांगितले जाते.

1. च्या शेवटी पुढील कोड जोडा `processAudio` function:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    हा कोड एकूण सेकंदांची संख्या तपासतो. ती 0 असल्यास, कोणताही टायमर सेट होऊ नये म्हणून function call मधून परत येतो. त्यानंतर एकूण सेकंदांचे मिनिटे आणि सेकंदांमध्ये रूपांतर करतो.

1. या कोडच्या खाली, टायमर सुरू झाल्याचे सांगणारा संदेश तयार करण्यासाठी पुढील गोष्ट जोडा:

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

1. याच्या खाली, टायमरची मुदत संपल्याचे सांगणारा संदेश तयार करण्यासाठी यासारखाच कोड जोडा:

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

1. यानंतर, टायमर सुरू झाल्याचा संदेश सांगा:

    ```cpp
    say(begin_message);
    ```

1. या function च्या शेवटी, टायमर सुरू करा:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    यामुळे टायमर सुरू होतो. टायमर milliseconds मध्ये सेट केला जातो, त्यामुळे milliseconds मध्ये रूपांतर करण्यासाठी एकूण सेकंदांच्या संख्येला 1,000 ने गुणले जाते. `timerExpired` function callback म्हणून दिले जाते, आणि `end_message` callback ला वितर्क म्हणून देण्यासाठी वितर्क म्हणून दिले जाते. हा callback फक्त `void *` वितर्क घेतो, त्यामुळे string चे योग्य रूपांतर केले जाते.

1. शेवटी, टायमरला *टिक*, करणे आवश्यक आहे आणि हे `loop` function मध्ये केले जाते. च्या शेवटी पुढील कोड जोडा `loop` function:

    ```cpp
    timer.tick();
    ```

1. हा कोड build करा, तो तुमच्या Wio Terminal वर upload करा आणि serial monitor द्वारे तपासून पाहा. एकदा serial monitor मध्ये `Ready` दिसल्यावर, C बटण दाबा (डाव्या बाजूचे, power switch च्या सर्वात जवळचे बटण)आणि बोला. 4 सेकंदांचा ऑडिओ रेकॉर्ड केला जाईल, मजकुरात रूपांतरित केला जाईल आणि मग तुमच्या function app कडे पाठवला जाईल; त्यानंतर टायमर सेट केला जाईल. तुमचे functions app स्थानिक पातळीवर चालू असल्याची खात्री करा.

    टायमर कधी सुरू होतो आणि कधी संपतो हे तुम्हाला दिसेल.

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

> 💁 हा कोड तुम्हाला [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा टायमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->