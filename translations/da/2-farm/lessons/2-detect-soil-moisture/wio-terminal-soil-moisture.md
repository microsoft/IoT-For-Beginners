# Måling af jordfugtighed – Wio Terminal

I denne del af lektionen tilføjer du en kapacitiv jordfugtighedssensor til din Wio Terminal og aflæser værdier fra den.

## Hardware

Wio Terminal kræver en kapacitiv jordfugtighedssensor.

Sensoren, du skal bruge, er en [Kapacitiv jordfugtighedssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), der måler jordens fugtighed ved at registrere jordens kapacitans, en egenskab, der ændrer sig, når jordens fugtighed ændres. Når jordens fugtighed stiger, falder spændingen.

Dette er en analog sensor, så den tilsluttes analoge ben på Wio Terminal og bruger en indbygget ADC til at skabe en værdi fra 0-1.023.

### Tilslut jordfugtighedssensoren

Grove-jordfugtighedssensoren kan tilsluttes Wio Terminals konfigurerbare analoge/digitalport.

#### Opgave – tilslut jordfugtighedssensoren

Tilslut jordfugtighedssensoren.

![En Grove-jordfugtighedssensor](../../../../../translated_images/da/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på jordfugtighedssensoren. Det kan kun sættes i på én måde.

1. Når Wio Terminal ikke er tilsluttet din computer eller en anden strømkilde, skal du tilslutte den anden ende af Grove-kablet til Grove-stikket på højre side af Wio Terminal, når du ser på skærmen. Det er stikket længst væk fra tænd/sluk-knappen.

![Grove-jordfugtighedssensoren tilsluttet stikket på højre side](../../../../../translated_images/da/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Sæt jordfugtighedssensoren ned i jorden. Den har en "maksimal indsætningslinje" – en hvid linje på tværs af sensoren. Sæt sensoren i op til, men ikke forbi, denne linje.

![Grove-jordfugtighedssensoren i jorden](../../../../../translated_images/da/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Nu kan du tilslutte Wio Terminal til din computer.

## Programmer jordfugtighedssensoren

Wio Terminal kan nu programmeres til at bruge den tilsluttede jordfugtighedssensor.

### Opgave – programmer jordfugtighedssensoren

Programmer enheden.

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `soil-moisture-sensor`. Tilføj kode i `setup` funktionen for at konfigurere den serielle port.

    > ⚠️ Du kan se [vejledningen til oprettelse af et PlatformIO-projekt i projekt 1, lektion 1, hvis du har brug for det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Der findes ikke et bibliotek til denne sensor; i stedet kan du aflæse den analoge pin ved hjælp af den indbyggede Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) funktion. Start med at konfigurere den analoge pin som input, så værdier kan aflæses fra den, ved at tilføje følgende til `setup` funktionen.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Dette indstiller `A0` pinnen, den kombinerede analoge/digitalpin, som en inputpin, hvor spændingen kan aflæses.

1. Tilføj følgende til `loop` funktionen for at aflæse spændingen fra denne pin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Under denne kode skal du tilføje følgende kode for at udskrive værdien til den serielle port:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Tilføj til sidst en forsinkelse på 10 sekunder:

    ```cpp
    delay(10000);
    ```

1. Byg og upload koden til Wio Terminal.

    > ⚠️ Du kan se [vejledningen til oprettelse af et PlatformIO-projekt i projekt 1, lektion 1, hvis du har brug for det](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Når koden er uploadet, kan du overvåge jordfugtigheden ved hjælp af den serielle monitor. Tilsæt lidt vand til jorden, eller tag sensoren op af jorden, og se værdien ændre sig.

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

    I outputeksemplet ovenfor kan du se, at spændingen falder, når der tilsættes vand.

> 💁 Du kan finde denne kode i mappen [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) mappen.

😀 Dit program til jordfugtighedssensoren fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->