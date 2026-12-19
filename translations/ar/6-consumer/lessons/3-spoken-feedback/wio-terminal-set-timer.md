# ضبط مؤقّت - Wio Terminal

في هذا الجزء من الدرس، ستستدعي الشيفرة عديمة الخادم لفهم الكلام، ثم تضبط مؤقّتًا على Wio Terminal استنادًا إلى النتائج.

## ضبط مؤقّت

يجب إرسال النص الناتج عن استدعاء تحويل الكلام إلى نص إلى الشيفرة عديمة الخادم لمعالجته بواسطة LUIS، والحصول على عدد الثواني للمؤقّت. ويمكن استخدام هذا العدد لضبط المؤقّت.

لا تدعم المتحكّمات الدقيقة تعدد الخيوط في Arduino بشكل أصلي، لذلك لا توجد فئات مؤقّت قياسية مثل تلك التي قد تجدها عند البرمجة بلغة Python أو غيرها من اللغات عالية المستوى. بدلًا من ذلك، يمكنك استخدام مكتبات المؤقّتات التي تعمل بقياس الوقت المنقضي في `loop` الدالة، واستدعاء الدوال عند انتهاء الوقت.

### المهمة - إرسال النص إلى الدالة عديمة الخادم

1. افتح `smart-timer` المشروع في VS Code إن لم يكن مفتوحًا بالفعل.

1. افتح ملف `config.h` الترويسة وأضف عنوان URL لتطبيق الدوال الخاص بك:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    استبدل `<URL>` بعنوان URL لتطبيق الدوال الخاص بك الذي حصلت عليه في الخطوة الأخيرة من الدرس السابق، مع توجيهه إلى عنوان IP للجهاز المحلي الذي يشغّل تطبيق الدوال.

1. أنشئ ملفًا جديدًا في مجلد `src` باسم `language_understanding.h`. سيُستخدم هذا الملف لتعريف فئة ترسل الكلام الذي تم التعرّف عليه إلى تطبيق الدوال لتحويله إلى ثوانٍ باستخدام LUIS.

1. أضف ما يلي إلى أعلى هذا الملف:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    يتضمن هذا بعض ملفات الترويسة المطلوبة.

1. عرّف فئة باسم `LanguageUnderstanding`، وصرّح عن مثيل من هذه الفئة:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. لاستدعاء تطبيق الدوال، تحتاج إلى التصريح عن عميل WiFi. أضف ما يلي إلى `private` قسم الفئة:

    ```cpp
    WiFiClient _client;
    ```

1. في قسم `public` ، صرّح عن طريقة باسم `GetTimerDuration` لاستدعاء تطبيق الدوال:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. في الطريقة `GetTimerDuration` ، أضف الشيفرة التالية لإنشاء JSON الذي سيُرسل إلى تطبيق الدوال:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    يحوّل هذا النص المُمرر إلى الطريقة `GetTimerDuration` إلى JSON التالي:

    ```json
    {
        "text" : "<text>"
    }
    ```

    حيث إن `<text>` هو النص المُمرر إلى الدالة.

1. أضف الشيفرة التالية أدناه لإجراء استدعاء تطبيق الدوال:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    ينفّذ هذا طلب POST إلى تطبيق الدوال، ويمرّر متن JSON ويحصل على رمز الاستجابة.

1. أضف الشيفرة التالية أدناه:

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

    تتحقق هذه الشيفرة من رمز الاستجابة. إذا كان 200 (نجاح)، فسيُستخرج عدد الثواني للمؤقّت من متن الاستجابة. وإلا، فسيُرسل خطأ إلى الشاشة التسلسلية ويُضبط عدد الثواني على 0.

1. أضف الشيفرة التالية إلى نهاية هذه الطريقة لإغلاق اتصال HTTP وإرجاع عدد الثواني:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. في الملف `main.cpp` ، أدرج ملف الترويسة الجديد هذا:

    ```cpp
    #include "speech_to_text.h"
    ```

1. في نهاية الدالة `processAudio` ، استدعِ الطريقة `GetTimerDuration` للحصول على مدة المؤقّت:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    يحوّل هذا النص الناتج عن استدعاء الفئة `SpeechToText` إلى عدد الثواني للمؤقّت.

### المهمة - ضبط مؤقّت

يمكن استخدام عدد الثواني لضبط مؤقّت.

1. أضف الاعتمادية التالية للمكتبة إلى الملف `platformio.ini` لإضافة مكتبة لضبط مؤقّت:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. أضف توجيه تضمين لهذه المكتبة إلى الملف `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. فوق الدالة `processAudio` ، أضف الشيفرة التالية:

    ```cpp
    auto timer = timer_create_default();
    ```

    تُعرّف هذه الشيفرة مؤقّتًا باسم `timer`.

1. أضف الشيفرة التالية أدناه:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ستحوّل هذه الدالة `say` النص إلى كلام في نهاية المطاف، لكنها ستكتفي حاليًا بكتابة النص المُمرر إلى الشاشة التسلسلية.

1. أضف الشيفرة التالية أسفل الدالة `say` :

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    هذه دالة رد نداء تُستدعى عند انتهاء المؤقّت. ويُمرّر إليها نص لتقوله عند انتهاء المؤقّت. ويمكن تكرار المؤقّتات، ويتحكم في ذلك القيمة التي تُرجعها دالة رد النداء هذه؛ إذ تُرجع `false`، لإبلاغ المؤقّت بألا يعمل مجددًا.

1. أضف الشيفرة التالية إلى نهاية الدالة `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    تتحقق هذه الشيفرة من إجمالي عدد الثواني، وإذا كان 0، تعود من استدعاء الدالة كي لا يتم ضبط أي مؤقّتات. ثم تحوّل إجمالي عدد الثواني إلى دقائق وثوانٍ.

1. أضف أسفل هذه الشيفرة ما يلي لإنشاء رسالة تُعلن بدء المؤقّت:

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

1. أضف أسفل هذا شيفرة مماثلة لإنشاء رسالة تُعلن انتهاء المؤقّت:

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

1. بعد ذلك، اعرض رسالة بدء المؤقّت:

    ```cpp
    say(begin_message);
    ```

1. ابدأ المؤقّت في نهاية هذه الدالة:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    يؤدي هذا إلى تشغيل المؤقّت. ويُضبط المؤقّت باستخدام المللي ثانية، لذا يُضرب إجمالي عدد الثواني في 1,000 لتحويله إلى مللي ثانية. وتُمرّر الدالة `timerExpired` باعتبارها دالة رد النداء، وتُمرّر `end_message` بوصفها وسيطًا لتمريره إلى دالة رد النداء. ولا تقبل دالة رد النداء هذه سوى `void *` وسيطًا، لذلك يُحوّل النص بالشكل المناسب.

1. أخيرًا، يجب أن *تنبض*, ويتم ذلك في الدالة `loop` أضف الشيفرة التالية إلى نهاية الدالة `loop` :

    ```cpp
    timer.tick();
    ```

1. أنشئ هذه الشيفرة وارفعها إلى Wio Terminal واختبرها عبر الشاشة التسلسلية. عندما ترى `Ready` في الشاشة التسلسلية، اضغط زر C (الزر الموجود على الجانب الأيسر، والأقرب إلى مفتاح الطاقة)، وتحدث. سيُلتقط صوت مدته 4 ثوانٍ ويُحوّل إلى نص، ثم يُرسل إلى تطبيق الدوال، وسيُضبط مؤقّت. تأكد من أن تطبيق الدوال يعمل محليًا.

    سترى متى يبدأ المؤقّت ومتى ينتهي.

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

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 لقد نجح برنامج المؤقّت!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->