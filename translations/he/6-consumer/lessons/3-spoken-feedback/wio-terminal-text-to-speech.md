# המרת טקסט לדיבור - Wio Terminal

בחלק זה של השיעור תמירו טקסט לדיבור כדי לספק משוב מדובר.

## המרת טקסט לדיבור

אפשר להשתמש ב-SDK של שירותי הדיבור שבו השתמשתם בשיעור הקודם להמרת דיבור לטקסט, גם כדי להמיר טקסט בחזרה לדיבור.

## קבלת רשימת קולות

בעת בקשת דיבור, עליכם לציין באיזה קול להשתמש, מכיוון שאפשר ליצור דיבור באמצעות מגוון קולות שונים. כל שפה תומכת במגוון קולות, ואפשר לקבל את רשימת הקולות הנתמכים לכל שפה דרך ה-SDK של שירותי הדיבור. כאן נכנסות לתמונה המגבלות של מיקרו־בקרים — הקריאה לקבלת רשימת הקולות הנתמכים בשירותי המרת טקסט לדיבור מחזירה מסמך JSON שגודלו יותר מ-77KB, גדול בהרבה מכדי שניתן יהיה לעבד אותו ב-Wio Terminal. בעת כתיבת הדברים, הרשימה המלאה כוללת 215 קולות, שכל אחד מהם מוגדר באמצעות מסמך JSON כמו זה:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

JSON זה הוא עבור הקול **Aria** שיש לו כמה סגנונות דיבור. בעת המרת טקסט לדיבור, כל מה שדרוש הוא השם הקצר, `en-US-AriaNeural`.

במקום להוריד ולפענח את הרשימה כולה במיקרו־בקר, יהיה עליכם לכתוב עוד קוד ללא שרת כדי לאחזר את רשימת הקולות בשפה שבה אתם משתמשים, ולקרוא לו מתוך Wio Terminal. לאחר מכן הקוד שלכם יוכל לבחור קול מתאים מהרשימה, למשל את הקול הראשון שימצא.

### משימה - יצירת פונקציה ללא שרת לקבלת רשימת קולות

1. פתחו את `smart-timer-trigger` הפרויקט שלכם ב-VS Code, ופתחו את הטרמינל תוך הקפדה שסביבת העבודה הווירטואלית מופעלת. אם היא לא מופעלת, סגרו את הטרמינל ופתחו אותו מחדש.

1. פתחו את הקובץ `local.settings.json` והוסיפו הגדרות למפתח ה-API של שירות הדיבור ולמיקום שלו:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    החליפו את `<key>` במפתח ה-API של משאב שירות הדיבור שלכם. החליפו את `<location>` במיקום שבו השתמשתם בעת יצירת משאב שירות הדיבור.

1. הוסיפו לאפליקציה גורם מפעיל HTTP חדש בשם `get-voices` באמצעות הפקודה הבאה בטרמינל של VS Code, מתוך תיקיית השורש של פרויקט אפליקציית הפונקציות:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    פעולה זו תיצור גורם מפעיל HTTP בשם `get-voices`.

1. החליפו את התוכן של הקובץ `__init__.py` בתיקייה `get-voices` בטקסט הבא:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    קוד זה שולח בקשת HTTP לנקודת הקצה כדי לקבל את הקולות. רשימת הקולות היא מקטע JSON גדול הכולל קולות לכל השפות, לכן מסננים מתוכה את הקולות עבור השפה שמועברת בגוף הבקשה, ואז מחלצים את השם הקצר ומחזירים אותו כרשימת JSON. השם הקצר הוא הערך הדרוש להמרת טקסט לדיבור, ולכן מוחזר רק ערך זה.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. הפעילו את אפליקציית הפונקציות באופן מקומי. לאחר מכן תוכלו לקרוא לה בעזרת כלי כמו curl, באותו אופן שבו בדקתם את גורם המפעיל של HTTP `text-to-timer` . הקפידו להעביר את השפה כגוף JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    החליפו את `<language>` בשפה שלכם, כגון `en-GB`, או `zh-CN`.

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### משימה - אחזור הקול מ-Wio Terminal

1. פתחו את `smart-timer` הפרויקט ב-VS Code אם הוא עדיין לא פתוח.

