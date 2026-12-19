# GPS-gegevens uitlezen - Raspberry Pi

In dit deel van de les voeg je een GPS-sensor toe aan je Raspberry Pi en lees je er waarden van uit.

## Hardware

De Raspberry Pi heeft een GPS-sensor nodig.

De sensor die je gaat gebruiken is een [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Deze sensor kan verbinding maken met meerdere GPS-systemen voor een snelle, nauwkeurige positiebepaling. De sensor bestaat uit 2 onderdelen: de elektronica van de sensor en een externe antenne die met een dunne draad is verbonden om de radiogolven van de satellieten op te vangen.

Dit is een UART-sensor, die GPS-gegevens via UART verstuurt.

## De GPS-sensor aansluiten

De Grove GPS-sensor kan op de Raspberry Pi worden aangesloten.

### Opdracht - sluit de GPS-sensor aan

Sluit de GPS-sensor aan.

![Een Grove GPS-sensor](../../../../../translated_images/nl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de GPS-sensor. De stekker past er maar op één manier in.

1. Sluit, terwijl de Raspberry Pi is uitgeschakeld, het andere uiteinde van de Grove-kabel aan op de UART-aansluiting met het label **UART** op de Grove Base HAT die op de Pi is bevestigd. Deze aansluiting bevindt zich op de middelste rij, aan de kant die het dichtst bij de SD-kaartsleuf zit, tegenover de USB-poorten en de ethernetpoort.

    ![De Grove GPS-sensor aangesloten op de UART-aansluiting](../../../../../translated_images/nl/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Plaats de GPS-sensor zo dat de aangesloten antenne vrij zicht op de hemel heeft - bij voorkeur naast een open raam of buiten. Je krijgt makkelijker een duidelijk signaal als er niets in de weg van de antenne staat.

## De GPS-sensor programmeren

Je kunt de Raspberry Pi nu programmeren om de aangesloten GPS-sensor te gebruiken.

### Opdracht - programmeer de GPS-sensor

Programmeer het apparaat.

1. Zet de Pi aan en wacht tot deze is opgestart

1. De GPS-sensor heeft 2 ledlampjes: een blauw lampje dat knippert wanneer gegevens worden verzonden en een groen lampje dat elke seconde knippert wanneer gegevens van satellieten worden ontvangen. Controleer of het blauwe lampje knippert wanneer je de Pi aanzet. Na een paar minuten gaat het groene lampje knipperen. Zo niet, dan moet je de antenne mogelijk verplaatsen.

1. Start VS Code rechtstreeks op de Pi of maak verbinding via de Remote SSH-extensie.

    > ⚠️ Je kunt indien nodig de [instructies voor het instellen en starten van VS Code in les 1 raadplegen](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bij nieuwere versies van de Raspberry Pi die Bluetooth ondersteunen, is er een conflict tussen de seriële poort die voor Bluetooth wordt gebruikt en die van de Grove UART-poort. Los dit als volgt op:

    1. Bewerk vanuit de VS Code-terminal het `/boot/config.txt` bestand met `nano`, een ingebouwde terminalteksteditor, met de volgende opdracht:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Dit bestand kan niet met VS Code worden bewerkt, omdat je het met `sudo` machtigingen moet bewerken, oftewel met verhoogde machtigingen. VS Code wordt niet met deze machtigingen uitgevoerd.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Je kunt plakken met de gewone sneltoetsen voor je apparaat (`Ctrl+v` op Windows, Linux of Raspberry Pi OS, `Cmd+v` op macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. sleutel/waardeparen, gescheiden door spaties. Verwijder eventuele sleutel/waardeparen voor de sleutel `console`. Ze zien er waarschijnlijk ongeveer zo uit:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Je kunt met de pijltjestoetsen naar deze regels gaan en ze vervolgens verwijderen met de gewone `del` of `backspace` toetsen.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        De nieuwe versie ziet er zo uit:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Volg de bovenstaande stappen om dit bestand op te slaan en nano af te sluiten

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Maak in de terminal een nieuwe map aan in de `pi` persoonlijke map van de gebruiker met de naam `gps-sensor`. Maak in deze map een bestand met de naam `app.py`.

1. Open deze map in VS Code

1. De GPS-module verstuurt UART-gegevens via een seriële poort. Installeer het `pyserial` Pip-pakket om vanuit je Python-code met de seriële poort te communiceren:

    ```sh
    pip3 install pyserial
    ```

1. Voeg de volgende code toe aan je `app.py` bestand:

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

    Deze code importeert de `serial` module uit het `pyserial` Pip-pakket. Vervolgens maakt de code verbinding met de `/dev/ttyAMA0` seriële poort - dit is het adres van de seriële poort die de Grove Pi Base HAT voor de UART-poort gebruikt. Daarna worden eventuele bestaande gegevens uit deze seriële verbinding verwijderd.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Voer deze code uit. Je ziet de ruwe uitvoer van de GPS-sensor, ongeveer zoals hieronder:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Als je een van de volgende fouten krijgt wanneer je de code stopt en opnieuw start, voeg dan een `try - except` blok toe aan je while-lus.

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

> 💁 Je vindt deze code in de map [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Het programma voor je GPS-sensor werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->