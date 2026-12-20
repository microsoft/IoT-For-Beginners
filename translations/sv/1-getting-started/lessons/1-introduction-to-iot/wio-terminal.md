# Wio Terminal

En [Wio Terminal från Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) är en Arduino-kompatibel mikrokontroller med inbyggt WiFi samt vissa sensorer och ställdon, och portar för att lägga till fler sensorer och ställdon med hjälp av ett hårdvaruekosystem som kallas [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![En Wio Terminal från Seeed Studios](../../../../../translated_images/sv/wio-terminal.b8299ee16587db9a.webp)

## Installation

För att använda din Wio Terminal behöver du installera några kostnadsfria program på datorn. Du behöver också uppdatera den fasta programvaran i Wio Terminal innan du kan ansluta den till WiFi.

### Uppgift – installation

Installera den programvara som krävs och uppdatera den fasta programvaran.

1. Installera Visual Studio Code (VS Code). Det här är redigeraren du kommer att använda för att skriva enhetskod i C/C++. Se [dokumentationen för VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) för instruktioner om hur du installerar VS Code.

    > 💁 En annan populär IDE för Arduino-utveckling är [Arduino IDE](https://www.arduino.cc/en/software). Om du redan känner till det här verktyget kan du använda det i stället för VS Code och PlatformIO, men instruktionerna i lektionerna utgår från att du använder VS Code.

1. Installera VS Code-tillägget PlatformIO. Det här är ett tillägg för VS Code som stöder programmering av mikrokontroller i C/C++. Se [dokumentationen för PlatformIO-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) för instruktioner om hur du installerar det här tillägget i VS Code. Tillägget är beroende av Microsofts C/C++-tillägg för att fungera med C- och C++-kod, och C/C++-tillägget installeras automatiskt när du installerar PlatformIO.

1. Anslut din Wio Terminal till datorn. Wio Terminal har en USB-C-port på undersidan som måste anslutas till en USB-port på datorn. Wio Terminal levereras med en USB-C- till USB-A-kabel, men om datorn bara har USB-C-portar behöver du antingen en USB-C-kabel eller en USB-A- till USB-C-adapter.

1. Följ instruktionerna i [dokumentationen WiFi Overview i Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) för att konfigurera din Wio Terminal och uppdatera den fasta programvaran.

## Hello World

Det är tradition att börja med att skapa ett ”Hello World”-program när man lär sig ett nytt programmeringsspråk eller en ny teknik – ett litet program som skriver ut något i stil med texten `"Hello World"` för att visa att alla verktyg är korrekt konfigurerade.

Hello World-appen för Wio Terminal ser till att Visual Studio Code är korrekt installerat med PlatformIO och konfigurerat för mikrokontrollerutveckling.

### Skapa ett PlatformIO-projekt

Det första steget är att skapa ett nytt projekt med PlatformIO konfigurerat för Wio Terminal.

#### Uppgift – skapa ett PlatformIO-projekt

Skapa PlatformIO-projektet.

1. Anslut Wio Terminal till datorn

1. Starta VS Code

1. PlatformIO-ikonen finns i sidomenyn:

    ![Menyalternativet PlatformIO](../../../../../translated_images/sv/vscode-platformio-menu.297be26b9733e5c4.webp)

    Välj det här menyalternativet och välj sedan *PIO Home –> Öppna*

    ![Alternativet Öppna i PlatformIO](../../../../../translated_images/sv/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Välj knappen **+ Nytt projekt** på välkomstskärmen

    ![Knappen för nytt projekt](../../../../../translated_images/sv/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurera projektet i *Projektguiden*:

    1. Ge projektet ett namn `nightlight`

    1. I listrutan *Kort* skriver du in `WIO` för att filtrera korten och väljer *Seeeduino Wio Terminal*

    1. Låt *Ramverk* vara *Arduino*

    1. Låt kryssrutan *Använd standardplats* vara ikryssad, eller avmarkera den och välj en plats för projektet

    1. Välj knappen **Slutför** på

    ![Den färdiga projektguiden](../../../../../translated_images/sv/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO hämtar de komponenter som behövs för att kompilera kod för Wio Terminal och skapa projektet. Det kan ta några minuter.

### Undersök PlatformIO-projektet

Utforskaren i VS Code visar flera filer och mappar som skapats av PlatformIO-guiden.

#### Mappar

* `.pio` – den här mappen innehåller tillfälliga data som PlatformIO behöver, till exempel bibliotek eller kompilerad kod. Den återskapas automatiskt om den tas bort, och du behöver inte lägga till den i källkodshanteringen om du delar projektet på webbplatser som GitHub.
* `.vscode` – den här mappen innehåller konfigurationen som används av PlatformIO och VS Code. Den återskapas automatiskt om den tas bort, och du behöver inte lägga till den i källkodshanteringen om du delar projektet på webbplatser som GitHub.
* `include` – den här mappen är avsedd för externa headerfiler som behövs när du lägger till fler bibliotek i koden. Du kommer inte att använda den här mappen i någon av lektionerna.
* `lib` – den här mappen är avsedd för externa bibliotek som du vill anropa från koden. Du kommer inte att använda den här mappen i någon av lektionerna.
* `src` – den här mappen innehåller programmets huvudsakliga källkod. Till en början innehåller den en enda fil – `main.cpp`.
* `test` – den här mappen är avsedd för eventuella enhetstester av koden

#### Filer

* `main.cpp` – den här filen i mappen `src` innehåller programmets startpunkt. Öppna filen så innehåller den följande kod:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    När enheten startar kör Arduino-ramverket funktionen `setup` en gång och kör sedan funktionen `loop` upprepade gånger tills enheten stängs av.

* `.gitignore` – den här filen listar de filer och kataloger som ska ignoreras när du lägger till koden i Gits källkodshantering, till exempel när du laddar upp den till ett GitHub-arkiv.

* `platformio.ini` – den här filen innehåller konfigurationen för enheten och appen. Öppna filen så innehåller den följande kod:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Avsnittet `[env:seeed_wio_terminal]` innehåller konfiguration för Wio Terminal. Du kan ha flera `env` avsnitt så att koden kan kompileras för flera kort.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` anger vilken maskinvara Wio Terminal använder (en mikrokontroller baserad på ATSAMD51)
  * `board = seeed_wio_terminal` anger typen av mikrokontrollerkort (Wio Terminal)
  * `framework = arduino` anger att projektet använder Arduino-ramverket.

### Skriv Hello World-appen

Nu är du redo att skriva Hello World-appen.

#### Uppgift – skriv Hello World-appen

Skriv Hello World-appen.

1. Öppna filen `main.cpp` i VS Code

1. Ändra koden så att den stämmer överens med följande:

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

    Funktionen `setup` initierar en anslutning till serieporten – i det här fallet USB-porten som används för att ansluta Wio Terminal till datorn. Parametern `9600` är [baudhastigheten](https://wikipedia.org/wiki/Symbol_rate) (även kallad symbolhastighet), eller hastigheten med vilken data skickas via serieporten i bitar per sekund. Den här inställningen innebär att 9 600 bitar (0:or och 1:or) data skickas varje sekund. Därefter väntar programmet tills serieporten är redo.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Försätt Wio Terminal i uppladdningsläge. Du måste göra detta varje gång du laddar upp ny kod till enheten:

    1. Dra strömbrytaren nedåt två gånger snabbt – den fjädrar tillbaka till påslaget läge varje gång.

    1. Kontrollera den blå statuslampan till höger om USB-porten. Den ska pulsera.
    
    [![En video som visar hur du försätter Wio Terminal i uppladdningsläge](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klicka på bilden ovan för att se en video som visar hur du gör.

1. Bygg och ladda upp koden till Wio Terminal

    1. Öppna VS Codes kommandopalett

    1. Skriv `PlatformIO Upload` för att söka efter uppladdningsalternativet och välj *PlatformIO: Upload*

        ![Uppladdningsalternativet i PlatformIO i kommandopaletten](../../../../../translated_images/sv/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO bygger automatiskt koden vid behov innan den laddas upp.

    1. Koden kompileras och laddas upp till Wio Terminal

        > 💁 Om du använder macOS visas en avisering om att *SKIVAN MATADES INTE UT KORREKT* . Det beror på att Wio Terminal monteras som en enhet under flashningsprocessen och kopplas från när den kompilerade koden skrivs till enheten. Du kan ignorera aviseringen.

    ⚠️ Om du får fel om att uppladdningsporten inte är tillgänglig kontrollerar du först att Wio Terminal är ansluten till datorn, påslagen med strömbrytaren på skärmens vänstra sida och i uppladdningsläge. Den gröna lampan på undersidan ska lysa och den blå lampan ska pulsera. Om felet fortfarande visas drar du strömbrytaren för på//av nedåt två gånger snabbt igen för att tvinga Wio Terminal till uppladdningsläge och försöker ladda upp på nytt.

PlatformIO har en seriell bildskärm som kan övervaka data som skickas via USB-kabeln från Wio Terminal. Därmed kan du övervaka data som skickas av kommandot `Serial.println("Hello World");` .

1. Öppna VS Codes kommandopalett

1. Skriv `PlatformIO Serial` för att söka efter alternativet för den seriella bildskärmen och välj *PlatformIO: Serial Monitor*

    ![Alternativet för PlatformIO Serial Monitor i kommandopaletten](../../../../../translated_images/sv/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    En ny terminal öppnas och data som skickas via serieporten strömmas till den här terminalen:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` skriver ut till den seriella bildskärmen var femte sekund.

> 💁 Du hittar den här koden i mappen [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Ditt ”Hello World”-program fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->