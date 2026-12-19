# Read GPS data - Raspberry Pi

For dis part of di lesson, you go add GPS sensor to your Raspberry Pi, then read di values wey e send.

## Hardware

Di Raspberry Pi need GPS sensor.

Di sensor wey you go use na a [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Dis sensor fit connect to plenty GPS systems to get signal fast and accurate. Di sensor get 2 parts - di main electronics and an external antenna wey thin wire connect to am, to catch radio waves from di satellites.

Dis na UART sensor, so e dey send GPS data through UART.

## Connect di GPS sensor

You fit connect di Grove GPS sensor to di Raspberry Pi.

### Task - connect di GPS sensor

Connect di GPS sensor.

![Grove GPS sensor](../../../../../translated_images/pcm/grove-gps-sensor.247943bf69b03f0d.webp)

1. Put one end of di Grove cable inside di socket for di GPS sensor. E go fit enter one way only.

1. As di Raspberry Pi dey off, connect di other end of di Grove cable to di UART socket wey get mark **UART** for di Grove Base hat wey dey attached to di Pi. Dis socket dey for di middle row, for di side wey dey near di SD Card slot, opposite di USB ports and ethernet socket.

    ![Di Grove GPS sensor wey dem connect to di UART socket](../../../../../translated_images/pcm/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Put di GPS sensor for place wey di antenna fit see sky - e better make e dey near open window or outside. E easier to get clear signal if nothing dey block di antenna.

## Program di GPS sensor

You fit now program di Raspberry Pi to use di GPS sensor wey you don connect.

### Task - program di GPS sensor

Program di device.

1. Power up di Pi and wait make e boot

1. Di GPS sensor get 2 LEDs - blue LED wey dey flash when e dey transmit data, and green LED wey dey flash every second when e dey receive data from satellites. Make sure say di blue LED dey flash when you power up di Pi. After few minutes, di green LED go flash - if e no flash, you fit need reposition di antenna.

1. Open VS Code, either directly for di Pi, or connect am through di Remote SSH extension.

    > ⚠️ You fit check [di instructions for how to set up and open VS Code for lesson 1 if you need am](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. For newer Raspberry Pi versions wey support Bluetooth, di serial port wey Bluetooth dey use dey conflict with di one wey di Grove UART port dey use. To fix dis, do di following:

    1. From di VS Code terminal, edit di `/boot/config.txt` file with `nano`, one built-in terminal text editor, using dis command:

        ```sh
        sudo nano /boot/config.txt
        ```

        > You no fit edit dis file with VS Code because you need to edit am with `sudo` permissions, wey mean elevated permission. VS Code no dey run with dis permission.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        You fit paste am using di normal keyboard shortcuts for your device (`Ctrl+v` for Windows, Linux or Raspberry Pi OS, `Cmd+v` for macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Dis file get plenty key/value pairs wey spaces dey separate. Remove any key/value pairs for di key `console`. E likely go look something like dis:

        ```output
        console=serial0,115200 console=tty1 
        ```

        You fit use di cursor keys reach these entries, then delete dem with di normal `del` abi `backspace` keys.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Di new version go be:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Follow di steps above to save dis file and exit nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. From di terminal, create new folder inside di `pi` user home directory wey you go call `gps-sensor`. Create file inside dis folder wey you go call `app.py`.

1. Open dis folder for VS Code

1. Di GPS module dey send UART data through serial port. Install di `pyserial` Pip package to communicate with di serial port from your Python code:

    ```sh
    pip3 install pyserial
    ```

1. Add dis code to your `app.py` file:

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

    Dis code imports di `serial` module from di `pyserial` Pip package. E come connect to di `/dev/ttyAMA0` serial port - na di address of di serial port wey di Grove Pi Base Hat dey use for e UART port. E come clear any data wey dey already for dis serial connection.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Run dis code. You go see di raw output from di GPS sensor, something like dis:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > If you get any of di following errors when you stop and start your code again, add `try - except` block to your while loop.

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

> 💁 You fit find dis code inside di [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) folder.

😀 Your GPS sensor program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->