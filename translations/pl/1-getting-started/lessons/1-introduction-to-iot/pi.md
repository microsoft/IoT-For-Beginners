# Raspberry Pi

Komputer [Raspberry Pi](https://raspberrypi.org) jest komputerem jednopłytkowym. Do urządzenia można podłączyć czujniki i elementy wykonawcze, korzystając z szerokiej gamy urządzeń i ekosystemów. W tych lekcjach użyjemy ekosystemu sprzętowego o nazwie [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Będziesz programować Pi i korzystać z czujników Grove za pomocą języka Python.

![Raspberry Pi 4](../../../../../translated_images/pl/raspberry-pi-4.fd4590d308c3d456.webp)

## Konfiguracja

Jeśli używasz Raspberry Pi jako sprzętu IoT, masz dwie możliwości — możesz przerobić wszystkie te lekcje i programować bezpośrednio na Pi albo połączyć się z Pi działającym w trybie „headless” i programować z komputera.

Zanim zaczniesz, musisz również podłączyć nakładkę Grove Base Hat do Pi.

### Zadanie — konfiguracja

Zainstaluj nakładkę Grove Base Hat na Pi i skonfiguruj Pi

1. Podłącz nakładkę Grove Base Hat do Pi. Gniazdo nakładki pasuje do wszystkich pinów GPIO w Pi. Nasuń nakładkę na piny do samego końca, tak aby stabilnie osiadła na podstawie. Nakładka znajduje się nad Pi i je zakrywa.

    ![Nakładka Grove Hat nałożona na Pi](../../../../../images/pi-grove-hat-fitting.gif)

1. Wybierz sposób programowania Pi i przejdź do odpowiedniej sekcji poniżej:

    * [Pracuj bezpośrednio na Pi](#work-directly-on-your-pi)
    * [Zdalny dostęp do Pi w celu programowania](#remote-access-to-code-the-pi)

### Pracuj bezpośrednio na Pi

Jeśli chcesz pracować bezpośrednio na Pi, możesz użyć desktopowej wersji systemu Raspberry Pi OS i zainstalować wszystkie potrzebne narzędzia.

#### Zadanie — praca bezpośrednio na Pi

Przygotuj Pi do programowania.

1. Postępuj zgodnie z instrukcjami w [przewodniku konfiguracji Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) aby skonfigurować Pi i podłączyć do niego klawiaturę/mysz/i monitor, połączyć je z siecią Wi-Fi lub Ethernet oraz zaktualizować oprogramowanie.

Aby programować Pi z użyciem czujników i elementów wykonawczych Grove, musisz zainstalować edytor umożliwiający pisanie kodu urządzenia oraz różne biblioteki i narzędzia współpracujące ze sprzętem Grove.

1. Po ponownym uruchomieniu Pi otwórz Terminal, klikając ikonę **Terminal** na górnym pasku menu albo wybierając *Menu —> Akcesoria —> Terminal*

1. Uruchom następujące polecenie, aby upewnić się, że system operacyjny i zainstalowane oprogramowanie są aktualne:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Uruchom następujące polecenia, aby zainstalować wszystkie biblioteki potrzebne do obsługi sprzętu Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najpierw zainstalowane zostaną Git i Pip, który służy do instalowania pakietów Pythona.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Uruchom ponownie Pi za pomocą menu albo wykonując następujące polecenie w Terminalu:

    ```sh
    sudo reboot
    ```

1. Po ponownym uruchomieniu Pi otwórz ponownie Terminal i uruchom następujące polecenie, aby zainstalować [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) — edytor, którego będziesz używać do pisania kodu urządzenia w Pythonie.

    ```sh
    sudo apt install code
    ```

    Po zainstalowaniu VS Code będzie dostępny z górnego menu.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Zainstaluj Pylance. To rozszerzenie do VS Code zapewnia obsługę języka Python. Instrukcje instalacji rozszerzenia znajdziesz w [dokumentacji rozszerzenia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

### Zdalny dostęp do Pi w celu programowania

Zamiast programować bezpośrednio na Pi, możesz uruchomić je w trybie „headless”, czyli bez podłączonej klawiatury/myszy/i monitora, a następnie konfigurować je i programować z komputera za pomocą Visual Studio Code.

#### Konfiguracja systemu Pi OS

Aby programować zdalnie, system Pi OS musi być zainstalowany na karcie SD.

##### Zadanie — konfiguracja systemu Pi OS

Skonfiguruj Pi OS w trybie headless.

1. Pobierz aplikację **Raspberry Pi Imager** ze strony oprogramowania [Raspberry Pi OS](https://www.raspberrypi.org/software/) i zainstaluj ją

1. Włóż kartę SD do komputera, używając w razie potrzeby adaptera

1. Uruchom Raspberry Pi Imager

1. W aplikacji Raspberry Pi Imager wybierz przycisk **CHOOSE OS** , a następnie wybierz *Raspberry Pi OS (Other)*, , a potem *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager z wybranym systemem Raspberry Pi OS Lite](../../../../../translated_images/pl/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite to wersja systemu Raspberry Pi OS, która nie zawiera środowiska graficznego ani narzędzi z interfejsem graficznym. Nie są one potrzebne w przypadku Pi działającego w trybie headless, a ich brak sprawia, że instalacja jest mniejsza, a uruchamianie szybsze.

1. Wybierz przycisk **CHOOSE STORAGE** , a następnie wybierz kartę SD

1. Otwórz **Advanced Options** naciskając `Ctrl+Shift+X`. Opcje te pozwalają wstępnie skonfigurować system Raspberry Pi OS przed zapisaniem go na karcie SD.

    1. Zaznacz pole wyboru **Enable SSH** i ustaw hasło dla `pi` użytkownika. Tego hasła użyjesz później, aby zalogować się do Pi.

    1. Jeśli planujesz połączyć się z Pi przez Wi-Fi, zaznacz pole wyboru **Configure WiFi** i wpisz nazwę sieci Wi-Fi (SSID) oraz hasło, a także wybierz kraj. Nie musisz tego robić, jeśli użyjesz kabla Ethernet. Upewnij się, że łączysz się z tą samą siecią co komputer.

    1. Zaznacz pole wyboru **Set locale settings** i ustaw kraj oraz strefę czasową

    1. Wybierz przycisk **SAVE** Wybierz przycisk

1. Wybierz przycisk **WRITE** , aby zapisać system operacyjny na karcie SD. Jeśli używasz systemu macOS, pojawi się prośba o podanie hasła, ponieważ narzędzie zapisujące obrazy dysków wymaga uprawnień administratora.

System operacyjny zostanie zapisany na karcie SD, a po zakończeniu karta zostanie wysunięta przez system i wyświetli się powiadomienie. Wyjmij kartę SD z komputera, włóż ją do Pi, włącz Pi i odczekaj około 2 minut, aż uruchomi się prawidłowo.

#### Połącz się z Pi

Następnym krokiem jest uzyskanie zdalnego dostępu do Pi. Możesz to zrobić za pomocą `ssh`, dostępnego w systemach macOS i Linux oraz w nowszych wersjach systemu Windows.

##### Zadanie — połącz się z Pi

Uzyskaj zdalny dostęp do Pi.

1. Otwórz Terminal lub Wiersz polecenia i wpisz następujące polecenie, aby połączyć się z Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Jeśli używasz starszej wersji systemu Windows, która nie ma zainstalowanego `ssh` , możesz użyć OpenSSH. Instrukcje instalacji znajdziesz w [dokumentacji instalacji OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Powinno to połączyć Cię z Pi i poprosić o hasło.

    Możliwość odnajdywania komputerów w sieci za pomocą `<hostname>.local` to stosunkowo nowa funkcja w systemach Linux i Windows. Jeśli używasz systemu Linux lub Windows i pojawiają się błędy informujące, że nie znaleziono nazwy hosta, musisz zainstalować dodatkowe oprogramowanie, aby włączyć obsługę sieci ZeroConf (nazywanej przez Apple również Bonjour):

    1. Jeśli używasz systemu Linux, zainstaluj Avahi, wykonując następujące polecenie:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Jeśli używasz systemu Windows, najłatwiejszym sposobem włączenia ZeroConf jest zainstalowanie [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Możesz też zainstalować [iTunes for Windows](https://www.apple.com/itunes/download/) , aby uzyskać nowszą wersję tego narzędzia (które nie jest dostępne jako samodzielny program).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Wpisz hasło ustawione w Advanced Options aplikacji Raspberry Pi Imager

#### Skonfiguruj oprogramowanie na Pi

Po połączeniu się z Pi upewnij się, że system operacyjny jest aktualny, i zainstaluj różne biblioteki oraz narzędzia współpracujące ze sprzętem Grove.

##### Zadanie — konfiguracja oprogramowania na Pi

Skonfiguruj zainstalowane oprogramowanie Pi i zainstaluj biblioteki Grove.

1. W sesji `ssh` uruchom następujące polecenie, aby zaktualizować Pi, a następnie je ponownie uruchomić:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi zostanie zaktualizowane i uruchomione ponownie. Sesja `ssh` zakończy się po ponownym uruchomieniu Pi. Odczekaj około 30 sekund, a następnie połącz się ponownie.

1. W ponownie nawiązanej sesji `ssh` uruchom następujące polecenia, aby zainstalować wszystkie biblioteki potrzebne do obsługi sprzętu Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Najpierw zainstalowane zostaną Git i Pip, który służy do instalowania pakietów Pythona.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Uruchom ponownie Pi, wykonując następujące polecenie:

    ```sh
    sudo reboot
    ```

    Sesja `ssh` zakończy się po ponownym uruchomieniu Pi. Nie trzeba łączyć się ponownie.

#### Skonfiguruj VS Code do zdalnego dostępu

Po skonfigurowaniu Pi możesz połączyć się z nim za pomocą Visual Studio Code (VS Code) na komputerze. To bezpłatny edytor tekstu dla programistów, którego będziesz używać do pisania kodu urządzenia w Pythonie.

##### Zadanie — konfiguracja VS Code do zdalnego dostępu

Zainstaluj wymagane oprogramowanie i połącz się zdalnie z Pi.

1. Zainstaluj VS Code na komputerze, postępując zgodnie z instrukcjami w [dokumentacji VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Postępuj zgodnie z instrukcjami w [dokumentacji VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , aby zainstalować wymagane składniki

1. Korzystając z tych samych instrukcji, połącz VS Code z Pi

1. Po nawiązaniu połączenia postępuj zgodnie z instrukcjami dotyczącymi [zarządzania rozszerzeniami](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) , aby zainstalować [rozszerzenie Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) zdalnie na Pi

## Witaj, świecie

Tradycyjnie, rozpoczynając naukę nowego języka programowania lub technologii, tworzy się aplikację „Witaj, świecie” — niewielki program, który wyświetla na przykład tekst `"Hello World"` , aby pokazać, że wszystkie narzędzia są prawidłowo skonfigurowane.

Aplikacja „Witaj, świecie” na Pi pozwoli upewnić się, że Python i Visual Studio Code są prawidłowo zainstalowane.

Aplikacja będzie znajdować się w folderze o nazwie `nightlight`, który zostanie ponownie wykorzystany w kolejnych częściach tego zadania do utworzenia aplikacji lampki nocnej.

### Zadanie — Witaj, świecie

Utwórz aplikację „Witaj, świecie”.

1. Uruchom VS Code bezpośrednio na Pi albo na komputerze połączonym z Pi za pomocą rozszerzenia Remote SSH

1. Uruchom terminal VS Code, wybierając *Terminal –> Nowy terminal lub naciskając `` CTRL+` ``. `pi` katalogu domowego użytkownika.

1. Wykonaj następujące polecenia, aby utworzyć katalog na kod i plik Pythona o nazwie `app.py` w tym katalogu:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Otwórz ten folder w VS Code, wybierając *Plik –> Otwórz...* i wybierając folder *nightlight* , a następnie wybierz **OK**

    ![Okno dialogowe otwierania plików w VS Code z folderem nightlight](../../../../../translated_images/pl/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Otwórz plik `app.py` w eksploratorze VS Code i dodaj następujący kod:

    ```python
    print('Hello World!')
    ```

    Funkcja `print` wypisuje w konsoli wszystko, co zostanie do niej przekazane.

1. W terminalu VS Code uruchom aplikację Pythona, wykonując następujące polecenie:

    ```sh
    python app.py
    ```

    > 💁 Być może trzeba jawnie wywołać `python3` aby uruchomić ten kod, jeśli oprócz Pythona 3 masz zainstalowanego Pythona 2 (— najnowszą wersję). Jeśli masz zainstalowanego Python2, wywołanie `python` spowoduje użycie Pythona 2 zamiast Pythona 3. Domyślnie najnowsze wersje Raspberry Pi OS mają zainstalowanego tylko Pythona 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Ten kod znajdziesz w [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) folderze.

😀 Twój program „Hello World” działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->