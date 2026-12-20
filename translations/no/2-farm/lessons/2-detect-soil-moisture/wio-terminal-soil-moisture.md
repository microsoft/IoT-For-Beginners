# Mål jordfuktighet – Wio Terminal

I denne delen av leksjonen legger du til en kapasitiv jordfuktighetssensor på Wio Terminal og leser av verdier fra den.

## Maskinvare

Wio Terminal trenger en kapasitiv jordfuktighetssensor.

Sensoren du skal bruke, er en [Kapasitiv jordfuktighetssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), som måler jordfuktigheten ved å registrere jordas kapasitans, en egenskap som endres når jordfuktigheten endres. Når jordfuktigheten øker, synker spenningen.

Dette er en analog sensor, så den kobles til analoge pinner på Wio Terminal. En innebygd ADC brukes til å lage en verdi fra 0 til 1023.

### Koble til jordfuktighetssensoren

Grove-jordfuktighetssensoren kan kobles til Wio Terminals konfigurerbare analoge/digitale port.

#### Oppgave – koble til jordfuktighetssensoren

Koble til jordfuktighetssensoren.

![En Grove-jordfuktighetssensor](../../../../../translated_images/no/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på jordfuktighetssensoren. Den kan bare settes inn én vei.

1. Koble Wio Terminal fra datamaskinen eller en annen strømkilde, og koble den andre enden av Grove-kabelen til Grove-kontakten på høyre side av Wio Terminal når du ser på skjermen. Dette er kontakten som er lengst fra av/på-knappen.

![Grove-jordfuktighetssensoren koblet til kontakten på høyre side](../../../../../translated_images/no/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Sett jordfuktighetssensoren ned i jorda. Den har en «maksimal innsettingsdybde»-linje – en hvit linje på tvers av sensoren. Sett sensoren ned til denne linjen, men ikke forbi den.

![Grove-jordfuktighetssensoren i jorda](../../../../../translated_images/no/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nå kan du koble Wio Terminal til datamaskinen.

## Programmer jordfuktighetssensoren

Nå kan Wio Terminal programmeres til å bruke den tilkoblede jordfuktighetssensoren.

### Oppgave – programmer jordfuktighetssensoren

Programmer enheten.

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall dette prosjektet `soil-moisture-sensor`. Legg til kode i `setup` -funksjonen for å konfigurere serieporten.

    > ⚠️ Du kan ved behov se [instruksjonene for å opprette et PlatformIO-prosjekt i prosjekt 1, leksjon 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Det finnes ikke noe bibliotek for denne sensoren. I stedet kan du lese fra den analoge pinnen ved hjelp av den innebygde Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) -funksjonen. Begynn med å konfigurere den analoge pinnen som inngang, slik at verdier kan leses fra den, ved å legge til følgende i `setup` -funksjonen.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Dette angir `A0` pinnen, den kombinerte analoge/digitale pinnen som en inngangspinne som spenningen kan leses fra.

1. Legg til følgende i `loop` -funksjonen for å lese spenningen fra denne pinnen:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Legg til følgende kode nedenfor denne koden for å skrive ut verdien til serieporten:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Legg til slutt inn en forsinkelse på 10 sekunder:

    ```cpp
    delay(10000);
    ```

1. Bygg og last opp koden til Wio Terminal.

    > ⚠️ Du kan ved behov se [instruksjonene for å opprette et PlatformIO-prosjekt i prosjekt 1, leksjon 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Når koden er lastet opp, kan du overvåke jordfuktigheten med seriemonitoren. Tilsett litt vann i jorda, eller ta sensoren ut av jorda, og se hvordan verdien endres.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    I eksempelutdataene ovenfor kan du se at spenningen synker når det tilsettes vann.

> 💁 Du finner denne koden i [kode/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) -mappen.

😀 Programmet for jordfuktighetssensoren fungerer som det skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->