1. פתחו את קובץ `config.h` הכותרת והוסיפו את כתובת ה-URL של אפליקציית הפונקציות שלכם:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    החליפו את `<URL>` בכתובת ה-URL של גורם מפעיל ה-HTTP `get-voices` באפליקציית הפונקציות שלכם. היא תהיה זהה לערך של `TEXT_TO_TIMER_FUNCTION_URL`, מלבד שם הפונקציה, שיהיה `get-voices` במקום `text-to-timer`.

1. צרו קובץ חדש בתיקייה `src` בשם `text_to_speech.h`. קובץ זה ישמש להגדרת מחלקה להמרת טקסט לדיבור.

1. הוסיפו את הוראות include הבאות בראש קובץ `text_to_speech.h` החדש:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. הוסיפו את הקוד הבא אחריהן כדי להצהיר על המחלקה `TextToSpeech` ועל מופע שלה שאפשר להשתמש בו בשאר האפליקציה:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. כדי לקרוא לאפליקציית הפונקציות שלכם, עליכם להצהיר על לקוח WiFi. הוסיפו את הקוד הבא למקטע `private` של המחלקה:

    ```cpp
    WiFiClient _client;
    ```

1. במקטע `private` הוסיפו שדה עבור הקול שנבחר:

    ```cpp
    String _voice;
    ```

1. למקטע `public` הוסיפו פונקציית `init` שתאחזר את הקול הראשון:

    ```cpp
    void init()
    {
    }
    ```

1. כדי לקבל את הקולות, צריך לשלוח לאפליקציית הפונקציות מסמך JSON שמכיל את השפה. הוסיפו את הקוד הבא לפונקציה `init` כדי ליצור את מסמך JSON הזה:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. כעת צרו `HTTPClient`, ואז השתמשו בו כדי לקרוא לאפליקציית הפונקציות ולקבל את הקולות באמצעות שליחת מסמך JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. מתחת לזה הוסיפו קוד לבדיקת קוד התגובה, ואם הוא 200 (הצלחה), חלצו את רשימת הקולות ואחזרו ממנה את הקול הראשון:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. לאחר מכן סיימו את החיבור של לקוח ה-HTTP:

    ```cpp
    httpClient.end();
    ```

1. פתחו את הקובץ `main.cpp` והוסיפו בראשו את הוראת ה-include הבאה, כדי לכלול את קובץ הכותרת החדש:

    ```cpp
    #include "text_to_speech.h"
    ```

