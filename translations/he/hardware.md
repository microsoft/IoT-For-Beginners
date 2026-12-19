# חומרה

ה **T** ב-IoT הוא **דברים** ומתייחס למכשירים שמתקשרים עם העולם שסביבנו. כל פרויקט מבוסס על חומרה מהעולם האמיתי, הזמינה לתלמידים ולחובבים. יש לנו שתי אפשרויות לחומרת IoT, בהתאם להעדפות אישיות, לידע או להעדפות בשפות תכנות, למטרות הלמידה ולזמינות. סיפקנו גם גרסה של "חומרה וירטואלית" למי שאין להם גישה לחומרה או שרוצים ללמוד עוד לפני שהם מתחייבים לרכישה.

> 💁 אין צורך לרכוש חומרת IoT כדי להשלים את המטלות. אפשר לעשות הכול באמצעות חומרת IoT וירטואלית.

אפשרויות החומרה הפיזית הן Arduino או Raspberry Pi. לכל פלטפורמה יתרונות וחסרונות משלה, וכולם נדונים באחד השיעורים הראשונים. אם עדיין לא החלטתם על פלטפורמת חומרה, תוכלו לעיין ב [שיעור השני של הפרויקט הראשון](./1-getting-started/lessons/2-deeper-dive/README.md) כדי להחליט איזו פלטפורמת חומרה מעניינת אתכם יותר ללמוד.

החומרה הספציפית נבחרה כדי לצמצם את מורכבות השיעורים והמטלות. ייתכן שחומרה אחרת תעבוד, אך איננו יכולים להבטיח שכל המטלות ייתמכו במכשיר שלכם ללא חומרה נוספת. לדוגמה, למכשירי Arduino רבים אין WiFi, הדרוש לחיבור לענן — ה-Wio Terminal נבחר מכיוון ש-WiFi מובנה בו.

תזדקקו גם לכמה פריטים שאינם טכניים, כגון אדמה או עציץ, ופירות או ירקות.

## רכישת הערכות

