# Читање GPS података — Raspberry Pi

У овом делу лекције додаћете GPS сензор на Raspberry Pi и читати вредности са њега.

## Хардвер

За Raspberry Pi је потребан GPS сензор.

Сензор који ћете користити је [Grove GPS Air530 сензор](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Овај сензор може да се повеже са више GPS система ради брзог и прецизног одређивања положаја. Сензор се састоји од 2 дела — основне електронике сензора и спољне антене повезане танком жицом, која хвата радио-таласе са сателита.

Ово је UART сензор, па шаље GPS податке преко UART-а.

## Повежите GPS сензор

Grove GPS сензор може да се повеже са Raspberry Pi-јем.

### Задатак — повежите GPS сензор

Повежите GPS сензор.

![Grove GPS сензор](../../../../../translated_images/sr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Уметните један крај Grove кабла у прикључак на GPS сензору. Може да се уметне само на један начин.

1. Док је Raspberry Pi искључен, повежите други крај Grove кабла са UART прикључком означеним са **UART** на Grove Base Hat плочици прикљученој на Pi. Овај прикључак је у средњем реду, са стране ближе утору за SD картицу, на супротној страни од USB портова и Ethernet прикључка.

    ![Grove GPS сензор повезан на UART прикључак](../../../../../translated_images/sr/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Поставите GPS сензор тако да прикачена антена има поглед ка небу — најбоље поред отвореног прозора или напољу. Лакше је добити јаснији сигнал када нема ничега што заклања антену.

## Програмирајте GPS сензор

Сада можете да програмирате Raspberry Pi да користи прикључени GPS сензор.

### Задатак — програмирајте GPS сензор

Програмирајте уређај.

1. Укључите Pi и сачекајте да се покрене

1. GPS сензор има 2 LED диоде — плаву, која трепери када се подаци шаљу, и зелену, која трепери сваке секунде када се примају подаци са сателита. Када укључите Pi, проверите да ли плава LED диода трепери. После неколико минута зелена LED диода ће почети да трепери — ако се то не деси, можда ћете морати да преместите антену.

1. Покрените VS Code директно на Pi-ју или се повежите помоћу проширења Remote SSH.

    > ⚠️ По потреби погледајте [упутства за подешавање и покретање VS Code-а у 1. лекцији](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. У новијим верзијама Raspberry Pi-ја које подржавају Bluetooth долази до сукоба између серијског порта који користи Bluetooth и порта који користи Grove UART порт. Да бисте то решили, урадите следеће:

    1. У терминалу VS Code-а уредите датотеку `/boot/config.txt` помоћу `nano`, уграђеног уређивача текста у терминалу, следећом командом:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Ову датотеку не можете да уредите у VS Code-у јер морате да је уредите са `sudo` дозволама, односно са повишеним привилегијама. VS Code не ради са овим привилегијама.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Можете да налепите текст помоћу уобичајених пречица на тастатури за свој уређај (`Ctrl+v` у системима Windows, Linux или Raspberry Pi OS, `Cmd+v` односно у систему macOS.).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ова датотека садржи више парова кључ/вредност раздвојених размацима. Уклоните све парове кључ/вредност за кључ `console`. Вероватно изгледају отприлике овако:

        ```output
        console=serial0,115200 console=tty1 
        ```

        До ових уноса можете да дођете помоћу тастера са стрелицама, а затим их обришете уобичајеним тастерима `del` или `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Нова верзија ће изгледати овако:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Пратите горенаведене кораке да бисте сачували ову датотеку и изашли из nano-а

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. У терминалу направите нову фасциклу у `pi` почетној фасцикли корисника под називом `gps-sensor`. У овој фасцикли направите датотеку под називом `app.py`.

1. Отворите ову фасциклу у VS Code-у

1. GPS модул шаље UART податке преко серијског порта. Инсталирајте пакет `pyserial` Pip да бисте из Python кода комуницирали са серијским портом:

    ```sh
    pip3 install pyserial
    ```

1. Додајте следећи код у датотеку `app.py` :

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

    Овај код увози модул `serial` из Pip пакета `pyserial` . Затим се повезује са серијским `/dev/ttyAMA0` портом — ово је адреса серијског порта који Grove Pi Base Hat користи за свој UART порт. Затим брише све постојеће податке из ове серијске везе.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Покрените овај код. Видећете необрађени излаз GPS сензора, отприлике овако:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ако приликом заустављања и поновног покретања кода добијете неку од следећих грешака, додајте блок `try - except` у while петљу.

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

> 💁 Овај код можете да пронађете у фасцикли [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Програм за GPS сензор успешно је завршен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->