# Wio Terminal

De [Wio Terminal van Seeed Studio](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) is een Arduino-compatibele microcontroller met ingebouwde wifi, sensoren en actuatoren, en poorten om meer sensoren en actuatoren toe te voegen via een hardware-ecosysteem genaamd [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Een Wio Terminal van Seeed Studio](../../../../../translated_images/nl/wio-terminal.b8299ee16587db9a.webp)

## Installatie

Om je Wio Terminal te gebruiken, moet je gratis software op je computer installeren. Je moet ook de firmware van de Wio Terminal bijwerken voordat je verbinding kunt maken met wifi.

### Taak - installatie

Installeer de vereiste software en werk de firmware bij.

1. Installeer Visual Studio Code (VS Code). Dit is de editor die je gebruikt om de code voor je apparaat in C/C++ te schrijven. Raadpleeg de [VS Code-documentatie](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) voor instructies voor het installeren van VS Code.

    > 💁 Een andere populaire IDE voor Arduino-ontwikkeling is de [Arduino IDE](https://www.arduino.cc/en/software). Als je al bekend bent met deze tool, kun je deze gebruiken in plaats van VS Code en PlatformIO. De lessen geven echter instructies op basis van het gebruik van VS Code.

1. Installeer de VS Code PlatformIO-extensie. Dit is een extensie voor VS Code die het programmeren van microcontrollers in C/C++ ondersteunt. Raadpleeg de [documentatie van de PlatformIO-extensie](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) voor instructies voor het installeren van deze extensie in VS Code. Deze extensie is afhankelijk van de Microsoft C/C++-extensie om met C- en C++-code te werken, en de C/C++-extensie wordt automatisch geïnstalleerd wanneer je PlatformIO installeert.

1. Sluit je Wio Terminal aan op je computer. De Wio Terminal heeft een USB-C-poort aan de onderkant, die moet worden aangesloten op een USB-poort van je computer. De Wio Terminal wordt geleverd met een USB-C-naar-USB-A-kabel, maar als je computer alleen USB-C-poorten heeft, heb je een USB-C-kabel of een USB-A-naar-USB-C-adapter nodig.

1. Volg de instructies in de [documentatie over wifi in de Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) om je Wio Terminal in te stellen en de firmware bij te werken.

## Hallo wereld

Het is gebruikelijk om bij het beginnen met een nieuwe programmeertaal of technologie een toepassing 'Hallo wereld' te maken - een kleine toepassing die iets uitvoert, zoals de tekst `"Hello World"` om te laten zien dat alle tools correct zijn geconfigureerd.

De Hallo wereld-app voor de Wio Terminal zorgt ervoor dat Visual Studio Code correct is geïnstalleerd met PlatformIO en is ingesteld voor microcontrollerontwikkeling.

### Een PlatformIO-project maken

De eerste stap is een nieuw project maken met PlatformIO dat is geconfigureerd voor de Wio Terminal.

#### Taak - een PlatformIO-project maken

Maak het PlatformIO-project.

1. Sluit de Wio Terminal aan op je computer

1. Start VS Code

1. Het PlatformIO-pictogram staat in de zijbalk:

    ![De PlatformIO-menuoptie](../../../../../translated_images/nl/vscode-platformio-menu.297be26b9733e5c4.webp)

    Selecteer dit menu-item en selecteer vervolgens *PIO Home -> Openen*

    ![De PlatformIO-openoptie](../../../../../translated_images/nl/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Selecteer in het welkomstscherm de knop **+ Nieuw project** knop

    ![De knop voor een nieuw project](../../../../../translated_images/nl/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configureer het project in de *Projectwizard*:

    1. Geef je project een naam `nightlight`

    1. Typ in de vervolgkeuzelijst *Board* de tekst `WIO` om de borden te filteren, en selecteer *Seeeduino Wio Terminal*

    1. Laat het *Framework* ingesteld op *Arduino*

    1. Laat het selectievakje *Standaardlocatie gebruiken* aangevinkt, of vink het uit en selecteer een locatie voor je project

    1. Selecteer de knop **Voltooien** knop

    ![De voltooide projectwizard](../../../../../translated_images/nl/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO downloadt de benodigde onderdelen om code voor de Wio Terminal te compileren en maakt je project aan. Dit kan enkele minuten duren.

### Het PlatformIO-project verkennen

De VS Code-verkenner toont een aantal bestanden en mappen die door de PlatformIO-wizard zijn aangemaakt.

#### Mappen

* `.pio` - deze map bevat tijdelijke gegevens die PlatformIO nodig heeft, zoals bibliotheken of gecompileerde code. De map wordt automatisch opnieuw aangemaakt als deze wordt verwijderd. Je hoeft deze niet aan versiebeheer toe te voegen als je je project deelt op sites zoals GitHub.
* `.vscode` - deze map bevat de configuratie die door PlatformIO en VS Code wordt gebruikt. De map wordt automatisch opnieuw aangemaakt als deze wordt verwijderd. Je hoeft deze niet aan versiebeheer toe te voegen als je je project deelt op sites zoals GitHub.
* `include` - deze map is bedoeld voor externe headerbestanden die nodig zijn wanneer je extra bibliotheken aan je code toevoegt. In deze lessen gebruik je deze map niet.
* `lib` - deze map is bedoeld voor externe bibliotheken die je vanuit je code wilt aanroepen. In deze lessen gebruik je deze map niet.
* `src` - deze map bevat de hoofdbroncode voor je toepassing. Aanvankelijk bevat deze één bestand - `main.cpp`.
* `test` - in deze map plaats je eventuele unittests voor je code

#### Bestanden

* `main.cpp` - dit bestand in de map `src` bevat het toegangspunt voor je toepassing. Open dit bestand; het bevat de volgende code:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Wanneer het apparaat opstart, voert het Arduino-framework de functie `setup` eenmaal uit en voert het vervolgens de functie `loop` herhaaldelijk uit totdat het apparaat wordt uitgeschakeld.

* `.gitignore` - dit bestand vermeldt de bestanden en mappen die moeten worden genegeerd wanneer je je code toevoegt aan versiebeheer met git, bijvoorbeeld bij het uploaden naar een repository op GitHub.

* `platformio.ini` - dit bestand bevat de configuratie voor je apparaat en app. Open dit bestand; het bevat de volgende code:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    De `[env:seeed_wio_terminal]` sectie bevat configuratie voor de Wio Terminal. Je kunt meerdere `env` secties hebben, zodat je code voor meerdere borden kan worden gecompileerd.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` definieert de hardware die de Wio Terminal gebruikt (een microcontroller op basis van ATSAMD51)
  * `board = seeed_wio_terminal` definieert het type microcontrollerbord (de Wio Terminal)
  * `framework = arduino` definieert dat dit project het Arduino-framework gebruikt.

### De Hallo wereld-app schrijven

Je bent nu klaar om de Hallo wereld-app te schrijven.

#### Taak - de Hallo wereld-app schrijven

Schrijf de Hallo wereld-app.

1. Open het bestand `main.cpp` in VS Code

1. Wijzig de code zodat deze overeenkomt met het volgende:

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

    De `setup` functie initialiseert een verbinding met de seriële poort - in dit geval de USB-poort die wordt gebruikt om de Wio Terminal met je computer te verbinden. De parameter `9600` is de [baudrate](https://wikipedia.org/wiki/Symbol_rate) (ook wel symboolsnelheid genoemd), of de snelheid waarmee gegevens via de seriële poort worden verzonden, in bits per seconde. Deze instelling betekent dat er 9.600 bits (nullen en enen) aan gegevens per seconde worden verzonden. Vervolgens wacht de functie tot de seriële poort gereed is.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Zet je Wio Terminal in de uploadmodus. Dit moet je elke keer doen wanneer je nieuwe code naar het apparaat uploadt:

    1. Haal de aan-uitschakelaar twee keer snel omlaag - hij springt elke keer terug naar de aan-stand.

    1. Controleer de blauwe status-led rechts van de USB-poort. Deze hoort te pulseren.
    
    [![Een video die laat zien hoe je de Wio Terminal in de uploadmodus zet](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klik op de afbeelding hierboven voor een video die laat zien hoe je dit doet.

1. Bouw en upload de code naar de Wio Terminal

    1. Open het opdrachtenpalet van VS Code

    1. Typ `PlatformIO Upload` om naar de uploadoptie te zoeken en selecteer *PlatformIO: Upload*

        ![De PlatformIO-uploadoptie in het opdrachtenpalet](../../../../../translated_images/nl/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO bouwt de code automatisch als dat nodig is voordat deze wordt geüpload.

    1. De code wordt gecompileerd en naar de Wio Terminal geüpload

        > 💁 Als je macOS gebruikt, verschijnt er een melding over *SCHIJF NIET CORRECT UITGEWORPEN* . Dit komt doordat de Wio Terminal tijdens het flashen als station wordt gekoppeld en wordt losgekoppeld wanneer de gecompileerde code naar het apparaat wordt geschreven. Je kunt deze melding negeren.

    ⚠️ Als je foutmeldingen krijgt dat de uploadpoort niet beschikbaar is, controleer dan eerst of de Wio Terminal is aangesloten op je computer, is ingeschakeld met de schakelaar aan de linkerkant van het scherm en in de uploadmodus staat. Het groene lampje aan de onderkant moet branden en het blauwe lampje moet pulseren. Als je de fout nog steeds krijgt, haal de aan-/uitschakelaar opnieuw twee keer snel omlaag om de Wio Terminal geforceerd in de uploadmodus te zetten en probeer opnieuw te uploaden.

PlatformIO heeft een seriële monitor waarmee je gegevens kunt volgen die via de USB-kabel vanaf de Wio Terminal worden verzonden. Hiermee kun je de gegevens volgen die door de opdracht `Serial.println("Hello World");` worden verzonden.

1. Open het opdrachtenpalet van VS Code

1. Typ `PlatformIO Serial` om naar de optie Seriële monitor te zoeken en selecteer *PlatformIO: Serial Monitor*

    ![De PlatformIO-optie Seriële monitor in het opdrachtenpalet](../../../../../translated_images/nl/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Er wordt een nieuwe terminal geopend en de gegevens die via de seriële poort worden verzonden, verschijnen in deze terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` wordt elke 5 seconden afgedrukt in de seriële monitor.

> 💁 Je vindt deze code in de map [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Je programma 'Hallo wereld' is geslaagd!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->