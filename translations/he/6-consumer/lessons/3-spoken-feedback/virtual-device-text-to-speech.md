# המרת טקסט לדיבור - התקן IoT וירטואלי

בחלק הזה של השיעור תכתבו קוד להמרת טקסט לדיבור באמצעות שירות הדיבור.

## המרת טקסט לדיבור

ערכת ה-SDK של שירותי הדיבור, שבה השתמשתם בשיעור הקודם להמרת דיבור לטקסט, יכולה לשמש גם להמרת טקסט בחזרה לדיבור. כשמבקשים להפיק דיבור, צריך לציין באיזה קול להשתמש, כי אפשר ליצור דיבור במגוון קולות.

כל שפה תומכת במגוון קולות, ואפשר לקבל את רשימת הקולות הנתמכים בכל שפה באמצעות ערכת ה-SDK של שירותי הדיבור.

### משימה - המרת טקסט לדיבור

1. פתח את `smart-timer` הפרויקט ב-VS Code, וודא שסביבת העבודה הווירטואלית נטענה במסוף.

1. ייבא את `SpeechSynthesizer` מתוך `azure.cognitiveservices.speech` החבילה על ידי הוספתו לייבואים הקיימים:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. מעל `say` הפונקציה, צרו תצורת דיבור לשימוש עם מסנתז הדיבור:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    הקוד הזה משתמש באותו מפתח API, באותו מיקום ובאותה שפה שבהם השתמש מזהה הדיבור.

1. מתחת לכך, הוסיפו את הקוד הבא כדי לקבל קול ולהגדיר אותו בתצורת הדיבור:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    הקוד הזה מאחזר רשימה של כל הקולות הזמינים, ואז מוצא את הקול הראשון שתואם לשפה שבה משתמשים.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. עדכנו את התוכן של הפונקציה `say` כדי ליצור SSML עבור התגובה:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. מתחת לכך, עצרו את זיהוי הדיבור, השמיעו את ה-SSML ואז הפעילו מחדש את הזיהוי:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    הזיהוי נעצר בזמן שהטקסט מושמע, כדי למנוע זיהוי של ההודעה על הפעלת הטיימר, שליחתה ל-LUIS ואולי גם פירושה כבקשה להגדיר טיימר חדש.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. הפעילו את האפליקציה, וודאו שגם אפליקציית הפונקציות פועלת. הגדירו כמה טיימרים, ותשמעו תגובה קולית שאומרת שהטיימר הוגדר, ולאחר מכן תגובה קולית נוספת כשהטיימר יסתיים.

> 💁 אפשר למצוא את הקוד הזה בתיקייה [תגובה קולית של קוד/התקן IoT וירטואלי](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) בתיקייה.

😀 תוכנית הטיימר שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->