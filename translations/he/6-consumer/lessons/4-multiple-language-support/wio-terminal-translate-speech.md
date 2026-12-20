# תרגום דיבור - Wio Terminal

בחלק זה של השיעור תכתבו קוד לתרגום טקסט באמצעות שירות התרגום.

## המרת טקסט לדיבור באמצעות שירות התרגום

ממשק ה-REST API של שירות הדיבור אינו תומך בתרגום ישיר. במקום זאת, אפשר להשתמש בשירות Translator כדי לתרגם את הטקסט שנוצר על ידי שירות הדיבור לטקסט, וכן את הטקסט של התגובה המוקראת. לשירות הזה יש REST API שאפשר להשתמש בו כדי לתרגם טקסט, אך כדי להקל על השימוש בו הוא יעטף בטריגר HTTP נוסף באפליקציית הפונקציות שלכם.

### משימה - יצירת פונקציה ללא שרת לתרגום טקסט

1. פתחו את `smart-timer-trigger` פרויקט ב-VS Code ופתחו את הטרמינל, תוך וידוא שהסביבה הווירטואלית מופעלת. אם לא, סגרו את הטרמינל ופתחו אותו מחדש.

1. פתחו את הקובץ `local.settings.json` והוסיפו הגדרות עבור מפתח ה-API והמיקום של שירות התרגום:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    החליפו את `<key>` במפתח ה-API של משאב שירות התרגום שלכם. החליפו את `<location>` במיקום שבו השתמשתם כשיצרתם את משאב שירות התרגום.

1. הוסיפו לאפליקציה טריגר HTTP חדש בשם `translate-text` באמצעות הפקודה הבאה, מתוך הטרמינל של VS Code בתיקיית השורש של פרויקט אפליקציית הפונקציות:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    פעולה זו תיצור טריגר HTTP בשם `translate-text`.

1. החליפו את התוכן של הקובץ `__init__.py` בתיקייה `translate-text` בתוכן הבא:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    הקוד הזה מחלץ את הטקסט ואת השפות מבקשת ה-HTTP. לאחר מכן הוא שולח בקשה ל-REST API של שירות התרגום, מעביר את השפות כפרמטרים של כתובת ה-URL ואת הטקסט לתרגום בגוף הבקשה. לבסוף, התרגום מוחזר.

1. הריצו את אפליקציית הפונקציות שלכם באופן מקומי. לאחר מכן תוכלו לקרוא לה באמצעות כלי כמו curl, באותו אופן שבו בדקתם את טריגר ה-HTTP `text-to-timer` . הקפידו להעביר את הטקסט לתרגום ואת השפות בגוף בקשת JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    בדוגמה הזו מתורגם הטקסט *הגדר טיימר של 30 שניות* מצרפתית לאנגלית אמריקאית. התוצאה שתוחזר תהיה *הגדר טיימר של 30 שניות*.

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### משימה - שימוש בפונקציית התרגום לתרגום טקסט

1. פתחו את `smart-timer` הפרויקט ב-VS Code, אם הוא עדיין לא פתוח.

1. לטיימר החכם שלכם יהיו שתי שפות מוגדרות - השפה של השרת ששימשה לאימון LUIS (אותה שפה משמשת גם ליצירת ההודעות שיוקראו למשתמש), והשפה שבה המשתמש מדבר. עדכנו את הקבוע `LANGUAGE` בקובץ הכותרת `config.h` כך שייצג את השפה שבה המשתמש ידבר, והוסיפו קבוע חדש בשם `SERVER_LANGUAGE` עבור השפה ששימשה לאימון LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    החליפו את `<user language>` בשם האזור של השפה שבה תדברו, למשל `fr-FR` עבור צרפתית, או `zn-HK` עבור קנטונזית.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/he/bing-translate.348aa796d6efe2a9.webp)

1. הוסיפו את מפתח ה-API והמיקום של שירות התרגום מתחת ל- `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    החליפו את `<KEY>` במפתח ה-API של משאב שירות התרגום שלכם. החליפו את `<LOCATION>` במיקום שבו השתמשתם כשיצרתם את משאב שירות התרגום.

1. הוסיפו את כתובת ה-URL של טריגר התרגום מתחת ל- `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    החליפו את `<URL>` בכתובת ה-URL של טריגר ה-HTTP `translate-text` באפליקציית הפונקציות שלכם. הערך הזה יהיה זהה לערך של `TEXT_TO_TIMER_FUNCTION_URL`, מלבד שם הפונקציה, שיהיה `translate-text` במקום `text-to-timer`.

1. הוסיפו קובץ חדש לתיקייה `src` בשם `text_translator.h`.

1. קובץ הכותרת החדש `text_translator.h` יכיל מחלקה לתרגום טקסט. הוסיפו לקובץ את התוכן הבא כדי להצהיר על המחלקה:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    פעולה זו מצהירה על המחלקה `TextTranslator` וכן על מופע של המחלקה. במחלקה יש שדה יחיד עבור לקוח ה-WiFi.

1. במקטע `public` של המחלקה, הוסיפו מתודה לתרגום טקסט:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    המתודה הזו מקבלת את השפה שממנה מתרגמים ואת השפה שאליה מתרגמים. בעת טיפול בדיבור, הדיבור יתורגם משפת המשתמש לשפת שרת LUIS, ובמתן תגובות הוא יתורגם משפת שרת LUIS לשפת המשתמשים.

1. במתודה הזו, הוסיפו קוד ליצירת גוף JSON שיכיל את הטקסט לתרגום ואת השפות:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. מתחת לכך, הוסיפו את הקוד הבא כדי לשלוח את הגוף לאפליקציית הפונקציות ללא שרת:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. לאחר מכן, הוסיפו קוד לקבלת התגובה:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. לבסוף, הוסיפו קוד לסגירת החיבור ולהחזרת הטקסט המתורגם:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### משימה - תרגום הדיבור שזוהה והתגובות

1. פתחו את הקובץ `main.cpp` .

1. הוסיפו בראש הקובץ הוראת include עבור `TextTranslator` קובץ הכותרת של המחלקה:

    ```cpp
    #include "text_translator.h"
    ```

1. יש לתרגם את הטקסט שנאמר בעת הגדרת טיימר או פקיעתו. כדי לעשות זאת, הוסיפו את השורה הבאה כשורה הראשונה של הפונקציה `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    פעולה זו תתרגם את הטקסט לשפת המשתמשים.

1. בפונקציה `processAudio` הטקסט מתקבל מהשמע שנלכד באמצעות הקריאה ל- `String text = speechToText.convertSpeechToText();` . לאחר הקריאה הזו, תרגמו את הטקסט:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    פעולה זו תתרגם את הטקסט משפת המשתמשים לשפה שבה משתמשים בשרת.

1. בנו את הקוד, העלו אותו ל-Wio Terminal ובדקו אותו באמצעות הצג הטורי. כשתראו את `Ready` בצג הטורי, לחצו על כפתור C (זה שנמצא בצד שמאל, הקרוב ביותר למתג ההפעלה), ודברו. ודאו שאפליקציית הפונקציות שלכם פועלת, ובקשו להגדיר טיימר בשפת המשתמש, אם על ידי דיבור בשפה הזו בעצמכם ואם באמצעות אפליקציית תרגום.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 תוכנית הטיימר הרב-לשונית שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->