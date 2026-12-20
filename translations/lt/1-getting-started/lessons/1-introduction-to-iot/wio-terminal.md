# Wio Terminal

Šis [Seeed Studios „Wio Terminal“](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) yra su „Arduino“ suderinamas mikrovaldiklis su integruotu „WiFi“, jutikliais ir vykdikliais, taip pat prievadais, prie kurių galima prijungti daugiau jutiklių ir vykdiklių, naudojant aparatinės įrangos ekosistemą, vadinamą [„Grove“](https://www.seeedstudio.com/category/Grove-c-1003.html).

![„Seeed Studios“ Wio Terminal](../../../../../translated_images/lt/wio-terminal.b8299ee16587db9a.webp)

## Paruošimas

Norint naudoti „Wio Terminal“, kompiuteryje reikės įdiegti nemokamą programinę įrangą. Prieš prijungdami „Wio Terminal“ prie „WiFi“, taip pat reikės atnaujinti jo programinę aparatinę įrangą.

### Užduotis – paruošimas

Įdiekite reikiamą programinę įrangą ir atnaujinkite programinę aparatinę įrangą.

1. Įdiekite „Visual Studio Code“ („VS Code“). Šiuo redaktoriumi rašysite įrenginio kodą C/C++. Žr. [„VS Code“ dokumentaciją](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) kurioje pateikiamos „VS Code“ diegimo instrukcijos.

    > 💁 Kita populiari „Arduino“ kūrimo IDE yra [„Arduino IDE“](https://www.arduino.cc/en/software). Jei jau mokate naudotis šiuo įrankiu, galite jį naudoti vietoj „VS Code“ ir „PlatformIO“, tačiau pamokose instrukcijos bus pateikiamos naudojant „VS Code“.

1. Įdiekite „VS Code“ plėtinį „PlatformIO“. Tai „VS Code“ plėtinys, palaikantis mikrovaldiklių programavimą C/C++. Žr. [„PlatformIO“ plėtinio dokumentaciją](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) kurioje pateikiamos šio plėtinio diegimo „VS Code“ instrukcijos. Kad būtų galima dirbti su C ir C++ kodu, šiam plėtiniui reikia „Microsoft“ C/C++ plėtinio, o C/C++ plėtinys įdiegiamas automatiškai, kai įdiegiate „PlatformIO“.

1. Prijunkite „Wio Terminal“ prie kompiuterio. „Wio Terminal“ apačioje yra USB-C prievadas, kurį reikia prijungti prie kompiuterio USB prievado. „Wio Terminal“ komplektuojamas su USB-C–USB-A kabeliu, tačiau jei kompiuteryje yra tik USB-C prievadai, reikės USB-C kabelio arba USB-A–USB-C adapterio.

1. Vadovaudamiesi instrukcijomis, pateiktomis [„Wio Terminal Wiki“ „WiFi Overview“ dokumentacijoje](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) paruoškite „Wio Terminal“ ir atnaujinkite programinę aparatinę įrangą.

## „Hello World“

Įprasta pradedant mokytis naujos programavimo kalbos ar technologijos sukurti programą „Hello World“ – nedidelę programą, kuri išveda, pavyzdžiui, tekstą `"Hello World"` ir taip parodo, kad visi įrankiai tinkamai sukonfigūruoti.

„Wio Terminal“ programa „Hello World“ padės įsitikinti, kad „Visual Studio Code“ tinkamai įdiegtas su „PlatformIO“ ir paruoštas mikrovaldiklių kūrimui.

### „PlatformIO“ projekto kūrimas

Pirmiausia reikia sukurti naują projektą, „PlatformIO“ sukonfigūruotą naudoti su „Wio Terminal“.

#### Užduotis – sukurti „PlatformIO“ projektą

Sukurkite „PlatformIO“ projektą.

1. Prijunkite „Wio Terminal“ prie kompiuterio

1. Paleiskite „VS Code“

1. „PlatformIO“ piktograma bus šoninės juostos meniu:

    ![„Platform IO“ meniu parinktis](../../../../../translated_images/lt/vscode-platformio-menu.297be26b9733e5c4.webp)

    Pasirinkite šį meniu elementą, tada pasirinkite *„PIO Home“ –> „Open“*

    ![„Platform IO“ atidarymo parinktis](../../../../../translated_images/lt/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Pasveikinimo ekrane pasirinkite mygtuką **+ „New Project“** (naujas projektas)

    ![Naujo projekto mygtukas](../../../../../translated_images/lt/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Sukonfigūruokite projektą naudodami *„Project Wizard“*:

    1. Suteikite projektui pavadinimą `nightlight`

    1. Išskleidžiamajame sąraše *„Board“* įveskite `WIO` kad filtruotumėte plokštes, ir pasirinkite *„Seeeduino Wio Terminal“*

    1. Palikite *„Framework“* nustatymą *„Arduino“*

    1. Palikite pažymėtą žymimąjį langelį *„Use default location“* arba panaikinkite jo žymėjimą ir pasirinkite projekto vietą

    1. Pasirinkite mygtuką **„Finish“** (baigti)

    ![Užbaigtas projekto vedlys](../../../../../translated_images/lt/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    „PlatformIO“ atsisiųs komponentus, reikalingus kodui, skirtam „Wio Terminal“, kompiliuoti, ir sukurs projektą. Tai gali užtrukti kelias minutes.

### „PlatformIO“ projekto peržiūra

„VS Code“ naršyklėje bus rodomi keli „PlatformIO“ vedlio sukurti failai ir aplankai.

#### Aplankai

* `.pio` – šiame aplanke yra laikini „PlatformIO“ reikalingi duomenys, pavyzdžiui, bibliotekos arba sukompiliuotas kodas. Ištrynus aplanką, jis sukuriamas iš naujo automatiškai, todėl dalijantis projektu tokiose svetainėse kaip „GitHub“ jo nereikia įtraukti į šaltinio kodo versijų valdymą.
* `.vscode` – šiame aplanke yra „PlatformIO“ ir „VS Code“ naudojama konfigūracija. Ištrynus aplanką, jis sukuriamas iš naujo automatiškai, todėl dalijantis projektu tokiose svetainėse kaip „GitHub“ jo nereikia įtraukti į šaltinio kodo versijų valdymą.
* `include` – šiame aplanke laikomi išoriniai antraščių failai, reikalingi prie kodo pridedant papildomų bibliotekų. Šiame aplanke nedirbsite nė vienoje iš šių pamokų.
* `lib` – šiame aplanke laikomos išorinės bibliotekos, kurias norite iškviesti iš savo kodo. Šiame aplanke nedirbsite nė vienoje iš šių pamokų.
* `src` – šiame aplanke yra pagrindinis programos šaltinio kodas. Iš pradžių jame bus vienas failas – `main.cpp`.
* `test` – šiame aplanke laikomi jūsų kodo vienetų testai

#### Failai

* `main.cpp` – šiame faile, esančiame aplanke `src` yra programos įvesties taškas. Atidarykite šį failą – jame bus toks kodas:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Paleidus įrenginį, „Arduino“ sistema vieną kartą iškvies funkciją `setup` o tada funkciją `loop` vykdys pakartotinai, kol įrenginys bus išjungtas.

* `.gitignore` – šiame faile išvardyti failai ir aplankai, kurių reikia nepaisyti įtraukiant kodą į „git“ šaltinio kodo versijų valdymą, pavyzdžiui, įkeliant į „GitHub“ saugyklą.

* `platformio.ini` – šiame faile yra įrenginio ir programos konfigūracija. Atidarykite šį failą – jame bus toks kodas:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Skiltyje `[env:seeed_wio_terminal]` yra „Wio Terminal“ konfigūracija. Galite turėti kelias `env` skiltis, kad kodą būtų galima kompiliuoti kelioms plokštėms.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` nurodo „Wio Terminal“ naudojamą aparatinę įrangą (mikrovaldiklį su ATSAMD51)
  * `board = seeed_wio_terminal` nurodo mikrovaldiklio plokštės tipą („Wio Terminal“)
  * `framework = arduino` nurodo, kad šiame projekte naudojama „Arduino“ sistema.

### „Hello World“ programos rašymas

Dabar galite rašyti programą „Hello World“.

#### Užduotis – parašyti programą „Hello World“

Parašykite programą „Hello World“.

1. Atidarykite failą `main.cpp` „VS Code“

1. Pakeiskite kodą, kad jis atitiktų šį pavyzdį:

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

    Funkcija `setup` užmezga ryšį su nuosekliuoju prievadu – šiuo atveju USB prievadu, naudojamu „Wio Terminal“ prijungti prie kompiuterio. Parametras `9600` yra [duomenų perdavimo sparta](https://wikipedia.org/wiki/Symbol_rate) (dar vadinama simbolių sparta), arba greitis, kuriuo duomenys nuosekliuoju prievadu siunčiami bitais per sekundę. Šis nustatymas reiškia, kad per sekundę išsiunčiama 9 600 bitų (0 ir 1) . Tada funkcija laukia, kol nuoseklusis prievadas bus paruoštas.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Įjunkite „Wio Terminal“ į įkėlimo režimą. Tai reikės atlikti kiekvieną kartą įkeliant naują kodą į įrenginį:

    1. Greitai du kartus patraukite maitinimo jungiklį žemyn – kaskart jis savaime grįš į įjungimo padėtį.

    1. Patikrinkite mėlyną būsenos LED dešinėje USB prievado pusėje. Jis turėtų pulsuoti.
    
    [![Vaizdo įrašas, kuriame rodoma, kaip įjungti „Wio Terminal“ įkėlimo režimą](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą, kuriame parodyta, kaip tai padaryti.

1. Sukompiliuokite ir įkelkite kodą į „Wio Terminal“

    1. Atidarykite „VS Code“ komandų paletę

    1. Įveskite `PlatformIO Upload` norėdami ieškoti įkėlimo parinkties, ir pasirinkite *„PlatformIO: Upload“*

        ![„PlatformIO“ įkėlimo parinktis komandų paletėje](../../../../../translated_images/lt/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        Prireikus „PlatformIO“ prieš įkeldama kodą jį automatiškai sukompiliuos.

    1. Kodas bus sukompiliuotas ir įkeltas į „Wio Terminal“

        > 💁 Jei naudojate „macOS“, pasirodys pranešimas apie tai, kad *DISK NOT EJECTED PROPERLY* (diskas netinkamai atjungtas). Taip nutinka todėl, kad programinės aparatinės įrangos įrašymo metu „Wio Terminal“ prijungiamas kaip diskas, o sukompiliavus kodą ir įrašius jį į įrenginį, diskas atjungiamas. Šio pranešimo galite nepaisyti.

    ⚠️ Jei gaunate klaidų, kad įkėlimo prievadas nepasiekiamas, pirmiausia įsitikinkite, kad „Wio Terminal“ prijungtas prie kompiuterio, įjungtas jungikliu kairėje ekrano pusėje ir veikia įkėlimo režimu. Apačioje turi degti žalia lemputė, o mėlyna turi pulsuoti. Jei klaida vis tiek rodoma, vėl greitai du kartus patraukite įjungimo/išjungimo jungiklį žemyn, kad priverstumėte „Wio Terminal“ įjungti įkėlimo režimą, ir bandykite įkelti dar kartą.

„PlatformIO“ turi nuosekliojo prievado monitorių, kuriuo galima stebėti duomenis, „Wio Terminal“ siunčiamus USB kabeliu. Taip galėsite stebėti komandos siunčiamus duomenis `Serial.println("Hello World");` .

1. Atidarykite „VS Code“ komandų paletę

1. Įveskite `PlatformIO Serial` norėdami ieškoti nuosekliojo prievado monitoriaus parinkties, ir pasirinkite *„PlatformIO: Serial Monitor“*

    ![„PlatformIO“ nuosekliojo prievado monitoriaus parinktis komandų paletėje](../../../../../translated_images/lt/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Bus atidarytas naujas terminalas, į kurį bus perduodami nuosekliuoju prievadu siunčiami duomenys:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` kas 5 sekundes išves įrašą į nuosekliojo prievado monitorių.

> 💁 Šį kodą rasite aplanke [„code“/„wio-terminal“](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Jūsų programa „Hello World“ sėkmingai veikė!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->