1. בפונקציה `setup` , מתחת לקריאה ל- `speechToText.init();`, הוסיפו את הקוד הבא כדי לאתחל את המחלקה `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. בנו את הקוד, העלו אותו ל-Wio Terminal ובדקו אותו באמצעות הצג הטורי. ודאו שאפליקציית הפונקציות פועלת.

    תראו את רשימת הקולות הזמינים שהוחזרה מאפליקציית הפונקציות, לצד הקול שנבחר.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## המרת טקסט לדיבור

לאחר שיש לכם קול לשימוש, אפשר להשתמש בו להמרת טקסט לדיבור. אותן מגבלות זיכרון הקשורות לקולות חלות גם בעת המרת דיבור לטקסט, ולכן יהיה עליכם לכתוב את הדיבור לכרטיס SD כדי שיהיה מוכן להשמעה דרך ReSpeaker.

> 💁 בשיעורים קודמים בפרויקט הזה השתמשתם בזיכרון flash כדי לאחסן דיבור שהוקלט מהמיקרופון. בשיעור זה משתמשים בכרטיס SD, מכיוון שקל יותר להשמיע ממנו אודיו באמצעות ספריות האודיו של Seeed.

יש גם מגבלה נוספת שיש להביא בחשבון: נתוני האודיו הזמינים משירות הדיבור והפורמטים שבהם Wio Terminal תומך. בניגוד למחשבים רגילים, ספריות אודיו למיקרו־בקרים עשויות לתמוך במגוון מצומצם מאוד של פורמטי אודיו. לדוגמה, ספריית Seeed Arduino Audio, שיכולה להשמיע צליל דרך ReSpeaker, תומכת רק באודיו בקצב דגימה של 44.1KHz. שירותי הדיבור של Azure יכולים לספק אודיו במגוון פורמטים, אבל אף אחד מהם אינו משתמש בקצב הדגימה הזה; הם מספקים אודיו רק בקצבי 8KHz, 16KHz, 24KHz ו-48KHz. פירוש הדבר הוא שצריך לדגום מחדש את האודיו לקצב של 44.1KHz, פעולה הדורשת יותר משאבים מכפי שיש ל-Wio Terminal, במיוחד זיכרון.

כשצריך לבצע מניפולציות כאלה בנתונים, לרוב עדיף להשתמש בקוד ללא שרת, במיוחד אם הנתונים מתקבלים באמצעות קריאה לאינטרנט. Wio Terminal יכול לקרוא לפונקציה ללא שרת ולהעביר לה את הטקסט להמרה; הפונקציה ללא שרת יכולה גם לקרוא לשירות הדיבור כדי להמיר את הטקסט לדיבור וגם לדגום מחדש את האודיו לקצב הדגימה הדרוש. לאחר מכן היא יכולה להחזיר את האודיו בפורמט ש-Wio Terminal צריך, כדי לאחסן אותו בכרטיס SD ולהשמיע אותו דרך ReSpeaker.

### משימה - יצירת פונקציה ללא שרת להמרת טקסט לדיבור

1. פתחו את `smart-timer-trigger` הפרויקט שלכם ב-VS Code, ופתחו את הטרמינל תוך הקפדה שסביבת העבודה הווירטואלית מופעלת. אם היא לא מופעלת, סגרו את הטרמינל ופתחו אותו מחדש.

1. הוסיפו לאפליקציה גורם מפעיל HTTP חדש בשם `text-to-speech` באמצעות הפקודה הבאה בטרמינל של VS Code, מתוך תיקיית השורש של פרויקט אפליקציית הפונקציות:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    פעולה זו תיצור גורם מפעיל HTTP בשם `text-to-speech`.

1. חבילת [librosa](https://librosa.org) של Pip כוללת פונקציות לדגימה מחדש של אודיו, לכן הוסיפו אותה לקובץ `requirements.txt` :

    ```sh
    librosa
    ```

    לאחר שהוספתם אותה, התקינו את חבילות Pip באמצעות הפקודה הבאה בטרמינל של VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ אם אתם משתמשים ב-Linux, כולל Raspberry Pi OS, ייתכן שתצטרכו להתקין את `libsndfile` באמצעות הפקודה הבאה:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. כדי להמיר טקסט לדיבור, אי אפשר להשתמש ישירות במפתח ה-API של שירות הדיבור. במקום זאת, צריך לבקש אסימון גישה, תוך שימוש במפתח ה-API לצורך אימות בקשת האסימון. פתחו את הקובץ `__init__.py` מהתיקייה `text-to-speech` והחליפו את כל הקוד שבו בקוד הבא:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    הקוד מגדיר קבועים עבור המיקום ומפתח הדיבור, שייקראו מההגדרות. לאחר מכן הוא מגדיר את הפונקציה `get_access_token` שתאחזר אסימון גישה עבור שירות הדיבור.

1. מתחת לקוד הזה, הוסיפו את הקוד הבא:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    הקוד מגדיר את גורם מפעיל ה-HTTP שממיר טקסט לדיבור. הוא מחלץ מגוף ה-JSON של הבקשה את הטקסט להמרה, את השפה ואת הקול, בונה SSML לבקשת הדיבור, ואז קורא ל-REST API המתאים תוך אימות באמצעות אסימון הגישה. קריאת REST API זו מחזירה את האודיו בקובץ WAV חד־ערוצי, בקידוד של 16 סיביות ובקצב דגימה של 48KHz, כפי שמוגדר בערך של `playback_format`, שנשלח בקריאת REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. הפעילו את אפליקציית הפונקציות באופן מקומי או פרסו אותה לענן. לאחר מכן תוכלו לקרוא לה בעזרת כלי כמו curl, באותו אופן שבו בדקתם את גורם המפעיל של HTTP `text-to-timer` . הקפידו להעביר את השפה, הקול והטקסט כגוף JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    החליפו את `<language>` בשפה שלכם, כגון `en-GB`, או `zh-CN`. החליפו את `<voice>` בקול שבו תרצו להשתמש. החליפו את `<text>` בטקסט שתרצו להמיר לדיבור. תוכלו לשמור את הפלט בקובץ ולהשמיע אותו בכל נגן אודיו המסוגל לנגן קובצי WAV.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    פעולה זו תשמור את האודיו בקובץ `hello.wav` בתיקייה הנוכחית.

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### משימה - אחזור הדיבור מ-Wio Terminal

1. פתחו את `smart-timer` הפרויקט ב-VS Code אם הוא עדיין לא פתוח.

1. פתחו את קובץ `config.h` הכותרת והוסיפו את כתובת ה-URL של אפליקציית הפונקציות שלכם:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    החליפו את `<URL>` בכתובת ה-URL של גורם מפעיל ה-HTTP `text-to-speech` באפליקציית הפונקציות שלכם. היא תהיה זהה לערך של `TEXT_TO_TIMER_FUNCTION_URL`, מלבד שם הפונקציה, שיהיה `text-to-speech` במקום `text-to-timer`.

1. פתחו את קובץ `text_to_speech.h` הכותרת והוסיפו את השיטה הבאה למקטע `public` של המחלקה `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. לשיטה `convertTextToSpeech` הוסיפו את הקוד הבא ליצירת ה-JSON שיישלח לאפליקציית הפונקציות:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    הקוד כותב את השפה, הקול והטקסט למסמך JSON, ואז מסדר אותו כמחרוזת.

