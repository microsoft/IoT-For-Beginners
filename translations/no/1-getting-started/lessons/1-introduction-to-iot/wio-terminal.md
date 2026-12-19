# Wio Terminal

En [Wio Terminal fra Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) er en Arduino-kompatibel mikrokontroller med WiFi og noen innebygde sensorer og aktuatorer, samt porter for å legge til flere sensorer og aktuatorer, ved hjelp av et maskinvareøkosystem kalt [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![En Wio Terminal fra Seeed Studios](../../../../../translated_images/no/wio-terminal.b8299ee16587db9a.webp)

## Oppsett

For å bruke Wio Terminal må du installere noe gratis programvare på datamaskinen. Du må også oppdatere fastvaren på Wio Terminal før du kan koble den til WiFi.

### Oppgave – oppsett

Installer den nødvendige programvaren og oppdater fastvaren.

1. Installer Visual Studio Code (VS Code). Dette er redigeringsprogrammet du skal bruke til å skrive enhetskoden din i C/C++. Se [VS Code-dokumentasjonen](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruksjoner om hvordan du installerer VS Code.

    > 💁 Et annet populært IDE for Arduino-utvikling er [Arduino IDE](https://www.arduino.cc/en/software). Hvis du allerede kjenner dette verktøyet, kan du bruke det i stedet for VS Code og PlatformIO, men leksjonene gir instruksjoner basert på bruk av VS Code.

1. Installer VS Code-utvidelsen PlatformIO. Dette er en utvidelse for VS Code som støtter programmering av mikrokontrollere i C/C++. Se [dokumentasjonen for PlatformIO-utvidelsen](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) for instruksjoner om hvordan du installerer denne utvidelsen i VS Code. Denne utvidelsen er avhengig av Microsofts C/C++-utvidelse for å fungere med C- og C++-kode, og C/C++-utvidelsen installeres automatisk når du installerer PlatformIO.

1. Koble Wio Terminal til datamaskinen. Wio Terminal har en USB-C-port på undersiden, som må kobles til en USB-port på datamaskinen. Wio Terminal leveres med en USB-C-til-USB-A-kabel, men hvis datamaskinen bare har USB-C-porter, trenger du enten en USB-C-kabel eller en USB-A-til-USB-C-adapter.

1. Følg instruksjonene i [dokumentasjonen for WiFi-oversikten i Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) for å sette opp Wio Terminal og oppdatere fastvaren.

## Hello world

Når man begynner med et nytt programmeringsspråk eller en ny teknologi, er det tradisjon for å lage et «Hello World»-program – et lite program som skriver ut noe som `"Hello World"` for å vise at alle verktøyene er riktig konfigurert.

Hello World-appen for Wio Terminal sørger for at Visual Studio Code er riktig installert med PlatformIO og konfigurert for mikrokontrollerutvikling.

### Opprett et PlatformIO-prosjekt

Det første trinnet er å opprette et nytt prosjekt med PlatformIO konfigurert for Wio Terminal.

#### Oppgave – opprett et PlatformIO-prosjekt

Opprett PlatformIO-prosjektet.

1. Koble Wio Terminal til datamaskinen

1. Start VS Code

1. PlatformIO-ikonet vises på sidemenylinjen:

    ![Menyvalget PlatformIO](../../../../../translated_images/no/vscode-platformio-menu.297be26b9733e5c4.webp)

    Velg dette menyelementet, og velg deretter *PIO Home –> Åpne*

    ![Valget Åpne i PlatformIO](../../../../../translated_images/no/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Velg **+ Nytt prosjekt** -knappen

    ![Knappen for nytt prosjekt](../../../../../translated_images/no/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurer prosjektet i *prosjektveiviseren*:

    1. Gi prosjektet et navn `nightlight`

    1. Fra *Tavle* rullegardinmenyen skriver du inn `WIO` for å filtrere tavlene, og velger *Seeeduino Wio Terminal*

    1. La *rammeverket* være *Arduino*

    1. La enten avmerkingsboksen *Bruk standardplassering* være merket av, eller fjern avmerkingen og velg en plassering for prosjektet

    1. Velg **Fullfør** -knappen

    ![Den ferdig utfylte prosjektveiviseren](../../../../../translated_images/no/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO laster ned komponentene som trengs for å kompilere kode for Wio Terminal, og oppretter prosjektet. Dette kan ta noen minutter.

### Undersøk PlatformIO-prosjektet

Utforskeren i VS Code viser en rekke filer og mapper som ble opprettet av PlatformIO-veiviseren.

#### Mapper

* `.pio` – denne mappen inneholder midlertidige data som PlatformIO trenger, for eksempel biblioteker eller kompilert kode. Den opprettes automatisk på nytt hvis den slettes, og du trenger ikke å legge den til i kildekodeversjonskontrollen hvis du deler prosjektet på nettsteder som GitHub.
* `.vscode` – denne mappen inneholder konfigurasjonen som brukes av PlatformIO og VS Code. Den opprettes automatisk på nytt hvis den slettes, og du trenger ikke å legge den til i kildekodeversjonskontrollen hvis du deler prosjektet på nettsteder som GitHub.
* `include` – denne mappen brukes til eksterne headerfiler som trengs når du legger til flere biblioteker i koden. Du kommer ikke til å bruke denne mappen i noen av disse leksjonene.
* `lib` – denne mappen brukes til eksterne biblioteker du vil kalle fra koden din. Du kommer ikke til å bruke denne mappen i noen av disse leksjonene.
* `src` – denne mappen inneholder hovedkildekoden for appen din. Til å begynne med inneholder den én enkelt fil – `main.cpp`.
* `test` – denne mappen er stedet der du kan legge enhetstestene for koden din

#### Filer

* `main.cpp` – denne filen i `src` mappen inneholder inngangspunktet for appen din. Åpne filen, så inneholder den følgende kode:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Når enheten starter, kjører Arduino-rammeverket funksjonen `setup` én gang, og kjører deretter funksjonen `loop` gjentatte ganger til enheten slås av.

* `.gitignore` – denne filen viser hvilke filer og mapper som skal ignoreres når du legger til koden i Gits kildekodeversjonskontroll, for eksempel når du laster den opp til et GitHub-repositorium.

* `platformio.ini` – denne filen inneholder konfigurasjonen for enheten og appen din. Åpne filen, så inneholder den følgende kode:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    delen `[env:seeed_wio_terminal]` inneholder konfigurasjon for Wio Terminal. Du kan ha flere `env` deler, slik at koden kan kompileres for flere tavler.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` definerer maskinvaren som Wio Terminal bruker (en mikrokontroller basert på ATSAMD51)
  * `board = seeed_wio_terminal` definerer typen mikrokontrollertavle (Wio Terminal)
  * `framework = arduino` definerer at dette prosjektet bruker Arduino-rammeverket.

### Skriv Hello World-appen

Nå er du klar til å skrive Hello World-appen.

#### Oppgave – skriv Hello World-appen

Skriv Hello World-appen.

1. Åpne `main.cpp` -filen i VS Code

1. Endre koden slik at den samsvarer med følgende:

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

    Funksjonen `setup` initialiserer en tilkobling til den serielle porten – i dette tilfellet USB-porten som brukes til å koble Wio Terminal til datamaskinen. Parameteren `9600` er [baudraten](https://wikipedia.org/wiki/Symbol_rate) (også kjent som symbolrate), eller hastigheten data sendes med over den serielle porten, målt i bit per sekund. Denne innstillingen betyr at 9 600 biter (0-er og 1-ere) med data sendes hvert sekund. Deretter venter den på at den serielle porten skal være klar.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Sett Wio Terminal i opplastingsmodus. Du må gjøre dette hver gang du laster opp ny kode til enheten:

    1. Trekk strømbryteren raskt ned to ganger – den fjærer tilbake til på-posisjonen hver gang.

    1. Se på den blå statuslampen til høyre for USB-porten. Den skal pulsere.
    
    [![En video som viser hvordan du setter Wio Terminal i opplastingsmodus](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klikk på bildet ovenfor for å se en video som viser hvordan du gjør dette.

1. Bygg koden og last den opp til Wio Terminal

    1. Åpne kommandopaletten i VS Code

    1. Skriv `PlatformIO Upload` for å søke etter opplastingsalternativet, og velg *PlatformIO: Upload*

        ![Opplastingsalternativet for PlatformIO i kommandopaletten](../../../../../translated_images/no/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO bygger automatisk koden om nødvendig før den lastes opp.

    1. Koden kompileres og lastes opp til Wio Terminal

        > 💁 Hvis du bruker macOS, vises et varsel om at *DISKEN IKKE BLE LØST UT PÅ RIKTIG MÅTE* . Dette skyldes at Wio Terminal monteres som en stasjon som en del av prosessen med å flashe enheten, og kobles fra når den kompilerte koden skrives til enheten. Du kan ignorere dette varselet.

    ⚠️ Hvis du får feil om at opplastingsporten ikke er tilgjengelig, må du først kontrollere at Wio Terminal er koblet til datamaskinen, slått på med bryteren til venstre for skjermen og satt i opplastingsmodus. Det grønne lyset på undersiden skal lyse, og det blå lyset skal pulsere. Hvis du fortsatt får feilen, trekker du av/på-/bryteren ned to ganger raskt etter hverandre for å tvinge Wio Terminal over i opplastingsmodus, og prøver å laste opp på nytt.

PlatformIO har en seriell skjerm som kan overvåke data som sendes over USB-kabelen fra Wio Terminal. Dermed kan du overvåke dataene som sendes av kommandoen `Serial.println("Hello World");` .

1. Åpne kommandopaletten i VS Code

1. Skriv `PlatformIO Serial` for å søke etter alternativet Seriell skjerm, og velg *PlatformIO: Serial Monitor*

    ![Alternativet Seriell skjerm for PlatformIO i kommandopaletten](../../../../../translated_images/no/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    En ny terminal åpnes, og dataene som sendes over den serielle porten, vises fortløpende i terminalen:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` skrives ut i den serielle skjermen hvert femte sekund.

> 💁 Du finner denne koden i [kode/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) -mappen.

😀 «Hello World»-programmet var vellykket!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->