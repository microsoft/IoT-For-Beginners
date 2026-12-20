# מדידת לחות הקרקע - Raspberry Pi

בחלק זה של השיעור תוסיפו חיישן קיבולי ללחות הקרקע ל־Raspberry Pi שלכם, ותקראו ממנו ערכים.

## חומרה

ל־Raspberry Pi דרוש חיישן קיבולי ללחות הקרקע.

החיישן שבו תשתמשו הוא [חיישן קיבולי ללחות הקרקע](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), שמודד את לחות הקרקע באמצעות זיהוי הקיבוליות של הקרקע, תכונה שמשתנה בהתאם לשינוי בלחות הקרקע. ככל שלחות הקרקע עולה, המתח יורד.

זהו חיישן אנלוגי, ולכן הוא משתמש בפין אנלוגי ובממיר ADC בן 10 סיביות שב־Grove Base Hat שעל ה־Pi כדי להמיר את המתח לאות דיגיטלי בטווח 1–1,023. לאחר מכן האות נשלח דרך I<sup>2</sup>C דרך פיני GPIO ב־Pi.

### חיבור חיישן לחות הקרקע

אפשר לחבר את חיישן לחות הקרקע של Grove ל־Raspberry Pi.

#### משימה - חיבור חיישן לחות הקרקע

חברו את חיישן לחות הקרקע.

![חיישן לחות קרקע של Grove](../../../../../translated_images/he/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. הכניסו קצה אחד של כבל Grove לשקע שבחיישן לחות הקרקע. אפשר להכניס אותו רק בכיוון אחד.

1. כשה־Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לשקע האנלוגי המסומן **A0** שב־Grove Base Hat המחובר ל־Pi. זהו השקע השני מימין, בשורת השקעים הסמוכה לפיני GPIO.

![חיישן לחות הקרקע של Grove מחובר לשקע A0](../../../../../translated_images/he/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. הכניסו את חיישן לחות הקרקע לאדמה. יש עליו 'קו הגובה המרבי' — קו לבן לרוחב החיישן. הכניסו את החיישן עד לקו הזה, אך לא מעבר לו.

![חיישן לחות הקרקע של Grove באדמה](../../../../../translated_images/he/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## תכנות חיישן לחות הקרקע

כעת אפשר לתכנת את Raspberry Pi כך שישתמש בחיישן לחות הקרקע המחובר אליו.

### משימה - תכנות חיישן לחות הקרקע

תכנתו את ההתקן.

1. הפעילו את ה־Pi והמתינו עד לסיום האתחול שלו

1. הפעילו את VS Code ישירות ב־Pi, או התחברו אליו באמצעות ההרחבה Remote SSH.

    > ⚠️ תוכלו להיעזר ב־ [ההוראות להגדרה ולהפעלה של VS Code בשיעור 1 של nightlight, אם יש צורך](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. בטרמינל, צרו תיקייה חדשה בתוך ה־ `pi` בתיקיית הבית של המשתמש בשם `soil-moisture-sensor`. צרו בתיקייה זו קובץ בשם `app.py`.

1. פתחו את התיקייה הזו ב־VS Code

1. הוסיפו את הקוד הבא לקובץ ה־ `app.py` כדי לייבא כמה ספריות נדרשות:

    ```python
    import time
    from grove.adc import ADC
    ```

    הפקודה `import time` מייבאת את המודול `time` שישמש בהמשך המשימה.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. הוסיפו את הקוד הבא מתחת לכך כדי ליצור מופע של המחלקה `ADC` :

    ```python
    adc = ADC()
    ```

1. הוסיפו לולאה אינסופית שקוראת נתונים מהממיר ADC הזה בפין A0 ומדפיסה את התוצאה למסוף. לאחר כל קריאה, הלולאה יכולה להמתין 10 שניות.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. הריצו את אפליקציית Python. מדידות לחות הקרקע יוצגו במסוף. הוסיפו מעט מים לאדמה, או הוציאו את החיישן מהאדמה, וראו כיצד הערך משתנה.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    בפלט לדוגמה שלמעלה אפשר לראות שהמתח יורד כשמוסיפים מים.

> 💁 תוכלו למצוא את הקוד הזה בתיקיית ה־ [קוד/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 תוכנית חיישן לחות הקרקע שלכם פועלת בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->