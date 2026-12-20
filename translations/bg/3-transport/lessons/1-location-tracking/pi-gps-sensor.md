# Прочитане на GPS данни – Raspberry Pi

В тази част от урока ще добавите GPS сензор към Raspberry Pi и ще четете данни от него.

## Хардуер

За Raspberry Pi е необходим GPS сензор.

Сензорът, който ще използвате, е [сензорът Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Този сензор може да се свързва с няколко GPS системи, за да получава бързо и точно местоположение. Сензорът се състои от 2 части – основната електроника и външна антена, свързана с тънък кабел, която улавя радиовълните от спътниците.

Това е UART сензор, така че изпраща GPS данни по UART.

## Свързване на GPS сензора

GPS сензорът Grove може да се свърже към Raspberry Pi.

### Задача – свързване на GPS сензора

Свържете GPS сензора.

![GPS сензор Grove](../../../../../translated_images/bg/grove-gps-sensor.247943bf69b03f0d.webp)

1. Поставете единия край на кабела Grove в гнездото на GPS сензора. Той може да се постави само в едната посока.

1. При изключено захранване на Raspberry Pi свържете другия край на кабела Grove към UART гнездото, означено с **UART** на Grove Base hat, поставен върху Pi. Това гнездо е на средния ред, от страната най-близо до слота за SD карта, в противоположния край от USB портовете и Ethernet гнездото.

    ![GPS сензорът Grove, свързан към UART гнездото](../../../../../translated_images/bg/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Разположете GPS сензора така, че прикрепената антена да има видимост към небето – най-добре до отворен прозорец или навън. Сигналът ще бъде по-ясен, ако пред антената няма препятствия.

## Програмиране на GPS сензора

Сега Raspberry Pi може да се програмира да използва свързания GPS сензор.

### Задача – програмиране на GPS сензора

Програмирайте устройството.

1. Включете Pi и изчакайте да се стартира

1. GPS сензорът има 2 светодиода – син, който мига при предаване на данни, и зелен, който мига всяка секунда при получаване на данни от спътниците. Уверете се, че синият светодиод мига, когато включите Pi. След няколко минути зеленият светодиод ще започне да мига; ако това не стане, може да се наложи да преместите антената.

1. Стартирайте VS Code директно на Pi или се свържете чрез разширението Remote SSH.

    > ⚠️ Ако е необходимо, вижте [инструкциите за настройване и стартиране на VS Code в урок 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. При по-новите версии на Raspberry Pi, които поддържат Bluetooth, има конфликт между серийния порт, използван от Bluetooth, и този, който използва Grove UART портът. За да отстраните проблема, направете следното:

    1. В терминала на VS Code редактирайте файла `/boot/config.txt` с помощта на `nano`, вградения в терминала текстов редактор, като изпълните следната команда:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Този файл не може да се редактира с VS Code, тъй като трябва да го редактирате с `sudo` права, тоест с повишени привилегии. VS Code не работи с тези привилегии.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Можете да поставите текста с обичайните клавишни комбинации за вашето устройство (`Ctrl+v` в Windows, Linux или Raspberry Pi OS, `Cmd+v` в macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. В този файл има няколко двойки ключ/– стойност, разделени с интервали. Премахнете всички двойки ключ/– стойност за ключа `console`. Вероятно ще изглеждат приблизително така:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Можете да отидете до тези записи с клавишите със стрелки, след което да ги изтриете с обичайните клавиши `del` или `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Новата версия ще изглежда така:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Следвайте горните стъпки, за да запазите файла и да излезете от nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. В терминала създайте нова папка в `pi` домашната директория на потребителя с име `gps-sensor`. Създайте в тази папка файл с име `app.py`.

1. Отворете тази папка във VS Code

1. GPS модулът изпраща UART данни през сериен порт. Инсталирайте пакета `pyserial` Pip, за да комуникирате със серийния порт от своя Python код:

    ```sh
    pip3 install pyserial
    ```

1. Добавете следния код към своя `app.py` файл:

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

    Този код импортира модула `serial` от пакета `pyserial` Pip. След това се свързва към `/dev/ttyAMA0` серийния порт – това е адресът на серийния порт, който Grove Pi Base Hat използва за своя UART порт. След това изчиства всички съществуващи данни от тази серийна връзка.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Изпълнете този код. Ще видите необработения изход от GPS сензора, приблизително като показания по-долу:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ако при спиране и повторно стартиране на кода получите някоя от следните грешки, добавете блок `try - except` към цикъла while.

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

> 💁 Можете да намерите този код в папката [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Програмата за GPS сензора работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->