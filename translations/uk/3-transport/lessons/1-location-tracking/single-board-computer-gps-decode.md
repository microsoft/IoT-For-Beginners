# Декодування даних GPS — віртуальне обладнання IoT і Raspberry Pi

У цій частині уроку ви декодуватимете повідомлення NMEA, зчитані датчиком GPS на Raspberry Pi або віртуальному пристрої IoT, і видобуватимете широту та довготу.

## Декодування даних GPS

Після зчитування необроблених даних NMEA з послідовного порту їх можна декодувати за допомогою бібліотеки NMEA з відкритим вихідним кодом.

### Завдання — декодувати дані GPS

Запрограмуйте пристрій для декодування даних GPS.

1. Відкрийте `gps-sensor` проєкт програми, якщо його ще не відкрито

1. Установіть `pynmea2` пакет Pip. У цьому пакеті є код для декодування повідомлень NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Додайте наведений нижче код до імпортів у `app.py` файлі, щоб імпортувати `pynmea2` модуль:

    ```python
    import pynmea2
    ```

1. Замініть вміст `print_gps_data` функції наведеним нижче кодом:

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

    Цей код використовуватиме `pynmea2` бібліотеку для аналізу рядка, зчитаного з послідовного порту UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Запустіть код. Якщо ви використовуєте віртуальний пристрій IoT, переконайтеся, що програма CounterFit запущена й дані GPS передаються.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Цей код можна знайти в папці [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) або в папці [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Програму для датчика GPS із декодуванням даних успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->