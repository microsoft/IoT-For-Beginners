# Читання даних GPS — Raspberry Pi

У цій частині уроку ви під’єднаєте датчик GPS до Raspberry Pi та зчитуватимете з нього дані.

## Обладнання

Для Raspberry Pi потрібен датчик GPS.

Ви використовуватимете [датчик Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Він може під’єднуватися до кількох систем GPS, щоб швидко й точно визначати місцезнаходження. Датчик складається з двох частин: основного електронного модуля та зовнішньої антени, з’єднаної тонким дротом, яка вловлює радіохвилі від супутників.

Це датчик UART, тому він передає дані GPS через UART.

## Під’єднання датчика GPS

Датчик Grove GPS можна під’єднати до Raspberry Pi.

### Завдання — під’єднати датчик GPS

Під’єднайте датчик GPS.

![Датчик Grove GPS](../../../../../translated_images/uk/grove-gps-sensor.247943bf69b03f0d.webp)

1. Вставте один кінець кабелю Grove у гніздо датчика GPS. Його можна вставити лише одним боком.

1. Коли Raspberry Pi вимкнено, під’єднайте інший кінець кабелю Grove до гнізда UART із позначкою **UART** на платі Grove Base Hat, під’єднаній до Pi. Це гніздо розташоване в середньому ряду, з боку, найближчого до гнізда для SD-карти, на протилежному від USB-портів і роз’єму Ethernet боці.

    ![Датчик Grove GPS, під’єднаний до гнізда UART](../../../../../translated_images/uk/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Розташуйте датчик GPS так, щоб приєднана антена мала доступ до неба — бажано біля відчиненого вікна або надворі. Сигнал буде чіткішим, якщо перед антеною не буде перешкод.

## Програмування датчика GPS

Тепер Raspberry Pi можна запрограмувати для роботи з під’єднаним датчиком GPS.

### Завдання — запрограмувати датчик GPS

Запрограмуйте пристрій.

1. Увімкніть Pi та дочекайтеся його завантаження

1. На датчику GPS є два світлодіоди: синій блимає під час передавання даних, а зелений — щосекунди під час отримання даних із супутників. Переконайтеся, що після ввімкнення Pi блимає синій світлодіод. За кілька хвилин має почати блимати зелений світлодіод; якщо цього не сталося, можливо, потрібно змінити положення антени.

1. Запустіть VS Code безпосередньо на Pi або під’єднайтеся через розширення Remote SSH.

    > ⚠️ За потреби зверніться до [інструкцій із налаштування та запуску VS Code в уроці 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. У новіших версіях Raspberry Pi із підтримкою Bluetooth виникає конфлікт між послідовним портом, який використовує Bluetooth, і портом, який використовує Grove UART. Щоб усунути цю проблему, виконайте такі дії:

    1. У терміналі VS Code відредагуйте `/boot/config.txt` файл за допомогою `nano`— вбудованого текстового редактора термінала. Для цього виконайте таку команду:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Цей файл не можна редагувати у VS Code, оскільки для цього його потрібно відредагувати з `sudo` правами адміністратора. VS Code не має таких прав.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Вставити текст можна за допомогою стандартних клавіатурних скорочень вашого пристрою (`Ctrl+v` у Windows, Linux або Raspberry Pi OS, `Cmd+v` у macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. У цьому файлі є кілька пар ключ-/значення, розділених пробілами. Видаліть усі пари ключ-/значення для ключа `console`. Імовірно, вони матимуть приблизно такий вигляд:

        ```output
        console=serial0,115200 console=tty1 
        ```

        До цих записів можна перейти за допомогою клавіш зі стрілками, а потім видалити їх звичайними клавішами `del` або `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Оновлена версія матиме такий вигляд:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Виконайте наведені вище дії, щоб зберегти файл і вийти з nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. У терміналі створіть нову папку в `pi` домашньому каталозі користувача з назвою `gps-sensor`. У цій папці створіть файл із назвою `app.py`.

1. Відкрийте цю папку у VS Code

1. Модуль GPS передає дані UART через послідовний порт. Установіть пакет `pyserial` Pip, щоб обмінюватися даними з послідовним портом у коді Python:

    ```sh
    pip3 install pyserial
    ```

1. Додайте наведений нижче код до `app.py` файлу:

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

    Цей код імпортує модуль `serial` з пакета `pyserial` Pip. Потім він під’єднується до `/dev/ttyAMA0` послідовного порту — це адреса послідовного порту, який плата Grove Pi Base Hat використовує для свого порту UART. Потім код очищає всі наявні дані в цьому послідовному з’єднанні.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Запустіть цей код. Ви побачите необроблені дані з датчика GPS, приблизно такі:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Якщо під час зупинення та повторного запуску коду з’явиться одна з наведених нижче помилок, додайте до циклу while блок `try - except` .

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

> 💁 Цей код можна знайти в папці [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Програму для датчика GPS успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->