1. מתחת לזה, הוסיפו את הקוד הבא כדי לקרוא לאפליקציית הפונקציות:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    הקוד יוצר HTTPClient, ואז שולח בקשת POST באמצעות מסמך ה-JSON אל גורם מפעיל ה-HTTP להמרת טקסט לדיבור.

1. אם הקריאה מצליחה, אפשר להזרים את הנתונים הבינאריים הגולמיים שהוחזרו מאפליקציית הפונקציות לקובץ בכרטיס SD. הוסיפו את הקוד הבא כדי לעשות זאת:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    הקוד בודק את התגובה, ואם היא 200 (הצלחה), הנתונים הבינאריים מוזרמים לקובץ בשורש כרטיס ה-SD בשם `SPEECH.WAV`.

1. בסוף השיטה, סגרו את חיבור ה-HTTP:

    ```cpp
    httpClient.end();
    ```

1. כעת ניתן להמיר את הטקסט שיש לומר לשמע. בקובץ `main.cpp` הוסף את השורה הבאה בסוף ה `say` כדי להמיר את הטקסט שיש לומר לשמע:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### משימה - הפעלת שמע מ-Wio Terminal

**בקרוב**

## פריסת אפליקציית הפונקציות שלך בענן

הסיבה להפעלת אפליקציית הפונקציות באופן מקומי היא ש- `librosa` חבילת Pip ב-Linux תלויה בספרייה שאינה מותקנת כברירת מחדל, ויש להתקין אותה לפני שאפליקציית הפונקציות יכולה לפעול. אפליקציות פונקציות הן ללא שרת — אין שרתים שביכולתך לנהל בעצמך, ולכן אין דרך להתקין את הספרייה מראש.

במקום זאת, יש לפרוס את אפליקציית הפונקציות באמצעות קונטיינר Docker. הענן פורס את הקונטיינר הזה בכל פעם שיש צורך להפעיל מופע חדש של אפליקציית הפונקציות שלך (למשל, כשהביקוש חורג מהמשאבים הזמינים, או אם לא נעשה שימוש באפליקציית הפונקציות במשך זמן מה והיא נסגרת).

