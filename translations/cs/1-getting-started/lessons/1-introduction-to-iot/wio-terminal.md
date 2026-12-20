# Wio Terminal

Zařízení [Wio Terminal od Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) je mikrokontrolér kompatibilní s Arduinem, který má vestavěné Wi-Fi a několik senzorů a akčních členů a také porty pro připojení dalších senzorů a akčních členů pomocí hardwarového ekosystému s názvem [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal od Seeed Studios](../../../../../translated_images/cs/wio-terminal.b8299ee16587db9a.webp)

## Nastavení

Abyste mohli používat Wio Terminal, budete si muset do počítače nainstalovat bezplatný software. Než se budete moci připojit k Wi-Fi, bude také nutné aktualizovat firmware zařízení Wio Terminal.

### Úkol – nastavení

Nainstalujte požadovaný software a aktualizujte firmware.

1. Nainstalujte Visual Studio Code (VS Code). Tento editor budete používat k psaní kódu pro zařízení v jazyce C/C++. Pokyny k instalaci VS Code najdete v [dokumentaci k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Dalším oblíbeným IDE pro vývoj s Arduinem je [Arduino IDE](https://www.arduino.cc/en/software). Pokud tento nástroj už znáte, můžete ho použít místo VS Code a PlatformIO. Pokyny v lekcích jsou ale určené pro VS Code.

1. Nainstalujte rozšíření PlatformIO pro VS Code. Toto rozšíření pro VS Code podporuje programování mikrokontrolérů v jazyce C/C++. Pokyny k instalaci tohoto rozšíření ve VS Code najdete v [dokumentaci k rozšíření PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Aby toto rozšíření fungovalo s kódem v jazycích C a C++, vyžaduje rozšíření Microsoft C/C++, které se stará o práci s kódem v jazycích C a C++. Rozšíření C/C++ se nainstaluje automaticky při instalaci PlatformIO.

1. Připojte Wio Terminal k počítači. Wio Terminal má na spodní straně port USB-C, který je třeba připojit k portu USB v počítači. Součástí balení Wio Terminal je kabel USB-C na USB-A. Pokud má ale váš počítač pouze porty USB-C, budete potřebovat kabel USB-C nebo adaptér USB-A na USB-C.

1. Podle pokynů v dokumentaci [Wio Terminal Wiki WiFi Overview](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) nastavte Wio Terminal a aktualizujte firmware.

## Hello World

Při seznamování s novým programovacím jazykem nebo technologií se tradičně vytváří aplikace „Hello World“ – malá aplikace, která vypíše například text `"Hello World"` a ověří tak, že jsou všechny nástroje správně nakonfigurované.

Aplikace Hello World pro Wio Terminal ověří, že máte správně nainstalovaný Visual Studio Code s PlatformIO a nastavený pro vývoj mikrokontrolérů.

### Vytvoření projektu PlatformIO

Prvním krokem je vytvoření nového projektu v PlatformIO nakonfigurovaného pro Wio Terminal.

#### Úkol – vytvoření projektu PlatformIO

Vytvořte projekt PlatformIO.

1. Připojte Wio Terminal k počítači

1. Spusťte VS Code

1. Ikona PlatformIO bude na bočním panelu nabídek:

    ![Položka nabídky PlatformIO](../../../../../translated_images/cs/vscode-platformio-menu.297be26b9733e5c4.webp)

    Vyberte tuto položku nabídky a potom vyberte *PIO Home –> Open*

    ![Volba otevření v PlatformIO](../../../../../translated_images/cs/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na uvítací obrazovce vyberte tlačítko **+ New Project** button

    ![Tlačítko New Project](../../../../../translated_images/cs/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Nakonfigurujte projekt v průvodci *Project Wizard*:

    1. Pojmenujte projekt `nightlight`

    1. V rozevírací nabídce *Board* zadejte `WIO` a vyfiltrujte desky, potom vyberte *Seeeduino Wio Terminal*

    1. Ponechte možnost *Framework* nastavenou na *Arduino*

    1. Zaškrtnutí políčka *Use default location* buď ponechte, nebo ho zrušte a vyberte umístění projektu

    1. Vyberte tlačítko **Finish** button

    ![Dokončený průvodce vytvořením projektu](../../../../../translated_images/cs/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO stáhne komponenty potřebné ke kompilaci kódu pro Wio Terminal a vytvoří váš projekt. Může to trvat několik minut.

### Prozkoumání projektu PlatformIO

Průzkumník ve VS Code zobrazí několik souborů a složek vytvořených průvodcem PlatformIO.

#### Složky

* `.pio` – tato složka obsahuje dočasná data potřebná pro PlatformIO, například knihovny nebo zkompilovaný kód. Pokud ji odstraníte, vytvoří se automaticky znovu. Při sdílení projektu na webech, jako je GitHub, ji nemusíte přidávat do správy zdrojového kódu.
* `.vscode` – tato složka obsahuje konfiguraci používanou PlatformIO a VS Code. Pokud ji odstraníte, vytvoří se automaticky znovu. Při sdílení projektu na webech, jako je GitHub, ji nemusíte přidávat do správy zdrojového kódu.
* `include` – tato složka slouží pro externí hlavičkové soubory potřebné při přidávání dalších knihoven do kódu. V těchto lekcích tuto složku používat nebudete.
* `lib` – tato složka slouží pro externí knihovny, které chcete volat ze svého kódu. V těchto lekcích tuto složku používat nebudete.
* `src` – tato složka obsahuje hlavní zdrojový kód aplikace. Zpočátku bude obsahovat jediný soubor – `main.cpp`.
* `test` – do této složky můžete umístit případné jednotkové testy svého kódu

#### Soubory

* `main.cpp` – tento soubor ve složce `src` obsahuje vstupní bod aplikace. Otevřete ho; bude v něm následující kód:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Při spuštění zařízení framework Arduino jednou spustí funkci `setup` a potom bude opakovaně spouštět funkci `loop` až do vypnutí zařízení.

* `.gitignore` – tento soubor uvádí soubory a adresáře, které se mají při přidávání kódu do správy zdrojového kódu git ignorovat, například při nahrávání do úložiště na GitHubu.

* `platformio.ini` – tento soubor obsahuje konfiguraci zařízení a aplikace. Otevřete ho; bude v něm následující kód:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Sekce `[env:seeed_wio_terminal]` obsahuje konfiguraci zařízení Wio Terminal. Můžete mít více sekcí `env` a kompilovat tak kód pro více desek.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` určuje hardware používaný zařízením Wio Terminal (mikrokontrolér založený na ATSAMD51)
  * `board = seeed_wio_terminal` určuje typ desky s mikrokontrolérem (Wio Terminal)
  * `framework = arduino` určuje, že tento projekt používá framework Arduino.

### Napište aplikaci Hello World

Nyní jste připraveni napsat aplikaci Hello World.

#### Úkol – napsání aplikace Hello World

Napište aplikaci Hello World.

1. Otevřete soubor `main.cpp` ve VS Code

1. Upravte kód tak, aby odpovídal následujícímu:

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

    Funkce `setup` inicializuje připojení k sériovému portu – v tomto případě k portu USB, který slouží k připojení zařízení Wio Terminal k počítači. Parametr `9600` je [přenosová rychlost](https://wikipedia.org/wiki/Symbol_rate) (označovaná také jako modulační rychlost)neboli rychlost, jakou se budou data odesílat přes sériový port v bitech za sekundu. Toto nastavení znamená 9 600 bitů (nul a jedniček) dat za sekundu. Potom se čeká, až bude sériový port připraven.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Přepněte Wio Terminal do režimu nahrávání. Tento postup bude nutné provést pokaždé, když do zařízení nahrajete nový kód:

    1. Rychle dvakrát stáhněte vypínač dolů – pokaždé se sám vrátí do zapnuté polohy.

    1. Zkontrolujte modrou stavovou LED napravo od portu USB. Měla by pulzovat.
    
    [![Video ukazující, jak přepnout Wio Terminal do režimu nahrávání](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Kliknutím na obrázek výše zobrazíte video s ukázkou postupu.

1. Sestavte kód a nahrajte ho do zařízení Wio Terminal

    1. Otevřete paletu příkazů VS Code

    1. Zadejte `PlatformIO Upload` a vyhledejte možnost nahrávání, potom vyberte *PlatformIO: Upload*

        ![Možnost nahrávání PlatformIO v paletě příkazů](../../../../../translated_images/cs/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO před nahráním kód v případě potřeby automaticky sestaví.

    1. Kód se zkompiluje a nahraje do zařízení Wio Terminal

        > 💁 Pokud používáte macOS, zobrazí se oznámení o *NESPRÁVNÉM VYSUNUTÍ DISKU* . Je to proto, že se Wio Terminal během nahrávání firmwaru připojí jako disk a po zápisu zkompilovaného kódu do zařízení se odpojí. Toto oznámení můžete ignorovat.

    ⚠️ Pokud se zobrazí chyby, že port pro nahrávání není dostupný, nejprve zkontrolujte, zda je Wio Terminal připojený k počítači a zapnutý vypínačem na levé straně obrazovky a zda je přepnutý do režimu nahrávání. Zelená kontrolka na spodní straně musí svítit a modrá kontrolka musí pulzovat. Pokud se chyba zobrazuje i nadále, znovu rychle dvakrát stáhněte vypínač zapnutí/a vypnutí dolů, aby se Wio Terminal přepnul do režimu nahrávání, a zkuste kód nahrát znovu.

PlatformIO obsahuje sériový monitor, který dokáže sledovat data odesílaná ze zařízení Wio Terminal přes kabel USB. Můžete tak sledovat data odesílaná příkazem `Serial.println("Hello World");` .

1. Otevřete paletu příkazů VS Code

1. Zadejte `PlatformIO Serial` a vyhledejte možnost sériového monitoru, potom vyberte *PlatformIO: Serial Monitor*

    ![Možnost sériového monitoru PlatformIO v paletě příkazů](../../../../../translated_images/cs/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Otevře se nový terminál a data odesílaná přes sériový port se budou zobrazovat v tomto terminálu:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` se každých 5 sekund vypíše do sériového monitoru.

> 💁 Tento kód najdete ve složce [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Váš program „Hello World“ byl úspěšně dokončen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->