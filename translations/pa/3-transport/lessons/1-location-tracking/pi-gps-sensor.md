# GPS ਡਾਟਾ ਪੜ੍ਹੋ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Raspberry Pi ਨਾਲ ਇੱਕ GPS ਸੈਂਸਰ ਜੋੜੋਗੇ ਅਤੇ ਇਸ ਤੋਂ ਮੁੱਲ ਪੜ੍ਹੋਗੇ।

## ਹਾਰਡਵੇਅਰ

Raspberry Pi ਲਈ ਇੱਕ GPS ਸੈਂਸਰ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ ਜੋ ਸੈਂਸਰ ਵਰਤੋਗੇ, ਉਹ ਹੈ [Grove GPS Air530 ਸੈਂਸਰ](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). ਇਹ ਸੈਂਸਰ ਤੇਜ਼ ਅਤੇ ਸਹੀ ਸਥਿਤੀ ਨਿਰਧਾਰਤ ਕਰਨ ਲਈ ਕਈ GPS ਸਿਸਟਮਾਂ ਨਾਲ ਜੁੜ ਸਕਦਾ ਹੈ। ਸੈਂਸਰ ਦੇ 2 ਹਿੱਸੇ ਹਨ - ਸੈਂਸਰ ਦੇ ਮੁੱਖ ਇਲੈਕਟ੍ਰਾਨਿਕ ਹਿੱਸੇ ਅਤੇ ਇੱਕ ਬਾਹਰੀ ਐਂਟੀਨਾ, ਜੋ ਉਪਗ੍ਰਹਿਆਂ ਤੋਂ ਰੇਡੀਓ ਤਰੰਗਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਇੱਕ ਪਤਲੀ ਤਾਰ ਨਾਲ ਜੁੜਿਆ ਹੁੰਦਾ ਹੈ।

ਇਹ ਇੱਕ UART ਸੈਂਸਰ ਹੈ, ਇਸ ਲਈ ਇਹ UART ਰਾਹੀਂ GPS ਡਾਟਾ ਭੇਜਦਾ ਹੈ।

## GPS ਸੈਂਸਰ ਜੋੜੋ

Grove GPS ਸੈਂਸਰ ਨੂੰ Raspberry Pi ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - GPS ਸੈਂਸਰ ਜੋੜੋ

GPS ਸੈਂਸਰ ਜੋੜੋ।

