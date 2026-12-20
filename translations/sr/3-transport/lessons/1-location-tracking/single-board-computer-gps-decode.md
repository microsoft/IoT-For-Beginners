# Декодирање GPS података — виртуелни IoT хардвер и Raspberry Pi

У овом делу лекције декодираћете NMEA поруке које Raspberry Pi или виртуелни IoT уређај чита са GPS сензора и издвојити географску ширину и дужину.

## Декодирање GPS података

Када се необрађени NMEA подаци прочитају са серијског порта, могу се декодирати помоћу NMEA библиотеке отвореног кода.

### Задатак — декодирање GPS података

Програмирајте уређај да декодира GPS податке.

1. Отворите `gps-sensor` пројекат апликације ако већ није отворен

1. Инсталирајте `pynmea2` Pip пакет. Овај пакет садржи код за декодирање NMEA порука.

    ```sh
    pip3 install pynmea2
    ```

1. Додајте следећи код у увозе у `app.py` датотеку да бисте увезли `pynmea2` модул:

    ```python
    import pynmea2
    ```

1. Замените садржај функције `print_gps_data` следећим кодом:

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

    Овај код ће користити `pynmea2` библиотеку за рашчлањивање реда прочитаног са серијског UART порта.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Покрените код. Ако користите виртуелни IoT уређај, уверите се да је апликација CounterFit покренута и да се шаљу GPS подаци.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Овај код можете пронаћи у фасцикли [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) или у фасцикли [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) фасцикли.

😀 Програм за GPS сензор са декодирањем података успешно је покренут!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->