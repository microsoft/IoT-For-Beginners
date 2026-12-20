# Декодиране на GPS данни – виртуален IoT хардуер и Raspberry Pi

В тази част на урока ще декодирате NMEA съобщенията, прочетени от GPS сензора от Raspberry Pi или виртуалното IoT устройство, и ще извлечете географската ширина и дължина.

## Декодиране на GPS данни

След като суровите NMEA данни бъдат прочетени от серийния порт, те могат да бъдат декодирани с помощта на NMEA библиотека с отворен код.

### Задача – декодиране на GPS данни

Програмирайте устройството да декодира GPS данните.

1. Отворете `gps-sensor` проекта на приложението, ако още не е отворен

1. Инсталирайте `pynmea2` Pip пакета. Този пакет съдържа код за декодиране на NMEA съобщения.

    ```sh
    pip3 install pynmea2
    ```

1. Добавете следния код към импортираните модули във `app.py` файла, за да импортирате `pynmea2` модула:

    ```python
    import pynmea2
    ```

1. Заменете съдържанието на `print_gps_data` функцията със следното:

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

    Този код ще използва `pynmea2` библиотеката, за да анализира реда, прочетен от серийния порт UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Изпълнете кода. Ако използвате виртуално IoT устройство, уверете се, че приложението CounterFit работи и че се изпращат GPS данни.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Можете да намерите този код в папката [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) или в папката [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Програмата за GPS сензора с декодиране на данни работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->