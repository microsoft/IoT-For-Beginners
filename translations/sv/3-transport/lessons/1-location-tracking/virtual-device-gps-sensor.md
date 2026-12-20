# Läsa GPS-data – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en GPS-sensor till din virtuella IoT-enhet och läser av värden från den.

## Virtuell maskinvara

Den virtuella IoT-enheten använder en simulerad GPS-sensor som är tillgänglig via UART genom en seriell port.

En fysisk GPS-sensor har en antenn som tar emot radiovågor från GPS-satelliter och omvandlar GPS-signalerna till GPS-data. Den virtuella versionen simulerar detta genom att du kan ange en latitud och longitud, skicka råa NMEA-meningar eller överföra en GPX-fil med flera platser som kan returneras i tur och ordning.

> 🎓 NMEA-meningar behandlas senare i den här lektionen

### Lägga till sensorn i CounterFit

Om du vill använda en virtuell GPS-sensor måste du lägga till en i CounterFit-appen

#### Uppgift – lägg till sensorn i CounterFit

Lägg till GPS-sensorn i CounterFit-appen.

1. Skapa en ny Python-app på datorn i en mapp som heter `gps-sensor` med en enda fil som heter `app.py` och en virtuell Python-miljö, och lägg till CounterFit-paketen från pip.

    > ⚠️ Du kan läsa [anvisningarna för att skapa och konfigurera ett CounterFit Python-projekt i lektion 1 om det behövs](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installera ytterligare ett Pip-paket för att lägga till en CounterFit-shim som kan kommunicera med UART-baserade sensorer via en seriell anslutning. Se till att du installerar paketet från en terminal där den virtuella miljön är aktiverad.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Se till att CounterFit-webbappen körs

1. Skapa en GPS-sensor:

    1. I *Skapa sensor* rutan i panelen *Sensorer* öppnar du listrutan *Sensortyp* och väljer *UART GPS*.

    1. Låt *Port* vara inställd på */dev/ttyAMA0*

    1. Välj knappen **Lägg till** för att skapa GPS-sensorn på porten `/dev/ttyAMA0`

    ![GPS-sensorns inställningar](../../../../../translated_images/sv/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS-sensorn skapas och visas i sensorlistan.

    ![Den skapade GPS-sensorn](../../../../../translated_images/sv/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programmera GPS-sensorn

Den virtuella IoT-enheten kan nu programmeras att använda den virtuella GPS-sensorn.

### Uppgift – programmera GPS-sensorn

Programmera GPS-sensorappen.

1. Se till att `gps-sensor` appen är öppen i VS Code

1. Öppna filen `app.py` fil

1. Lägg till följande kod överst i `app.py` för att ansluta appen till CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lägg till följande kod nedanför för att importera några bibliotek som behövs, däribland biblioteket för CounterFits seriella port:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Den här koden importerar modulen `serial` från paketet `counterfit_shims_serial` Pip. Därefter ansluter den till den seriella porten `/dev/ttyAMA0` – det här är adressen till den seriella port som den virtuella GPS-sensorn använder för sin UART-port.

1. Lägg till följande kod nedanför för att läsa från den seriella porten och skriva ut värdena i konsolen:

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

    En funktion som heter `print_gps_data` definieras. Den skriver ut raden som skickas till den i konsolen.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kör den här koden i en annan terminal än den där CounterFit-appen körs, så att CounterFit-appen fortsätter att vara igång.

1. Ändra GPS-sensorns värde i CounterFit-appen. Du kan göra det på något av följande sätt:

    * Ställ in **Källa** på `Lat/Lon`och ange en specifik latitud, longitud och ett antal satelliter som används för att få en GPS-position. Värdet skickas bara en gång, så markera rutan **Upprepa** om du vill att data ska upprepas varje sekund.

      ![GPS-sensorn med latitud och longitud valda](../../../../../translated_images/sv/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Ställ in **Källa** på `NMEA` och lägg till några NMEA-meningar i textrutan. Alla dessa värden skickas, med en sekunds fördröjning före varje ny GGA- (positionsbestämnings-) mening som kan läsas.

      ![GPS-sensorn med angivna NMEA-meningar](../../../../../translated_images/sv/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Du kan använda ett verktyg som [nmeagen.org](https://www.nmeagen.org) för att generera dessa meningar genom att rita på en karta. Värdena skickas bara en gång, så markera rutan **Upprepa** om du vill att data ska upprepas en sekund efter att allt har skickats.

    * Ställ in **Källa** på GPX-fil och överför en GPX-fil med spårplatser. Du kan ladda ned GPX-filer från många populära kart- och vandringssajter, till exempel [AllTrails](https://www.alltrails.com/). Dessa filer innehåller flera GPS-platser längs en led, och GPS-sensorn returnerar en ny plats varje sekund.

      ![GPS-sensorn med en angiven GPX-fil](../../../../../translated_images/sv/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Värdena skickas bara en gång, så markera rutan **Upprepa** om du vill att data ska upprepas en sekund efter att allt har skickats.

    När du har konfigurerat GPS-inställningarna väljer du knappen **Ange** för att spara dessa värden i sensorn.

1. Du ser GPS-sensorns rådatautmatning, ungefär så här:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Du hittar den här koden i mappen [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Programmet för GPS-sensorn fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->