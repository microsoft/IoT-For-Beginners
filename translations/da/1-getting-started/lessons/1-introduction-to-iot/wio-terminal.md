# Wio Terminal

Den [Wio Terminal fra Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) er en Arduino-kompatibel mikrokontroller med indbygget WiFi og nogle sensorer og aktuatorer samt porte til at tilføje flere sensorer og aktuatorer ved hjælp af et hardwareøkosystem kaldet [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![En Wio Terminal fra Seeed Studios](../../../../../translated_images/da/wio-terminal.b8299ee16587db9a.webp)

## Opsætning

For at bruge din Wio Terminal skal du installere noget gratis software på din computer. Du skal også opdatere firmwaren på Wio Terminal, før du kan oprette forbindelse til WiFi.

### Opgave – opsætning

Installer den nødvendige software, og opdater firmwaren.

1. Installer Visual Studio Code (VS Code). Dette er editoren, du skal bruge til at skrive enhedens kode i C/C++. Se [dokumentationen til VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for vejledning i, hvordan du installerer VS Code.

    > 💁 Et andet populært IDE til Arduino-udvikling er [Arduino IDE](https://www.arduino.cc/en/software). Hvis du allerede kender dette værktøj, kan du bruge det i stedet for VS Code og PlatformIO, men lektionerne tager udgangspunkt i, at du bruger VS Code.

1. Installer VS Code-udvidelsen PlatformIO. Det er en udvidelse til VS Code, som understøtter programmering af mikrokontrollere i C/C++. Se [dokumentationen til PlatformIO-udvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) for vejledning i, hvordan du installerer denne udvidelse i VS Code. Denne udvidelse er afhængig af Microsofts C/C++-udvidelse for at kunne arbejde med C- og C++-kode, og C/C++-udvidelsen installeres automatisk, når du installerer PlatformIO.

1. Tilslut din Wio Terminal til computeren. Wio Terminal har en USB-C-port på undersiden, som skal forbindes til en USB-port på computeren. Wio Terminal leveres med et USB-C-til-USB-A-kabel, men hvis din computer kun har USB-C-porte, skal du enten bruge et USB-C-kabel eller en USB-A-til-USB-C-adapter.

1. Følg anvisningerne i [dokumentationen WiFi Overview i Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) for at konfigurere din Wio Terminal og opdatere firmwaren.

## Hej verden

Det er tradition, når man begynder at lære et nyt programmeringssprog eller en ny teknologi, at lave et program med teksten 'Hej verden' – et lille program, der viser noget i stil med teksten `"Hello World"` for at vise, at alle værktøjerne er konfigureret korrekt.

Hej verden-appen til Wio Terminal sikrer, at Visual Studio Code er installeret korrekt med PlatformIO og konfigureret til udvikling af mikrokontrollere.

### Opret et PlatformIO-projekt

Første trin er at oprette et nyt projekt med PlatformIO konfigureret til Wio Terminal.

#### Opgave – opret et PlatformIO-projekt

Opret PlatformIO-projektet.

1. Tilslut Wio Terminal til computeren

1. Start VS Code

1. PlatformIO-ikonet findes i sidemenuen:

    ![Menupunktet PlatformIO](../../../../../translated_images/da/vscode-platformio-menu.297be26b9733e5c4.webp)

    Vælg dette menupunkt, og vælg derefter *PIO Home -> Åbn*

    ![Valgmuligheden Åbn i PlatformIO](../../../../../translated_images/da/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Vælg på velkomstskærmen knappen **+ Nyt projekt** knap

    ![Knappen Nyt projekt](../../../../../translated_images/da/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurer projektet i *Projektguiden*:

    1. Navngiv projektet `nightlight`

    1. I rullemenuen *Kort* skal du skrive `WIO` for at filtrere kortene og vælge *Seeeduino Wio Terminal*

    1. Lad *Framework* være *Arduino*

    1. Lad afkrydsningsfeltet *Brug standardplacering* være markeret, eller fjern markeringen, og vælg en placering til projektet

    1. Vælg knappen **Afslut** knap

    ![Den færdigudfyldte projektguide](../../../../../translated_images/da/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO downloader de komponenter, der skal bruges til at kompilere kode til Wio Terminal, og opretter dit projekt. Det kan tage et par minutter.

### Undersøg PlatformIO-projektet

Stifinderen i VS Code viser en række filer og mapper, der er oprettet af PlatformIO-guiden.

#### Mapper

* `.pio` – denne mappe indeholder midlertidige data, som PlatformIO skal bruge, f.eks. biblioteker eller kompileret kode. Den oprettes automatisk igen, hvis den slettes, og du behøver ikke føje den til versionsstyring af kildekoden, hvis du deler dit projekt på websteder som GitHub.
* `.vscode` – denne mappe indeholder den konfiguration, der bruges af PlatformIO og VS Code. Den oprettes automatisk igen, hvis den slettes, og du behøver ikke føje den til versionsstyring af kildekoden, hvis du deler dit projekt på websteder som GitHub.
* `include` – denne mappe er til eksterne headerfiler, som er nødvendige, når du tilføjer flere biblioteker til din kode. Du kommer ikke til at bruge denne mappe i nogen af disse lektioner.
* `lib` – denne mappe er til eksterne biblioteker, som du vil kalde fra din kode. Du kommer ikke til at bruge denne mappe i nogen af disse lektioner.
* `src` – denne mappe indeholder programmets primære kildekode. I starten indeholder den én enkelt fil – `main.cpp`.
* `test` – denne mappe er stedet, hvor du kan lægge eventuelle enhedstests til din kode

#### Filer

* `main.cpp` – denne fil i mappen `src` indeholder programmets indgangspunkt. Åbn denne fil, så finder du følgende kode:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Når enheden starter, kører Arduino-frameworket funktionen `setup` én gang og kører derefter funktionen `loop` gentagne gange, indtil enheden slukkes.

* `.gitignore` – denne fil angiver, hvilke filer og mapper der skal ignoreres, når du føjer din kode til Gits versionsstyring af kildekoden, f.eks. når du uploader til et repository på GitHub.

* `platformio.ini` – denne fil indeholder konfigurationen af din enhed og app. Åbn denne fil, så finder du følgende kode:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Afsnittet `[env:seeed_wio_terminal]` indeholder konfiguration af Wio Terminal. Du kan have flere `env` afsnit, så din kode kan kompileres til flere kort.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` definerer den hardware, som Wio Terminal bruger (en mikrokontroller baseret på ATSAMD51)
  * `board = seeed_wio_terminal` definerer typen af mikrokontrollerkort (Wio Terminal)
  * `framework = arduino` angiver, at dette projekt bruger Arduino-frameworket.

### Skriv Hej verden-appen

Nu er du klar til at skrive Hej verden-appen.

#### Opgave – skriv Hej verden-appen

Skriv Hej verden-appen.

1. Åbn filen `main.cpp` i VS Code

1. Ændr koden, så den svarer til følgende:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Funktionen `setup` initialiserer en forbindelse til den serielle port – i dette tilfælde USB-porten, der bruges til at forbinde Wio Terminal med computeren. Parameteren `9600` er [baudraten](https://wikipedia.org/wiki/Symbol_rate) (også kaldet symbolrate), eller hastigheden, hvormed data sendes via den serielle port i bit pr. sekund. Denne indstilling betyder, at der sendes 9.600 bit (0'er og 1-taller) data hvert sekund. Derefter venter den på, at den serielle port er klar.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Sæt Wio Terminal i uploadtilstand. Det skal du gøre, hver gang du uploader ny kode til enheden:

    1. Træk hurtigt ned i afbryderen to gange – den springer tilbage til tændt position hver gang.

    1. Kontrollér den blå status-LED til højre for USB-porten. Den skal pulsere.
    
    [![En video, der viser, hvordan du sætter Wio Terminal i uploadtilstand](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klik på billedet ovenfor for at se en video, der viser, hvordan du gør det.

1. Byg koden, og upload den til Wio Terminal

    1. Åbn kommandopaletten i VS Code

    1. Skriv `PlatformIO Upload` for at søge efter uploadmuligheden, og vælg *PlatformIO: Upload*

        ![PlatformIO-uploadmuligheden i kommandopaletten](../../../../../translated_images/da/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO bygger automatisk koden, hvis det er nødvendigt, før den uploades.

    1. Koden kompileres og uploades til Wio Terminal

        > 💁 Hvis du bruger macOS, vises en meddelelse om *DISK IKKE SKUBBET KORREKT UD* . Det skyldes, at Wio Terminal tilsluttes som et drev under flashingprocessen og afbrydes, når den kompilerede kode skrives til enheden. Du kan ignorere denne meddelelse.

    ⚠️ Hvis du får fejl om, at uploadporten ikke er tilgængelig, skal du først kontrollere, at Wio Terminal er tilsluttet computeren, tændt på kontakten til venstre for skærmen og sat i uploadtilstand. Det grønne lys i bunden skal være tændt, og det blå lys skal pulsere. Hvis du stadig får fejlen, skal du trække tænd/sluk-kontakten/ned to gange hurtigt efter hinanden igen for at tvinge Wio Terminal i uploadtilstand og prøve at uploade igen.

PlatformIO har en seriel skærm, der kan overvåge data, som sendes via USB-kablet fra Wio Terminal. Dermed kan du overvåge de data, der sendes af kommandoen `Serial.println("Hello World");` .

1. Åbn kommandopaletten i VS Code

1. Skriv `PlatformIO Serial` for at søge efter den serielle skærm, og vælg *PlatformIO: Serial Monitor*

    ![PlatformIO Serial Monitor-muligheden i kommandopaletten](../../../../../translated_images/da/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    En ny terminal åbnes, og data, der sendes via den serielle port, vises løbende i denne terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` udskriver til den serielle skærm hvert 5. sekund.

> 💁 Du finder denne kode i mappen [kode/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Dit 'Hej verden'-program virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->