# टाइमर सेट गर्नुहोस् - Wio Terminal

यस पाठको भागमा, तपाईंले बोली बुझ्न आफ्नो serverless कोड चलाउनुहुनेछ र नतिजाका आधारमा आफ्नो Wio Terminal मा टाइमर सेट गर्नुहुनेछ।

## टाइमर सेट गर्नुहोस्

बोलीलाई पाठमा रूपान्तरण गर्ने अनुरोधबाट प्राप्त पाठलाई LUIS मार्फत प्रशोधन गर्न आफ्नो serverless कोडमा पठाउनुपर्छ। यसबाट टाइमरका लागि सेकेन्डको संख्या प्राप्त हुन्छ। यो सेकेन्डको संख्या टाइमर सेट गर्न प्रयोग गर्न सकिन्छ।

Arduino मा माइक्रोकन्ट्रोलरहरूले स्वाभाविक रूपमा धेरै थ्रेडहरूलाई समर्थन गर्दैनन्, त्यसैले Python वा अन्य उच्च-स्तरका भाषाहरूमा कोड लेख्दा भेटिने जस्ता मानक टाइमर क्लासहरू हुँदैनन्। यसको सट्टा, तपाईंले बितेको समय मापन गर्ने टाइमर लाइब्रेरीहरू प्रयोग गर्न सक्नुहुन्छ `loop` फङ्सन प्रयोग गरेर, र समय पूरा भएपछि फङ्सनहरू चलाएर।

### कार्य - पाठलाई serverless फङ्सनमा पठाउनुहोस्

1. खोल्नुहोस् `smart-timer` यदि यो पहिले नै खुलेको छैन भने VS Code मा प्रोजेक्ट।

1. खोल्नुहोस् `config.h` हेडर फाइल र आफ्नो फङ्सन एपको URL थप्नुहोस्:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    प्रतिस्थापन गर्नुहोस् `<URL>` पछिल्लो पाठको अघिल्लो चरणमा प्राप्त गरेको आफ्नो फङ्सन एपको URL राखेर, फङ्सन एप चलिरहेको तपाईंको स्थानीय मेसिनको IP ठेगाना देखाउनुहोस्।

1. भित्र नयाँ फाइल सिर्जना गर्नुहोस् `src` फोल्डरमा, नाम राख्नुहोस् `language_understanding.h`। LUIS प्रयोग गरेर पहिचान गरिएको बोलीलाई सेकेन्डमा रूपान्तरण गर्न आफ्नो फङ्सन एपमा पठाउने क्लास परिभाषित गर्न यो प्रयोग गरिनेछ।

1. यो फाइलको माथि निम्न कुरा थप्नुहोस्:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    यसले आवश्यक केही हेडर फाइलहरू समावेश गर्छ।

1. नामको क्लास परिभाषित गर्नुहोस् `LanguageUnderstanding`, र यस क्लासको एउटा इन्स्ट्यान्स घोषणा गर्नुहोस्:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. आफ्नो फङ्सन एप चलाउन, तपाईंले WiFi क्लाइन्ट घोषणा गर्नुपर्छ। क्लासको `private` खण्डमा निम्न कुरा थप्नुहोस्:

    ```cpp
    WiFiClient _client;
    ```

1. को `public` खण्डमा, फङ्सन एप चलाउन `GetTimerDuration` नामको मेथड घोषणा गर्नुहोस्:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. को `GetTimerDuration` मेथडमा, फङ्सन एपमा पठाइने JSON बनाउन निम्न कोड थप्नुहोस्:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    यसले `GetTimerDuration` मेथडमा पठाइएको पाठलाई निम्न JSON मा रूपान्तरण गर्छ:

    ```json
    {
        "text" : "<text>"
    }
    ```

    जहाँ `<text>` फङ्सनमा पठाइएको पाठ हो।

1. यसको तल, फङ्सन एप चलाउन निम्न कोड थप्नुहोस्:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    यसले JSON बडी पठाएर फङ्सन एपमा POST अनुरोध गर्छ र प्रतिक्रिया कोड प्राप्त गर्छ।

1. यसको तल निम्न कोड थप्नुहोस्:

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

    यो कोडले प्रतिक्रिया कोड जाँच्छ। यदि यो 200 (सफलता)हो भने, प्रतिक्रियाको बडीबाट टाइमरका लागि सेकेन्डको संख्या प्राप्त गरिन्छ। अन्यथा सिरियल मनिटरमा त्रुटि पठाइन्छ र सेकेन्डको संख्या 0 मा सेट गरिन्छ।

1. HTTP जडान बन्द गर्न र सेकेन्डको संख्या फर्काउन यस मेथडको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. को `main.cpp` फाइलमा, यो नयाँ हेडर समावेश गर्नुहोस्:

    ```cpp
    #include "speech_to_text.h"
    ```