את ההוראות להגדרת אפליקציית פונקציות ולפריסתה באמצעות Docker ניתן למצוא בתיעוד של [יצירת פונקציה ב-Linux באמצעות קונטיינר מותאם אישית ב-Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

לאחר הפריסה, ניתן להתאים את הקוד של Wio Terminal כדי לגשת לפונקציה הזו:

1. הוסף את האישור של Azure Functions אל `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIFWjCCBEKgAwIBAgIQDxSWXyAgaZlP1ceseIlB4jANBgkqhkiG9w0BAQsFADBa\r\n"
        "MQswCQYDVQQGEwJJRTESMBAGA1UEChMJQmFsdGltb3JlMRMwEQYDVQQLEwpDeWJl\r\n"
        "clRydXN0MSIwIAYDVQQDExlCYWx0aW1vcmUgQ3liZXJUcnVzdCBSb290MB4XDTIw\r\n"
        "MDcyMTIzMDAwMFoXDTI0MTAwODA3MDAwMFowTzELMAkGA1UEBhMCVVMxHjAcBgNV\r\n"
        "BAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEgMB4GA1UEAxMXTWljcm9zb2Z0IFJT\r\n"
        "QSBUTFMgQ0EgMDEwggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQCqYnfP\r\n"
        "mmOyBoTzkDb0mfMUUavqlQo7Rgb9EUEf/lsGWMk4bgj8T0RIzTqk970eouKVuL5R\r\n"
        "IMW/snBjXXgMQ8ApzWRJCZbar879BV8rKpHoAW4uGJssnNABf2n17j9TiFy6BWy+\r\n"
        "IhVnFILyLNK+W2M3zK9gheiWa2uACKhuvgCca5Vw/OQYErEdG7LBEzFnMzTmJcli\r\n"
        "W1iCdXby/vI/OxbfqkKD4zJtm45DJvC9Dh+hpzqvLMiK5uo/+aXSJY+SqhoIEpz+\r\n"
        "rErHw+uAlKuHFtEjSeeku8eR3+Z5ND9BSqc6JtLqb0bjOHPm5dSRrgt4nnil75bj\r\n"
        "c9j3lWXpBb9PXP9Sp/nPCK+nTQmZwHGjUnqlO9ebAVQD47ZisFonnDAmjrZNVqEX\r\n"
        "F3p7laEHrFMxttYuD81BdOzxAbL9Rb/8MeFGQjE2Qx65qgVfhH+RsYuuD9dUw/3w\r\n"
        "ZAhq05yO6nk07AM9c+AbNtRoEcdZcLCHfMDcbkXKNs5DJncCqXAN6LhXVERCw/us\r\n"
        "G2MmCMLSIx9/kwt8bwhUmitOXc6fpT7SmFvRAtvxg84wUkg4Y/Gx++0j0z6StSeN\r\n"
        "0EJz150jaHG6WV4HUqaWTb98Tm90IgXAU4AW2GBOlzFPiU5IY9jt+eXC2Q6yC/Zp\r\n"
        "TL1LAcnL3Qa/OgLrHN0wiw1KFGD51WRPQ0Sh7QIDAQABo4IBJTCCASEwHQYDVR0O\r\n"
        "BBYEFLV2DDARzseSQk1Mx1wsyKkM6AtkMB8GA1UdIwQYMBaAFOWdWTCCR1jMrPoI\r\n"
        "VDaGezq1BE3wMA4GA1UdDwEB/wQEAwIBhjAdBgNVHSUEFjAUBggrBgEFBQcDAQYI\r\n"
        "KwYBBQUHAwIwEgYDVR0TAQH/BAgwBgEB/wIBADA0BggrBgEFBQcBAQQoMCYwJAYI\r\n"
        "KwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2ljZXJ0LmNvbTA6BgNVHR8EMzAxMC+g\r\n"
        "LaArhilodHRwOi8vY3JsMy5kaWdpY2VydC5jb20vT21uaXJvb3QyMDI1LmNybDAq\r\n"
        "BgNVHSAEIzAhMAgGBmeBDAECATAIBgZngQwBAgIwCwYJKwYBBAGCNyoBMA0GCSqG\r\n"
        "SIb3DQEBCwUAA4IBAQCfK76SZ1vae4qt6P+dTQUO7bYNFUHR5hXcA2D59CJWnEj5\r\n"
        "na7aKzyowKvQupW4yMH9fGNxtsh6iJswRqOOfZYC4/giBO/gNsBvwr8uDW7t1nYo\r\n"
        "DYGHPpvnpxCM2mYfQFHq576/TmeYu1RZY29C4w8xYBlkAA8mDJfRhMCmehk7cN5F\r\n"
        "JtyWRj2cZj/hOoI45TYDBChXpOlLZKIYiG1giY16vhCRi6zmPzEwv+tk156N6cGS\r\n"
        "Vm44jTQ/rs1sa0JSYjzUaYngoFdZC4OfxnIkQvUIA4TOFmPzNPEFdjcZsgbeEz4T\r\n"
        "cGHTBPK4R28F44qIMCtHRV55VMX53ev6P3hRddJb\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. שנה את כל פקודות include של `<WiFiClient.h>` ל- `<WiFiClientSecure.h>`.

1. שנה את כל השדות מסוג `WiFiClient` ל- `WiFiClientSecure`.

1. בכל מחלקה שיש בה שדה מסוג `WiFiClientSecure` הוסף בנאי והגדר את האישור בתוך הבנאי:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->