# Læs GPS-data – Raspberry Pi

I denne del af lektionen tilføjer du en GPS-sensor til din Raspberry Pi og aflæser værdier fra den.

## Hardware

Raspberry Pi skal bruge en GPS-sensor.

Den sensor, du skal bruge, er en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Denne sensor kan oprette forbindelse til flere GPS-systemer, så den hurtigt og præcist kan bestemme sin position. Sensoren består af 2 dele – selve sensorens elektronik og en ekstern antenne, der er forbundet med en tynd ledning for at opfange radiobølgerne fra satellitterne.

Dette er en UART-sensor, så den sender GPS-data via UART.

## Tilslut GPS-sensoren

Grove GPS-sensoren kan tilsluttes Raspberry Pi.

### Opgave – tilslut GPS-sensoren

Tilslut GPS-sensoren.

![En Grove GPS-sensor](../../../../../translated_images/da/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på GPS-sensoren. Det kan kun sættes i på én måde.

1. Mens Raspberry Pi er slukket, skal du tilslutte den anden ende af Grove-kablet til UART-stikket mærket **UART** på Grove Base Hat, der er monteret på Pi. Dette stik sidder i den midterste række på den side, der er nærmest SD-kortpladsen, i den modsatte ende af USB-portene og Ethernet-stikket.

    ![Grove GPS-sensoren tilsluttet UART-stikket](../../../../../translated_images/da/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Placer GPS-sensoren, så den tilhørende antenne har frit udsyn til himlen – helst ved siden af et åbent vindue eller udenfor. Det er lettere at få et klart signal, når der ikke er noget i vejen for antennen.

## Programmer GPS-sensoren

Nu kan Raspberry Pi programmeres til at bruge den tilsluttede GPS-sensor.

### Opgave – programmer GPS-sensoren

Programmer enheden.

1. Tænd Pi, og vent på, at den starter

1. GPS-sensoren har 2 LED'er – en blå LED, der blinker, når der sendes data, og en grøn LED, der blinker hvert sekund, når der modtages data fra satellitter. Sørg for, at den blå LED blinker, når du tænder Pi. Efter nogle minutter begynder den grønne LED at blinke. Hvis ikke, skal du muligvis flytte antennen.

1. Start VS Code, enten direkte på Pi eller ved at oprette forbindelse via udvidelsen Remote SSH.

    > ⚠️ Du kan eventuelt se [vejledningen til opsætning og start af VS Code i lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. På nyere versioner af Raspberry Pi, der understøtter Bluetooth, er der en konflikt mellem den serielle port, der bruges til Bluetooth, og den, der bruges af Grove UART-porten. Gør følgende for at løse problemet:

    1. Rediger filen `/boot/config.txt` ved hjælp af `nano`, et indbygget tekstredigeringsprogram til terminalen, med følgende kommando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Denne fil kan ikke redigeres i VS Code, da du skal redigere den med `sudo` rettigheder, dvs. forhøjede tilladelser. VS Code kører ikke med disse tilladelser.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Du kan indsætte tekst med de sædvanlige tastaturgenveje på din enhed (`Ctrl+v` på Windows, Linux eller Raspberry Pi OS `Cmd+v` på macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Denne fil indeholder en række nøgle/-værdipar adskilt af mellemrum. Fjern alle nøgle/-værdipar for nøglen `console`. De ser sandsynligvis nogenlunde sådan ud:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Du kan navigere til disse poster med piletasterne og derefter slette dem med de sædvanlige `del` - eller `backspace` -taster.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Den nye version vil se sådan ud:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Følg trinnene ovenfor for at gemme denne fil og afslutte nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Opret en ny mappe i brugerens hjemmemappe `pi` med navnet `gps-sensor`. Opret en fil i denne mappe med navnet `app.py`.

1. Åbn denne mappe i VS Code

1. GPS-modulet sender UART-data via en seriel port. Installer `pyserial` Pip-pakken for at kommunikere med den serielle port fra din Python-kode:

    ```sh
    pip3 install pyserial
    ```

1. Tilføj følgende kode til din `app.py` fil:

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

    Denne kode importerer `serial` -modulet fra `pyserial` Pip-pakken. Derefter oprettes forbindelse til den `/dev/ttyAMA0` serielle port – dette er adressen på den serielle port, som Grove Pi Base Hat bruger til sin UART-port. Derefter ryddes eventuelle eksisterende data fra denne serielle forbindelse.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kør denne kode. Du vil se rå output fra GPS-sensoren, omtrent som følgende:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Hvis du får en af følgende fejl, når du stopper og genstarter koden, skal du tilføje en `try - except` blok til din while-løkke.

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

> 💁 Du kan finde denne kode i mappen [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Dit program til GPS-sensoren fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->