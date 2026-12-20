# GPS-adatok olvasása – Raspberry Pi

A lecke ezen részében GPS-érzékelőt csatlakoztatsz a Raspberry Pihez, és adatokat olvasol le róla.

## Hardver

A Raspberry Pihez GPS-érzékelőre van szükség.

Az általad használt érzékelő egy [Grove GPS Air530 érzékelő](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ez az érzékelő több GPS-rendszerhez is tud csatlakozni a gyors és pontos helymeghatározás érdekében. Az érzékelő két részből áll: az alapvető elektronikából és egy vékony vezetékkel csatlakozó külső antennából, amely a műholdak rádióhullámait fogja.

Ez UART-érzékelő, így UART-on keresztül küldi a GPS-adatokat.

## A GPS-érzékelő csatlakoztatása

A Grove GPS-érzékelő csatlakoztatható a Raspberry Pihez.

### Feladat – a GPS-érzékelő csatlakoztatása

Csatlakoztasd a GPS-érzékelőt.

![Egy Grove GPS-érzékelő](../../../../../translated_images/hu/grove-gps-sensor.247943bf69b03f0d.webp)

1. Dugd be a Grove-kábel egyik végét a GPS-érzékelő aljzatába. Csak egyféleképpen illeszkedik.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a **UART** jelzésű aljzathoz a Pi-re szerelt Grove Base HAT-on. Ez az aljzat a középső sorban, az SD-kártya-foglalathoz közelebbi oldalon található, a USB-portokkal és az Ethernet-aljzattal ellentétes végén.

    ![A Grove GPS-érzékelő az UART-aljzathoz csatlakoztatva](../../../../../translated_images/hu/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Helyezd el a GPS-érzékelőt úgy, hogy a csatlakoztatott antennának rálátása legyen az égre – lehetőleg egy nyitott ablak mellett vagy a szabadban. Tisztább jelet könnyebb fogni, ha semmi sem áll az antenna útjában.

## A GPS-érzékelő programozása

Most már beprogramozhatod a Raspberry Pi-t a csatlakoztatott GPS-érzékelő használatára.

### Feladat – a GPS-érzékelő programozása

Programozd be az eszközt.

1. Kapcsold be a Pi-t, és várd meg, amíg elindul

1. A GPS-érzékelőnek 2 LED-je van: egy kék LED, amely adatátvitelkor villog, és egy zöld LED, amely másodpercenként villan fel, amikor műholdakról érkezik adat. A Pi bekapcsolásakor ellenőrizd, hogy a kék LED villog-e. Néhány perc múlva a zöld LED is villogni kezd – ha nem, lehet, hogy át kell helyezned az antennát.

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy csatlakozz a Remote SSH bővítménnyel.

    > ⚠️ Szükség esetén hivatkozhatsz [az 1. leckében található, a VS Code beállítására és indítására vonatkozó útmutatóra](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. A Bluetooth-t támogató újabb Raspberry Pi-modelleken ütközés van a Bluetooth által használt soros port és a Grove UART-portja által használt port között. A probléma megoldásához hajtsd végre a következő lépéseket:

    1. A VS Code termináljából szerkeszd a(z) `/boot/config.txt` fájlt a következővel: `nano`, egy beépített terminálszöveg-szerkesztővel, a következő paranccsal:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Ezt a fájlt nem lehet a VS Code-dal szerkeszteni, mert a(z) `sudo` jogosultsága szükséges a szerkesztéséhez, vagyis emelt jogosultság. A VS Code nem ilyen jogosultsággal fut.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Az eszközödön megszokott billentyűparancsokkal illesztheted be (`Ctrl+v` Windows, Linux vagy Raspberry Pi OS rendszeren, `Cmd+v` macOS rendszeren).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ez a fájl számos kulcs/érték párt tartalmaz, szóközökkel elválasztva. Távolíts el minden olyan kulcs/érték párt, amely a(z) `console`kulcshoz tartozik. Valószínűleg valahogy így néznek ki:

        ```output
        console=serial0,115200 console=tty1 
        ```

        A kurzorbillentyűkkel navigálhatsz ezekhez a bejegyzésekhez, majd a szokásos `del` vagy `backspace` billentyűkkel törölheted őket.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Az új verzió így fog kinézni:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. A fenti lépéseket követve mentsd el ezt a fájlt, és lépj ki a nanóból

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. A terminálból hozz létre egy új mappát a(z) `pi` felhasználó saját könyvtárában, és nevezd el `gps-sensor`. Hozz létre ebben a mappában egy ilyen nevű fájlt: `app.py`.

1. Nyisd meg ezt a mappát a VS Code-ban

1. A GPS-modul UART-adatokat küld egy soros porton keresztül. Telepítsd a(z) `pyserial` Pip csomagot, hogy a Python-kódodból kommunikálni tudj a soros porttal:

    ```sh
    pip3 install pyserial
    ```

1. Add hozzá a következő kódot a(z) `app.py` fájlhoz:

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

    Ez a kód importálja a(z) `serial` modult a(z) `pyserial` Pip csomagból. Ezután csatlakozik a(z) `/dev/ttyAMA0` soros porthoz – ez annak a soros portnak a címe, amelyet a Grove Pi Base HAT az UART-portjához használ. Ezután törli a soros kapcsolaton lévő adatokat.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Futtasd ezt a kódot. A GPS-érzékelő nyers kimenetét fogod látni, valami ilyesmit:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ha a kód leállításakor és újraindításakor az alábbi hibák valamelyikét kapod, adj hozzá egy `try - except` blokkot a while ciklusodhoz.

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

> 💁 Ezt a kódot itt találod: [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) mappában.

😀 Sikeresen elkészítetted a GPS-érzékelő programját!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->