![הלוגו של Seeed studios](../../translated_images/he/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios ניאותו בחביבות להציע את כל החומרה בערכות שקל לרכוש:

### Arduino - Wio Terminal

**[IoT למתחילים עם Seeed ו-Microsoft - ערכת התחלה ל-Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![ערכת החומרה של Wio Terminal](../../translated_images/he/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT למתחילים עם Seeed ו-Microsoft - ערכת התחלה ל-Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![ערכת החומרה של Raspberry Pi Terminal](../../translated_images/he/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

כל הקוד למכשירי Arduino כתוב ב-C++. כדי להשלים את כל המטלות תזדקקו לדברים הבאים:

### חומרת Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *אופציונלי* - כבל USB-C או מתאם מ-USB-A ל-USB-C. ל-Wio Terminal יש יציאת USB-C והוא מגיע עם כבל USB-C ל-USB-A. אם במחשב ה-PC או ה-Mac שלכם יש רק יציאות USB-C, תזדקקו לכבל USB-C או למתאם מ-USB-A ל-USB-C.

### חיישנים ומפעילים ייעודיים ל-Arduino

הפריטים האלה מיועדים לשימוש במכשיר Wio Terminal Arduino, ואינם רלוונטיים לשימוש ב-Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [חוטי מגשר ללוח מגע](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* אוזניות או רמקול אחר עם שקע 3.5 מ"מ, או רמקול JST כגון:
  * [רמקול סגור מונו - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* כרטיס microSD בנפח 16GB או פחות, וכן מתאם לחיבור כרטיס ה-SD למחשב, אם אין בו קורא כרטיסים מובנה. **הערה** - ה-Wio Terminal תומך רק בכרטיסי SD בנפח של עד 16GB, ואינו תומך בנפחים גדולים יותר.

## Raspberry Pi

כל הקוד למכשירי Raspberry Pi כתוב ב-Python. כדי להשלים את כל המטלות תזדקקו לדברים הבאים:

### חומרת Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 גרסאות Pi 2B ומעלה אמורות לעבוד עם המטלות שבשיעורים האלה. אם אתם מתכננים להפעיל את VS Code ישירות ב-Pi, תזדקקו ל-Pi 4 עם 2GB RAM או יותר. אם תיגשו ל-Pi מרחוק, כל Pi 2B ומעלה יתאים.
* כרטיס microSD (אפשר לרכוש ערכות Raspberry Pi שמגיעות עם כרטיס microSD), וכן מתאם לחיבור כרטיס ה-SD למחשב, אם אין בו קורא כרטיסים מובנה.
* ספק כוח USB (אפשר לרכוש ערכות Raspberry Pi 4 שמגיעות עם ספק כוח). אם אתם משתמשים ב-Raspberry Pi 4, תזדקקו לספק כוח USB-C; למכשירים ישנים יותר דרוש ספק כוח micro-USB.

### חיישנים ומפעילים ייעודיים ל-Raspberry Pi

הפריטים האלה מיועדים לשימוש ב-Raspberry Pi, ואינם רלוונטיים לשימוש במכשיר Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [מודול מצלמת Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* מיקרופון ורמקול:

  השתמשו באחד מהבאים (או במוצר מקביל):
  * כל מיקרופון USB עם רמקול USB כלשהו, או רמקול עם כבל שקע 3.5 מ"מ, או יציאת שמע HDMI אם ה-Raspberry Pi מחובר לצג או לטלוויזיה עם רמקולים
  * כל אוזניית USB עם מיקרופון מובנה
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) עם
    * אוזניות או רמקול אחר עם שקע 3.5 מ"מ, או רמקול JST כגון:
    * [רמקול סגור מונו - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [רמקול-טלפון USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [חיישן אור Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [לחצן Grove](https://www.seeedstudio.com/Grove-Button.html)

## חיישנים ומפעילים

רוב החיישנים והמפעילים הדרושים משמשים גם במסלול הלמידה של Arduino וגם בזה של Raspberry Pi:

* [נורית LED של Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [חיישן לחות וטמפרטורה של Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [חיישן קיבולי של לחות בקרקע מבית Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [ממסר Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS של Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [חיישן מרחק Time of flight של Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## חומרה אופציונלית

השיעורים בנושא השקיה אוטומטית משתמשים בממסר. כאפשרות נוספת, אפשר לחבר את הממסר למשאבת מים המופעלת באמצעות USB, בעזרת החומרה המפורטת להלן.

* [משאבת מים 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [מסוף USB](https://www.adafruit.com/product/3628)
* צינורות סיליקון
* חוטים אדומים ושחורים
* מברג קטן בעל ראש שטוח

## חומרה וירטואלית

מסלול החומרה הווירטואלית מספק סימולטורים לחיישנים ולמפעילים, הממומשים ב-Python. בהתאם לזמינות החומרה שלכם, תוכלו להפעיל אותם במכשיר הפיתוח הרגיל שלכם, כגון Mac או PC, או להפעיל אותם ב-Raspberry Pi ולדמות רק את החומרה שאין לכם. לדוגמה, אם יש לכם מצלמת Raspberry Pi אך אין לכם חיישני Grove, תוכלו להפעיל את קוד המכשיר הווירטואלי ב-Pi ולדמות את חיישני Grove, תוך שימוש במצלמה פיזית.

החומרה הווירטואלית תשתמש ב- [פרויקט CounterFit](https://github.com/CounterFit-IoT/CounterFit).

כדי להשלים את השיעורים האלה תזדקקו למצלמת אינטרנט, למיקרופון ולהתקן להפקת שמע, כגון רמקולים או אוזניות. הם יכולים להיות מובנים או חיצוניים, ויש להגדיר אותם כך שיעבדו עם מערכת ההפעלה שלכם ויהיו זמינים לשימוש מכל היישומים.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->