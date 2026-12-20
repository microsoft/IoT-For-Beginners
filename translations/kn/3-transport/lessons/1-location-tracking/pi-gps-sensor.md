# GPS ಡೇಟಾವನ್ನು ಓದಿ - Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Raspberry Piಗೆ GPS ಸಂವೇದಕವನ್ನು ಸೇರಿಸಿ, ಅದರಿಂದ ಮೌಲ್ಯಗಳನ್ನು ಓದುತ್ತೀರಿ.

## ಯಂತ್ರಾಂಶ

Raspberry Piಗೆ GPS ಸಂವೇದಕದ ಅಗತ್ಯವಿದೆ.

ನೀವು ಬಳಸುವ ಸಂವೇದಕ [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)ಆಗಿದೆ. ಈ ಸಂವೇದಕವು ವೇಗವಾಗಿ ಮತ್ತು ನಿಖರವಾಗಿ ಸ್ಥಳವನ್ನು ನಿರ್ಧರಿಸಲು ಹಲವು GPS ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಸಂಪರ್ಕಿಸಬಹುದು. ಸಂವೇದಕವು 2 ಭಾಗಗಳಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ - ಸಂವೇದಕದ ಮುಖ್ಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಉಪಗ್ರಹಗಳಿಂದ ರೇಡಿಯೊ ತರಂಗಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ತೆಳುವಾದ ತಂತಿಯಿಂದ ಸಂಪರ್ಕಿಸಲಾದ ಬಾಹ್ಯ ಆಂಟೆನಾ.

ಇದು UART ಸಂವೇದಕವಾಗಿದ್ದು, UART ಮೂಲಕ GPS ಡೇಟಾವನ್ನು ಕಳುಹಿಸುತ್ತದೆ.

## GPS ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

Grove GPS ಸಂವೇದಕವನ್ನು Raspberry Piಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

### ಕಾರ್ಯ - GPS ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ

GPS ಸಂವೇದಕವನ್ನು ಸಂಪರ್ಕಿಸಿ.

