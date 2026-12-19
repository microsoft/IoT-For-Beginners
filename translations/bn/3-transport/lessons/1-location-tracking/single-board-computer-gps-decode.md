# GPS ডেটা ডিকোড করুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

এই পাঠের এই অংশে, আপনি Raspberry Pi বা ভার্চুয়াল IoT ডিভাইসের GPS সেন্সর থেকে পড়া NMEA বার্তাগুলো ডিকোড করবেন এবং অক্ষাংশ ও দ্রাঘিমাংশ বের করবেন।

## GPS ডেটা ডিকোড করুন

সিরিয়াল পোর্ট থেকে কাঁচা NMEA ডেটা পড়ার পর, একটি ওপেন সোর্স NMEA লাইব্রেরি ব্যবহার করে এটি ডিকোড করা যায়।

### কাজ - GPS ডেটা ডিকোড করুন

GPS ডেটা ডিকোড করার জন্য ডিভাইসটি প্রোগ্রাম করুন।

1. খুলুন `gps-sensor` অ্যাপ প্রজেক্ট, যদি এটি আগে থেকে খোলা না থাকে

1. ইনস্টল করুন `pynmea2` Pip প্যাকেজটি। এই প্যাকেজে NMEA বার্তা ডিকোড করার কোড রয়েছে।

    ```sh
    pip3 install pynmea2
    ```

1. নিচের কোডটি আমদানির অংশে যোগ করুন `app.py` ফাইলে `pynmea2` মডিউলটি আমদানি করতে:

    ```python
    import pynmea2
    ```

1. এর বিষয়বস্তু প্রতিস্থাপন করুন `print_gps_data` ফাংশনটি নিচের কোড দিয়ে:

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

    এই কোডটি ব্যবহার করবে `pynmea2` লাইব্রেরিটি, UART সিরিয়াল পোর্ট থেকে পড়া লাইনটি পার্স করতে।

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. কোডটি চালান। আপনি যদি ভার্চুয়াল IoT ডিভাইস ব্যবহার করেন, তাহলে CounterFit অ্যাপটি চলছে এবং GPS ডেটা পাঠানো হচ্ছে—এটি নিশ্চিত করুন।

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 এই কোডটি আপনি এখানে পাবেন [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ফোল্ডারে, অথবা [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ফোল্ডারে।

😀 ডেটা ডিকোডিংসহ আপনার GPS সেন্সর প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->