# Чтение данных GPS — Raspberry Pi

В этой части урока вы подключите к Raspberry Pi датчик GPS и будете считывать его показания.

## Оборудование

Для Raspberry Pi нужен датчик GPS.

Вы будете использовать датчик [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Этот датчик может подключаться к нескольким системам GPS, что позволяет быстро и точно определять местоположение. Датчик состоит из двух частей: основной электроники и внешней антенны, подключённой тонким проводом для приёма радиоволн со спутников.

Это датчик UART, поэтому он передаёт данные GPS через UART.

## Подключение датчика GPS

Датчик Grove GPS можно подключить к Raspberry Pi.

### Задание — подключите датчик GPS

Подключите датчик GPS.

![Датчик Grove GPS](../../../../../translated_images/ru/grove-gps-sensor.247943bf69b03f0d.webp)

1. Вставьте один конец кабеля Grove в разъём датчика GPS. Его можно вставить только одной стороной.

1. При выключенном Raspberry Pi подключите другой конец кабеля Grove к разъёму UART с маркировкой **UART** на плате Grove Base Hat, установленной на Pi. Этот разъём находится в среднем ряду, со стороны слота для SD-карты, на противоположном от USB-портов и разъёма Ethernet конце.

    ![Датчик Grove GPS, подключённый к разъёму UART](../../../../../translated_images/ru/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Расположите датчик GPS так, чтобы его антенна была направлена в сторону неба — в идеале рядом с открытым окном или на улице. Если перед антенной нет препятствий, получить более чёткий сигнал проще.

## Программирование датчика GPS

Теперь Raspberry Pi можно запрограммировать для работы с подключённым датчиком GPS.

### Задание — запрограммируйте датчик GPS

Запрограммируйте устройство.

1. Включите Pi и дождитесь его загрузки

1. У датчика GPS есть два светодиода: синий мигает при передаче данных, а зелёный — каждую секунду при получении данных со спутников. Убедитесь, что после включения Pi мигает синий светодиод. Через несколько минут начнёт мигать зелёный светодиод; если этого не произойдёт, возможно, потребуется изменить положение антенны.

1. Запустите VS Code непосредственно на Pi или подключитесь через расширение Remote SSH.

    > ⚠️ При необходимости обратитесь к [инструкциям по настройке и запуску VS Code из урока 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. В более новых версиях Raspberry Pi с поддержкой Bluetooth возникает конфликт между последовательным портом, используемым Bluetooth, и портом, используемым разъёмом Grove UART. Чтобы устранить эту проблему, выполните следующие действия:

    1. В терминале VS Code отредактируйте файл `/boot/config.txt` с помощью `nano`, встроенного текстового редактора терминала, используя следующую команду:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Этот файл нельзя редактировать в VS Code, так как его нужно изменить с `sudo` правами суперпользователя — это повышенные права. VS Code не работает с такими правами.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Вставить текст можно с помощью обычных сочетаний клавиш на вашем устройстве (`Ctrl+v` в Windows, Linux или Raspberry Pi OS, `Cmd+v` в macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. В этом файле содержится несколько пар ключ/— значение, разделённых пробелами. Удалите все пары ключ/— значение для ключа `console`. Вероятно, они будут выглядеть примерно так:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Перейдите к этим записям с помощью клавиш со стрелками, а затем удалите их обычными клавишами `del` или `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Новая версия будет выглядеть так:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Выполните описанные выше действия, чтобы сохранить файл и выйти из nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. В терминале создайте новую папку в `pi` домашнем каталоге пользователя под названием `gps-sensor`. Создайте в этой папке файл с именем `app.py`.

1. Откройте эту папку в VS Code

1. Модуль GPS передаёт данные UART через последовательный порт. Установите пакет `pyserial` Pip, чтобы взаимодействовать с последовательным портом из кода Python:

    ```sh
    pip3 install pyserial
    ```

1. Добавьте следующий код в файл `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Этот код импортирует модуль `serial` из пакета `pyserial` Pip. Затем он подключается к `/dev/ttyAMA0` последовательному порту — это адрес последовательного порта, который плата Grove Pi Base Hat использует для порта UART. Затем код очищает все имеющиеся данные этого последовательного соединения.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Запустите этот код. Вы увидите необработанные данные от датчика GPS, примерно такие:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Если при остановке и повторном запуске кода возникает одна из следующих ошибок, добавьте блок `try - except` в цикл while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Этот код можно найти в папке [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Программа для датчика GPS успешно выполнена!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->