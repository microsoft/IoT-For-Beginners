# Les GPS-data – virtuell IoT-maskinvare

I denne delen av leksjonen legger du til en GPS-sensor på den virtuelle IoT-enheten din og leser verdier fra den.

## Virtuell maskinvare

Den virtuelle IoT-enheten bruker en simulert GPS-sensor som er tilgjengelig via UART gjennom en seriellport.

En fysisk GPS-sensor har en antenne som fanger opp radiobølger fra GPS-satellitter og konverterer GPS-signalene til GPS-data. Den virtuelle versjonen simulerer dette ved å la deg angi en breddegrad og lengdegrad, sende rå NMEA-setninger eller laste opp en GPX-fil med flere posisjoner som kan returneres etter tur.

> 🎓 NMEA-setninger blir gjennomgått senere i denne leksjonen

### Legg til sensoren i CounterFit

For å bruke en virtuell GPS-sensor må du legge til en i CounterFit-appen

#### Oppgave – legg til sensoren i CounterFit

Legg til GPS-sensoren i CounterFit-appen.

1. Opprett en ny Python-app på datamaskinen din i en mappe som heter `gps-sensor` med én fil som heter `app.py` og et virtuelt Python-miljø, og legg til CounterFit-pip-pakkene.

    > ⚠️ Du kan se på [instruksjonene for å opprette og konfigurere et CounterFit Python-prosjekt i leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installer en ekstra Pip-pakke for å installere en CounterFit-shim som kan kommunisere med UART-baserte sensorer via en seriell tilkobling. Pass på at du installerer denne fra en terminal der det virtuelle miljøet er aktivert.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Sørg for at CounterFit-nettappen kjører

1. Opprett en GPS-sensor:

    1. I *Opprett sensor* -feltet i *Sensorer* -ruten trekker du ned *Sensortype* -feltet og velger *UART GPS*.

    1. La *Port* stå på */dev/ttyAMA0*

    1. Velg **Legg til** -knappen for å opprette GPS-sensoren på port `/dev/ttyAMA0`

    ![GPS-sensorinnstillingene](../../../../../translated_images/no/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS-sensoren blir opprettet og vises i sensorlisten.

    ![GPS-sensoren er opprettet](../../../../../translated_images/no/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programmer GPS-sensoren

Den virtuelle IoT-enheten kan nå programmeres til å bruke den virtuelle GPS-sensoren.

### Oppgave – programmer GPS-sensoren

Programmer GPS-sensorappen.

1. Sørg for at `gps-sensor` -appen er åpen i VS Code

1. Åpne `app.py` -filen

1. Legg til følgende kode øverst i `app.py` for å koble appen til CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Legg til følgende kode nedenfor for å importere noen nødvendige biblioteker, inkludert biblioteket for CounterFit-serieporten:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Denne koden importerer `serial` -modulen fra `counterfit_shims_serial` -Pip-pakken. Deretter kobler den til `/dev/ttyAMA0` serieporten – dette er adressen til serieporten som den virtuelle GPS-sensoren bruker for UART-porten sin.

1. Legg til følgende kode nedenfor for å lese fra serieporten og skrive ut verdiene i konsollen:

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

    En funksjon som heter `print_gps_data` defineres for å skrive ut linjen som sendes til den, i konsollen.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Kjør denne koden. Pass på at du bruker en annen terminal enn den CounterFit-appen kjører i, slik at CounterFit-appen fortsetter å kjøre.

1. Endre verdien til GPS-sensoren i CounterFit-appen. Du kan gjøre dette på én av følgende måter:

    * Sett **Kilde** til `Lat/Lon`, og angi en bestemt breddegrad, lengdegrad og antall satellitter som brukes til å få GPS-posisjonen. Denne verdien sendes bare én gang, så merk av i **Gjenta** -boksen for å sende dataene på nytt hvert sekund.

      ![GPS-sensoren med breddegrad og lengdegrad valgt](../../../../../translated_images/no/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Sett **Kilde** til `NMEA` og legg til noen NMEA-setninger i tekstfeltet. Alle disse verdiene sendes, med ett sekunds forsinkelse før hver nye GGA (posisjonsbestemmelses) setning kan leses.

      ![GPS-sensoren med NMEA-setninger angitt](../../../../../translated_images/no/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Du kan bruke et verktøy som [nmeagen.org](https://www.nmeagen.org) til å generere disse setningene ved å tegne på et kart. Disse verdiene sendes bare én gang, så merk av i **Gjenta** -boksen for å sende dataene på nytt ett sekund etter at alle er sendt.

    * Sett **Kilde** til GPX-fil, og last opp en GPX-fil med sporposisjoner. Du kan laste ned GPX-filer fra en rekke populære kart- og turnettsteder, for eksempel [AllTrails](https://www.alltrails.com/). Disse filene inneholder flere GPS-posisjoner langs en rute, og GPS-sensoren returnerer hver nye posisjon med ett sekunds mellomrom.

      ![GPS-sensoren med en GPX-fil angitt](../../../../../translated_images/no/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Disse verdiene sendes bare én gang, så merk av i **Gjenta** -boksen for å sende dataene på nytt ett sekund etter at alle er sendt.

    Når du har konfigurert GPS-innstillingene, velger du **Angi** -knappen for å lagre disse verdiene på sensoren.

1. Du vil se rådataene fra GPS-sensoren, omtrent slik:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Du finner denne koden i mappen [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 GPS-sensorprogrammet fungerer som det skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->