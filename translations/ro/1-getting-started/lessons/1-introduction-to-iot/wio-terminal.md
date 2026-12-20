# Terminalul Wio

Terminalul [Wio Terminal de la Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) este un microcontroler compatibil cu Arduino, cu WiFi și câțiva senzori și actuatoare integrate, precum și porturi pentru a adăuga mai mulți senzori și actuatoare, folosind un ecosistem hardware numit [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Un terminal Wio de la Seeed Studios](../../../../../translated_images/ro/wio-terminal.b8299ee16587db9a.webp)

## Configurare

Pentru a folosi Wio Terminal, va trebui să instalezi un software gratuit pe computer. De asemenea, va trebui să actualizezi firmware-ul Wio Terminal înainte să îl poți conecta la WiFi.

### Sarcină - configurare

Instalează software-ul necesar și actualizează firmware-ul.

1. Instalează Visual Studio Code (VS Code). Acesta este editorul pe care îl vei folosi pentru a scrie codul dispozitivului în C/C++. Consultă documentația [documentația VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) pentru instrucțiuni privind instalarea VS Code.

    > 💁 Un alt IDE popular pentru dezvoltarea Arduino este [Arduino IDE](https://www.arduino.cc/en/software). Dacă ești deja familiarizat cu acest instrument, îl poți folosi în locul VS Code și PlatformIO, dar lecțiile vor oferi instrucțiuni bazate pe utilizarea VS Code.

1. Instalează extensia PlatformIO pentru VS Code. Este o extensie pentru VS Code care permite programarea microcontrolerelor în C/C++. Consultă documentația extensiei [documentația extensiei PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) pentru instrucțiuni privind instalarea acestei extensii în VS Code. Pentru a funcționa cu cod C și C++, această extensie depinde de extensia Microsoft C/C++, iar extensia C/C++ se instalează automat când instalezi PlatformIO.

1. Conectează Wio Terminal la computer. Wio Terminal are un port USB-C în partea de jos, care trebuie conectat la un port USB al computerului. Wio Terminal este livrat cu un cablu USB-C la USB-A, dar dacă computerul are doar porturi USB-C, vei avea nevoie fie de un cablu USB-C, fie de un adaptor USB-A la USB-C.

1. Urmează instrucțiunile din documentația [documentația WiFi Overview din Wiki-ul Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) pentru a configura Wio Terminal și a actualiza firmware-ul.

## Salut, lume

În mod tradițional, atunci când începi să folosești un limbaj de programare sau o tehnologie nouă, creezi o aplicație „Salut, lume” - o aplicație mică ce afișează ceva precum textul `"Hello World"` pentru a arăta că toate instrumentele sunt configurate corect.

Aplicația Salut, lume pentru Wio Terminal va asigura că Visual Studio Code este instalat corect, cu PlatformIO, și configurat pentru dezvoltarea de microcontrolere.

### Creează un proiect PlatformIO

Primul pas este să creezi un proiect nou folosind PlatformIO, configurat pentru Wio Terminal.

#### Sarcină - creează un proiect PlatformIO

Creează proiectul PlatformIO.

1. Conectează Wio Terminal la computer

1. Lansează VS Code

1. Pictograma PlatformIO va apărea în bara de meniu laterală:

    ![Opțiunea de meniu PlatformIO](../../../../../translated_images/ro/vscode-platformio-menu.297be26b9733e5c4.webp)

    Selectează acest element de meniu, apoi selectează *Pagina principală PIO -> Deschide*

    ![Opțiunea de deschidere PlatformIO](../../../../../translated_images/ro/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. În ecranul de bun venit, selectează butonul **+ Proiect nou** butonul

    ![Butonul pentru proiect nou](../../../../../translated_images/ro/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configurează proiectul în *Expertul de proiect*:

    1. Dă un nume proiectului `nightlight`

    1. Din lista derulantă *Placă* introdu `WIO` pentru a filtra plăcile și selectează *Seeeduino Wio Terminal*

    1. Lasă *Framework* ca *Arduino*

    1. Fie lasă bifată caseta de selectare *Folosește locația implicită* fie debifeaz-o și selectează o locație pentru proiect

    1. Selectează butonul **Terminare** butonul

    ![Expertul de proiect completat](../../../../../translated_images/ro/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO va descărca componentele necesare pentru a compila codul pentru Wio Terminal și va crea proiectul. Acest lucru poate dura câteva minute.

### Explorează proiectul PlatformIO

Exploratorul VS Code va afișa mai multe fișiere și dosare create de expertul PlatformIO.

#### Dosare

* `.pio` - acest dosar conține date temporare necesare pentru PlatformIO, precum biblioteci sau cod compilat. Este recreat automat dacă este șters și nu trebuie adăugat la sistemul de control al codului sursă dacă partajezi proiectul pe site-uri precum GitHub.
* `.vscode` - acest dosar conține configurația utilizată de PlatformIO și VS Code. Este recreat automat dacă este șters și nu trebuie adăugat la sistemul de control al codului sursă dacă partajezi proiectul pe site-uri precum GitHub.
* `include` - acest dosar este destinat fișierelor antet externe necesare atunci când adaugi biblioteci suplimentare la cod. Nu vei folosi acest dosar în niciuna dintre aceste lecții.
* `lib` - acest dosar este destinat bibliotecilor externe pe care vrei să le apelezi din cod. Nu vei folosi acest dosar în niciuna dintre aceste lecții.
* `src` - acest dosar conține codul sursă principal al aplicației. Inițial, va conține un singur fișier - `main.cpp`.
* `test` - acest dosar este locul în care ai pune testele unitare pentru cod

#### Fișiere

* `main.cpp` - acest fișier din dosarul `src` conține punctul de intrare al aplicației. Deschide acest fișier; va conține următorul cod:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    La pornirea dispozitivului, framework-ul Arduino va rula funcția `setup` o singură dată, apoi va rula funcția `loop` în mod repetat, până când dispozitivul este oprit.

* `.gitignore` - acest fișier enumeră fișierele și directoarele care trebuie ignorate când adaugi codul în sistemul de control al codului sursă git, de exemplu la încărcarea într-un depozit pe GitHub.

* `platformio.ini` - acest fișier conține configurația dispozitivului și a aplicației. Deschide acest fișier; va conține următorul cod:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Secțiunea `[env:seeed_wio_terminal]` conține configurația pentru Wio Terminal. Poți avea mai multe secțiuni `env` pentru ca codul să poată fi compilat pentru mai multe plăci.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` definește hardware-ul folosit de Wio Terminal (un microcontroler bazat pe ATSAMD51)
  * `board = seeed_wio_terminal` definește tipul plăcii cu microcontroler (Wio Terminal)
  * `framework = arduino` definește faptul că acest proiect folosește framework-ul Arduino.

### Scrie aplicația Salut, lume

Acum ești gata să scrii aplicația Salut, lume.

#### Sarcină - scrie aplicația Salut, lume

Scrie aplicația Salut, lume.

1. Deschide fișierul `main.cpp` în VS Code

1. Modifică codul astfel încât să corespundă următorului exemplu:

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

    Funcția `setup` inițializează o conexiune la portul serial - în acest caz, portul USB folosit pentru a conecta Wio Terminal la computer. Parametrul `9600` este [rata de baud](https://wikipedia.org/wiki/Symbol_rate) (cunoscută și ca rata de simboluri), sau viteza cu care datele vor fi trimise prin portul serial, în biți pe secundă. Această setare înseamnă 9.600 de biți (0 și 1) de date trimiși în fiecare secundă. Apoi așteaptă ca portul serial să fie gata.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Pune Wio Terminal în modul de încărcare. Va trebui să faci acest lucru de fiecare dată când încarci cod nou pe dispozitiv:

    1. Trage în jos de două ori, rapid, comutatorul de alimentare - acesta va reveni de fiecare dată în poziția pornit.

    1. Verifică LED-ul albastru de stare din dreapta portului USB. Ar trebui să pulseze.
    
    [![Un videoclip care arată cum se pune Wio Terminal în modul de încărcare](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Fă clic pe imaginea de mai sus pentru un videoclip care arată cum se procedează.

1. Compilează și încarcă codul pe Wio Terminal

    1. Deschide paleta de comenzi VS Code

    1. Tastează `PlatformIO Upload` pentru a căuta opțiunea de încărcare și selectează *PlatformIO: Încarcă*

        ![Opțiunea de încărcare PlatformIO din paleta de comenzi](../../../../../translated_images/ro/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO va compila automat codul, dacă este necesar, înainte de a-l încărca.

    1. Codul va fi compilat și încărcat pe Wio Terminal

        > 💁 Dacă folosești macOS, va apărea o notificare despre *DISK NOT EJECTED PROPERLY* . Acest lucru se întâmplă deoarece Wio Terminal este montat ca unitate în timpul procesului de programare și este deconectat când codul compilat este scris pe dispozitiv. Poți ignora această notificare.

    ⚠️ Dacă primești erori care indică faptul că portul de încărcare nu este disponibil, asigură-te mai întâi că Wio Terminal este conectat la computer, pornit cu ajutorul comutatorului din partea stângă a ecranului și setat în modul de încărcare. Lumina verde din partea de jos ar trebui să fie aprinsă, iar lumina albastră ar trebui să pulseze. Dacă eroarea persistă, trage din nou comutatorul pornit/oprit în jos de două ori, rapid, pentru a forța Wio Terminal să intre în modul de încărcare, apoi încearcă din nou să încarci codul.

PlatformIO are un Monitor serial care poate monitoriza datele trimise prin cablul USB de la Wio Terminal. Acesta îți permite să monitorizezi datele trimise de comanda `Serial.println("Hello World");` .

1. Deschide paleta de comenzi VS Code

1. Tastează `PlatformIO Serial` pentru a căuta opțiunea Monitor serial și selectează *PlatformIO: Monitor serial*

    ![Opțiunea Monitor serial PlatformIO din paleta de comenzi](../../../../../translated_images/ro/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Se va deschide un terminal nou, iar datele trimise prin portul serial vor fi transmise în acest terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` va afișa date în monitorul serial la fiecare 5 secunde.

> 💁 Poți găsi acest cod în dosarul [cod/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Programul tău „Salut, lume” a fost un succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->