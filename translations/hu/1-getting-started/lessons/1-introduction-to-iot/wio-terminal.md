# Wio Terminal

A [a Seeed Studios Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) Arduino-kompatibilis mikrokontroller, amely beépített WiFi-vel, érzékelőkkel és működtetőelemekkel, valamint további érzékelők és működtetőelemek csatlakoztatására szolgáló portokkal rendelkezik, egy úgynevezett [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Egy Seeed Studios Wio Terminal](../../../../../translated_images/hu/wio-terminal.b8299ee16587db9a.webp)

## Beállítás

A Wio Terminal használatához néhány ingyenes szoftvert kell telepítened a számítógépedre. A firmware-t is frissítened kell, mielőtt csatlakozhatnál a WiFi-hez.

### Feladat – beállítás

Telepítsd a szükséges szoftvert, és frissítsd a firmware-t.

1. Telepítsd a Visual Studio Code-ot (VS Code). Ez az a szerkesztő, amelyben C/C++ nyelven írhatod az eszköz kódját. A telepítéssel kapcsolatos útmutatásért tekintsd meg a [VS Code dokumentációját](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Az Arduino-fejlesztéshez egy másik népszerű IDE az [Arduino IDE](https://www.arduino.cc/en/software). Ha már ismered ezt az eszközt, használhatod a VS Code és a PlatformIO helyett. A leckék azonban a VS Code használatát mutatják be.

1. Telepítsd a VS Code PlatformIO-bővítményét. Ez a VS Code olyan bővítménye, amely támogatja a mikrokontrollerek programozását C/C++ nyelven. A bővítmény VS Code-ba történő telepítésével kapcsolatos útmutatásért tekintsd meg a [PlatformIO-bővítmény dokumentációját](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . A bővítmény működéséhez szükség van a Microsoft C/C++ bővítményére a C és C++ kód kezeléséhez; a C/C++ bővítmény automatikusan települ a PlatformIO telepítésekor.

1. Csatlakoztasd a Wio Terminalt a számítógépedhez. A Wio Terminal alján USB-C-port található, ezt kell csatlakoztatnod a számítógép egyik USB-portjához. A Wio Terminalhoz USB-C–USB-A-kábel tartozik, de ha a számítógépeden csak USB-C-portok vannak, USB-C-kábelre vagy USB-A–USB-C-átalakítóra lesz szükséged.

1. Kövesd az alábbi útmutató lépéseit: [Wio Terminal Wiki WiFi Overview dokumentáció](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) a Wio Terminal beállításához és a firmware frissítéséhez.

## Hello world

Új programozási nyelv vagy technológia használatának kezdetén hagyományosan egy „Hello World” alkalmazást készítünk – ez egy kis alkalmazás, amely például a következő szöveget írja ki: `"Hello World"` annak jelzésére, hogy minden eszköz megfelelően van beállítva.

A Wio Terminal Hello World alkalmazásával ellenőrizheted, hogy a Visual Studio Code megfelelően van-e telepítve, és a PlatformIO-val együtt készen áll-e a mikrokontroller-fejlesztésre.

### PlatformIO-projekt létrehozása

Első lépésként hozz létre egy új, a Wio Terminalhoz konfigurált projektet a PlatformIO használatával.

#### Feladat – PlatformIO-projekt létrehozása

Hozd létre a PlatformIO-projektet.

1. Csatlakoztasd a Wio Terminalt a számítógépedhez

1. Indítsd el a VS Code-ot

1. A PlatformIO ikon az oldalsó menüsávon jelenik meg:

    ![A PlatformIO menüpont](../../../../../translated_images/hu/vscode-platformio-menu.297be26b9733e5c4.webp)

    Válaszd ki ezt a menüpontot, majd válaszd a *PIO Home –> Open lehetőséget*

    ![A PlatformIO megnyitási lehetősége](../../../../../translated_images/hu/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Az üdvözlőképernyőn válaszd az **+ New Project** gombot

    ![Az új projekt gomb](../../../../../translated_images/hu/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Állítsd be a projektet a *Project Wizardban*:

    1. Adj nevet a projektednek `nightlight`

    1. A *Board* legördülő menüben írd be a `WIO` kifejezést az alaplapok szűréséhez, majd válaszd a *Seeeduino Wio Terminalt*

    1. Hagyd a *Framework* mezőt *Arduino*

    1. értéken. A *Use default location* jelölőnégyzetet hagyd bejelölve, vagy töröld a jelölést, és válassz egy helyet a projekted számára.

    1. Válaszd a **Finish** gombot

    ![A beállított projektvarázsló](../../../../../translated_images/hu/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    A PlatformIO letölti a Wio Terminalhoz szükséges, kódfordításhoz használt összetevőket, és létrehozza a projektet. Ez néhány percig is eltarthat.

### A PlatformIO-projekt megismerése

A VS Code Intézője megjeleníti a PlatformIO varázslója által létrehozott fájlokat és mappákat.

#### Mappák

* `.pio` – ez a mappa a PlatformIO által használt ideiglenes adatokat, például könyvtárakat vagy lefordított kódot tartalmazza. Törlés esetén automatikusan újra létrejön, ezért nem kell hozzáadnod a forráskód-kezeléshez, ha például a GitHubhoz hasonló webhelyen osztod meg a projektedet.
* `.vscode` – ez a mappa a PlatformIO és a VS Code konfigurációját tartalmazza. Törlés esetén automatikusan újra létrejön, ezért nem kell hozzáadnod a forráskód-kezeléshez, ha például a GitHubhoz hasonló webhelyen osztod meg a projektedet.
* `include` – ebbe a mappába kerülnek a kódodhoz további könyvtárak hozzáadásakor szükséges külső fejlécfájlok. Ezekben a leckékben nem fogod használni ezt a mappát.
* `lib` – ebbe a mappába kerülnek azok a külső könyvtárak, amelyeket a kódodból szeretnél meghívni. Ezekben a leckékben nem fogod használni ezt a mappát.
* `src` – ez a mappa tartalmazza az alkalmazásod fő forráskódját. Kezdetben egyetlen fájl lesz benne: `main.cpp`.
* `test` – ebbe a mappába kerülnek a kódodhoz írt egységtesztek

#### Fájlok

* `main.cpp` – ez a fájl a `src` mappában tartalmazza az alkalmazásod belépési pontját. Nyisd meg a fájlt; a következő kódot fogod látni benne:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Az eszköz indításakor az Arduino keretrendszer egyszer futtatja a `setup` függvényt, majd ismételten futtatja a `loop` függvényt, amíg ki nem kapcsolod az eszközt.

* `.gitignore` – ez a fájl felsorolja azokat a fájlokat és könyvtárakat, amelyeket figyelmen kívül kell hagyni a kód git forráskód-kezeléséhez adásakor, például GitHub-tárhelyre történő feltöltéskor.

* `platformio.ini` – ez a fájl az eszköz és az alkalmazás konfigurációját tartalmazza. Nyisd meg a fájlt; a következő kódot fogod látni benne:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    A `[env:seeed_wio_terminal]` szakasz a Wio Terminal konfigurációját tartalmazza. Több `env` szakaszt is megadhatsz, így a kód többféle alaplaphoz is lefordítható.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` meghatározza a Wio Terminal által használt hardvert (egy ATSAMD51-alapú mikrokontroller)
  * `board = seeed_wio_terminal` meghatározza a mikrokontroller-alaplap típusát (a Wio Terminal)
  * `framework = arduino` meghatározza, hogy ez a projekt az Arduino keretrendszert használja.

### A Hello World alkalmazás megírása

Most már készen állsz a Hello World alkalmazás megírására.

#### Feladat – a Hello World alkalmazás megírása

Írd meg a Hello World alkalmazást.

1. Nyisd meg a `main.cpp` fájlt a VS Code-ban

1. Módosítsd a kódot az alábbiak szerint:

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

    A `setup` függvény inicializálja a soros porttal létesített kapcsolatot – ebben az esetben azt az USB-portot, amely a Wio Terminalt a számítógéphez csatlakoztatja. A paraméter `9600` a [baudráta](https://wikipedia.org/wiki/Symbol_rate) (más néven szimbólumsebesség), vagyis az a sebesség, amellyel az adatokat bit/másodpercben továbbítja a soros port. Ez a beállítás másodpercenként 9600 bitet jelent ( (0-t és 1-et) ) küldünk. Ezután megvárja, amíg a soros port készen áll.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Állítsd a Wio Terminalt feltöltési módba. Ezt minden alkalommal meg kell tenned, amikor új kódot töltesz fel az eszközre:

    1. Húzd le gyorsan kétszer a bekapcsológombot – az mindkét alkalommal visszaugrik bekapcsolt állásba.

    1. Ellenőrizd az USB-port jobb oldalán lévő kék állapotjelző LED-et. Pulzálnia kell.
    
    [![Videó arról, hogyan állítható a Wio Terminal feltöltési módba](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    A műveletet bemutató videó megtekintéséhez kattints a fenti képre.

1. Fordítsd le és töltsd fel a kódot a Wio Terminalra

    1. Nyisd meg a VS Code parancspalettáját

    1. Írd be a `PlatformIO Upload` kifejezést a feltöltési lehetőség megkereséséhez, majd válaszd a *PlatformIO: Upload*

        ![A PlatformIO feltöltési lehetősége a parancspalettán](../../../../../translated_images/hu/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        A PlatformIO szükség esetén automatikusan lefordítja a kódot a feltöltés előtt.

    1. A kód lefordul, majd feltöltődik a Wio Terminalra

        > 💁 Ha macOS-t használsz, egy értesítés jelenik meg arról, hogy a *LEMEZ NEM LETT MEGFELELŐEN KIADVA* . Ez azért történik, mert a Wio Terminal a programozás során meghajtóként csatlakozik, majd a lefordított kód eszközre írásakor leválik. Ezt az értesítést figyelmen kívül hagyhatod.

    ⚠️ Ha a feltöltési port nem elérhető hibát kapsz, először ellenőrizd, hogy a Wio Terminal csatlakozik-e a számítógéphez, be van-e kapcsolva a képernyő bal oldalán lévő kapcsolóval, és feltöltési módban van-e. Az alsó zöld fénynek világítania, a kéknek pedig pulzálnia kell. Ha továbbra is hibát kapsz, húzd le ismét a be-//kikapcsolót kétszer gyors egymásutánban, hogy a Wio Terminal feltöltési módba kényszerüljön, majd próbáld újra a feltöltést.

A PlatformIO rendelkezik soros monitorral, amely figyeli a Wio Terminalról az USB-kábelen keresztül küldött adatokat. Így nyomon követheted az alábbi parancs által küldött adatokat: `Serial.println("Hello World");` .

1. Nyisd meg a VS Code parancspalettáját

1. Írd be a `PlatformIO Serial` kifejezést a soros monitor lehetőség megkereséséhez, majd válaszd a *PlatformIO: Serial Monitor*

    ![A PlatformIO soros monitorának lehetősége a parancspalettán](../../../../../translated_images/hu/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Megnyílik egy új terminál, és a soros porton küldött adatok folyamatosan megjelennek benne:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 5 másodpercenként kiírja az adatokat a soros monitorra.

> 💁 Ezt a kódot a következő mappában találod: [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) mappa.

😀 Sikeresen elkészítetted a „Hello World” programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->