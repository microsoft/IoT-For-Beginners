# Wio Terminal

Krmilnik [Wio Terminal podjetja Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) je mikrokrmilnik, združljiv z Arduinom, z vgrajenim WiFi-jem ter nekaterimi senzorji in aktuatorji, pa tudi priključki za dodajanje dodatnih senzorjev in aktuatorjev, ki uporabljajo strojni ekosistem z imenom [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal podjetja Seeed Studios](../../../../../translated_images/sl/wio-terminal.b8299ee16587db9a.webp)

## Namestitev

Če želite uporabljati Wio Terminal, boste morali v računalnik namestiti nekaj brezplačne programske opreme. Preden se boste lahko povezali v WiFi, boste morali posodobiti tudi vdelano programsko opremo naprave Wio Terminal.

### Naloga – namestitev

Namestite zahtevano programsko opremo in posodobite vdelano programsko opremo.

1. Namestite Visual Studio Code (VS Code). To je urejevalnik, v katerem boste pisali kodo za napravo v jeziku C/C++. Navodila za namestitev VS Code najdete v [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Drugo priljubljeno integrirano razvojno okolje za razvoj aplikacij za Arduino je [Arduino IDE](https://www.arduino.cc/en/software). Če to orodje že poznate, ga lahko uporabite namesto VS Code in PlatformIO, vendar bodo navodila v učnih lekcijah temeljila na uporabi VS Code.

1. Namestite razširitev PlatformIO za VS Code. Ta razširitev za VS Code omogoča programiranje mikrokrmilnikov v jeziku C/C++. Navodila za namestitev te razširitve v VS Code najdete v [dokumentaciji za razširitev PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Za delovanje s kodo C in C++ je odvisna od Microsoftove razširitve C/C++, razširitev C/C++ pa se namesti samodejno, ko namestite PlatformIO.

1. Povežite Wio Terminal z računalnikom. Wio Terminal ima na spodnji strani priključek USB-C, ki ga je treba povezati z vrati USB v računalniku. Wio Terminalu je priložen kabel USB-C–USB-A, če pa ima vaš računalnik samo vrata USB-C, boste potrebovali kabel USB-C ali adapter USB-A–USB-C.

1. Upoštevajte navodila v dokumentaciji [Wiki Wio Terminal – pregled WiFi-ja](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) za nastavitev naprave Wio Terminal in posodobitev vdelane programske opreme.

## Pozdravljen, svet

Pri začetku uporabe novega programskega jezika ali tehnologije je običajno ustvariti aplikacijo »Pozdravljen, svet« – majhno aplikacijo, ki izpiše nekaj takega kot besedilo `"Hello World"` in s tem pokaže, da so vsa orodja pravilno nastavljena.

Aplikacija Pozdravljen, svet za Wio Terminal bo zagotovila, da imate Visual Studio Code pravilno nameščen s PlatformIO in nastavljen za razvoj mikrokrmilnikov.

### Ustvarjanje projekta PlatformIO

Prvi korak je ustvariti nov projekt s PlatformIO, konfiguriran za Wio Terminal.

#### Naloga – ustvarite projekt PlatformIO

Ustvarite projekt PlatformIO.

1. Povežite Wio Terminal z računalnikom

1. Zaženite VS Code

1. Ikona PlatformIO bo v stranski menijski vrstici:

    ![Možnost PlatformIO v meniju](../../../../../translated_images/sl/vscode-platformio-menu.297be26b9733e5c4.webp)

    Izberite ta element menija, nato izberite *PIO Home –> Open*

    ![Možnost Open v PlatformIO](../../../../../translated_images/sl/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na pozdravnem zaslonu izberite gumb **+ New Project** »Nov projekt«

    ![Gumb za nov projekt](../../../../../translated_images/sl/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurirajte projekt v čarovniku *Project Wizard*:

    1. Poimenujte projekt `nightlight`

    1. V spustnem seznamu *Board* vnesite `WIO` za filtriranje plošč in izberite *Seeeduino Wio Terminal*

    1. Možnost *Framework* pustite nastavljeno na *Arduino*

    1. Potrditveno polje *Use default location* lahko pustite potrjeno ali pa ga odznačite in izberete mesto za projekt

    1. Izberite gumb **Finish** »Dokončaj«

    ![Dokončan čarovnik za projekt](../../../../../translated_images/sl/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO bo prenesel komponente, ki jih potrebuje za prevajanje kode za Wio Terminal, in ustvaril vaš projekt. To lahko traja nekaj minut.

### Raziščite projekt PlatformIO

Raziskovalec v VS Code bo prikazal več datotek in map, ki jih je ustvaril čarovnik PlatformIO.

#### Mape

* `.pio` – ta mapa vsebuje začasne podatke, ki jih potrebuje PlatformIO, na primer knjižnice ali prevedeno kodo. Če jo izbrišete, se samodejno znova ustvari. Če projekt delite na spletnih mestih, kot je GitHub, je ni treba dodati v sistem za nadzor izvorne kode.
* `.vscode` – ta mapa vsebuje konfiguracijo, ki jo uporabljata PlatformIO in VS Code. Če jo izbrišete, se samodejno znova ustvari. Če projekt delite na spletnih mestih, kot je GitHub, je ni treba dodati v sistem za nadzor izvorne kode.
* `include` – ta mapa je namenjena zunanjim datotekam glave, ki jih potrebujete pri dodajanju dodatnih knjižnic v kodo. V teh učnih lekcijah te mape ne boste uporabljali.
* `lib` – ta mapa je namenjena zunanjim knjižnicam, ki jih želite klicati iz svoje kode. V teh učnih lekcijah te mape ne boste uporabljali.
* `src` – ta mapa vsebuje glavno izvorno kodo vaše aplikacije. Na začetku bo vsebovala eno samo datoteko – `main.cpp`.
* `test` – v to mapo shranite morebitne teste enot za svojo kodo

#### Datoteke

* `main.cpp` – ta datoteka v mapi `src` vsebuje vstopno točko za vašo aplikacijo. Odprite jo; vsebovala bo naslednjo kodo:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Ko se naprava zažene, ogrodje Arduino enkrat izvede funkcijo `setup` in nato večkrat ponavlja izvajanje funkcije `loop` dokler naprave ne izklopite.

* `.gitignore` – ta datoteka navaja datoteke in imenike, ki jih je treba izločiti pri dodajanju kode v sistem za nadzor izvorne kode git, na primer pri nalaganju v repozitorij na GitHubu.

* `platformio.ini` – ta datoteka vsebuje konfiguracijo naprave in aplikacije. Odprite jo; vsebovala bo naslednjo kodo:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Razdelek `[env:seeed_wio_terminal]` vsebuje konfiguracijo naprave Wio Terminal. Lahko imate več razdelkov `env` in tako prevedete kodo za več različnih plošč.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` določa strojno opremo, ki jo uporablja Wio Terminal (mikrokrmilnik na osnovi ATSAMD51)
  * `board = seeed_wio_terminal` določa vrsto plošče z mikrokrmilnikom (Wio Terminal)
  * `framework = arduino` določa, da ta projekt uporablja ogrodje Arduino.

### Napišite aplikacijo Pozdravljen, svet

Zdaj ste pripravljeni napisati aplikacijo Pozdravljen, svet.

#### Naloga – napišite aplikacijo Pozdravljen, svet

Napišite aplikacijo Pozdravljen, svet.

1. Odprite datoteko `main.cpp` v VS Code

1. Spremenite kodo tako, da bo ustrezala naslednji:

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

    Funkcija `setup` inicializira povezavo s serijskimi vrati – v tem primeru z vrati USB, ki se uporabljajo za povezavo naprave Wio Terminal z računalnikom. Parameter `9600` je [hitrost prenosa](https://wikipedia.org/wiki/Symbol_rate) (znana tudi kot hitrost simbolov), oziroma hitrost pošiljanja podatkov prek serijskih vrat v bitih na sekundo. Ta nastavitev pomeni, da se vsako sekundo pošlje 9.600 bitov (0 in 1) podatkov. Nato počaka, da so serijska vrata pripravljena.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Preklopite Wio Terminal v način nalaganja. To boste morali narediti vsakič, ko v napravo naložite novo kodo:

    1. Hitro dvakrat potisnite stikalo za vklop navzdol – vsakič se bo vrnilo v položaj za vklop.

    1. Preverite modro lučko stanja desno od vrat USB. Utripati bi morala.
    
    [![Videoposnetek prikazuje, kako Wio Terminal preklopiti v način nalaganja](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Za ogled videoposnetka, ki prikazuje, kako to naredite, kliknite zgornjo sliko.

1. Zgradite in naložite kodo v Wio Terminal

    1. Odprite ukazno paleto VS Code

    1. Vnesite `PlatformIO Upload` za iskanje možnosti nalaganja in izberite *PlatformIO: Upload*

        ![Možnost PlatformIO Upload v ukazni paleti](../../../../../translated_images/sl/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO bo pred nalaganjem po potrebi samodejno zgradil kodo.

    1. Koda bo prevedena in naložena v Wio Terminal

        > 💁 Če uporabljate macOS, se bo prikazalo obvestilo o *DISK NOT EJECTED PROPERLY* . To se zgodi, ker se Wio Terminal med postopkom zapisovanja namesti kot pogon in se odklopi, ko se prevedena koda zapiše v napravo. To obvestilo lahko prezrete.

    ⚠️ Če se prikažejo napake, da vrata za nalaganje niso na voljo, najprej preverite, ali je Wio Terminal povezan z računalnikom in vklopljen s stikalom na levi strani zaslona ter ali je v načinu nalaganja. Spodnja zelena lučka mora svetiti, modra pa utripati. Če se napaka še vedno pojavlja, znova dvakrat hitro povlecite stikalo za vklop/in izklop navzdol, da Wio Terminal prisilno preklopite v način nalaganja, nato pa poskusite znova naložiti kodo.

PlatformIO ima serijski monitor, ki lahko spremlja podatke, poslane prek kabla USB iz naprave Wio Terminal. Tako lahko spremljate podatke, ki jih pošilja ukaz `Serial.println("Hello World");` .

1. Odprite ukazno paleto VS Code

1. Vnesite `PlatformIO Serial` za iskanje možnosti Serial Monitor in izberite *PlatformIO: Serial Monitor*

    ![Možnost PlatformIO Serial Monitor v ukazni paleti](../../../../../translated_images/sl/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Odprl se bo nov terminal, v katerega se bodo sproti izpisovali podatki, poslani prek serijskih vrat:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` bo vsakih 5 sekund izpisal sporočilo v serijski monitor.

> 💁 To kodo najdete v mapi [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Vaš program »Pozdravljen, svet« je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->