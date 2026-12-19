# Wio Terminal

Płytka [Wio Terminal firmy Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) to mikrokontroler zgodny z Arduino, wyposażony we wbudowane Wi-Fi oraz czujniki i elementy wykonawcze, a także porty umożliwiające podłączanie kolejnych czujników i elementów wykonawczych za pomocą ekosystemu sprzętowego o nazwie [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal firmy Seeed Studios](../../../../../translated_images/pl/wio-terminal.b8299ee16587db9a.webp)

## Konfiguracja

Aby korzystać z Wio Terminal, musisz zainstalować na komputerze bezpłatne oprogramowanie. Przed połączeniem Wio Terminal z siecią Wi-Fi musisz również zaktualizować jego oprogramowanie układowe.

### Zadanie — konfiguracja

Zainstaluj wymagane oprogramowanie i zaktualizuj oprogramowanie układowe.

1. Zainstaluj Visual Studio Code (VS Code). To edytor, w którym będziesz pisać kod urządzenia w języku C/C++. Instrukcje instalacji VS Code znajdziesz w [dokumentacji VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Innym popularnym środowiskiem IDE do programowania Arduino jest [Arduino IDE](https://www.arduino.cc/en/software). Jeśli znasz już to narzędzie, możesz używać go zamiast VS Code i PlatformIO, ale instrukcje w tych lekcjach będą dotyczyć korzystania z VS Code.

1. Zainstaluj rozszerzenie PlatformIO do VS Code. To rozszerzenie do VS Code obsługuje programowanie mikrokontrolerów w języku C/C++. Instrukcje instalacji tego rozszerzenia w VS Code znajdziesz w [dokumentacji rozszerzenia PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) . To rozszerzenie wymaga rozszerzenia Microsoft C/C++ do obsługi kodu w C i C++, a rozszerzenie C/C++ instaluje się automatycznie podczas instalacji PlatformIO.

1. Podłącz Wio Terminal do komputera. Wio Terminal ma na spodzie port USB-C, który należy podłączyć do portu USB w komputerze. Do Wio Terminal dołączono przewód USB-C–USB-A, ale jeśli komputer ma tylko porty USB-C, potrzebny będzie przewód USB-C lub adapter USB-A–USB-C.

1. Postępuj zgodnie z instrukcjami zawartymi w [dokumentacji WiFi Overview w wiki Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) , aby skonfigurować Wio Terminal i zaktualizować oprogramowanie układowe.

## Witaj, świecie

Tradycyjnie, rozpoczynając naukę nowego języka programowania lub technologii, tworzy się aplikację „Witaj, świecie” — niewielki program, który wyświetla coś takiego jak tekst `"Hello World"` , aby pokazać, że wszystkie narzędzia są prawidłowo skonfigurowane.

Aplikacja „Witaj, świecie” dla Wio Terminal pozwoli sprawdzić, czy Visual Studio Code jest prawidłowo zainstalowany wraz z PlatformIO i skonfigurowany do programowania mikrokontrolerów.

### Utwórz projekt PlatformIO

Pierwszym krokiem jest utworzenie nowego projektu w PlatformIO skonfigurowanego dla Wio Terminal.

#### Zadanie — utworzenie projektu PlatformIO

Utwórz projekt PlatformIO.

1. Podłącz Wio Terminal do komputera

1. Uruchom VS Code

1. Ikona PlatformIO będzie widoczna na bocznym pasku menu:

    ![Opcja menu PlatformIO](../../../../../translated_images/pl/vscode-platformio-menu.297be26b9733e5c4.webp)

    Wybierz tę pozycję menu, a następnie wybierz *Strona główna PIO —> Otwórz*

    ![Opcja otwierania PlatformIO](../../../../../translated_images/pl/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na ekranie powitalnym wybierz przycisk **+ Nowy projekt** button

    ![Przycisk nowego projektu](../../../../../translated_images/pl/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Skonfiguruj projekt w *Kreatorze projektu*:

    1. Nadaj nazwę projektowi `nightlight`

    1. Z listy rozwijanej *Płytka* wpisz `WIO` , aby przefiltrować płytki, a następnie wybierz *Seeeduino Wio Terminal*

    1. Pozostaw *Framework* ustawiony na *Arduino*

    1. Pozostaw zaznaczone pole wyboru *Użyj domyślnej lokalizacji* albo odznacz je i wybierz lokalizację projektu

    1. Wybierz przycisk **Zakończ** button

    ![Ukończony kreator projektu](../../../../../translated_images/pl/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO pobierze komponenty potrzebne do kompilowania kodu dla Wio Terminal i utworzy projekt. Może to potrwać kilka minut.

### Zapoznaj się z projektem PlatformIO

Eksplorator VS Code wyświetli pliki i foldery utworzone przez kreator PlatformIO.

#### Foldery

* `.pio` — ten folder zawiera tymczasowe dane potrzebne PlatformIO, takie jak biblioteki lub skompilowany kod. Jeśli zostanie usunięty, utworzy się ponownie automatycznie. Nie trzeba dodawać go do systemu kontroli wersji kodu źródłowego, jeśli udostępniasz projekt w serwisach takich jak GitHub.
* `.vscode` — ten folder zawiera konfigurację używaną przez PlatformIO i VS Code. Jeśli zostanie usunięty, utworzy się ponownie automatycznie. Nie trzeba dodawać go do systemu kontroli wersji kodu źródłowego, jeśli udostępniasz projekt w serwisach takich jak GitHub.
* `include` — ten folder służy do przechowywania zewnętrznych plików nagłówkowych potrzebnych po dodaniu do kodu dodatkowych bibliotek. W żadnej z tych lekcji nie będziesz korzystać z tego folderu.
* `lib` — ten folder służy do przechowywania zewnętrznych bibliotek, których chcesz używać w kodzie. W żadnej z tych lekcji nie będziesz korzystać z tego folderu.
* `src` — ten folder zawiera główny kod źródłowy aplikacji. Początkowo będzie zawierał jeden plik — `main.cpp`.
* `test` — ten folder służy do przechowywania testów jednostkowych kodu

#### Pliki

* `main.cpp` — ten plik w folderze `src` zawiera punkt wejścia aplikacji. Otwórz go, a zobaczysz następujący kod:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Po uruchomieniu urządzenia framework Arduino jednokrotnie wywoła funkcję `setup` , a następnie będzie ją uruchamiać wielokrotnie, aż do wyłączenia urządzenia. `loop` funkcję

* `.gitignore` — ten plik zawiera listę plików i katalogów, które należy ignorować podczas dodawania kodu do systemu kontroli wersji Git, na przykład przy przesyłaniu go do repozytorium w serwisie GitHub.

* `platformio.ini` — ten plik zawiera konfigurację urządzenia i aplikacji. Otwórz go, a zobaczysz następujący kod:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Sekcja `[env:seeed_wio_terminal]` zawiera konfigurację Wio Terminal. Możesz mieć wiele `env` sekcji, aby kompilować kod dla różnych płytek.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` określa sprzęt używany przez Wio Terminal (mikrokontroler oparty na układzie ATSAMD51)
  * `board = seeed_wio_terminal` określa typ płytki z mikrokontrolerem (Wio Terminal)
  * `framework = arduino` określa, że projekt korzysta z frameworka Arduino.

### Napisz aplikację „Witaj, świecie”

Możesz już napisać aplikację „Witaj, świecie”.

#### Zadanie — napisz aplikację „Witaj, świecie”

Napisz aplikację „Witaj, świecie”.

1. Otwórz plik `main.cpp` w VS Code

1. Zmień kod tak, aby odpowiadał poniższemu:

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

    Funkcja `setup` inicjuje połączenie z portem szeregowym — w tym przypadku portem USB używanym do podłączenia Wio Terminal do komputera. Parametr `9600` określa [szybkość transmisji](https://wikipedia.org/wiki/Symbol_rate) (znaną również jako szybkość symboli), czyli szybkość przesyłania danych przez port szeregowy w bitach na sekundę. To ustawienie oznacza, że przesyłanych jest 9600 bitów (zer i jedynek) danych na sekundę. Następnie funkcja czeka, aż port szeregowy będzie gotowy.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Przełącz Wio Terminal w tryb przesyłania programu. Trzeba to zrobić za każdym razem, gdy przesyłasz nowy kod do urządzenia:

    1. Szybko dwukrotnie przesuń w dół przełącznik zasilania — za każdym razem sam wróci do pozycji włączonej.

    1. Sprawdź niebieską diodę stanu po prawej stronie portu USB. Powinna pulsować.
    
    [![Film pokazujący, jak przełączyć Wio Terminal w tryb przesyłania programu](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Kliknij powyższy obraz, aby obejrzeć film instruktażowy.

1. Skompiluj i prześlij kod do Wio Terminal

    1. Otwórz paletę poleceń VS Code

    1. Wpisz `PlatformIO Upload` , aby wyszukać opcję przesyłania programu, a następnie wybierz *PlatformIO: Upload*

        ![Opcja przesyłania programu PlatformIO w palecie poleceń](../../../../../translated_images/pl/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        W razie potrzeby PlatformIO automatycznie skompiluje kod przed jego przesłaniem.

    1. Kod zostanie skompilowany i przesłany do Wio Terminal

        > 💁 Jeśli używasz systemu macOS, pojawi się powiadomienie o *NIEPRAWIDŁOWYM WYSUNIĘCIU DYSKU* . Dzieje się tak, ponieważ w trakcie wgrywania Wio Terminal jest montowany jako dysk, a po zapisaniu skompilowanego kodu w urządzeniu zostaje odłączony. Możesz zignorować to powiadomienie.

    ⚠️ Jeśli pojawią się błędy informujące, że port przesyłania jest niedostępny, najpierw upewnij się, że Wio Terminal jest podłączony do komputera, włączony przełącznikiem po lewej stronie ekranu i ustawiony w trybie przesyłania programu. Zielona dioda na spodzie powinna świecić, a niebieska pulsować. Jeśli błąd nadal występuje, ponownie szybko dwukrotnie przesuń w dół przełącznik/wyłączania w dół, aby wymusić przejście Wio Terminal w tryb przesyłania programu, a następnie ponów próbę przesłania kodu.

PlatformIO ma Monitor portu szeregowego, który może monitorować dane przesyłane przewodem USB z Wio Terminal. Umożliwia to obserwowanie danych wysyłanych przez polecenie `Serial.println("Hello World");` .

1. Otwórz paletę poleceń VS Code

1. Wpisz `PlatformIO Serial` , aby wyszukać opcję Monitora portu szeregowego, a następnie wybierz *PlatformIO: Serial Monitor*

    ![Opcja Monitora portu szeregowego PlatformIO w palecie poleceń](../../../../../translated_images/pl/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Otworzy się nowy terminal, w którym będą wyświetlane dane przesyłane przez port szeregowy:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` będzie co 5 sekund wyświetlać tekst w monitorze portu szeregowego.

> 💁 Ten kod znajdziesz w folderze [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Program „Witaj, świecie” działa prawidłowo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->