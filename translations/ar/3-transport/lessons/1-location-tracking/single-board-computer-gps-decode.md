# فك ترميز بيانات GPS - أجهزة إنترنت الأشياء الافتراضية وRaspberry Pi

في هذا الجزء من الدرس، ستفك ترميز رسائل NMEA التي قرأها Raspberry Pi أو جهاز إنترنت الأشياء الافتراضي من مستشعر GPS، وتستخرج خط العرض وخط الطول.

## فك ترميز بيانات GPS

بعد قراءة بيانات NMEA الأولية من المنفذ التسلسلي، يمكن فك ترميزها باستخدام مكتبة NMEA مفتوحة المصدر.

### المهمة - فك ترميز بيانات GPS

برمج الجهاز لفك ترميز بيانات GPS.

1. افتح `gps-sensor` مشروع التطبيق إذا لم يكن مفتوحًا بالفعل

1. ثبّت حزمة Pip المسماة `pynmea2` تحتوي هذه الحزمة على تعليمات برمجية لفك ترميز رسائل NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. أضف التعليمة البرمجية التالية إلى الواردات في الملف `app.py` لاستيراد الوحدة `pynmea2` :

    ```python
    import pynmea2
    ```

1. استبدل محتويات الدالة الموجودة في الملف `print_gps_data` بما يلي:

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

    ستستخدم هذه التعليمة البرمجية مكتبة `pynmea2` لتحليل السطر المقروء من المنفذ التسلسلي UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. شغّل التعليمة البرمجية. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تشغيل تطبيق CounterFit وإرسال بيانات GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 يمكنك العثور على هذه التعليمة البرمجية في المجلد [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ، أو في المجلد [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 نجح برنامج مستشعر GPS لديك في فك ترميز البيانات!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->