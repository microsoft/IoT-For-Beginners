# Læs GPS-data – virtuel IoT-hardware

I denne del af lektionen føjer du en GPS-sensor til din virtuelle IoT-enhed og læser værdier fra den.

## Virtuel hardware

Den virtuelle IoT-enhed bruger en simuleret GPS-sensor, som er tilgængelig via UART gennem en serielport.

En fysisk GPS-sensor har en antenne, der opfanger radiobølger fra GPS-satellitter og omdanner GPS-signalerne til GPS-data. Den virtuelle udgave simulerer dette ved at lade dig angive en breddegrad og længdegrad, sende rå NMEA-sætninger eller overføre en GPX-fil med flere positioner, som kan returneres én ad gangen.

> 🎓 NMEA-sætninger gennemgås senere i denne lektion

### Føj sensoren til CounterFit

Hvis du vil bruge en virtuel GPS-sensor, skal du føje en til CounterFit-appen

#### Opgave – føj sensoren til CounterFit

Føj GPS-sensoren til CounterFit-appen.

1. Opret en ny Python-app på din computer i en mappe med navnet `gps-sensor` med en enkelt fil med navnet `app.py` og et virtuelt Python-miljø, og tilføj CounterFit-pip-pakkerne.

    > ⚠️ Du kan se [vejledningen til oprettelse og opsætning af et CounterFit Python-projekt i lektion 1, hvis det er nødvendigt](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installer en ekstra Pip-pakke for at installere en CounterFit-shim, der kan kommunikere med UART-baserede sensorer via en seriel forbindelse. Sørg for, at du installerer den fra en terminal, hvor det virtuelle miljø er aktiveret.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Sørg for, at CounterFit-webappen kører

1. Opret en GPS-sensor:

    1. I feltet *Opret sensor* i ruden *Sensorer* skal du åbne rullemenuen for feltet *Sensortype* og vælge *UART GPS*.

    1. Lad *Port* stå på */dev/ttyAMA0*

    1. Vælg knappen **Tilføj** for at oprette GPS-sensoren på port `/dev/ttyAMA0`

    ![GPS-sensorens indstillinger](../../../../../translated_images/da/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS-sensoren oprettes og vises på sensorlisten.

    ![Den oprettede GPS-sensor](../../../../../translated_images/da/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programmer GPS-sensoren

Den virtuelle IoT-enhed kan nu programmeres til at bruge den virtuelle GPS-sensor.

### Opgave – programmer GPS-sensoren

Programmer GPS-sensorappen.

1. Sørg for, at `gps-sensor` appen er åben i VS Code

1. Åbn filen `app.py` fil

1. Føj følgende kode til øverst i `app.py` for at forbinde appen med CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Føj følgende kode til nedenunder for at importere nogle nødvendige biblioteker, herunder biblioteket til CounterFit-serielporten:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Denne kode importerer `serial` modulet fra `counterfit_shims_serial` Pip-pakken. Derefter opretter den forbindelse til `/dev/ttyAMA0` serielporten – dette er adressen på den serielle port, som den virtuelle GPS-sensor bruger til sin UART-port.

1. Føj følgende kode til nedenunder for at læse fra serielporten og udskrive værdierne i konsollen:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    En funktion ved navn `print_gps_data` defineres, som udskriver den linje, der sendes til den, i konsollen.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kør denne kode, og sørg for at bruge en anden terminal end den, hvor CounterFit-appen kører, så CounterFit-appen fortsat kører.

1. Ændr GPS-sensorens værdi i CounterFit-appen. Det kan du gøre på en af følgende måder:

    * Indstil **Kilde** til `Lat/Lon`, og angiv en bestemt breddegrad, længdegrad og et antal satellitter, der bruges til at få GPS-positionen. Denne værdi sendes kun én gang, så markér feltet **Gentag** for at få dataene gentaget hvert sekund.

      ![GPS-sensoren med valgt bredde- og længdegrad](../../../../../translated_images/da/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Indstil **Kilde** til `NMEA` og føj nogle NMEA-sætninger til tekstfeltet. Alle disse værdier sendes med en forsinkelse på 1 sekund, før hver ny GGA ((positionsfix)) sætning kan læses.

      ![GPS-sensoren med angivne NMEA-sætninger](../../../../../translated_images/da/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Du kan bruge et værktøj som [nmeagen.org](https://www.nmeagen.org) til at generere disse sætninger ved at tegne på et kort. Disse værdier sendes kun én gang, så markér feltet **Gentag** for at få dataene gentaget ét sekund efter, at de alle er sendt.

    * Indstil **Kilde** til GPX-fil, og overfør en GPX-fil med sporpositioner. Du kan hente GPX-filer fra en række populære kort- og vandresider, f.eks. [AllTrails](https://www.alltrails.com/). Disse filer indeholder flere GPS-positioner som et spor, og GPS-sensoren returnerer hver ny position med 1 sekunds mellemrum.

      ![GPS-sensoren med angivet GPX-fil](../../../../../translated_images/da/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Disse værdier sendes kun én gang, så markér feltet **Gentag** for at få dataene gentaget ét sekund efter, at de alle er sendt.

    Når du har konfigureret GPS-indstillingerne, skal du vælge knappen **Indstil** for at gemme disse værdier i sensoren.

1. Du vil se rådataene fra GPS-sensoren, omtrent som følger:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Du kan finde denne kode i mappen [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Dit GPS-sensorprogram fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->