![Grove GPS ಸಂವೇದಕ](../../../../../translated_images/kn/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove ಕೇಬಲ್‌ನ ಒಂದು ತುದಿಯನ್ನು GPS ಸಂವೇದಕದ ಸಾಕೆಟ್‌ಗೆ ಸೇರಿಸಿ. ಅದು ಒಂದು ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಸರಿಯಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ.

1. Raspberry Piಗೆ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿರುವಾಗ, Grove ಕೇಬಲ್‌ನ ಇನ್ನೊಂದು ತುದಿಯನ್ನು ಗುರುತಿಸಲಾದ UART ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ **UART** Piಗೆ ಜೋಡಿಸಲಾದ Grove Base hat ಮೇಲೆ. ಈ ಸಾಕೆಟ್ ಮಧ್ಯದ ಸಾಲಿನಲ್ಲಿದ್ದು, SD Card ಸ್ಲಾಟ್‌ಗೆ ಹತ್ತಿರದ ಬದಿಯಲ್ಲಿದೆ; USB ಪೋರ್ಟ್‌ಗಳು ಮತ್ತು ಈಥರ್ನೆಟ್ ಸಾಕೆಟ್ ಇರುವ ತುದಿಯ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿದೆ.

    ![UART ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿರುವ Grove GPS ಸಂವೇದಕ](../../../../../translated_images/kn/pi-gps-sensor.1f99ee2b2f652891.webp)

1. ಜೋಡಿಸಲಾದ ಆಂಟೆನಾಕ್ಕೆ ಆಕಾಶ ಕಾಣಿಸುವಂತೆ GPS ಸಂವೇದಕವನ್ನು ಇರಿಸಿ - ತೆರೆದ ಕಿಟಕಿಯ ಪಕ್ಕದಲ್ಲಿ ಅಥವಾ ಹೊರಗೆ ಇಡುವುದು ಸೂಕ್ತ. ಆಂಟೆನಾಕ್ಕೆ ಅಡ್ಡಿಯಾಗುವ ಯಾವುದೂ ಇಲ್ಲದಿದ್ದರೆ ಸ್ಪಷ್ಟವಾದ ಸಿಗ್ನಲ್ ಪಡೆಯುವುದು ಸುಲಭ.

## GPS ಸಂವೇದಕಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ರಚಿಸಿ

ಈಗ ಜೋಡಿಸಲಾದ GPS ಸಂವೇದಕವನ್ನು ಬಳಸುವಂತೆ Raspberry Piಗೆ ಪ್ರೋಗ್ರಾಂ ರಚಿಸಬಹುದು.

### ಕಾರ್ಯ - GPS ಸಂವೇದಕಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ರಚಿಸಿ

ಸಾಧನಕ್ಕೆ ಪ್ರೋಗ್ರಾಂ ರಚಿಸಿ.

1. Piಗೆ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ನೀಡಿ, ಅದು ಬೂಟ್ ಆಗುವವರೆಗೆ ಕಾಯಿರಿ

1. GPS ಸಂವೇದಕದಲ್ಲಿ 2 LEDಗಳಿವೆ - ಡೇಟಾ ಪ್ರಸಾರವಾದಾಗ ಮಿನುಗುವ ನೀಲಿ LED ಮತ್ತು ಉಪಗ್ರಹಗಳಿಂದ ಡೇಟಾ ಸ್ವೀಕರಿಸುವಾಗ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಮಿನುಗುವ ಹಸಿರು LED. Piಗೆ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ನೀಡಿದಾಗ ನೀಲಿ LED ಮಿನುಗುತ್ತಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಹಸಿರು LED ಮಿನುಗುತ್ತದೆ - ಹಾಗಾಗದಿದ್ದರೆ, ಆಂಟೆನಾದ ಸ್ಥಾನವನ್ನು ಬದಲಾಯಿಸಬೇಕಾಗಬಹುದು.

1. Piಯಲ್ಲೇ ನೇರವಾಗಿ VS Code ತೆರೆಯಿರಿ ಅಥವಾ Remote SSH ವಿಸ್ತರಣೆಯ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.

    > ⚠️ ಅಗತ್ಯವಿದ್ದರೆ, [VS Code ಅನ್ನು ಹೊಂದಿಸುವ ಮತ್ತು ಪ್ರಾರಂಭಿಸುವ ಸೂಚನೆಗಳಿಗಾಗಿ ಪಾಠ 1 ಅನ್ನು ನೋಡಿ](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetooth ಬೆಂಬಲಿಸುವ Raspberry Piಯ ಹೊಸ ಆವೃತ್ತಿಗಳಲ್ಲಿ, Bluetooth ಬಳಸುವ ಸರಣಿ ಪೋರ್ಟ್ ಮತ್ತು Grove UART ಪೋರ್ಟ್ ಬಳಸುವ ಪೋರ್ಟ್ ನಡುವೆ ಸಂಘರ್ಷವಿರುತ್ತದೆ. ಇದನ್ನು ಸರಿಪಡಿಸಲು, ಈ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ:

    1. VS Code ಟರ್ಮಿನಲ್‌ನಿಂದ, ಈ ಕೆಳಗಿನ `/boot/config.txt` ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ `nano`ಫೈಲ್ ಅನ್ನು ಅಂತರ್ನಿರ್ಮಿತ ಟರ್ಮಿನಲ್ ಪಠ್ಯ ಸಂಪಾದಕವಾದ nano ಬಳಸಿ ಸಂಪಾದಿಸಿ:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ಈ ಫೈಲ್ ಅನ್ನು VS Code ಬಳಸಿ ಸಂಪಾದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ; ಇದನ್ನು `sudo` ಅನುಮತಿಗಳೊಂದಿಗೆ, ಅಂದರೆ ಉನ್ನತ ಮಟ್ಟದ ಅನುಮತಿಯೊಂದಿಗೆ ಸಂಪಾದಿಸಬೇಕು. VS Code ಈ ಅನುಮತಿಯೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದಿಲ್ಲ.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ಅನ್ವಯಿಸುವ ಸಾಮಾನ್ಯ ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್‌ಗಳನ್ನು ಬಳಸಿ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಬಹುದು (`Ctrl+v` Windows, Linux ಅಥವಾ Raspberry Pi OSನಲ್ಲಿ, `Cmd+v` macOSನಲ್ಲಿ).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ಈ ಫೈಲ್‌ನಲ್ಲಿ ಹಲವಾರು ಕೀ/ಮೌಲ್ಯ ಜೋಡಿಗಳಿವೆ; ಅವುಗಳ ನಡುವೆ ಖಾಲಿ ಜಾಗಗಳಿವೆ. ಕೀ/ಗೆ ಸಂಬಂಧಿಸಿದ ಯಾವುದೇ ಕೀ-ಮೌಲ್ಯ ಜೋಡಿಗಳನ್ನು ತೆಗೆದುಹಾಕಿ `console`. ಅವು ಬಹುಶಃ ಈ ರೀತಿಯಾಗಿ ಕಾಣಬಹುದು:

        ```output
        console=serial0,115200 console=tty1 
        ```

        ಕರ್ಸರ್ ಕೀಗಳನ್ನು ಬಳಸಿ ಈ ನಮೂದುಗಳಿಗೆ ಹೋಗಿ, ನಂತರ ಸಾಮಾನ್ಯ `del` ಅಥವಾ `backspace` ಕೀಗಳನ್ನು ಬಳಸಿ ಅಳಿಸಿ.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        ಹೊಸ ಆವೃತ್ತಿ ಹೀಗಿರುತ್ತದೆ:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ಈ ಫೈಲ್ ಅನ್ನು ಉಳಿಸಿ ಮತ್ತು nanoದಿಂದ ನಿರ್ಗಮಿಸಲು ಮೇಲಿನ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ಟರ್ಮಿನಲ್‌ನಿಂದ, `pi` ಬಳಕೆದಾರರ ಹೋಮ್ ಡೈರೆಕ್ಟರಿಯಲ್ಲಿ `gps-sensor`ಎಂಬ ಹೆಸರಿನ ಹೊಸ ಫೋಲ್ಡರ್ ರಚಿಸಿ. ಈ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಎಂಬ ಹೆಸರಿನ ಫೈಲ್ ರಚಿಸಿ `app.py`.

1. ಈ ಫೋಲ್ಡರ್ ಅನ್ನು VS Codeನಲ್ಲಿ ತೆರೆಯಿರಿ

1. GPS ಮಾಡ್ಯೂಲ್ ಸರಣಿ ಪೋರ್ಟ್ ಮೂಲಕ UART ಡೇಟಾವನ್ನು ಕಳುಹಿಸುತ್ತದೆ. ನಿಮ್ಮ Python ಕೋಡ್‌ನಿಂದ ಸರಣಿ ಪೋರ್ಟ್‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು `pyserial` Pip ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip3 install pyserial
    ```

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ `app.py` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ `serial` ಮಾಡ್ಯೂಲ್ ಅನ್ನು `pyserial` Pip ಪ್ಯಾಕೇಜ್‌ನಿಂದ ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ. ನಂತರ ಇದು `/dev/ttyAMA0` ಸರಣಿ ಪೋರ್ಟ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ - ಇದು Grove Pi Base Hat ತನ್ನ UART ಪೋರ್ಟ್‌ಗಾಗಿ ಬಳಸುವ ಸರಣಿ ಪೋರ್ಟ್‌ನ ವಿಳಾಸವಾಗಿದೆ. ನಂತರ ಈ ಸರಣಿ ಸಂಪರ್ಕದಲ್ಲಿರುವ ಯಾವುದೇ ಹಿಂದಿನ ಡೇಟಾವನ್ನು ಇದು ತೆರವುಗೊಳಿಸುತ್ತದೆ.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ಈ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿ. GPS ಸಂವೇದಕದಿಂದ ಬಂದ ಮೂಲ ಔಟ್‌ಪುಟ್ ಕೆಳಗಿನಂತಿರುತ್ತದೆ:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > ನಿಮ್ಮ ಕೋಡ್ ನಿಲ್ಲಿಸುವಾಗ ಮತ್ತು ಮರುಪ್ರಾರಂಭಿಸುವಾಗ ಈ ಕೆಳಗಿನ ದೋಷಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಬಂದರೆ, ನಿಮ್ಮ while ಲೂಪ್‌ಗೆ ಒಂದು `try - except` ಬ್ಲಾಕ್ ಸೇರಿಸಿ.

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ GPS ಸಂವೇದಕದ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->