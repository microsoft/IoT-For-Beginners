# תרגום דיבור – Raspberry Pi

בחלק הזה של השיעור תכתבו קוד לתרגום טקסט באמצעות שירות התרגום.

## המרת טקסט לדיבור באמצעות שירות התרגום

ממשק ה-REST API של שירות הדיבור אינו תומך בתרגום ישיר. במקום זאת, תוכלו להשתמש בשירות Translator כדי לתרגם את הטקסט שנוצר על ידי שירות המרת דיבור לטקסט, וגם את הטקסט של התגובה המדוברת. לשירות הזה יש REST API שבו תוכלו להשתמש כדי לתרגם את הטקסט.

### משימה – שימוש במשאב Translator לתרגום טקסט

1. לטיימר החכם שלכם יוגדרו שתי שפות: שפת השרת ששימשה לאימון LUIS (אותה שפה משמשת גם לבניית ההודעות שיוקראו למשתמש)ושפת הדיבור של המשתמש. עדכנו את `language` המשתנה כך שיכיל את השפה שבה המשתמש ידבר, והוסיפו משתנה חדש בשם `server_language` עבור השפה ששימשה לאימון LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    החליפו את `<user language>` בשם האזור של השפה שבה תדברו, לדוגמה `fr-FR` עבור צרפתית, או `zn-HK` עבור קנטונזית.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/he/bing-translate.348aa796d6efe2a9.webp)

1. הוסיפו את מפתח ה-API של Translator מתחת ל- `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    החליפו את `<key>` במפתח ה-API של משאב שירות Translator שלכם.

1. מעל לפונקציה `say` הגדירו פונקציית `translate_text` שתתרגם טקסט משפת השרת לשפת המשתמש:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    השפות שממנה ואליהן מתרגמים מועברות לפונקציה הזאת — האפליקציה שלכם צריכה להמיר משפת המשתמש לשפת השרת בעת זיהוי דיבור, ומשפת השרת לשפת המשתמש בעת מתן משוב מדובר.

1. בתוך הפונקציה הזאת, הגדירו את כתובת ה-URL ואת הכותרות עבור קריאת REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    כתובת ה-URL של ה-API הזה אינה תלויה במיקום; במקום זאת, המיקום מועבר בכותרת. משתמשים ישירות במפתח ה-API, ולכן בניגוד לשירות הדיבור, אין צורך לקבל אסימון גישה מממשק ה-API להנפקת אסימונים.

1. מתחת לכך הגדירו את הפרמטרים ואת גוף הבקשה:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ה- `params` מגדיר את הפרמטרים להעברה בקריאת ה-API, ובהם שפות המקור והיעד. קריאה זו תתרגם טקסט מהשפה `from` לשפה `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. בצעו את הקריאה ל-REST API וקבלו את התגובה:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    התגובה שמתקבלת היא מערך JSON ובו פריט אחד המכיל את התרגומים. הפריט הזה מכיל מערך של תרגומים לכל הפריטים שהועברו בגוף הבקשה.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. החזירו את המאפיין `test` מהתרגום הראשון של הפריט הראשון במערך:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. עדכנו את לולאת `while True` כדי לתרגם את הטקסט מהקריאה אל `convert_speech_to_text` משפת המשתמש לשפת השרת:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    הקוד הזה גם מדפיס למסוף את הגרסאות המקורית והמתורגמת של הטקסט.

1. עדכנו את הפונקציה `say` כדי לתרגם את הטקסט שיש לומר משפת השרת לשפת המשתמש:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    הקוד הזה גם מדפיס למסוף את הגרסאות המקורית והמתורגמת של הטקסט.

1. הריצו את הקוד. ודאו שאפליקציית הפונקציות שלכם פועלת, ובקשו להפעיל טיימר בשפת המשתמש — תוכלו לדבר בשפה הזאת בעצמכם או להשתמש באפליקציית תרגום.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 מכיוון שיש דרכים שונות לומר דברים בשפות שונות, ייתכן שתקבלו תרגומים שיהיו מעט שונים מהדוגמאות שסיפקתם ל-LUIS. במקרה כזה, הוסיפו דוגמאות נוספות ל-LUIS, אמנו מחדש ואז פרסמו מחדש את המודל.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [הקוד/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 תוכנית הטיימר הרב-לשונית שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->