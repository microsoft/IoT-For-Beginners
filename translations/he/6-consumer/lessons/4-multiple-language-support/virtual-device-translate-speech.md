# תרגום דיבור — מכשיר IoT וירטואלי

בחלק זה של השיעור תכתבו קוד לתרגום דיבור בזמן ההמרה שלו לטקסט באמצעות שירות הדיבור, ולאחר מכן לתרגום הטקסט באמצעות שירות Translator לפני יצירת מענה מדובר.

## שימוש בשירות הדיבור לתרגום דיבור

שירות הדיבור יכול לקבל דיבור ולהמיר אותו לטקסט לא רק באותה שפה, אלא גם לתרגם את הפלט לשפות אחרות.

### משימה — שימוש בשירות הדיבור לתרגום דיבור

1. פתחו את `smart-timer` הפרויקט ב־VS Code, וודאו שהסביבה הווירטואלית נטענה במסוף.

1. הוסיפו את פקודות הייבוא הבאות מתחת לפקודות הייבוא הקיימות:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    פעולה זו מייבאת מחלקות המשמשות לתרגום דיבור, וכן ספריית `requests` שתשמש בהמשך השיעור לביצוע קריאה לשירות Translator.

1. לטיימר החכם שלכם יהיו שתי שפות מוגדרות — שפת השרת ששימשה לאימון LUIS (באותה שפה משתמשים גם ליצירת ההודעות שיושמעו למשתמש), והשפה שבה המשתמש מדבר. עדכנו את המשתנה `language` כך שייצג את השפה שבה המשתמש ידבר, והוסיפו משתנה חדש בשם `server_language` עבור השפה ששימשה לאימון LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    החליפו את `<user language>` בשם המקומי של השפה שבה תדברו, לדוגמה `fr-FR` עבור צרפתית, או `zn-HK` עבור קנטונזית.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/he/bing-translate.348aa796d6efe2a9.webp)

1. החליפו את ההכרזות על `recognizer_config` ועל `recognizer` בהכרזות הבאות:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    פעולה זו יוצרת הגדרת תרגום לזיהוי דיבור בשפת המשתמש וליצירת תרגומים בשפת המשתמש ובשפת השרת. לאחר מכן היא משתמשת בהגדרה זו כדי ליצור מזהה תרגום — מזהה דיבור שיכול לתרגם את הפלט של זיהוי הדיבור למספר שפות.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. עדכנו את `recognized` הפונקציה, והחליפו את כל תוכנה בתוכן הבא:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    הקוד הזה בודק אם אירוע הזיהוי הופעל בעקבות תרגום הדיבור (אירוע זה יכול להתרחש גם במקרים אחרים, למשל כשהדיבור זוהה אך לא תורגם). אם הדיבור תורגם, הקוד מוצא במילון `args.result.translations` את התרגום שתואם לשפת השרת.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. הריצו את הקוד כדי לבדוק את התרגומים. ודאו שאפליקציית הפונקציות פועלת, ובקשו להגדיר טיימר בשפת המשתמש — אם תדברו בעצמכם בשפה הזאת או תשתמשו באפליקציית תרגום.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## תרגום טקסט באמצעות שירות Translator

שירות הדיבור אינו תומך בתרגום טקסט בחזרה לדיבור. במקום זאת, אפשר להשתמש בשירות Translator כדי לתרגם את הטקסט. לשירות הזה יש REST API שבאמצעותו תוכלו לתרגם טקסט.

### משימה — שימוש במשאב Translator לתרגום טקסט

1. הוסיפו את מפתח ה־API של Translator מתחת ל `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    החליפו את `<key>` במפתח ה־API של משאב שירות Translator שלכם.

1. מעל ל `say` הפונקציה, הגדירו פונקציה `translate_text` שתתרגם טקסט משפת השרת לשפת המשתמש:

    ```python
    def translate_text(text):
    ```

1. בתוך הפונקציה הזאת, הגדירו את כתובת ה־URL ואת הכותרות לקריאת REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    כתובת ה־URL של ה־API הזה אינה תלויה במיקום; במקום זאת, המיקום מועבר בכותרת. משתמשים ישירות במפתח ה־API, ולכן בניגוד לשירות הדיבור, אין צורך לקבל אסימון גישה מ־API של מנפיק אסימונים.

1. מתחת להגדרות האלה, הגדירו את הפרמטרים ואת גוף הבקשה:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ה `params` מגדיר את הפרמטרים שיש להעביר לקריאת ה־API, כולל שפת המקור ושפת היעד. הקריאה הזאת תתרגם טקסט בשפה `from` לשפה `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. בצעו את הקריאה ל־REST API וקבלו את התגובה:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    התגובה שמתקבלת היא מערך JSON ובו פריט אחד שמכיל את התרגומים. בפריט הזה יש מערך של תרגומים לכל הפריטים שהועברו בגוף הבקשה.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. החזירו את המאפיין `test` מהתרגום הראשון שבפריט הראשון במערך:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. עדכנו את הפונקציה `say` כדי לתרגם את הטקסט שיושמע לפני יצירת ה־SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    הקוד הזה גם מדפיס למסוף את הגרסאות המקורית והמתורגמת של הטקסט.

1. הריצו את הקוד. ודאו שאפליקציית הפונקציות פועלת, ובקשו להגדיר טיימר בשפת המשתמש — אם תדברו בעצמכם בשפה הזאת או תשתמשו באפליקציית תרגום.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 מכיוון שיש דרכים שונות לומר דברים בשפות שונות, ייתכן שתקבלו תרגומים שונים מעט מהדוגמאות שסיפקתם ל־LUIS. במקרה כזה, הוסיפו דוגמאות נוספות ל־LUIS, אמנו מחדש ולאחר מכן פרסמו מחדש את המודל.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [קוד/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 יצרתם בהצלחה תוכנית טיימר רב־לשונית!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->