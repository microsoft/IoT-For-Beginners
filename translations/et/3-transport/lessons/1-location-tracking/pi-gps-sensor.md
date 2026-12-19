# GPS-andmete lugemine – Raspberry Pi

Selles õppetunni osas lisate Raspberry Pi-le GPS-anduri ja loete sellelt väärtusi.

## Riistvara

Raspberry Pi vajab GPS-andurit.

Kasutatav andur on [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). See andur saab kiire ja täpse asukoha määramiseks ühenduda mitme GPS-süsteemiga. Andur koosneb kahest osast: anduri põhielektroonikast ja välisantennist, mis on ühendatud peenikese juhtmega, et võtta vastu satelliitide raadiolaineid.

See on UART-andur, seega saadab see GPS-andmeid UART-i kaudu.

## GPS-anduri ühendamine

Grove'i GPS-anduri saab ühendada Raspberry Pi-ga.

### Ülesanne – GPS-anduri ühendamine

Ühendage GPS-andur.

![Grove'i GPS-andur](../../../../../translated_images/et/grove-gps-sensor.247943bf69b03f0d.webp)

1. Ühendage Grove'i kaabli üks ots GPS-anduri pesasse. Seda saab sisestada ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühendage Grove'i kaabli teine ots UART-pessa, millel on tähis **UART** ja mis asub Pi külge kinnitatud Grove Base'i laiendusplaadil. See pesa on keskmises reas, SD-kaardi pesale lähimal küljel, USB-portide ja Etherneti pesa vastasotsas.

    ![UART-pesaga ühendatud Grove'i GPS-andur](../../../../../translated_images/et/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Paigutage GPS-andur nii, et selle antennil oleks takistusteta vaade taevasse – kõige parem oleks see panna avatud akna juurde või õue. Selgema signaali saamine on lihtsam, kui antenni ja taeva vahel pole takistusi.

## GPS-anduri programmeerimine

Nüüd saab Raspberry Pi programmeerida ühendatud GPS-andurit kasutama.

### Ülesanne – GPS-anduri programmeerimine

Programmeerige seade.

1. Lülitage Pi sisse ja oodake, kuni see käivitub

1. GPS-anduril on kaks LED-i: sinine LED vilgub andmete edastamisel ja roheline LED vilgub iga sekundi järel, kui võetakse vastu satelliitidelt pärinevaid andmeid. Veenduge, et Pi sisselülitamisel sinine LED vilgub. Mõne minuti pärast hakkab roheline LED vilkuma. Kui seda ei juhtu, peate võib-olla antenni asukohta muutma.

1. Käivitage VS Code kas otse Pi-s või looge ühendus Remote SSH laienduse kaudu.

    > ⚠️ Vajaduse korral vaadake [õppetunni 1 juhiseid VS Code'i seadistamise ja käivitamise kohta](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Uuemates Raspberry Pi versioonides, mis toetavad Bluetoothi, tekib konflikt Bluetoothi ja Grove'i UART-pordi kasutatava jadapordi vahel. Selle lahendamiseks tehke järgmist:

    1. Avage VS Code'i terminal ja redigeerige faili `/boot/config.txt` faili, kasutades `nano`, sisseehitatud terminali tekstiredaktorit, järgmise käsuga:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Seda faili ei saa VS Code'is redigeerida, sest seda tuleb muuta administraatoriõigustega `sudo` – suuremate õigustega. VS Code ei tööta nende õigustega.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Saate kleepida teksti oma seadme tavaliste klaviatuuri otseteede abil (`Ctrl+v` Windowsis, Linuxis või Raspberry Pi OS-is, `Cmd+v` macOS-is).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Selles failis on mitu võtme/väärtuse paari, mis on tühikutega eraldatud. Eemaldage kõik võtme/väärtuse paarid võtme `console`jaoks. Tõenäoliselt näevad need välja umbes nii:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Nende kirjeteni saate liikuda nooleklahvidega ja seejärel kustutada need tavaliste `del` või `backspace` klahvidega.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Uus versioon näeb välja selline:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Järgige eespool toodud juhiseid faili salvestamiseks ja nanost väljumiseks

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Looge terminalis uus kaust kasutaja kodukaustas nimega `pi` Looge selles kaustas fail nimega `gps-sensor`. `app.py`.

1. Avage see kaust VS Code'is

1. GPS-moodul saadab UART-andmeid jadapordi kaudu. Paigaldage `pyserial` Pipi pakett, et suhelda jadapordiga oma Pythoni koodis:

    ```sh
    pip3 install pyserial
    ```

1. Lisage järgmine kood oma `app.py` faili:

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

    See kood impordib `serial` mooduli paketist `pyserial` . Seejärel loob see ühenduse `/dev/ttyAMA0` jadapordiga – see on jadapordi aadress, mida Grove Pi Base Hat kasutab oma UART-pordi jaoks. Seejärel kustutab kood jadapordiühenduses olevad andmed.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Käivitage see kood. Näete GPS-anduri töötlemata väljundit, mis näeb välja umbes selline:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Kui koodi peatamisel ja taaskäivitamisel kuvatakse mõni järgmistest vigadest, lisage while-tsüklisse `try - except` plokk.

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

> 💁 Selle koodi leiate kaustast [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 GPS-anduri programm töötab!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->