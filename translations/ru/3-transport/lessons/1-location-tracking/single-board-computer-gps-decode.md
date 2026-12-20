# Декодирование данных GPS — виртуальное оборудование IoT и Raspberry Pi

В этой части урока вы декодируете сообщения NMEA, полученные датчиком GPS на Raspberry Pi или виртуальном устройстве IoT, и извлечёте широту и долготу.

## Декодирование данных GPS

После считывания необработанных данных NMEA из последовательного порта их можно декодировать с помощью библиотеки NMEA с открытым исходным кодом.

### Задание — декодирование данных GPS

Запрограммируйте устройство для декодирования данных GPS.

1. Откройте `gps-sensor` проект приложения, если он ещё не открыт

1. Установите `pynmea2` пакет Pip. В этом пакете содержится код для декодирования сообщений NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Добавьте следующий код в импорты файла `app.py` для импорта модуля `pynmea2` :

    ```python
    import pynmea2
    ```

1. Замените содержимое функции `print_gps_data` следующим кодом:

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

    Этот код использует библиотеку `pynmea2` для разбора строки, считанной из последовательного порта UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Запустите код. Если вы используете виртуальное устройство IoT, убедитесь, что приложение CounterFit запущено и данные GPS передаются.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Этот код можно найти в папке [с кодом декодирования GPS/виртуального устройства](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) или в папке [с кодом декодирования GPS/Raspberry Pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Программа датчика GPS с декодированием данных работает успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->