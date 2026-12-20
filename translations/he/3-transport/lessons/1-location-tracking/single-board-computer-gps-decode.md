# פענוח נתוני GPS - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תפענחו את הודעות NMEA שנקראו מחיישן ה-GPS באמצעות Raspberry Pi או התקן IoT וירטואלי, ותחלצו את קווי הרוחב והאורך.

## פענוח נתוני GPS

לאחר קריאת נתוני NMEA הגולמיים מהיציאה הטורית, אפשר לפענח אותם באמצעות ספריית NMEA בקוד פתוח.

### משימה - פענוח נתוני GPS

תכנתו את ההתקן לפענוח נתוני ה-GPS.

1. פתחו את `gps-sensor` פרויקט האפליקציה אם הוא עדיין לא פתוח

1. התקינו את חבילת `pynmea2` . חבילה זו כוללת קוד לפענוח הודעות NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. הוסיפו את הקוד הבא להצהרות הייבוא שבקובץ `app.py` כדי לייבא `pynmea2` את המודול:

    ```python
    import pynmea2
    ```

1. החליפו את התוכן של `print_gps_data` בקוד הבא:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    קוד זה ישתמש בספריית `pynmea2` כדי לנתח את השורה שנקראה מהיציאה הטורית של UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. הריצו את הקוד. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ונתוני ה-GPS נשלחים.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) בתיקייה, או בתיקייה [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 תוכנית חיישן ה-GPS שלכם עם פענוח הנתונים הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->