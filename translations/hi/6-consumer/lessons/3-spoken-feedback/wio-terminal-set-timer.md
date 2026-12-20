# टाइमर सेट करें - Wio Terminal

इस पाठ के इस भाग में, आप भाषण को समझने के लिए अपने सर्वरलेस कोड को कॉल करेंगे और परिणामों के आधार पर अपने Wio Terminal पर टाइमर सेट करेंगे।

## टाइमर सेट करें

स्पीच-टू-टेक्स्ट कॉल से लौटने वाले टेक्स्ट को आपके सर्वरलेस कोड को भेजना होगा, ताकि LUIS उसे संसाधित करके टाइमर के लिए सेकंड की संख्या लौटाए। सेकंड की इस संख्या का उपयोग टाइमर सेट करने के लिए किया जा सकता है।

Arduino में माइक्रोकंट्रोलर में कई थ्रेड के लिए मूल समर्थन नहीं होता, इसलिए Python या अन्य उच्च-स्तरीय भाषाओं में कोड लिखते समय मिलने वाली मानक टाइमर क्लास जैसी कोई चीज़ नहीं होती। इसके बजाय, आप ऐसी टाइमर लाइब्रेरी का उपयोग कर सकते हैं जो बीते हुए समय को मापने के लिए `loop` फ़ंक्शन का उपयोग करती हैं और समय पूरा होने पर फ़ंक्शन कॉल करती हैं।

### कार्य - टेक्स्ट को सर्वरलेस फ़ंक्शन पर भेजें

1. यदि अभी तक खुला नहीं है, तो VS Code में `smart-timer` प्रोजेक्ट खोलें।

1. खोलें `config.h` हेडर फ़ाइल और उसमें अपने फ़ंक्शन ऐप का URL जोड़ें:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    बदलें `<URL>` इसे अपने फ़ंक्शन ऐप के उस URL से, जो आपको पिछले पाठ के पिछले चरण में मिला था और जो आपके फ़ंक्शन ऐप को चला रही स्थानीय मशीन के IP पते की ओर इंगित करता है।

1. में एक नई फ़ाइल बनाएँ `src` फ़ोल्डर, जिसका नाम रखें `language_understanding.h`। इसका उपयोग पहचाने गए भाषण को आपके फ़ंक्शन ऐप पर भेजने वाली क्लास तय करने के लिए किया जाएगा, ताकि LUIS का उपयोग करके उसे सेकंड में बदला जा सके।

1. इस फ़ाइल के शीर्ष पर निम्नलिखित जोड़ें:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    इसमें कुछ आवश्यक हेडर फ़ाइलें शामिल हैं।

1. नाम की एक क्लास परिभाषित करें `LanguageUnderstanding`और इस क्लास का एक इंस्टेंस घोषित करें:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. अपने फ़ंक्शन ऐप को कॉल करने के लिए, आपको एक WiFi क्लाइंट घोषित करना होगा। क्लास के `private` सेक्शन में निम्नलिखित जोड़ें:

    ```cpp
    WiFiClient _client;
    ```

1. में `public` सेक्शन, फ़ंक्शन ऐप को कॉल करने के लिए `GetTimerDuration` नाम की एक मेथड घोषित करें:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. के `GetTimerDuration` मेथड में, फ़ंक्शन ऐप को भेजे जाने वाले JSON को बनाने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    यह `GetTimerDuration` मेथड को दिए गए टेक्स्ट को निम्नलिखित JSON में बदलता है:

    ```json
    {
        "text" : "<text>"
    }
    ```

    जहाँ `<text>` फ़ंक्शन को दिया गया टेक्स्ट है।

1. इसके नीचे, फ़ंक्शन ऐप को कॉल करने के लिए निम्नलिखित कोड जोड़ें:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यह फ़ंक्शन ऐप को POST अनुरोध भेजता है, JSON बॉडी पास करता है और प्रतिक्रिया कोड प्राप्त करता है।

1. इसके नीचे निम्नलिखित कोड जोड़ें:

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

    यह कोड प्रतिक्रिया कोड जाँचता है। यदि यह 200 (सफलता)है, तो प्रतिक्रिया बॉडी से समय के लिए सेकंड की संख्या प्राप्त की जाती है। अन्यथा, सीरियल मॉनिटर पर त्रुटि भेजी जाती है और सेकंड की संख्या 0 पर सेट कर दी जाती है।

1. HTTP कनेक्शन बंद करने और सेकंड की संख्या लौटाने के लिए इस मेथड के अंत में निम्नलिखित कोड जोड़ें:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. में `main.cpp` फ़ाइल, यह नया हेडर शामिल करें:

    ```cpp
    #include "speech_to_text.h"
    ```

