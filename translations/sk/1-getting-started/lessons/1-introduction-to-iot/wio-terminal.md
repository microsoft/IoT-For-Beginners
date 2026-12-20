# Terminál Wio

Terminál [Wio Terminal od spoločnosti Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) je mikrokontrolér kompatibilný s Arduinom, ktorý má zabudované Wi-Fi a niekoľko senzorov a akčných členov, ako aj porty na pripojenie ďalších senzorov a akčných členov pomocou hardvérového ekosystému s názvom [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Terminál Wio od spoločnosti Seeed Studios](../../../../../translated_images/sk/wio-terminal.b8299ee16587db9a.webp)

## Nastavenie

Ak chcete používať terminál Wio, musíte si do počítača nainštalovať bezplatný softvér. Pred pripojením terminálu Wio k Wi-Fi budete musieť aktualizovať aj jeho firmvér.

### Úloha – nastavenie

Nainštalujte požadovaný softvér a aktualizujte firmvér.

1. Nainštalujte Visual Studio Code (VS Code). Toto je editor, v ktorom budete písať kód zariadenia v jazyku C/C++. Pokyny na inštaláciu VS Code nájdete v [dokumentácii k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Ďalším obľúbeným IDE na vývoj pre Arduino je [Arduino IDE](https://www.arduino.cc/en/software). Ak tento nástroj už poznáte, môžete ho používať namiesto VS Code a PlatformIO. Pokyny v lekciách však vychádzajú z používania VS Code.

1. Nainštalujte rozšírenie PlatformIO pre VS Code. Toto rozšírenie pre VS Code podporuje programovanie mikrokontrolérov v jazyku C/C++. Pokyny na inštaláciu tohto rozšírenia vo VS Code nájdete v [dokumentácii k rozšíreniu PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Aby toto rozšírenie fungovalo s kódom v jazykoch C a C++, vyžaduje rozšírenie Microsoft C/C++. Rozšírenie C/C++ sa nainštaluje automaticky pri inštalácii PlatformIO.

1. Pripojte terminál Wio k počítaču. Na spodnej strane terminálu Wio sa nachádza port USB-C, ktorý treba pripojiť k portu USB v počítači. Terminál Wio sa dodáva s káblom USB-C na USB-A. Ak má však váš počítač iba porty USB-C, budete potrebovať kábel USB-C alebo adaptér USB-A na USB-C.

1. Postupujte podľa pokynov v [dokumentácii WiFi Overview v príručke Wiki k terminálu Wio](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) a nastavte terminál Wio a aktualizujte jeho firmvér.

## Ahoj, svet

Pri začiatkoch s novým programovacím jazykom alebo technológiou je zvykom vytvoriť aplikáciu „Ahoj, svet“ – malú aplikáciu, ktorá vypíše napríklad text `"Hello World"` a overí tak, že všetky nástroje sú správne nakonfigurované.

Aplikácia Ahoj, svet pre terminál Wio overí, že máte správne nainštalovaný Visual Studio Code s PlatformIO a nastavený na vývoj pre mikrokontroléry.

### Vytvorenie projektu PlatformIO

Prvým krokom je vytvoriť nový projekt v PlatformIO nakonfigurovaný pre terminál Wio.

#### Úloha – vytvorenie projektu PlatformIO

Vytvorte projekt PlatformIO.

1. Pripojte terminál Wio k počítaču

1. Spustite VS Code

1. Ikona PlatformIO bude na bočnom paneli ponuky:

    ![Položka PlatformIO v ponuke](../../../../../translated_images/sk/vscode-platformio-menu.297be26b9733e5c4.webp)

    Vyberte túto položku ponuky a potom vyberte *PIO Home –> Otvoriť*

    ![Možnosť otvorenia PlatformIO](../../../../../translated_images/sk/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na uvítacej obrazovke vyberte tlačidlo **+ New Project** (Nový projekt)

    ![Tlačidlo nového projektu](../../../../../translated_images/sk/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Nakonfigurujte projekt v *Sprievodcovi projektom*:

    1. Pomenujte projekt `nightlight`

    1. V rozbaľovacej ponuke *Board* (Doska) zadajte `WIO` na filtrovanie dosiek a vyberte *Seeeduino Wio Terminal*

    1. Ponechajte *Framework* nastavený na *Arduino*

    1. Začiarkavacie políčko *Use default location* (Použiť predvolené umiestnenie) môžete nechať začiarknuté alebo ho zrušiť a vybrať umiestnenie projektu

    1. Vyberte tlačidlo **Finish** (Dokončiť)

    ![Dokončený sprievodca projektom](../../../../../translated_images/sk/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO stiahne súčasti potrebné na kompiláciu kódu pre terminál Wio a vytvorí váš projekt. Môže to trvať niekoľko minút.

### Preskúmanie projektu PlatformIO

Prieskumník vo VS Code zobrazí niekoľko súborov a priečinkov, ktoré vytvoril sprievodca PlatformIO.

#### Priečinky

* `.pio` – tento priečinok obsahuje dočasné údaje, ktoré potrebuje PlatformIO, napríklad knižnice alebo skompilovaný kód. Ak ho odstránite, automaticky sa znova vytvorí. Ak projekt zdieľate na weboch, ako je GitHub, nemusíte ho pridávať do systému na správu zdrojového kódu.
* `.vscode` – tento priečinok obsahuje konfiguráciu používanú nástrojmi PlatformIO a VS Code. Ak ho odstránite, automaticky sa znova vytvorí. Ak projekt zdieľate na weboch, ako je GitHub, nemusíte ho pridávať do systému na správu zdrojového kódu.
* `include` – tento priečinok je určený na externé hlavičkové súbory potrebné pri pridávaní ďalších knižníc do kódu. V žiadnej z týchto lekcií ho nebudete používať.
* `lib` – tento priečinok je určený na externé knižnice, ktoré chcete volať z kódu. V žiadnej z týchto lekcií ho nebudete používať.
* `src` – tento priečinok obsahuje hlavný zdrojový kód vašej aplikácie. Na začiatku bude obsahovať jeden súbor – `main.cpp`.
* `test` – do tohto priečinka sa ukladajú prípadné jednotkové testy vášho kódu

#### Súbory

* `main.cpp` – tento súbor v priečinku `src` obsahuje vstupný bod aplikácie. Otvorte ho; bude obsahovať nasledujúci kód:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Po spustení zariadenia framework Arduino raz spustí funkciu `setup` a potom bude opakovane spúšťať funkciu `loop` až do vypnutia zariadenia.

* `.gitignore` – v tomto súbore sú uvedené súbory a adresáre, ktoré sa majú ignorovať pri pridávaní kódu do systému správy zdrojového kódu git, napríklad pri nahrávaní do úložiska na GitHube.

* `platformio.ini` – tento súbor obsahuje konfiguráciu zariadenia a aplikácie. Otvorte ho; bude obsahovať nasledujúci kód:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    V časti `[env:seeed_wio_terminal]` je konfigurácia terminálu Wio. Môžete mať viacero častí `env` a kompilovať tak kód pre viacero dosiek.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` určuje hardvér, ktorý používa terminál Wio (mikrokontrolér založený na ATSAMD51)
  * `board = seeed_wio_terminal` určuje typ dosky s mikrokontrolérom (terminál Wio)
  * `framework = arduino` určuje, že tento projekt používa framework Arduino.

### Napísanie aplikácie Ahoj, svet

Teraz ste pripravení napísať aplikáciu Ahoj, svet.

#### Úloha – napísanie aplikácie Ahoj, svet

Napíšte aplikáciu Ahoj, svet.

1. Otvorte súbor `main.cpp` vo VS Code

1. Upravte kód tak, aby zodpovedal nasledujúcemu:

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

    Funkcia `setup` inicializuje pripojenie k sériovému portu – v tomto prípade k portu USB, ktorý slúži na pripojenie terminálu Wio k počítaču. Parameter `9600` je [prenosová rýchlosť](https://wikipedia.org/wiki/Symbol_rate) (známa aj ako symbolová rýchlosť), čiže rýchlosť odosielania údajov cez sériový port v bitoch za sekundu. Toto nastavenie znamená 9 600 bitov (0 a 1) údajov sa odošle každú sekundu. Potom čaká, kým bude sériový port pripravený.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Prepnite terminál Wio do režimu nahrávania. Tento postup budete musieť zopakovať pri každom nahrávaní nového kódu do zariadenia:

    1. Rýchlo dvakrát potiahnite vypínač nadol – zakaždým sa pružinou vráti do zapnutej polohy.

    1. Skontrolujte modrú stavovú LED napravo od portu USB. Mala by pulzovať.
    
    [![Video znázorňujúce prepnutie terminálu Wio do režimu nahrávania](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Kliknutím na obrázok vyššie spustíte video s ukážkou postupu.

1. Zostavte kód a nahrajte ho do terminálu Wio

    1. Otvorte paletu príkazov vo VS Code

    1. Zadajte `PlatformIO Upload` na vyhľadanie možnosti nahrávania a vyberte *PlatformIO: Upload*

        ![Možnosť nahrávania PlatformIO v palete príkazov](../../../../../translated_images/sk/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO v prípade potreby pred nahratím kód automaticky zostaví.

    1. Kód sa skompiluje a nahrá do terminálu Wio

        > 💁 Ak používate macOS, zobrazí sa upozornenie o *DISK NOT EJECTED PROPERLY* . Dôvodom je, že počas procesu nahrávania sa terminál Wio pripojí ako jednotka a po zapísaní skompilovaného kódu do zariadenia sa odpojí. Toto upozornenie môžete ignorovať.

    ⚠️ Ak sa zobrazí chyba, že port na nahrávanie nie je dostupný, najprv skontrolujte, či je terminál Wio pripojený k počítaču, zapnutý pomocou vypínača na ľavej strane displeja a prepnutý do režimu nahrávania. Zelená kontrolka naspodku by mala svietiť a modrá pulzovať. Ak sa chyba zobrazuje aj naďalej, dvakrát rýchlo potiahnite vypínač zapnutia/a vypnutia nadol, čím znova prepnete terminál Wio do režimu nahrávania, a skúste ho nahrať znova.

PlatformIO obsahuje sériový monitor, ktorý dokáže sledovať údaje odosielané z terminálu Wio cez kábel USB. Vďaka nemu môžete sledovať údaje odoslané príkazom `Serial.println("Hello World");` .

1. Otvorte paletu príkazov vo VS Code

1. Zadajte `PlatformIO Serial` na vyhľadanie možnosti Serial Monitor a vyberte *PlatformIO: Serial Monitor*

    ![Možnosť sériového monitora PlatformIO v palete príkazov](../../../../../translated_images/sk/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Otvorí sa nový terminál a údaje odosielané cez sériový port sa budú zobrazovať v tomto termináli:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` sa bude každých 5 sekúnd vypisovať do sériového monitora.

> 💁 Tento kód nájdete v priečinku [kódu/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Váš program „Ahoj, svet“ úspešne fungoval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->