# Wio Terminal

Razvojna pločica [Wio Terminal tvrtke Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) je mikrokontroler kompatibilan s Arduinom, s ugrađenim Wi-Fi-jem, senzorima i aktuatorima te priključcima za dodavanje dodatnih senzora i aktuatora, uz upotrebu hardverskog ekosustava nazvanog [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal tvrtke Seeed Studios](../../../../../translated_images/hr/wio-terminal.b8299ee16587db9a.webp)

## Postavljanje

Da biste upotrebljavali Wio Terminal, morat ćete na računalo instalirati besplatan softver. Prije povezivanja na Wi-Fi morat ćete ažurirati i firmver uređaja Wio Terminal.

### Zadatak – postavljanje

Instalirajte potreban softver i ažurirajte firmver.

1. Instalirajte Visual Studio Code (VS Code). To je uređivač kojim ćete pisati kod za svoj uređaj u jeziku C/C++. Upute za instalaciju VS Codea potražite u [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Još jedno popularno IDE okruženje za razvoj za Arduino jest [Arduino IDE](https://www.arduino.cc/en/software). Ako ste već upoznati s tim alatom, možete ga upotrijebiti umjesto VS Codea i PlatformIO-a, no u lekcijama će se davati upute za upotrebu VS Codea.

1. Instalirajte proširenje PlatformIO za VS Code. To je proširenje za VS Code koje podržava programiranje mikrokontrolera u jeziku C/C++. Upute za instalaciju tog proširenja u VS Code potražite u [dokumentaciji za proširenje PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) za rad s kodom u jezicima C/C++ i proširenje C/C++ instalira se automatski kada instalirate PlatformIO.

1. Povežite Wio Terminal s računalom. Wio Terminal ima priključak USB-C na donjoj strani koji treba povezati s USB priključkom računala. Uz Wio Terminal dolazi kabel USB-C na USB-A, no ako računalo ima samo priključke USB-C, trebat će vam kabel USB-C ili adapter USB-A na USB-C.

1. Slijedite upute u dokumentaciji [Wio Terminal Wiki – pregled Wi-Fi-ja](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) da biste postavili Wio Terminal i ažurirali firmver.

## Pozdrav svijete

Pri započinjanju rada s novim programskim jezikom ili tehnologijom tradicionalno se izrađuje aplikacija „Pozdrav svijete” – mala aplikacija koja ispisuje nešto poput teksta `"Hello World"` kako bi se pokazalo da su svi alati ispravno konfigurirani.

Aplikacija „Pozdrav svijete” za Wio Terminal provjerit će je li Visual Studio Code ispravno instaliran zajedno s PlatformIO-om i postavljen za razvoj za mikrokontrolere.

### Izrada projekta PlatformIO

Prvi je korak izraditi novi projekt koristeći PlatformIO konfiguriran za Wio Terminal.

#### Zadatak – izrada projekta PlatformIO

Izradite projekt PlatformIO.

1. Povežite Wio Terminal s računalom

1. Pokrenite VS Code

1. Ikona PlatformIO nalazit će se na bočnoj traci izbornika:

    ![Stavka izbornika PlatformIO](../../../../../translated_images/hr/vscode-platformio-menu.297be26b9733e5c4.webp)

    Odaberite tu stavku izbornika, a zatim odaberite *PIO Home –> Open*

    ![Stavka PlatformIO Open](../../../../../translated_images/hr/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na zaslonu dobrodošlice odaberite gumb **+ New Project** (Novi projekt)

    ![Gumb za izradu novog projekta](../../../../../translated_images/hr/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurirajte projekt u čarobnjaku *Project Wizard*:

    1. Dodijelite naziv projektu `nightlight`

    1. Na padajućem izborniku *Board* (Ploča) upišite `WIO` da biste filtrirali ploče, pa odaberite *Seeeduino Wio Terminal*

    1. Ostavite *Framework* (Okvir) postavljen na *Arduino*

    1. Ostavite potvrdni okvir *Use default location* (Upotrijebi zadanu lokaciju) označenim ili ga odznačite i odaberite lokaciju za projekt

    1. Odaberite gumb **Finish** (Završi)

    ![Dovršeni čarobnjak za projekt](../../../../../translated_images/hr/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO će preuzeti komponente potrebne za kompilaciju koda za Wio Terminal i izraditi projekt. To može potrajati nekoliko minuta.

### Istražite projekt PlatformIO

U pregledniku VS Code prikazat će se datoteke i mape koje je izradio čarobnjak PlatformIO.

#### Mape

* `.pio` – ova mapa sadrži privremene podatke potrebne za PlatformIO, kao što su biblioteke ili kompilirani kod. Automatski se ponovno stvara ako je izbrišete i ne morate je uključiti u sustav za kontrolu izvornog koda ako projekt dijelite na web-mjestima kao što je GitHub.
* `.vscode` – ova mapa sadrži konfiguraciju koju upotrebljavaju PlatformIO i VS Code. Automatski se ponovno stvara ako je izbrišete i ne morate je uključiti u sustav za kontrolu izvornog koda ako projekt dijelite na web-mjestima kao što je GitHub.
* `include` – ova je mapa namijenjena vanjskim datotekama zaglavlja koje su potrebne pri dodavanju dodatnih biblioteka u kod. Nećete upotrebljavati ovu mapu ni u jednoj od ovih lekcija.
* `lib` – ova je mapa namijenjena vanjskim bibliotekama koje želite pozivati iz koda. Nećete upotrebljavati ovu mapu ni u jednoj od ovih lekcija.
* `src` – ova mapa sadrži glavni izvorni kod aplikacije. U početku će sadržavati jednu datoteku – `main.cpp`.
* `test` – ova mapa služi za pohranu jediničnih testova koda

#### Datoteke

* `main.cpp` – ova datoteka u mapi `src` sadrži ulaznu točku aplikacije. Otvorite je i vidjet ćete sljedeći kod:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Kada se uređaj pokrene, Arduinoov okvir pokrenut će funkciju `setup` jednom, a zatim će opetovano pokretati funkciju `loop` sve dok se uređaj ne isključi.

* `.gitignore` – ova datoteka navodi datoteke i direktorije koje treba zanemariti pri dodavanju koda u sustav za kontrolu izvornog koda git, primjerice pri prijenosu u spremište na GitHubu.

* `platformio.ini` – ova datoteka sadrži konfiguraciju uređaja i aplikacije. Otvorite je i vidjet ćete sljedeći kod:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Odjeljak `[env:seeed_wio_terminal]` sadrži konfiguraciju za Wio Terminal. Možete imati više odjeljaka `env` kako bi se vaš kod mogao kompilirati za više ploča.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` određuje hardver koji upotrebljava Wio Terminal (mikrokontroler temeljen na ATSAMD51)
  * `board = seeed_wio_terminal` određuje vrstu ploče s mikrokontrolerom (Wio Terminal)
  * `framework = arduino` određuje da projekt upotrebljava Arduinoov okvir.

### Napišite aplikaciju „Pozdrav svijete”

Sada ste spremni napisati aplikaciju „Pozdrav svijete”.

#### Zadatak – pisanje aplikacije „Pozdrav svijete”

Napišite aplikaciju „Pozdrav svijete”.

1. Otvorite datoteku `main.cpp` u VS Codeu

1. Promijenite kod tako da odgovara sljedećem:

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

    Funkcija `setup` uspostavlja vezu sa serijskim priključkom – u ovom slučaju, USB priključkom koji se upotrebljava za povezivanje uređaja Wio Terminal s računalom. Parametar `9600` predstavlja [brzinu prijenosa](https://wikipedia.org/wiki/Symbol_rate) (poznatu i kao brzina simbola), odnosno brzinu slanja podataka preko serijskog priključka u bitovima u sekundi. Ta postavka znači da se šalje 9600 bitova (nula i jedinica) podataka svake sekunde. Zatim čeka dok serijski priključak ne bude spreman.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Postavite Wio Terminal u način rada za prijenos. To ćete morati učiniti svaki put kada prenesete novi kod na uređaj:

    1. Brzo dvaput povucite prekidač napajanja prema dolje – svaki će se put vratiti u uključeni položaj.

    1. Provjerite plavu statusnu LED-icu desno od USB priključka. Trebala bi pulsirati.
    
    [![Videozapis koji prikazuje kako postaviti Wio Terminal u način rada za prijenos](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Kliknite gornju sliku da biste pogledali videozapis s uputama.

1. Izgradite i prenesite kod na Wio Terminal

    1. Otvorite paletu naredbi VS Codea

    1. Upišite `PlatformIO Upload` da biste potražili mogućnost prijenosa, pa odaberite *PlatformIO: Upload*

        ![Mogućnost PlatformIO Upload u paleti naredbi](../../../../../translated_images/hr/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO će prema potrebi automatski izgraditi kod prije prijenosa.

    1. Kod će se kompilirati i prenijeti na Wio Terminal

        > 💁 Ako upotrebljavate macOS, prikazat će se obavijest o tome da disk *NIJE ISPRAVNO IZBAČEN* . To se događa zato što se Wio Terminal tijekom postupka programiranja priključuje kao pogon, a zatim se odspaja kada se kompilirani kod zapiše na uređaj. Tu obavijest možete zanemariti.

    ⚠️ Ako se pojavi pogreška da priključak za prijenos nije dostupan, najprije provjerite je li Wio Terminal povezan s računalom, uključen prekidačem s lijeve strane zaslona i postavljen u način rada za prijenos. Zelena lampica pri dnu trebala bi svijetliti, a plava pulsirati. Ako se pogreška i dalje pojavljuje, ponovno dvaput brzo povucite prekidač za uključivanje/i isključivanje prema dolje da biste prisilno postavili Wio Terminal u način rada za prijenos, a zatim pokušajte ponovno prenijeti kod.

PlatformIO ima serijski monitor koji može nadzirati podatke koji se šalju kabelom USB s uređaja Wio Terminal. To vam omogućuje nadzor podataka koje šalje naredba `Serial.println("Hello World");` .

1. Otvorite paletu naredbi VS Codea

1. Upišite `PlatformIO Serial` da biste potražili mogućnost serijskog monitora, pa odaberite *PlatformIO: Serial Monitor*

    ![Mogućnost PlatformIO Serial Monitor u paleti naredbi](../../../../../translated_images/hr/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Otvorit će se novi terminal, a podaci poslani preko serijskog priključka prikazivat će se u njemu:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` ispisat će se u serijskom monitoru svakih 5 sekundi.

> 💁 Ovaj kod možete pronaći u mapi [koda/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Vaš program „Pozdrav svijete” uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->