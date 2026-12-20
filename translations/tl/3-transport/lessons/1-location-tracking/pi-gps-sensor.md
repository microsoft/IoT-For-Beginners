# Magbasa ng datos ng GPS - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng GPS sensor sa iyong Raspberry Pi at magbabasa ng mga halaga mula rito.

## Hardware

Nangangailangan ang Raspberry Pi ng GPS sensor.

Ang sensor na gagamitin mo ay isang [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Makakakonekta ang sensor na ito sa maraming GPS system para sa mabilis at tumpak na pagtukoy ng lokasyon. Binubuo ang sensor ng 2 bahagi — ang pangunahing electronics ng sensor at isang panlabas na antenna na nakakabit sa pamamagitan ng manipis na kawad upang makatanggap ng mga radio wave mula sa mga satellite.

UART sensor ito, kaya nagpapadala ito ng datos ng GPS sa pamamagitan ng UART.

## Ikonekta ang GPS sensor

Maaaring ikonekta ang Grove GPS sensor sa Raspberry Pi.

### Gawain - ikonekta ang GPS sensor

Ikonekta ang GPS sensor.

![Isang Grove GPS sensor](../../../../../translated_images/tl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Ipasok ang isang dulo ng Grove cable sa socket ng GPS sensor. Iisa lang ang tamang direksiyon ng pagkakapasok nito.

1. Habang nakapatay ang Raspberry Pi, ikonekta ang kabilang dulo ng Grove cable sa UART socket na may markang **UART** sa Grove Base hat na nakakabit sa Pi. Nasa gitnang hanay ang socket na ito, sa gilid na pinakamalapit sa SD Card slot at nasa kabilang dulo mula sa mga USB port at ethernet socket.

    ![Nakakonekta ang Grove GPS sensor sa UART socket](../../../../../translated_images/tl/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Iposisyon ang GPS sensor upang makita ng nakakabit na antenna ang kalangitan — pinakamainam na ilagay ito sa tabi ng bukas na bintana o sa labas. Mas madaling makakuha ng mas malinaw na signal kapag walang nakaharang sa antenna.

## I-program ang GPS sensor

Maaari na ngayong i-program ang Raspberry Pi upang gamitin ang nakakabit na GPS sensor.

### Gawain - i-program ang GPS sensor

I-program ang device.

1. Buksan ang Pi at hintaying mag-boot ito

1. May 2 LED ang GPS sensor — isang asul na LED na kumikislap kapag nagpapadala ng datos, at isang berdeng LED na kumikislap bawat segundo kapag tumatanggap ng datos mula sa mga satellite. Tiyaking kumikislap ang asul na LED kapag binuksan mo ang Pi. Pagkalipas ng ilang minuto, kikislap ang berdeng LED — kung hindi, maaaring kailangan mong baguhin ang posisyon ng antenna.

1. Ilunsad ang VS Code, direkta man sa Pi o sa pamamagitan ng pagkonekta gamit ang Remote SSH extension.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa pag-set up at paglulunsad ng VS Code sa aralin 1 kung kinakailangan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Sa mga mas bagong bersyon ng Raspberry Pi na sumusuporta sa Bluetooth, nagkakaroon ng salungatan sa pagitan ng serial port na ginagamit ng Bluetooth at ng ginagamit ng Grove UART port. Para ayusin ito, gawin ang sumusunod:

    1. Mula sa terminal ng VS Code, i-edit ang `/boot/config.txt` file gamit ang `nano`, isang built-in na text editor ng terminal. Gamitin ang sumusunod na command:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Hindi mae-edit ang file na ito sa VS Code dahil kailangan mo itong i-edit nang may `sudo` mga pahintulot, o pahintulot na may mataas na antas. Hindi tumatakbo ang VS Code nang may ganitong pahintulot.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Maaari kang mag-paste gamit ang karaniwang keyboard shortcut para sa iyong device (`Ctrl+v` sa Windows, Linux o Raspberry Pi OS, `Cmd+v` sa macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. May ilang pares na key/at value ang file na ito na pinaghihiwalay ng mga puwang. Alisin ang anumang pares na key/at value para sa key `console`. Malamang ay ganito ang hitsura ng mga ito:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Maaari kang pumunta sa mga entry na ito gamit ang mga arrow key, at pagkatapos ay mag-delete gamit ang karaniwang mga key na `del` o `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Ganito ang magiging bagong bersyon:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Sundin ang mga hakbang sa itaas para i-save ang file na ito at lumabas sa nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Mula sa terminal, gumawa ng bagong folder sa `pi` home directory ng user na pinangalanang `gps-sensor`. Gumawa ng file sa folder na ito na pinangalanang `app.py`.

1. Buksan ang folder na ito sa VS Code

1. Nagpapadala ng UART data ang GPS module sa pamamagitan ng serial port. I-install ang `pyserial` Pip package para makipag-ugnayan sa serial port mula sa iyong Python code:

    ```sh
    pip3 install pyserial
    ```

1. Idagdag ang sumusunod na code sa iyong `app.py` file:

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

    Ini-import ng code na ito ang `serial` module mula sa `pyserial` Pip package. Pagkatapos, kumokonekta ito sa `/dev/ttyAMA0` serial port — ito ang address ng serial port na ginagamit ng Grove Pi Base Hat para sa UART port nito. Pagkatapos, nililinis nito ang anumang umiiral nang datos mula sa serial connection na ito.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Patakbuhin ang code na ito. Makikita mo ang hilaw na output mula sa GPS sensor, na parang ganito:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Kung makakuha ka ng isa sa mga sumusunod na error kapag ihihinto at muling patatakbuhin ang code mo, magdagdag ng `try - except` block sa iyong while loop.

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

> 💁 Makikita mo ang code na ito sa folder na [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Matagumpay ang program mo para sa GPS sensor!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->