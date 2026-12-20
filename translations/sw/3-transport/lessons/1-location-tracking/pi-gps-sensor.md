# Soma data ya GPS - Raspberry Pi

Katika sehemu hii ya somo, utaongeza kihisi cha GPS kwenye Raspberry Pi yako na kusoma thamani kutoka kwake.

## Vifaa

Raspberry Pi inahitaji kihisi cha GPS.

Kihisi utakachotumia ni [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Kihisi hiki kinaweza kuunganishwa na mifumo mingi ya GPS ili kupata mahali kwa haraka na kwa usahihi. Kihisi hiki kina sehemu 2 - vifaa vya kielektroniki vya msingi vya kihisi, na antena ya nje iliyounganishwa kwa waya mwembamba ili kupokea mawimbi ya redio kutoka kwa setilaiti.

Hiki ni kihisi cha UART, kwa hivyo hutuma data ya GPS kupitia UART.

## Unganisha kihisi cha GPS

Kihisi cha Grove GPS kinaweza kuunganishwa na Raspberry Pi.

### Kazi - unganisha kihisi cha GPS

Unganisha kihisi cha GPS.

![Kihisi cha Grove GPS](../../../../../translated_images/sw/grove-gps-sensor.247943bf69b03f0d.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye tundu la kihisi cha GPS. Inaweza kuingizwa kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye tundu la UART lililoandikwa **UART** kwenye Grove Base hat iliyounganishwa na Pi. Tundu hili liko kwenye safu ya katikati, upande ulio karibu zaidi na nafasi ya kadi ya SD, upande ulio kinyume na milango ya USB na tundu la ethernet.

    ![Kihisi cha Grove GPS kimeunganishwa kwenye tundu la UART](../../../../../translated_images/sw/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Weka kihisi cha GPS mahali ambapo antena yake inaweza kuona anga - ikiwezekana karibu na dirisha lililo wazi au nje. Ni rahisi kupata mawimbi yaliyo wazi zaidi ikiwa hakuna kitu kinachozuia antena.

## Panga kihisi cha GPS

Sasa Raspberry Pi inaweza kupangwa ili kutumia kihisi cha GPS kilichounganishwa.

### Kazi - panga kihisi cha GPS

Panga kifaa.

1. Washa Pi na usubiri iwake

1. Kihisi cha GPS kina taa 2 za LED - LED ya buluu inayomweka data inapotumwa, na LED ya kijani inayomweka kila sekunde inapopokea data kutoka kwa setilaiti. Hakikisha LED ya buluu inamaka unapowasha Pi. Baada ya dakika chache LED ya kijani itaanza kumweka - isipofanya hivyo, huenda ukahitaji kubadilisha mahali pa antena.

1. Fungua VS Code, moja kwa moja kwenye Pi au kwa kuunganisha kupitia kiendelezi cha Remote SSH.

    > ⚠️ Unaweza kurejelea [maelekezo ya kusanidi na kufungua VS Code katika somo la 1 ikihitajika](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Katika matoleo mapya zaidi ya Raspberry Pi yanayotumia Bluetooth, kuna mgongano kati ya mlango wa serial unaotumiwa na Bluetooth na ule unaotumiwa na mlango wa Grove UART. Ili kutatua hili, fanya yafuatayo:

    1. Kutoka kwenye terminal ya VS Code, hariri `/boot/config.txt` faili ukitumia `nano`, kihariri cha maandishi cha terminal kilichojengewa ndani, kwa kutumia amri ifuatayo:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Faili hii haiwezi kuhaririwa kwa kutumia VS Code kwa sababu unahitaji kuihariri kwa kutumia `sudo` ruhusa, yaani ruhusa za juu zaidi. VS Code haiendeshwi kwa ruhusa hizi.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Unaweza kubandika kwa kutumia mikato ya kawaida ya kibodi ya kifaa chako (`Ctrl+v` kwenye Windows, Linux au Raspberry Pi OS, `Cmd+v` kwenye macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Faili hii ina jozi kadhaa za ufunguo/na thamani zilizotenganishwa kwa nafasi. Ondoa jozi zozote za ufunguo/na thamani za ufunguo `console`. Huenda zikaonekana kama hivi:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Unaweza kwenda kwenye maingizo haya kwa kutumia vitufe vya mshale, kisha uyafute kwa kutumia vitufe vya kawaida vya `del` au `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Toleo jipya litakuwa hivi:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Fuata hatua zilizo hapo juu ili kuhifadhi faili hii na kutoka kwenye nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Kutoka kwenye terminal, unda folda mpya katika `pi` saraka ya nyumbani ya mtumiaji inayoitwa `gps-sensor`. Unda faili katika folda hii inayoitwa `app.py`.

1. Fungua folda hii katika VS Code

1. Moduli ya GPS hutuma data ya UART kupitia mlango wa serial. Sakinisha `pyserial` kifurushi cha Pip ili kuwasiliana na mlango wa serial kutoka kwenye msimbo wako wa Python:

    ```sh
    pip3 install pyserial
    ```

1. Ongeza msimbo ufuatao kwenye faili yako ya `app.py` :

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

    Msimbo huu huleta `serial` moduli kutoka kwenye kifurushi cha `pyserial` Pip. Kisha huunganisha kwenye `/dev/ttyAMA0` mlango wa serial - huu ndio anwani ya mlango wa serial unaotumiwa na mlango wa UART wa Grove Pi Base Hat. Kisha hufuta data yoyote iliyopo kwenye muunganisho huu wa serial.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Endesha msimbo huu. Utaona matokeo ghafi kutoka kwa kihisi cha GPS, kama yafuatayo:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ukipata mojawapo ya hitilafu zifuatazo unaposimamisha na kuwasha upya msimbo wako, ongeza kizuizi cha `try - except` kwenye kitanzi chako cha while.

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

> 💁 Unaweza kupata msimbo huu katika folda ya [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Programu yako ya kihisi cha GPS imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->