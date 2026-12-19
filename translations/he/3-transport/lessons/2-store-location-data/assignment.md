# חקירת קישורים של פונקציות

## הוראות

קישורים של פונקציות מאפשרים לקוד שלך לשמור אובייקטי Blob באחסון Blob על ידי החזרתם מתוך ה `main` פונקציה. חשבון Azure Storage, האוסף ופרטים אחרים מוגדרים בקובץ `function.json` הזה.

כשעובדים עם Azure או עם טכנולוגיות אחרות של Microsoft, המקור הטוב ביותר למידע הוא [התיעוד של Microsoft באתר docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). במשימה זו יהיה עליכם לקרוא את תיעוד הקישורים של Azure Functions כדי להבין כיצד להגדיר קישור פלט.

כמה דפים שכדאי לעיין בהם כדי להתחיל:

* [מושגים של גורמים מפעילים וקישורים ב-Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [סקירה כללית של קישורי אחסון Blob עבור Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [קישור פלט לאחסון Blob עבור Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## מחוון הערכה

| קריטריונים | מצוין | מספק | טעון שיפור |
| -------- | --------- | -------- | ----------------- |
| הגדרת קישור הפלט לאחסון Blob | הצליח להגדיר את קישור הפלט, להחזיר את אובייקט ה-Blob ולאחסן אותו בהצלחה באחסון Blob | הצליח להגדיר את קישור הפלט או להחזיר את אובייקט ה-Blob, אך לא הצליח לאחסן אותו בהצלחה באחסון Blob |  לא הצליח להגדיר את קישור הפלט |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->