# Mål jordfuktighet – Raspberry Pi

I denne delen av leksjonen legger du til en kapasitiv jordfuktighetssensor på Raspberry Pi-en din og leser av verdier fra den.

## Maskinvare

Raspberry Pi-en trenger en kapasitiv jordfuktighetssensor.

Sensoren du skal bruke, er en [kapasitiv jordfuktighetssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), som måler jordfuktighet ved å registrere jordas kapasitans, en egenskap som endres når jordfuktigheten endres. Når jordfuktigheten øker, synker spenningen.

Dette er en analog sensor, så den bruker en analog pinne og den 10-biters ADC-en i Grove Base Hat på Pi-en til å konvertere spenningen til et digitalt signal fra 1 til 1 023. Dette sendes deretter via I<sup>2</sup>C gjennom GPIO-pinnene på Pi-en.

### Koble til jordfuktighetssensoren

Grove-jordfuktighetssensoren kan kobles til Raspberry Pi.

#### Oppgave – koble til jordfuktighetssensoren

Koble til jordfuktighetssensoren.

![En Grove-jordfuktighetssensor](../../../../../translated_images/no/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på jordfuktighetssensoren. Den kan bare settes inn én vei.

1. Når Raspberry Pi-en er slått av, kobler du den andre enden av Grove-kabelen til den analoge kontakten merket **A0** på Grove Base Hat-en som er festet til Pi-en. Denne kontakten er den nest ytterste til høyre, på raden med kontakter ved siden av GPIO-pinnene.

![Grove-jordfuktighetssensoren koblet til A0-kontakten](../../../../../translated_images/no/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Stikk jordfuktighetssensoren ned i jorda. Den har en «maksimal innsettingslinje» – en hvit linje på tvers av sensoren. Stikk sensoren ned til, men ikke forbi, denne linjen.

![Grove-jordfuktighetssensoren i jorda](../../../../../translated_images/no/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmer jordfuktighetssensoren

Nå kan Raspberry Pi programmeres til å bruke den tilkoblede jordfuktighetssensoren.

### Oppgave – programmer jordfuktighetssensoren

Programmer enheten.

1. Slå på Pi-en og vent til den starter opp

1. Start VS Code, enten direkte på Pi-en eller ved å koble til via utvidelsen Remote SSH.

    > ⚠️ Du kan se på [instruksjonene for å sette opp og starte VS Code i nattlys – leksjon 1 hvis du trenger det](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Opprett en ny mappe fra terminalen i `pi` brukerens hjemmekatalog, og gi den navnet `soil-moisture-sensor`. Opprett en fil i denne mappen med navnet `app.py`.

1. Åpne denne mappen i VS Code

1. Legg til følgende kode i `app.py` filen for å importere noen nødvendige biblioteker:

    ```python
    import time
    from grove.adc import ADC
    ```

    Instruksjonen `import time` importerer `time` modulen som skal brukes senere i denne oppgaven.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Legg til følgende kode nedenfor for å opprette en instans av `ADC` klassen:

    ```python
    adc = ADC()
    ```

1. Legg til en uendelig løkke som leser fra denne ADC-en på A0-pinnen og skriver resultatet til konsollen. Løkken kan deretter vente i 10 sekunder mellom hver avlesning.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Kjør Python-appen. Jordfuktighetsmålingene vises i konsollen. Tilsett litt vann i jorda, eller ta sensoren ut av jorda, og se hvordan verdien endres.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    I eksempelutdataene ovenfor kan du se at spenningen synker når det tilsettes vann.

> 💁 Du finner denne koden i [kode/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) mappen.

😀 Programmet for jordfuktighetssensoren fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->