![ਇੱਕ Grove GPS ਸੈਂਸਰ](../../../../../translated_images/pa/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove ਕੇਬਲ ਦਾ ਇੱਕ ਸਿਰਾ GPS ਸੈਂਸਰ ਦੇ ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਦਿਸ਼ਾ ਵਿੱਚ ਲੱਗੇਗੀ।

1. Raspberry Pi ਦੀ ਪਾਵਰ ਬੰਦ ਹੋਣ ਵੇਲੇ, Grove ਕੇਬਲ ਦਾ ਦੂਜਾ ਸਿਰਾ UART ਸਾਕਟ ਨਾਲ ਜੋੜੋ, ਜਿਸ ਉੱਤੇ **UART** ਲਿਖਿਆ ਹੈ ਅਤੇ ਜੋ Pi ਨਾਲ ਜੁੜੇ Grove Base hat ਉੱਤੇ ਹੈ। ਇਹ ਸਾਕਟ ਵਿਚਕਾਰਲੀ ਕਤਾਰ ਵਿੱਚ, SD Card ਸਲਾਟ ਦੇ ਨੇੜੇ ਵਾਲੇ ਪਾਸੇ ਹੈ; USB ਪੋਰਟਾਂ ਅਤੇ ਈਥਰਨੈੱਟ ਸਾਕਟ ਤੋਂ ਦੂਜੇ ਸਿਰੇ ਉੱਤੇ।

    ![UART ਸਾਕਟ ਨਾਲ ਜੁੜਿਆ Grove GPS ਸੈਂਸਰ](../../../../../translated_images/pa/pi-gps-sensor.1f99ee2b2f652891.webp)

1. GPS ਸੈਂਸਰ ਨੂੰ ਇਸ ਤਰ੍ਹਾਂ ਰੱਖੋ ਕਿ ਇਸ ਨਾਲ ਜੁੜੇ ਐਂਟੀਨੇ ਨੂੰ ਅਸਮਾਨ ਸਾਫ਼ ਦਿਸੇ - ਆਦਰਸ਼ਕ ਤੌਰ 'ਤੇ ਖੁੱਲ੍ਹੀ ਖਿੜਕੀ ਕੋਲ ਜਾਂ ਬਾਹਰ। ਜੇ ਐਂਟੀਨੇ ਦੇ ਰਾਹ ਵਿੱਚ ਕੁਝ ਨਾ ਹੋਵੇ ਤਾਂ ਸਾਫ਼ ਸਿਗਨਲ ਪ੍ਰਾਪਤ ਕਰਨਾ ਆਸਾਨ ਹੁੰਦਾ ਹੈ।

## GPS ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਹੁਣ Raspberry Pi ਨੂੰ ਜੁੜੇ ਹੋਏ GPS ਸੈਂਸਰ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਪ੍ਰੋਗਰਾਮ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - GPS ਸੈਂਸਰ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ

ਡਿਵਾਈਸ ਨੂੰ ਪ੍ਰੋਗਰਾਮ ਕਰੋ।

1. Pi ਚਾਲੂ ਕਰੋ ਅਤੇ ਇਸ ਦੇ ਬੂਟ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ

1. GPS ਸੈਂਸਰ ਵਿੱਚ 2 LED ਹਨ - ਇੱਕ ਨੀਲੀ LED ਜੋ ਡਾਟਾ ਭੇਜੇ ਜਾਣ ਵੇਲੇ ਝਪਕਦੀ ਹੈ, ਅਤੇ ਇੱਕ ਹਰੀ LED ਜੋ ਉਪਗ੍ਰਹਿਆਂ ਤੋਂ ਡਾਟਾ ਪ੍ਰਾਪਤ ਕਰਦੇ ਸਮੇਂ ਹਰ ਸਕਿੰਟ ਝਪਕਦੀ ਹੈ। Pi ਚਾਲੂ ਕਰਨ ਵੇਲੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਨੀਲੀ LED ਝਪਕ ਰਹੀ ਹੋਵੇ। ਕੁਝ ਮਿੰਟਾਂ ਬਾਅਦ ਹਰੀ LED ਝਪਕੇਗੀ - ਜੇ ਨਹੀਂ, ਤਾਂ ਤੁਹਾਨੂੰ ਐਂਟੀਨੇ ਦੀ ਥਾਂ ਬਦਲਣ ਦੀ ਲੋੜ ਹੋ ਸਕਦੀ ਹੈ।

1. VS Code ਖੋਲ੍ਹੋ, ਜਾਂ ਤਾਂ ਸਿੱਧਾ Pi ਉੱਤੇ, ਜਾਂ Remote SSH ਐਕਸਟੈਂਸ਼ਨ ਰਾਹੀਂ ਜੁੜੋ।

    > ⚠️ ਜੇ ਲੋੜ ਹੋਵੇ ਤਾਂ ਤੁਸੀਂ ਹਵਾਲਾ ਲੈ ਸਕਦੇ ਹੋ [VS Code ਸੈੱਟ ਅੱਪ ਕਰਨ ਅਤੇ ਖੋਲ੍ਹਣ ਲਈ ਪਾਠ 1 ਦੀਆਂ ਹਦਾਇਤਾਂ ਤੋਂ](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Raspberry Pi ਦੇ ਨਵੇਂ ਸੰਸਕਰਣਾਂ ਵਿੱਚ, ਜੋ Bluetooth ਦਾ ਸਮਰਥਨ ਕਰਦੇ ਹਨ, Bluetooth ਲਈ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਸੀਰੀਅਲ ਪੋਰਟ ਅਤੇ Grove UART ਪੋਰਟ ਲਈ ਵਰਤੇ ਜਾਣ ਵਾਲੇ ਪੋਰਟ ਵਿਚਕਾਰ ਟਕਰਾਅ ਹੁੰਦਾ ਹੈ। ਇਸ ਨੂੰ ਠੀਕ ਕਰਨ ਲਈ ਇਹ ਕਰੋ:

    1. VS Code ਟਰਮੀਨਲ ਤੋਂ `/boot/config.txt` ਫਾਈਲ ਨੂੰ ਇਸ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸੰਪਾਦਿਤ ਕਰੋ `nano`, ਇੱਕ ਅੰਦਰੂਨੀ ਟਰਮੀਨਲ ਟੈਕਸਟ ਐਡੀਟਰ, ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ਇਸ ਫਾਈਲ ਨੂੰ VS Code ਵਿੱਚ ਸੰਪਾਦਿਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ, ਕਿਉਂਕਿ ਤੁਹਾਨੂੰ ਇਸ ਨੂੰ `sudo` ਅਧਿਕਾਰਾਂ ਨਾਲ, ਯਾਨੀ ਉੱਚੇ ਅਧਿਕਾਰਾਂ ਨਾਲ ਸੰਪਾਦਿਤ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। VS Code ਇਹ ਅਧਿਕਾਰ ਨਹੀਂ ਵਰਤਦਾ।

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਲਈ ਆਮ ਕੀਬੋਰਡ ਸ਼ਾਰਟਕੱਟਾਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਪੇਸਟ ਕਰ ਸਕਦੇ ਹੋ (`Ctrl+v` Windows, Linux ਜਾਂ Raspberry Pi OS ਉੱਤੇ, `Cmd+v` macOS ਉੱਤੇ).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ਇਸ ਫਾਈਲ ਵਿੱਚ ਕਈ ਕੁੰਜੀ/ਮੁੱਲ ਜੋੜੇ ਹਨ, ਜੋ ਖਾਲੀ ਥਾਵਾਂ ਨਾਲ ਵੱਖ ਕੀਤੇ ਹੋਏ ਹਨ। ਕੁੰਜੀ/ਲਈ ਕੋਈ ਵੀ ਕੁੰਜੀ `console`ਮੁੱਲ ਜੋੜੇ ਹਟਾ ਦਿਓ। ਉਹ ਸੰਭਵਤ: ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਦਿਸਣਗੇ:

        ```output
        console=serial0,115200 console=tty1 
        ```

        ਤੁਸੀਂ ਕਰਸਰ ਕੁੰਜੀਆਂ ਨਾਲ ਇਹ ਐਂਟਰੀਆਂ ਲੱਭ ਸਕਦੇ ਹੋ, ਫਿਰ ਆਮ `del` ਜਾਂ `backspace` ਕੁੰਜੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਮਿਟਾ ਸਕਦੇ ਹੋ।

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        ਨਵਾਂ ਸੰਸਕਰਣ ਇਸ ਤਰ੍ਹਾਂ ਹੋਵੇਗਾ:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ਇਸ ਫਾਈਲ ਨੂੰ ਸੇਵ ਕਰਨ ਅਤੇ nano ਤੋਂ ਬਾਹਰ ਨਿਕਲਣ ਲਈ ਉੱਪਰ ਦਿੱਤੇ ਕਦਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ਟਰਮੀਨਲ ਤੋਂ `pi` ਯੂਜ਼ਰ ਦੀ ਹੋਮ ਡਾਇਰੈਕਟਰੀ ਵਿੱਚ ਇੱਕ ਨਵਾਂ ਫੋਲਡਰ ਬਣਾਓ, ਜਿਸ ਦਾ ਨਾਮ `gps-sensor`ਹੋਵੇ। ਇਸ ਫੋਲਡਰ ਵਿੱਚ ਇੱਕ ਫਾਈਲ ਬਣਾਓ, ਜਿਸ ਦਾ ਨਾਮ `app.py`.

1. ਇਸ ਫੋਲਡਰ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ

1. GPS ਮੋਡੀਊਲ ਸੀਰੀਅਲ ਪੋਰਟ ਰਾਹੀਂ UART ਡਾਟਾ ਭੇਜਦਾ ਹੈ। `pyserial` ਆਪਣੇ Python ਕੋਡ ਤੋਂ ਸੀਰੀਅਲ ਪੋਰਟ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install pyserial
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਆਪਣੀ `app.py` ਫਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ `serial` ਮੋਡੀਊਲ ਨੂੰ `pyserial` Pip ਪੈਕੇਜ ਤੋਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ `/dev/ttyAMA0` ਸੀਰੀਅਲ ਪੋਰਟ ਨਾਲ ਜੁੜਦਾ ਹੈ - ਇਹ ਉਸ ਸੀਰੀਅਲ ਪੋਰਟ ਦਾ ਪਤਾ ਹੈ ਜਿਸ ਨੂੰ Grove Pi Base Hat ਆਪਣੇ UART ਪੋਰਟ ਲਈ ਵਰਤਦਾ ਹੈ। ਫਿਰ ਇਹ ਇਸ ਸੀਰੀਅਲ ਕਨੈਕਸ਼ਨ ਤੋਂ ਮੌਜੂਦਾ ਡਾਟਾ ਸਾਫ਼ ਕਰਦਾ ਹੈ।

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. ਇਹ ਕੋਡ ਚਲਾਓ। ਤੁਹਾਨੂੰ GPS ਸੈਂਸਰ ਤੋਂ ਕੱਚਾ ਆਉਟਪੁੱਟ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਦਿਸੇਗਾ:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > ਕੋਡ ਰੋਕਣ ਅਤੇ ਮੁੜ ਚਾਲੂ ਕਰਨ ਵੇਲੇ ਜੇ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਗਲਤੀਆਂ ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਮਿਲੇ, ਤਾਂ ਆਪਣੇ while ਲੂਪ ਵਿੱਚ ਇੱਕ `try - except` ਬਲਾਕ ਸ਼ਾਮਲ ਕਰੋ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ GPS ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->