# Wio Terminal

Seeed Studiosi [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) on Arduino-ühilduv mikrokontroller, millesse on sisse ehitatud WiFi ning mõned andurid ja ajamid, samuti pordid täiendavate andurite ja ajamite lisamiseks riistvaraökosüsteemi abil, mida nimetatakse [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed Studiose Wio Terminal](../../../../../translated_images/et/wio-terminal.b8299ee16587db9a.webp)

## Seadistamine

Wio Terminali kasutamiseks tuleb arvutisse installida tasuta tarkvara. Enne WiFi-ga ühenduse loomist tuleb ka Wio Terminali püsivara värskendada.

### Ülesanne – seadistamine

Installige vajalik tarkvara ja värskendage püsivara.

1. Installige Visual Studio Code (VS Code). See on redaktor, mida kasutate seadme koodi kirjutamiseks keeles C/C++. Paigaldusjuhised leiate [VS Code'i dokumentatsioonist](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Teine populaarne Arduino arenduskeskkond on [Arduino IDE](https://www.arduino.cc/en/software). Kui olete selle tööriistaga juba tuttav, võite VS Code'i ja PlatformIO asemel kasutada seda, kuid õppetundides antakse juhised VS Code'i kasutamiseks.

1. Installige VS Code'i laiendus PlatformIO. See on VS Code'i laiendus, mis toetab mikrokontrollerite programmeerimist keeles C/C++. Juhised laienduse installimiseks VS Code'i leiate [PlatformIO laienduse dokumentatsioonist](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . Laienduse tööks C- ja C++-koodiga on vaja Microsofti C/C++ laiendust; see installitakse automaatselt koos PlatformIO-ga./C++ laiendus installitakse PlatformIO installimisel automaatselt.

1. Ühendage Wio Terminal arvutiga. Wio Terminali allosas on USB-C-port, mis tuleb ühendada arvuti USB-pordiga. Wio Terminaliga on kaasas USB-C–USB-A-kaabel, kuid kui arvutil on ainult USB-C-pordid, vajate USB-C-kaablit või USB-A–USB-C-adapterit.

1. Järgige juhiseid [Wio Terminali Wiki WiFi ülevaate dokumentatsioonis](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) Wio Terminali seadistamiseks ja püsivara värskendamiseks.

## Tere maailm

Uue programmeerimiskeele või tehnoloogiaga alustamisel on tavaks luua „Tere maailm” rakendus – väike rakendus, mis väljastab näiteks teksti `"Hello World"` näitamaks, et kõik tööriistad on õigesti seadistatud.

Wio Terminali rakendus „Tere maailm” tagab, et Visual Studio Code on õigesti installitud, PlatformIO-ga ühendatud ja mikrokontrollerite arendamiseks seadistatud.

### PlatformIO projekti loomine

Esimese sammuna tuleb luua uus projekt, mis on PlatformIO-s Wio Terminali jaoks seadistatud.

#### Ülesanne – PlatformIO projekti loomine

Looge PlatformIO projekt.

1. Ühendage Wio Terminal arvutiga

1. Käivitage VS Code

1. PlatformIO ikoon asub külgribal:

    ![PlatformIO menüüvalik](../../../../../translated_images/et/vscode-platformio-menu.297be26b9733e5c4.webp)

    Valige see menüüelement ja seejärel valige *PIO Home –> Ava*

    ![PlatformIO avamisvalik](../../../../../translated_images/et/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Valige tervituskuval nupp **+ Uus projekt** nupp

    ![Uue projekti nupp](../../../../../translated_images/et/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Seadistage projekt *projektiviisardis*:

    1. Pange projektile nimi `nightlight`

    1. Valige ripploendist *Plaat* sisestage `WIO` plaatide filtreerimiseks ja valige *Seeeduino Wio Terminal*

    1. Jätke *raamistikuks* valik *Arduino*

    1. Jätke märkeruut *Kasuta vaikeasukohta* märgituks või eemaldage märge ja valige projektile asukoht

    1. Valige nupp **Lõpeta** nupp

    ![Lõpetatud projektiviisard](../../../../../translated_images/et/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO laadib alla komponendid, mida Wio Terminali koodi kompileerimiseks vaja läheb, ning loob teie projekti. See võib võtta mõne minuti.

### PlatformIO projektiga tutvumine

VS Code'i uurijas kuvatakse mitu PlatformIO viisardi loodud faili ja kausta.

#### Kaustad

* `.pio` – see kaust sisaldab PlatformIO jaoks vajalikke ajutisi andmeid, näiteks teeke või kompileeritud koodi. Kustutamisel luuakse see automaatselt uuesti ning projekti jagamisel näiteks GitHubis ei pea te seda lähtekoodi haldusesse lisama.
* `.vscode` – see kaust sisaldab PlatformIO ja VS Code'i kasutatavat konfiguratsiooni. Kustutamisel luuakse see automaatselt uuesti ning projekti jagamisel näiteks GitHubis ei pea te seda lähtekoodi haldusesse lisama.
* `include` – see kaust on mõeldud väliste päisefailide jaoks, mida on vaja koodile täiendavate teekide lisamisel. Nendes õppetundides te seda kausta ei kasuta.
* `lib` – see kaust on mõeldud välistele teekidele, mida soovite oma koodis kasutada. Nendes õppetundides te seda kausta ei kasuta.
* `src` – see kaust sisaldab rakenduse peamist lähtekoodi. Esialgu sisaldab see ühte faili – `main.cpp`.
* `test` – see kaust on mõeldud koodi ühiktestide jaoks

#### Failid

* `main.cpp` – see fail `src` kaustas sisaldab rakenduse sisenemispunkti. Avage see fail; see sisaldab järgmist koodi:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Seadme käivitumisel käivitab Arduino raamistik funktsiooni `setup` üks kord ja seejärel käivitab korduvalt funktsiooni `loop` kuni seade välja lülitatakse.

* `.gitignore` – selles failis on loetletud failid ja kataloogid, mida tuleb koodi lisamisel Giti lähtekoodihaldusse eirata, näiteks GitHubi hoidlasse üleslaadimisel.

* `platformio.ini` – see fail sisaldab teie seadme ja rakenduse konfiguratsiooni. Avage see fail; see sisaldab järgmist koodi:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Jaotises `[env:seeed_wio_terminal]` on Wio Terminali konfiguratsioon. Saate lisada mitu `env` jaotist, et koodi saaks kompileerida mitme plaadi jaoks.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` määrab Wio Terminali kasutatava riistvara (ATSAMD51-põhine mikrokontroller)
  * `board = seeed_wio_terminal` määrab mikrokontrolleriplaadi tüübi (Wio Terminal)
  * `framework = arduino` määrab, et projekt kasutab Arduino raamistikku.

### Rakenduse „Tere maailm” kirjutamine

Nüüd olete valmis rakenduse „Tere maailm” kirjutama.

#### Ülesanne – rakenduse „Tere maailm” kirjutamine

Kirjutage rakendus „Tere maailm”.

1. Avage fail `main.cpp` VS Code'is

1. Muutke koodi nii, et see vastaks järgmisele:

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

    Funktsioon `setup` loob ühenduse jadapordiga – antud juhul USB-pordiga, mida kasutatakse Wio Terminali arvutiga ühendamiseks. Parameeter `9600` on [edastuskiirus](https://wikipedia.org/wiki/Symbol_rate) (mida nimetatakse ka sümbolikiiruseks), ehk kiirus, millega andmeid jadapordi kaudu bittides sekundis saadetakse. Selle sätte korral saadetakse 9600 bitti (0-sid ja 1-sid) sekundis. Seejärel ootab funktsioon jadapordi valmisolekut.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Lülitage Wio Terminal üleslaadimisrežiimi. Seda tuleb teha iga kord, kui laadite seadmesse uue koodi:

    1. Lükake toitelüliti kiiresti kaks korda alla – see liigub mõlemal korral ise tagasi sisselülitatud asendisse.

    1. Kontrollige USB-pordist paremal asuvat sinist oleku-LED-i. See peaks pulseerima.
    
    [![Video, mis näitab, kuidas lülitada Wio Terminal üleslaadimisrežiimi](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Selle toimingu nägemiseks klõpsake ülalolevat pilti.

1. Kompileerige kood ja laadige see Wio Terminali üles

    1. Avage VS Code'i käsupalett

    1. Tippige `PlatformIO Upload` üleslaadimisvaliku otsimiseks ja valige *PlatformIO: Upload*

        ![PlatformIO üleslaadimisvalik käsupaletis](../../../../../translated_images/et/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO kompileerib vajaduse korral koodi automaatselt enne selle üleslaadimist.

    1. Kood kompileeritakse ja laaditakse Wio Terminali üles

        > 💁 Kui kasutate macOS-i, kuvatakse teade *KETAST EI EEMALDATUD ÕIGESTI* . Selle põhjuseks on asjaolu, et välgutamise ajal ühendatakse Wio Terminal draivina ning kompileeritud koodi seadmesse kirjutamisel katkeb ühendus. Võite seda teadet eirata.

    ⚠️ Kui kuvatakse vigu, et üleslaadimisport pole saadaval, veenduge esmalt, et Wio Terminal on arvutiga ühendatud, ekraani vasakul küljel asuva lülitiga sisse lülitatud ning üleslaadimisrežiimis. Allosas olev roheline tuli peaks põlema ja sinine tuli pulseerima. Kui viga ei kao, tõmmake sisse/ja väljalülitamise lülitit uuesti kiiresti kaks korda alla, et sundida Wio Terminal üleslaadimisrežiimi, ja proovige uuesti üles laadida.

PlatformIO-l on jadamonitor, millega saab jälgida Wio Terminalist USB-kaabli kaudu saadetavaid andmeid. See võimaldab jälgida käsu `Serial.println("Hello World");` saadetavaid andmeid.

1. Avage VS Code'i käsupalett

1. Tippige `PlatformIO Serial` jadamonitori valiku otsimiseks ja valige *PlatformIO: Serial Monitor*

    ![PlatformIO jadamonitori valik käsupaletis](../../../../../translated_images/et/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Avaneb uus terminal ja jadapordi kaudu saadetavad andmed kuvatakse selles terminalis:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` prindib jadamonitori iga 5 sekundi järel.

> 💁 Selle koodi leiate kaustast [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Teie „Tere maailm” programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->