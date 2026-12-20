# Läsa GPS-data – Raspberry Pi

I den här delen av lektionen lägger du till en GPS-sensor till din Raspberry Pi och läser av värden från den.

## Maskinvara

Raspberry Pi behöver en GPS-sensor.

Sensorn du ska använda är en [Grove GPS Air530-sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Den här sensorn kan ansluta till flera GPS-system för en snabb och exakt positionsbestämning. Sensorn består av två delar – sensorns kärnelektronik och en extern antenn som är ansluten med en tunn kabel för att ta emot radiovågor från satelliterna.

Det här är en UART-sensor, så den skickar GPS-data via UART.

## Anslut GPS-sensorn

Grove GPS-sensorn kan anslutas till Raspberry Pi.

### Uppgift – anslut GPS-sensorn

Anslut GPS-sensorn.

![En Grove GPS-sensor](../../../../../translated_images/sv/grove-gps-sensor.247943bf69b03f0d.webp)

1. Anslut ena änden av en Grove-kabel till uttaget på GPS-sensorn. Den går bara att sätta i åt ett håll.

1. Stäng av Raspberry Pi och anslut den andra änden av Grove-kabeln till UART-uttaget märkt **UART** på Grove Base Hat som är ansluten till Pi. Uttaget sitter på mittraden, på den sida som är närmast SD-kortplatsen, i motsatt ände från USB-portarna och Ethernet-uttaget.

    ![Grove GPS-sensorn ansluten till UART-uttaget](../../../../../translated_images/sv/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Placera GPS-sensorn så att den anslutna antennen har fri sikt mot himlen – helst intill ett öppet fönster eller utomhus. Det är lättare att få en tydligare signal om inget är i vägen för antennen.

## Programmera GPS-sensorn

Nu kan Raspberry Pi programmeras för att använda den anslutna GPS-sensorn.

### Uppgift – programmera GPS-sensorn

Programmera enheten.

1. Starta Pi och vänta tills den har startat

1. GPS-sensorn har två lysdioder – en blå som blinkar när data överförs och en grön som blinkar varje sekund när data tas emot från satelliter. Kontrollera att den blå lysdioden blinkar när du startar Pi. Efter några minuter börjar den gröna lysdioden blinka. Om den inte gör det kan du behöva flytta antennen.

1. Starta VS Code, antingen direkt på Pi eller genom att ansluta via tillägget Remote SSH.

    > ⚠️ Du kan vid behov läsa [instruktionerna för hur du konfigurerar och startar VS Code i lektion 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. I nyare versioner av Raspberry Pi som stöder Bluetooth uppstår en konflikt mellan serieporten som används av Bluetooth och den som Grove UART-porten använder. Gör så här för att åtgärda problemet:

    1. Redigera `/boot/config.txt` filen från VS Code-terminalen med `nano`, en inbyggd textredigerare för terminalen, med följande kommando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Den här filen kan inte redigeras i VS Code eftersom du måste redigera den med `sudo` behörighet, alltså förhöjd behörighet. VS Code körs inte med den behörigheten.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Du kan klistra in med de vanliga kortkommandona för din enhet (`Ctrl+v` i Windows, Linux eller Raspberry Pi OS `Cmd+v` i macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Den här filen innehåller flera nyckel/värde-par separerade av blanksteg. Ta bort alla nyckel/värde-par för nyckeln `console`. De ser förmodligen ut ungefär så här:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Du kan navigera till de här raderna med piltangenterna och sedan ta bort dem med de vanliga tangenterna `del` eller `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Den nya versionen blir:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Följ stegen ovan för att spara filen och avsluta nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Skapa en ny mapp från terminalen i `pi` användarens hemkatalog som heter `gps-sensor`. Skapa en fil i den här mappen som heter `app.py`.

1. Öppna den här mappen i VS Code

1. GPS-modulen skickar UART-data via en serieport. Installera `pyserial` Pip-paketet för att kommunicera med serieporten från din Python-kod:

    ```sh
    pip3 install pyserial
    ```

1. Lägg till följande kod i din `app.py` fil:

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

    Den här koden importerar modulen `serial` från Pip-paketet. Därefter ansluter den till `pyserial` serieporten – det här är adressen till serieporten som Grove Pi Base Hat använder för sin UART-port. Sedan rensar den eventuella befintliga data från serieanslutningen. `/dev/ttyAMA0` Kör den här koden. Du ser råutdata från GPS-sensorn, ungefär så här:

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kör den här koden. Du ser råutdata från GPS-sensorn, ungefär så här:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Om du får något av följande fel när du stoppar och startar om koden lägger du till ett `try - except` block i din while-loop.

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

> 💁 Du hittar den här koden i mappen [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Programmet för GPS-sensorn fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->