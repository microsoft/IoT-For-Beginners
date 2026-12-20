# Les GPS-data – Raspberry Pi

I denne delen av leksjonen legger du til en GPS-sensor på Raspberry Pi-en din og leser av verdier fra den.

## Maskinvare

Raspberry Pi-en trenger en GPS-sensor.

Sensoren du skal bruke, er en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Denne sensoren kan kobles til flere GPS-systemer for rask og nøyaktig posisjonsbestemmelse. Sensoren består av to deler – selve elektronikken og en ekstern antenne som er koblet til med en tynn ledning for å fange opp radiobølgene fra satellittene.

Dette er en UART-sensor, så den sender GPS-data via UART.

## Koble til GPS-sensoren

Grove GPS-sensoren kan kobles til Raspberry Pi-en.

### Oppgave – koble til GPS-sensoren

Koble til GPS-sensoren.

![En Grove GPS-sensor](../../../../../translated_images/no/grove-gps-sensor.247943bf69b03f0d.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på GPS-sensoren. Den kan bare settes inn én vei.

1. Koble den andre enden av Grove-kabelen til UART-kontakten merket **UART** på Grove Base HAT-en som er festet til Pi-en. Denne kontakten sitter på den midterste raden, på siden nærmest SD-kortsporet, motsatt ende fra USB-portene og Ethernet-kontakten.

    ![Grove GPS-sensoren koblet til UART-kontakten](../../../../../translated_images/no/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Plasser GPS-sensoren slik at den tilkoblede antennen har fri sikt mot himmelen – helst ved et åpent vindu eller utendørs. Det er lettere å få et tydelig signal når ingenting er i veien for antennen.

## Programmer GPS-sensoren

Nå kan Raspberry Pi-en programmeres til å bruke den tilkoblede GPS-sensoren.

### Oppgave – programmer GPS-sensoren

Programmer enheten.

1. Slå på Pi-en og vent til den har startet

1. GPS-sensoren har to lysdioder – en blå diode som blinker når data overføres, og en grønn diode som blinker hvert sekund når den mottar data fra satellitter. Kontroller at den blå dioden blinker når du slår på Pi-en. Etter noen minutter begynner den grønne dioden å blinke. Hvis ikke, må du kanskje flytte antennen.

1. Start VS Code enten direkte på Pi-en eller ved å koble til via utvidelsen Remote SSH.

    > ⚠️ Du kan se [instruksjonene for å konfigurere og starte VS Code i leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. På nyere versjoner av Raspberry Pi som støtter Bluetooth, er det en konflikt mellom serieporten som brukes av Bluetooth, og den som brukes av Grove UART-porten. Gjør følgende for å løse dette:

    1. Rediger `/boot/config.txt` filen fra VS Code-terminalen ved hjelp av `nano`, et innebygd tekstredigeringsprogram for terminalen, med følgende kommando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Denne filen kan ikke redigeres i VS Code, siden du må redigere den med `sudo` tillatelser, altså utvidede tillatelser. VS Code kjører ikke med disse tillatelsene.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Du kan lime inn ved hjelp av de vanlige hurtigtastene for enheten din (`Ctrl+v` på Windows, Linux eller Raspberry Pi OS, `Cmd+v` på macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Denne filen inneholder flere nøkkel-/verdi-par atskilt med mellomrom. Fjern eventuelle nøkkel-/verdi-par for nøkkelen `console`. De vil sannsynligvis se omtrent slik ut:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Du kan navigere til disse oppføringene med piltastene og deretter slette med de vanlige tastene `del` eller `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Den nye versjonen blir slik:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Følg trinnene ovenfor for å lagre denne filen og avslutte nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Opprett en ny mappe i `pi` brukerens hjemmekatalog med navnet `gps-sensor`. Opprett en fil i denne mappen som heter `app.py`.

1. Åpne denne mappen i VS Code

1. GPS-modulen sender UART-data via en serieport. Installer `pyserial` Pip-pakken for å kommunisere med serieporten fra Python-koden din:

    ```sh
    pip3 install pyserial
    ```

1. Legg til følgende kode i `app.py` filen:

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

    Denne koden importerer `serial` modulen fra `pyserial` Pip-pakken. Deretter kobler den til `/dev/ttyAMA0` serieporten – dette er adressen til serieporten som Grove Pi Base Hat bruker til UART-porten sin. Deretter sletter den eventuelle eksisterende data fra denne serielle forbindelsen.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kjør denne koden. Du vil se rådata fra GPS-sensoren, omtrent som dette:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Hvis du får en av følgende feil når du stopper og starter koden på nytt, legger du til en `try - except` blokk i while-løkken.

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

> 💁 Du finner denne koden i mappen [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 GPS-sensorprogrammet fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->