1. के अंत में `processAudio` फ़ंक्शन, टाइमर की अवधि प्राप्त करने के लिए `GetTimerDuration` मेथड कॉल करें:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    यह कॉल से प्राप्त टेक्स्ट को `SpeechToText` क्लास के ज़रिए टाइमर के लिए सेकंड की संख्या में बदलता है।

### कार्य - टाइमर सेट करें

सेकंड की संख्या का उपयोग टाइमर सेट करने के लिए किया जा सकता है।

1. टाइमर सेट करने के लिए लाइब्रेरी जोड़ने हेतु, निम्नलिखित लाइब्रेरी निर्भरता `platformio.ini` फ़ाइल में जोड़ें:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. इस लाइब्रेरी के लिए include निर्देश `main.cpp` फ़ाइल में जोड़ें:

    ```cpp
    #include <arduino-timer.h>
    ```

1. फ़ंक्शन के ऊपर `processAudio` निम्नलिखित कोड जोड़ें:

    ```cpp
    auto timer = timer_create_default();
    ```

    यह कोड नाम का टाइमर घोषित करता है `timer`.

1. इसके नीचे निम्नलिखित कोड जोड़ें:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    यह `say` फ़ंक्शन अंततः टेक्स्ट को स्पीच में बदलेगा, लेकिन अभी यह दिए गए टेक्स्ट को केवल सीरियल मॉनिटर पर लिखेगा।

1. फ़ंक्शन के नीचे `say` निम्नलिखित कोड जोड़ें:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    यह एक कॉलबैक फ़ंक्शन है, जिसे टाइमर समाप्त होने पर कॉल किया जाएगा। इसे टाइमर समाप्त होने पर कहे जाने वाला संदेश दिया जाता है। टाइमर दोहराए जा सकते हैं, और इसे इस कॉलबैक के रिटर्न मान से नियंत्रित किया जा सकता है - यह `false`लौटाता है, ताकि टाइमर को फिर से न चलने के लिए कहा जा सके।

1. के अंत में निम्नलिखित कोड जोड़ें `processAudio` फ़ंक्शन:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    यह कोड कुल सेकंड की संख्या जाँचता है और यदि यह 0 है, तो फ़ंक्शन कॉल से लौट जाता है, ताकि कोई टाइमर सेट न हो। फिर यह कुल सेकंड को मिनट और सेकंड में बदलता है।

1. इस कोड के नीचे, टाइमर शुरू होने पर कहे जाने वाला संदेश बनाने के लिए निम्नलिखित जोड़ें:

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

1. इसके नीचे, टाइमर समाप्त होने पर कहे जाने वाला संदेश बनाने के लिए इसी तरह का कोड जोड़ें:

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

1. इसके बाद, टाइमर शुरू होने वाला संदेश कहें:

    ```cpp
    say(begin_message);
    ```

1. इस फ़ंक्शन के अंत में, टाइमर शुरू करें:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    यह टाइमर को सक्रिय करता है। टाइमर मिलीसेकंड में सेट होता है, इसलिए मिलीसेकंड में बदलने के लिए कुल सेकंड की संख्या को 1,000 से गुणा किया जाता है। `timerExpired` फ़ंक्शन को कॉलबैक के रूप में पास किया जाता है, और `end_message` को कॉलबैक में पास करने के लिए तर्क के रूप में दिया जाता है। यह कॉलबैक केवल `void *` तर्क लेता है, इसलिए स्ट्रिंग को उपयुक्त रूप में बदला जाता है।

1. अंत में, टाइमर को *टिक*, करना होगा और यह `loop` फ़ंक्शन में किया जाता है। `loop` फ़ंक्शन के अंत में निम्नलिखित कोड जोड़ें:

    ```cpp
    timer.tick();
    ```

1. इस कोड को बिल्ड करें, इसे अपने Wio Terminal पर अपलोड करें और सीरियल मॉनिटर के ज़रिए इसका परीक्षण करें। जब आपको सीरियल मॉनिटर में `Ready` दिखाई दे, तो C बटन दबाएँ (जो बाईं ओर, पावर स्विच के सबसे पास है), और बोलें। 4 सेकंड का ऑडियो कैप्चर करके टेक्स्ट में बदला जाएगा, फिर आपके फ़ंक्शन ऐप पर भेजा जाएगा और टाइमर सेट हो जाएगा। सुनिश्चित करें कि आपका फ़ंक्शन ऐप स्थानीय रूप से चल रहा हो।

    आप देखेंगे कि टाइमर कब शुरू होता है और कब समाप्त होता है।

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

> 💁 यह कोड आपको [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 आपका टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->