# זיהוי קרבה - Raspberry Pi

בחלק זה של השיעור תוסיפו חיישן קרבה ל-Raspberry Pi שלכם ותקראו ממנו מרחקים.

## חומרה

ה-Raspberry Pi זקוק לחיישן קרבה.

החיישן שבו תשתמשו הוא [חיישן מרחק Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). החיישן משתמש במודול לייזר למדידת מרחק. טווח המדידה שלו הוא 10 מ״מ עד 2000 מ״מ (1 ס״מ - 2 מ׳), והוא ידווח על ערכים בטווח הזה בדיוק רב למדי, כאשר מרחקים מעל 1000 מ״מ ידווחו כ-8109 מ״מ.

מד טווח הלייזר נמצא בגב החיישן, בצד הנגדי לשקע Grove.

זהו חיישן I<sup>2</sup>C.

### חיבור חיישן Time of Flight

אפשר לחבר את חיישן Grove Time of Flight ל-Raspberry Pi.

#### משימה - חיבור חיישן Time of Flight

חברו את חיישן Time of Flight.

![חיישן Grove Time of Flight](../../../../../translated_images/he/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. חברו קצה אחד של כבל Grove לשקע שבחיישן Time of Flight. אפשר להכניס אותו רק בכיוון אחד.

1. כשה-Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לאחד משקעי I<sup>2</sup>C המסומנים **I<sup>2</sup>C** שנמצאים בכובע Grove Base המחובר ל-Pi. השקעים האלה נמצאים בשורה התחתונה, בקצה הנגדי לפינים של GPIO ולצד החריץ לכבל המצלמה.

![חיישן Grove Time of Flight מחובר לשקע I²C](../../../../../translated_images/he/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## תכנות חיישן Time of Flight

כעת אפשר לתכנת את ה-Raspberry Pi כדי להשתמש בחיישן Time of Flight המחובר אליו.

### משימה - תכנות חיישן Time of Flight

תכנתו את ההתקן.

1. הפעילו את ה-Pi והמתינו עד שיסיים אתחול.

1. פתחו את `fruit-quality-detector` הקוד ב-VS Code, ישירות ב-Pi או באמצעות חיבור דרך התוסף Remote SSH.

1. התקינו את חבילת Pip בשם rpi-vl53l0x, חבילת Python שמתקשרת עם חיישן מרחק Time-of-Flight מדגם VL53L0X. התקינו אותה באמצעות פקודת pip הזו

    ```sh
    pip install rpi-vl53l0x
    ```

1. צרו בפרויקט הזה קובץ חדש בשם `distance-sensor.py`.

    > 💁 דרך קלה לדמות כמה התקני IoT היא ליצור קובץ Python נפרד לכל אחד מהם, ואז להריץ את כולם בו-זמנית.

1. הוסיפו לקובץ הזה את הקוד הבא:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    הקוד הזה מייבא את ספריית אפיק Grove I<sup>2</sup>C ואת ספריית החיישן עבור חומרת הליבה של החיישן המובנית בחיישן Grove Time of Flight.

1. מתחת לכך, הוסיפו את הקוד הבא כדי לגשת לחיישן:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    הקוד הזה מגדיר חיישן מרחק באמצעות אפיק Grove I<sup>2</sup>C, ואז מפעיל את החיישן.

1. לבסוף, הוסיפו לולאה אינסופית לקריאת מרחקים:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    הקוד הזה ממתין עד שערך יהיה מוכן לקריאה מהחיישן, ואז מדפיס אותו למסוף.

1. הריצו את הקוד הזה.

    > 💁 אל תשכחו ששם הקובץ הזה הוא `distance-sensor.py`! הקפידו להריץ אותו באמצעות Python, ולא באמצעות `app.py`.

1. תראו את מדידות המרחק מופיעות במסוף. הציבו עצמים בקרבת החיישן ותראו את מדידת המרחק:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    מד טווח הלייזר נמצא בגב החיישן, לכן הקפידו להשתמש בצד הנכון בעת מדידת המרחק.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/he/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 תוכנית חיישן הקרבה שלכם פועלת בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->