# رمزگشایی داده‌های GPS - سخت‌افزار اینترنت اشیای مجازی و Raspberry Pi

در این بخش از درس، پیام‌های NMEA خوانده‌شده از حسگر GPS به‌وسیلهٔ Raspberry Pi یا دستگاه اینترنت اشیای مجازی را رمزگشایی می‌کنید و عرض و طول جغرافیایی را استخراج می‌کنید.

## رمزگشایی داده‌های GPS

پس از خواندن داده‌های خام NMEA از درگاه سریال، می‌توان آن‌ها را با استفاده از یک کتابخانهٔ متن‌باز NMEA رمزگشایی کرد.

### تمرین - رمزگشایی داده‌های GPS

دستگاه را طوری برنامه‌ریزی کنید که داده‌های GPS را رمزگشایی کند.

1. پروژهٔ `gps-sensor` را در برنامه باز کنید، اگر هنوز باز نیست

1. نصب کنید `pynmea2` را با Pip. این بسته شامل کدی برای رمزگشایی پیام‌های NMEA است.

    ```sh
    pip3 install pynmea2
    ```

1. کد زیر را به بخش importهای فایلِ `app.py` اضافه کنید تا ماژولِ `pynmea2` را وارد کنید:

    ```python
    import pynmea2
    ```

1. محتوای تابعِ `print_gps_data` را با موارد زیر جایگزین کنید:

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

    این کد از کتابخانهٔ `pynmea2` برای تجزیهٔ خط خوانده‌شده از درگاه سریال UART استفاده می‌کند.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. کد را اجرا کنید. اگر از دستگاه اینترنت اشیای مجازی استفاده می‌کنید، مطمئن شوید که برنامهٔ CounterFit در حال اجراست و داده‌های GPS ارسال می‌شوند.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 می‌توانید این کد را در پوشهٔ [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) پیدا کنید، یا در پوشهٔ [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) پوشه.

😀 برنامهٔ حسگر GPS شما با رمزگشایی داده‌ها با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->