# Wirtualny komputer jednopłytkowy

Zamiast kupować urządzenie IoT wraz z czujnikami i elementami wykonawczymi, możesz użyć komputera do symulowania sprzętu IoT. Projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit) umożliwia lokalne uruchomienie aplikacji symulującej sprzęt IoT, taki jak czujniki i elementy wykonawcze, oraz korzystanie z czujników i elementów wykonawczych z lokalnego kodu Python napisanego tak samo jak kod przeznaczony dla Raspberry Pi z fizycznym sprzętem.

## Konfiguracja

Aby korzystać z CounterFit, musisz zainstalować na komputerze kilka bezpłatnych programów.

### Zadanie

Zainstaluj wymagane oprogramowanie.

1. Zainstaluj Pythona. Instrukcje znajdziesz na stronie [pobierania Pythona](https://www.python.org/downloads/) — dowiesz się tam, jak zainstalować najnowszą wersję Pythona.

1. Zainstaluj Visual Studio Code (VS Code). To edytor, w którym będziesz pisać kod wirtualnego urządzenia w Pythonie. Instrukcje instalacji VS Code znajdziesz w [dokumentacji VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Jeśli wolisz inne narzędzie, możesz użyć dowolnego środowiska IDE lub edytora Pythona. W tych lekcjach instrukcje będą jednak oparte na VS Code.

1. Zainstaluj rozszerzenie Pylance dla VS Code. To rozszerzenie zapewnia obsługę języka Python w VS Code. Instrukcje instalacji tego rozszerzenia znajdziesz w [dokumentacji rozszerzenia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

Instrukcje instalacji i konfiguracji aplikacji CounterFit zostaną podane we właściwym momencie w instrukcjach do zadania, ponieważ aplikację instaluje się osobno dla każdego projektu.

## Witaj, świecie

Tradycyjnie, rozpoczynając naukę nowego języka programowania lub nowej technologii, tworzy się aplikację „Witaj, świecie” — małą aplikację, która wyświetla tekst taki jak `"Hello World"` aby potwierdzić, że wszystkie narzędzia są poprawnie skonfigurowane.

Aplikacja „Witaj, świecie” dla wirtualnego sprzętu IoT pozwoli upewnić się, że Python i Visual Studio Code są poprawnie zainstalowane. Połączy się również z CounterFit, aby obsługiwać wirtualne czujniki i elementy wykonawcze IoT. Nie będzie korzystać ze sprzętu — po prostu nawiąże połączenie, aby sprawdzić, czy wszystko działa.

Ta aplikacja będzie znajdować się w folderze o nazwie `nightlight`, a w dalszych częściach tego zadania zostanie ponownie wykorzystana z innym kodem do utworzenia aplikacji lampki nocnej.

### Konfiguracja wirtualnego środowiska Pythona

Jedną z zaawansowanych funkcji Pythona jest możliwość instalowania [pakietów Pip](https://pypi.org) — są to pakiety kodu napisane przez inne osoby i opublikowane w Internecie. Pakiet Pip możesz zainstalować na komputerze za pomocą jednego polecenia, a następnie używać go w swoim kodzie. Za pomocą Pip zainstalujesz pakiet umożliwiający komunikację z CounterFit.

Domyślnie po zainstalowaniu pakiet jest dostępny w całym komputerze, co może prowadzić do problemów z wersjami pakietów — na przykład jedna aplikacja może zależeć od wersji pakietu, która przestaje działać po zainstalowaniu nowszej wersji na potrzeby innej aplikacji. Aby uniknąć tego problemu, możesz użyć [wirtualnego środowiska Pythona](https://docs.python.org/3/library/venv.html), czyli kopii Pythona w osobnym folderze. Instalowane pakiety Pip trafiają wtedy tylko do tego folderu.

> 💁 Jeśli korzystasz z Raspberry Pi, nie konfigurujesz na tym urządzeniu wirtualnego środowiska do zarządzania pakietami Pip. Zamiast tego używasz pakietów globalnych, ponieważ pakiety Grove są instalowane globalnie przez skrypt instalacyjny.

#### Zadanie — konfiguracja wirtualnego środowiska Pythona

Skonfiguruj wirtualne środowisko Pythona i zainstaluj pakiety Pip dla CounterFit.

1. W terminalu lub wierszu polecenia uruchom w wybranej lokalizacji poniższe polecenie, aby utworzyć nowy katalog i przejść do niego:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Następnie uruchom poniższe polecenie, aby utworzyć wirtualne środowisko w folderze `.venv` folderze

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Musisz jawnie wywołać `python3` , aby utworzyć wirtualne środowisko, na wypadek gdyby oprócz Pythona 3 był zainstalowany Python 2 (najnowszą wersję). Jeśli masz zainstalowanego Pythona 2, wywołanie `python` spowoduje użycie Pythona 2 zamiast Pythona 3

1. Aktywuj wirtualne środowisko:

    * W systemie Windows:
        * Jeśli używasz Wiersza polecenia lub Wiersza polecenia w Windows Terminal, uruchom:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jeśli używasz PowerShell, uruchom:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Jeśli pojawi się błąd informujący, że uruchamianie skryptów jest wyłączone w tym systemie, musisz je włączyć, ustawiając odpowiednią zasadę wykonywania. Możesz to zrobić, uruchamiając PowerShell jako administrator i wykonując następujące polecenie:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Po wyświetleniu monitu wpisz `Y` . Następnie uruchom ponownie PowerShell i spróbuj jeszcze raz.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te polecenia należy uruchamiać z tej samej lokalizacji, w której wykonano polecenie tworzące wirtualne środowisko. Nie musisz przechodzić do folderu `.venv` — zawsze uruchamiaj polecenie aktywacji oraz polecenia instalujące pakiety lub uruchamiające kod z folderu, w którym utworzono wirtualne środowisko.

1. Po aktywowaniu wirtualnego środowiska domyślne polecenie `python` uruchomi wersję Pythona użytą do utworzenia wirtualnego środowiska. Uruchom poniższe polecenie, aby sprawdzić wersję:

    ```sh
    python --version
    ```

    Wynik powinien zawierać następujący tekst:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Twoja wersja Pythona może być inna — jeśli jest to wersja 3.6 lub nowsza, wszystko jest w porządku. Jeśli nie, usuń ten folder, zainstaluj nowszą wersję Pythona i spróbuj ponownie.

1. Uruchom poniższe polecenia, aby zainstalować pakiety Pip dla CounterFit. Obejmują one główną aplikację CounterFit oraz warstwy pośredniczące dla sprzętu Grove. Dzięki nim możesz pisać kod tak, jakbyś programował przy użyciu fizycznych czujników i elementów wykonawczych z ekosystemu Grove, ale podłączonych do wirtualnych urządzeń IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Te pakiety pip zostaną zainstalowane tylko w wirtualnym środowisku i nie będą dostępne poza nim.

### Napisz kod

Po przygotowaniu wirtualnego środowiska Pythona możesz napisać kod aplikacji „Witaj, świecie”

#### Zadanie — napisz kod

Utwórz aplikację w Pythonie, która wyświetli `"Hello World"` w konsoli.

1. W terminalu lub wierszu polecenia, w aktywnym wirtualnym środowisku, uruchom poniższe polecenie, aby utworzyć plik Pythona o nazwie `app.py`:

    * W systemie Windows uruchom:

        ```cmd
        type nul > app.py
        ```

    * W systemie macOS lub Linux uruchom:

        ```cmd
        touch app.py
        ```

1. Otwórz bieżący folder w VS Code:

    ```sh
    code .
    ```

    > 💁 Jeśli terminal zwraca komunikat `command not found` w systemie macOS, oznacza to, że VS Code nie został dodany do zmiennej PATH. Możesz dodać VS Code do zmiennej PATH, postępując zgodnie z instrukcjami w sekcji [Uruchamianie z wiersza polecenia w dokumentacji VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) i później uruchamiając polecenie. W systemach Windows i Linux VS Code jest domyślnie dodawany do zmiennej PATH.

1. Po uruchomieniu VS Code aktywuje wirtualne środowisko Pythona. Wybrane środowisko pojawi się na dolnym pasku stanu:

    ![VS Code z wybranym wirtualnym środowiskiem](../../../../../translated_images/pl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jeśli terminal VS Code był już uruchomiony w chwili uruchamiania VS Code, wirtualne środowisko nie będzie w nim aktywne. Najłatwiej zamknąć terminal za pomocą przycisku **Zakończ aktywne wystąpienie terminala** :

    ![Przycisk VS Code „Zakończ aktywne wystąpienie terminala”](../../../../../translated_images/pl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Możesz sprawdzić, czy wirtualne środowisko jest aktywne w terminalu, ponieważ jego nazwa będzie poprzedzać znak zachęty terminala. Na przykład może to wyglądać tak:

    ```sh
    (.venv) ➜  nightlight
    ```

    Jeśli na początku znaku zachęty nie ma `.venv` , wirtualne środowisko nie jest aktywne w terminalu.

1. Otwórz nowy terminal VS Code, wybierając *Terminal —> Nowy terminal lub naciskając `` CTRL+` ``. W nowym terminalu zostanie załadowane wirtualne środowisko, a polecenie jego aktywacji pojawi się w terminalu. Nazwa wirtualnego środowiska będzie również widoczna w znaku zachęty (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otwórz plik `app.py` w eksploratorze VS Code i dodaj poniższy kod:

    ```python
    print('Hello World!')
    ```

    Funkcja `print` wyświetla w konsoli wszystko, co zostanie jej przekazane.

1. W terminalu VS Code uruchom poniższe polecenie, aby uruchomić aplikację w Pythonie:

    ```sh
    python app.py
    ```

    Wynik będzie wyglądać następująco:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Program „Witaj, świecie” działa poprawnie!

### Podłącz „sprzęt”

W drugim kroku „Witaj, świecie” uruchomisz aplikację CounterFit i połączysz z nią swój kod. To wirtualny odpowiednik podłączenia sprzętu IoT do zestawu deweloperskiego.

#### Zadanie — podłącz „sprzęt”

1. W terminalu VS Code uruchom aplikację CounterFit za pomocą następującego polecenia:

    ```sh
    counterfit
    ```

    Aplikacja zostanie uruchomiona i otworzy się w przeglądarce internetowej:

    ![The Counter Fit app running in a browser](../../../../../translated_images/pl/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Dodaj poniższy kod na początku pliku `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Ten kod importuje klasę `CounterFitConnection` z modułu `counterfit_connection` , który pochodzi z pakietu `counterfit-connection` pip zainstalowanego wcześniej. Następnie inicjuje połączenie z aplikacją CounterFit działającą pod adresem `127.0.0.1`, czyli adresem IP, którego możesz zawsze używać do uzyskiwania dostępu do swojego lokalnego komputera (często określanego jako *localhost*), na porcie 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Otwórz nowy terminal VS Code, wybierając przycisk **Utwórz nowy zintegrowany terminal** . Jest to konieczne, ponieważ aplikacja CounterFit działa w bieżącym terminalu.

    ![Przycisk VS Code „Utwórz nowy zintegrowany terminal”](../../../../../translated_images/pl/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. W nowym terminalu uruchom plik `app.py` tak jak poprzednio. Stan CounterFit zmieni się na **Połączono** , a dioda LED zaświeci się.

    ![CounterFit ze statusem połączenia](../../../../../translated_images/pl/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Ten kod znajdziesz w folderze [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Połączenie ze sprzętem zostało nawiązane pomyślnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->