1. को `processAudio` फङ्सनको अन्त्यमा, टाइमरको अवधि प्राप्त गर्न `GetTimerDuration` मेथड चलाउनुहोस्:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    यसले `SpeechToText` क्लासमा गरिएको अनुरोधबाट आएको पाठलाई टाइमरका लागि सेकेन्डको संख्यामा रूपान्तरण गर्छ।

### कार्य - टाइमर सेट गर्नुहोस्

सेकेन्डको संख्यालाई टाइमर सेट गर्न प्रयोग गर्न सकिन्छ।

1. निम्न लाइब्रेरी निर्भरता थप्नुहोस् `platformio.ini` टाइमर सेट गर्ने लाइब्रेरी थप्न फाइलमा:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. यस लाइब्रेरीका लागि include निर्देशन थप्नुहोस् `main.cpp` फाइलमा:

    ```cpp
    #include <arduino-timer.h>
    ```

1. को `processAudio` फङ्सनभन्दा माथि निम्न कोड थप्नुहोस्:

    ```cpp
    auto timer = timer_create_default();
    ```

    यस कोडले नामको टाइमर घोषणा गर्छ `timer`.

1. यसको तल, निम्न कोड थप्नुहोस्:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    यो `say` फङ्सनले अन्ततः पाठलाई बोलीमा रूपान्तरण गर्नेछ, तर अहिलेका लागि यसले पठाइएको पाठलाई सिरियल मनिटरमा मात्र लेख्नेछ।

1. को `say` फङ्सनको तल, निम्न कोड थप्नुहोस्:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    यो टाइमरको समय सकिएपछि चलाइने callback फङ्सन हो। टाइमरको समय सकिँदा भन्नका लागि यसलाई एउटा सन्देश दिइन्छ। टाइमर दोहोरिन सक्छन्, र यो callback को फर्काइएको मानद्वारा नियन्त्रण गर्न सकिन्छ — यसले `false`फर्काउँछ, जसले टाइमरलाई फेरि नचलाउन भन्छ।

1. को `processAudio` फङ्सनको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    यो कोडले जम्मा सेकेन्डको संख्या जाँच्छ, र यदि यो 0 छ भने, कुनै टाइमर सेट नहोस् भनेर फङ्सन कलबाट फर्कन्छ। त्यसपछि यसले जम्मा सेकेन्डलाई मिनेट र सेकेन्डमा रूपान्तरण गर्छ।

1. यस कोडको तल, टाइमर सुरु हुँदा भन्नका लागि सन्देश बनाउन निम्न कुरा थप्नुहोस्:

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

1. यसको तल, टाइमरको समय सकिँदा भन्नका लागि मिल्दोजुल्दो सन्देश बनाउन कोड थप्नुहोस्:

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

1. त्यसपछि, टाइमर सुरु भएको सन्देश भन्नुहोस्:

    ```cpp
    say(begin_message);
    ```

1. यस फङ्सनको अन्त्यमा टाइमर सुरु गर्नुहोस्:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    यसले टाइमर सुरु गर्छ। टाइमर मिलिसेकेन्डमा सेट गरिन्छ, त्यसैले मिलिसेकेन्डमा रूपान्तरण गर्न जम्मा सेकेन्डको संख्यालाई 1,000 ले गुणन गरिन्छ। `timerExpired` फङ्सनलाई callback का रूपमा दिइन्छ, र `end_message` लाई callback मा पठाउनका लागि आर्गुमेन्टका रूपमा दिइन्छ। यो callback ले केवल `void *` आर्गुमेन्ट लिन्छ, त्यसैले स्ट्रिङलाई उपयुक्त रूपमा रूपान्तरण गरिन्छ।

1. अन्ततः, टाइमरलाई *टिक*, र यो `loop` फङ्सनमा गरिन्छ। `loop` फङ्सनको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```cpp
    timer.tick();
    ```

1. यो कोड बिल्ड गर्नुहोस्, आफ्नो Wio Terminal मा अपलोड गर्नुहोस् र सिरियल मनिटरबाट परीक्षण गर्नुहोस्। सिरियल मनिटरमा `Ready` देखिएपछि, C बटन थिच्नुहोस् (पावर स्विचको सबैभन्दा नजिक, बायाँपट्टिको बटन), र बोल्नुहोस्। 4 सेकेन्डको अडियो रेकर्ड हुनेछ, पाठमा रूपान्तरण हुनेछ, त्यसपछि तपाईंको फङ्सन एपमा पठाइनेछ र टाइमर सेट हुनेछ। तपाईंको फङ्सन एप स्थानीय रूपमा चलिरहेको छ भन्ने निश्चित गर्नुहोस्।

    टाइमर कहिले सुरु हुन्छ र कहिले समाप्त हुन्छ भनेर तपाईंले देख्नुहुनेछ।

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

> 💁 यो कोड तपाईंले [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको टाइमर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->