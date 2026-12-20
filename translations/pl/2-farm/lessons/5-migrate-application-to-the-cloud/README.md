# Przenieś logikę aplikacji do chmury

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-9.dfe99c8e891f48e1.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.


Ta lekcja została poprowadzona w ramach serii [Projekt IoT dla początkujących 2 — Rolnictwo cyfrowe](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) organizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Steruj urządzeniem IoT za pomocą kodu bezserwerowego](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## Wprowadzenie

W poprzedniej lekcji dowiedziałeś się, jak połączyć monitorowanie wilgotności gleby w doniczce i sterowanie przekaźnikiem z opartą na chmurze usługą IoT. Następnym krokiem jest przeniesienie do chmury kodu serwera sterującego czasem działania przekaźnika. W tej lekcji dowiesz się, jak to zrobić za pomocą funkcji bezserwerowych.

W tej lekcji omówimy:

* [Czym jest przetwarzanie bezserwerowe?](#what-is-serverless)
* [Tworzenie aplikacji bezserwerowej](#create-a-serverless-application)
* [Tworzenie wyzwalacza zdarzeń usługi IoT Hub](#create-an-iot-hub-event-trigger)
* [Wysyłanie żądań metod bezpośrednich z kodu bezserwerowego](#send-direct-method-requests-from-serverless-code)
* [Wdrażanie kodu bezserwerowego w chmurze](#deploy-your-serverless-code-to-the-cloud)

## Czym jest przetwarzanie bezserwerowe?

Przetwarzanie bezserwerowe polega na tworzeniu niewielkich fragmentów kodu uruchamianych w chmurze w odpowiedzi na różne rodzaje zdarzeń. Gdy wystąpi zdarzenie, uruchamiany jest kod, któremu przekazywane są dane o tym zdarzeniu. Źródłem tych zdarzeń mogą być różne rzeczy, między innymi żądania internetowe, wiadomości umieszczane w kolejce, zmiany danych w bazie danych lub wiadomości wysyłane do usługi IoT przez urządzenia IoT.

![Zdarzenia przesyłane z usługi IoT do usługi bezserwerowej, przetwarzane jednocześnie przez wiele funkcji](../../../../../translated_images/pl/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 Jeśli korzystałeś wcześniej z wyzwalaczy baz danych, możesz pomyśleć o tym jak o podobnym rozwiązaniu: kod jest uruchamiany przez zdarzenie, takie jak wstawienie wiersza.

![Gdy wiele zdarzeń jest wysyłanych jednocześnie, usługa bezserwerowa skaluje się, aby obsłużyć je wszystkie równocześnie](../../../../../translated_images/pl/serverless-scaling.f8c769adf0413fd1.webp)

Kod jest uruchamiany tylko wtedy, gdy wystąpi zdarzenie; w pozostałym czasie nic nie podtrzymuje jego działania. Występuje zdarzenie, kod jest ładowany i uruchamiany. Dzięki temu rozwiązanie bezserwerowe jest bardzo skalowalne — jeśli wiele zdarzeń wystąpi jednocześnie, dostawca chmury może uruchomić funkcję tyle razy, ile potrzeba, na dostępnych serwerach. Wadą jest to, że jeśli potrzebujesz udostępniać informacje między zdarzeniami, musisz zapisać je w jakimś miejscu, na przykład w bazie danych, zamiast przechowywać je w pamięci.

Kod jest zapisany jako funkcja, która jako parametr przyjmuje szczegóły dotyczące zdarzenia. Do tworzenia takich funkcji bezserwerowych możesz używać wielu różnych języków programowania.

> 🎓 Przetwarzanie bezserwerowe jest również nazywane funkcjami jako usługą (FaaS) ponieważ każdy wyzwalacz zdarzenia jest zaimplementowany w kodzie jako funkcja.

Pomimo nazwy przetwarzanie bezserwerowe faktycznie korzysta z serwerów. Nazwa wynika z tego, że jako programista nie musisz przejmować się serwerami potrzebnymi do uruchomienia kodu — liczy się tylko to, że kod jest uruchamiany w odpowiedzi na zdarzenie. Dostawca chmury udostępnia środowisko bezserwerowe *uruchomieniowe* które zarządza przydzielaniem serwerów, sieci, pamięci masowej, procesora, pamięci i wszystkich pozostałych zasobów potrzebnych do uruchomienia kodu. W tym modelu nie płacisz za serwer, ponieważ nie ma przypisanego serwera. Zamiast tego płacisz za czas działania kodu i ilość użytej pamięci.

> 💰 Przetwarzanie bezserwerowe to jeden z najtańszych sposobów uruchamiania kodu w chmurze. Na przykład w chwili pisania tego tekstu jeden z dostawców chmury pozwala na łącznie 1 000 000 uruchomień wszystkich funkcji bezserwerowych miesięcznie, zanim zacznie naliczać opłaty. Potem pobiera$0,20 USD za każde 1 000 000 uruchomień. Gdy kod nie działa, nie ponosisz żadnych kosztów.

Model bezserwerowy idealnie sprawdza się w pracy programisty IoT. Możesz napisać funkcję wywoływaną w odpowiedzi na wiadomości wysyłane z dowolnego urządzenia IoT połączonego z hostowaną w chmurze usługą IoT. Kod będzie obsługiwać wszystkie wysyłane wiadomości, ale będzie działać tylko wtedy, gdy będzie to potrzebne.

✅ Wróć do kodu serwera, który napisałeś, aby nasłuchiwał wiadomości przez MQTT. Jak mógłby on działać w chmurze w modelu bezserwerowym? Jak sądzisz, co należałoby zmienić w kodzie, aby obsługiwał przetwarzanie bezserwerowe?

> 💁 Model bezserwerowy obejmuje coraz więcej usług chmurowych, nie tylko uruchamianie kodu. Na przykład w chmurze dostępne są bezserwerowe bazy danych z bezserwerowym modelem rozliczeń, w którym płaci się za każde żądanie do bazy, takie jak zapytanie lub wstawienie danych. Opłaty są zwykle zależne od nakładu pracy potrzebnego do obsługi żądania. Na przykład pojedyncze zapytanie zwracające jeden wiersz na podstawie klucza głównego kosztuje mniej niż złożona operacja łącząca wiele tabel i zwracająca tysiące wierszy.

## Tworzenie aplikacji bezserwerowej

Usługa firmy Microsoft do przetwarzania bezserwerowego nosi nazwę Azure Functions.

![Logo Azure Functions](../../../../../translated_images/pl/azure-functions-logo.1cfc8e3204c9c44a.webp)

Poniższy krótki film przedstawia Azure Functions

[![Film przedstawiający Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

✅ Poświęć chwilę na zapoznanie się z omówieniem Azure Functions w [dokumentacji Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Aby tworzyć funkcje Azure Functions, zacznij od aplikacji Azure Functions w wybranym języku. Domyślnie Azure Functions obsługuje języki Python, JavaScript, TypeScript, C#, F#, Java i PowerShell. W tej lekcji dowiesz się, jak napisać aplikację Azure Functions w języku Python.

> 💁 Azure Functions obsługuje również niestandardowe programy obsługi, dzięki czemu możesz pisać funkcje w dowolnym języku obsługującym żądania HTTP, także w starszych językach, takich jak COBOL.

Aplikacje Functions składają się z co najmniej jednego *wyzwalacza* — funkcji reagujących na zdarzenia. W jednej aplikacji Functions możesz mieć wiele wyzwalaczy współdzielących wspólną konfigurację. Na przykład w pliku konfiguracyjnym aplikacji Functions możesz umieścić dane połączenia z usługą IoT Hub, a wszystkie funkcje w aplikacji mogą ich używać do nawiązywania połączenia i nasłuchiwania zdarzeń.

### Zadanie — instalacja narzędzi Azure Functions

> W chwili pisania tego tekstu narzędzia Azure Functions nie działają w pełni z projektami Python na komputerach Apple Silicon. Zamiast tego musisz użyć komputera Mac z procesorem Intel, komputera z systemem Windows lub komputera z systemem Linux.

Jedną z zalet Azure Functions jest możliwość uruchamiania funkcji lokalnie. To samo środowisko uruchomieniowe, które działa w chmurze, można uruchomić na komputerze, co pozwala pisać kod reagujący na wiadomości IoT i uruchamiać go lokalnie. Możesz nawet debugować kod podczas obsługi zdarzeń. Gdy kod będzie gotowy, możesz wdrożyć go w chmurze.

Narzędzia Azure Functions są dostępne jako interfejs wiersza poleceń o nazwie Azure Functions Core Tools.

1. Zainstaluj podstawowe narzędzia Azure Functions, postępując zgodnie z instrukcjami w [dokumentacji Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. Zainstaluj rozszerzenie Azure Functions dla VS Code. Rozszerzenie to umożliwia tworzenie, debugowanie i wdrażanie funkcji Azure. Instrukcje znajdziesz w [dokumentacji rozszerzenia Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) zawierającej instrukcje instalacji tego rozszerzenia w VS Code.

Po wdrożeniu aplikacji Azure Functions w chmurze potrzebuje ona niewielkiej ilości pamięci masowej w chmurze do przechowywania takich elementów jak pliki aplikacji i pliki dziennika. Podczas lokalnego uruchamiania aplikacji Functions nadal musisz łączyć się z pamięcią masową w chmurze, ale zamiast korzystać z rzeczywistej pamięci masowej w chmurze, możesz użyć emulatora o nazwie [Azurite](https://github.com/Azure/Azurite). Działa on lokalnie, ale zachowuje się jak pamięć masowa w chmurze.

> 🎓 Na platformie Azure pamięć masowa używana przez Azure Functions to konto Azure Storage. Na takich kontach można przechowywać pliki, obiekty blob, dane w tabelach lub dane w kolejkach. Jedno konto pamięci masowej może być współdzielone przez wiele aplikacji, na przykład aplikację Functions i aplikację internetową.

1. Azurite to aplikacja Node.js, więc musisz zainstalować Node.js. Instrukcje pobierania i instalacji znajdziesz na [witrynie Node.js](https://nodejs.org/). Jeśli korzystasz z komputera Mac, możesz również zainstalować go za pomocą [Homebrew](https://formulae.brew.sh/formula/node).

1. Zainstaluj Azurite za pomocą następującego polecenia (`npm` to narzędzie instalowane wraz z Node.js):

    ```sh
    npm install -g azurite
    ```

1. Utwórz folder o nazwie `azurite` do przechowywania danych przez Azurite:

    ```sh
    mkdir azurite
    ```

1. Uruchom Azurite, przekazując mu ten nowy folder:

    ```sh
    azurite --location azurite
    ```

    Emulator pamięci masowej Azurite uruchomi się i będzie gotowy do połączenia z lokalnym środowiskiem uruchomieniowym Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### Zadanie — utworzenie projektu Azure Functions

Interfejs wiersza poleceń Azure Functions umożliwia utworzenie nowej aplikacji Functions.

1. Utwórz folder dla aplikacji Functions i przejdź do niego. Nazwij go `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. Utwórz środowisko wirtualne Python w tym folderze:

    ```sh
    python3 -m venv .venv
    ```

1. Aktywuj środowisko wirtualne:

    * W systemie Windows:
        * Jeśli używasz wiersza polecenia lub wiersza polecenia w terminalu Windows, uruchom:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jeśli używasz programu PowerShell, uruchom:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * W systemie macOS lub Linux uruchom:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te polecenia należy uruchamiać z tego samego miejsca, w którym uruchomiono polecenie tworzące środowisko wirtualne. Nigdy nie musisz przechodzić do folderu `.venv` — zawsze uruchamiaj polecenie aktywacji oraz polecenia instalowania pakietów lub uruchamiania kodu z folderu, w którym utworzono środowisko wirtualne.

1. Uruchom następujące polecenie, aby utworzyć w tym folderze aplikację Functions:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    W bieżącym folderze zostaną utworzone trzy pliki:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. Plik `local.settings.json` zawiera ustawienie konta pamięci masowej używanego przez aplikację Functions. Domyślnie to ustawienie jest puste, więc należy je skonfigurować. Aby połączyć się z lokalnym emulatorem pamięci masowej Azurite, ustaw tę wartość na:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. Zainstaluj wymagane pakiety Pip, korzystając z pliku requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Wymagane pakiety Pip muszą znajdować się w tym pliku, aby po wdrożeniu aplikacji Functions w chmurze środowisko uruchomieniowe mogło zainstalować właściwe pakiety.

1. Aby sprawdzić, czy wszystko działa poprawnie, możesz uruchomić środowisko uruchomieniowe Functions. W tym celu uruchom następujące polecenie:

    ```sh
    func start
    ```

    Zobaczysz, że środowisko uruchomieniowe uruchamia się i informuje, że nie znaleziono żadnych wyzwalaczy funkcji (zdarzeń).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ Jeśli pojawi się powiadomienie zapory, zezwól na dostęp, ponieważ `func` aplikacja musi mieć możliwość odczytu i zapisu w sieci.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Możesz zignorować te komunikaty, o ile aplikacja Functions uruchomi się poprawnie i wyświetli listę działających funkcji. Jak wspomniano w [tym pytaniu w witrynie Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) można je zignorować.

1. Zatrzymaj aplikację Functions, naciskając `ctrl+c`.

1. Otwórz bieżący folder w VS Code, uruchamiając VS Code i otwierając ten folder albo wykonując następujące polecenie:

    ```sh
    code .
    ```

    VS Code wykryje projekt Functions i wyświetli powiadomienie o treści:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![Powiadomienie](../../../../../translated_images/pl/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. Upewnij się, że środowisko wirtualne Pythona jest uruchomione w terminalu VS Code. W razie potrzeby zakończ je i uruchom ponownie.

## Utwórz wyzwalacz zdarzeń usługi IoT Hub

Aplikacja Functions to szkielet bezserwerowego kodu. Aby reagować na zdarzenia IoT Hub, możesz dodać do niej wyzwalacz IoT Hub. Wyzwalacz musi połączyć się ze strumieniem komunikatów wysyłanych do punktu końcowego IoT Hub zgodnego z *Event Hubs*.

Usługa IoT Hub bazuje na innej usłudze Azure o nazwie Azure Event Hubs. Event Hubs to usługa umożliwiająca wysyłanie i odbieranie komunikatów. IoT Hub rozszerza jej funkcje o możliwości dla urządzeń IoT. Sposób łączenia się z IoT Hub w celu odczytywania komunikatów jest taki sam jak w przypadku Event Hubs.

✅ Poszukaj informacji: Przeczytaj omówienie usługi Event Hubs w [dokumentacji usługi Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). Jak podstawowe funkcje wypadają w porównaniu z IoT Hub?

Aby urządzenie IoT mogło połączyć się z IoT Hub, musi użyć tajnego klucza, który gwarantuje, że mogą łączyć się tylko dozwolone urządzenia. Ta sama zasada obowiązuje przy łączeniu się w celu odczytywania komunikatów: kod będzie potrzebował parametrów połączenia zawierających tajny klucz oraz szczegóły usługi IoT Hub.

> 💁 Domyślne parametry połączenia, które otrzymujesz, mają uprawnienia **iothubowner** , które zapewniają każdemu używającemu ich kodowi pełne uprawnienia do usługi IoT Hub. Najlepiej łączyć się z najniższym wymaganym poziomem uprawnień. Zostanie to omówione w następnej lekcji.

Po nawiązaniu połączenia przez wyzwalacz kod wewnątrz funkcji będzie wywoływany dla każdego komunikatu wysłanego do IoT Hub, niezależnie od tego, które urządzenie go wysłało. Komunikat zostanie przekazany do wyzwalacza jako parametr.

### Zadanie — pobranie parametrów połączenia punktu końcowego zgodnego z Event Hubs

1. Uruchom w terminalu VS Code następujące polecenie, aby pobrać parametry połączenia punktu końcowego IoT Hub zgodnego z Event Hubs:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

1. W VS Code otwórz plik `local.settings.json` . Dodaj następującą dodatkową wartość wewnątrz sekcji `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    Zastąp `<connection string>` wartością z poprzedniego kroku. Aby uzyskać prawidłowy kod JSON, musisz dodać przecinek na końcu poprzedniego wiersza.

### Zadanie — utworzenie wyzwalacza zdarzeń

Możesz teraz utworzyć wyzwalacz zdarzeń.

1. W terminalu VS Code uruchom następujące polecenie z poziomu folderu `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    Spowoduje to utworzenie nowej funkcji o nazwie `iot-hub-trigger`. Wyzwalacz połączy się z punktem końcowym IoT Hub zgodnym z Event Hubs, więc możesz użyć wyzwalacza Event Hub. Nie ma osobnego wyzwalacza IoT Hub.

Spowoduje to utworzenie folderu wewnątrz folderu `soil-moisture-trigger` o nazwie `iot-hub-trigger` , który będzie zawierał tę funkcję. W folderze znajdą się następujące pliki:

* `__init__.py` — to plik kodu Pythona zawierający wyzwalacz. Zgodnie ze standardową konwencją nazewnictwa plików Pythona folder zostaje w ten sposób modułem Pythona.

    Ten plik będzie zawierał następujący kod:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    Podstawowym elementem wyzwalacza jest funkcja `main` . To właśnie ta funkcja jest wywoływana w odpowiedzi na zdarzenia z IoT Hub. Funkcja ma parametr o nazwie `event` , który zawiera `EventHubEvent`. Za każdym razem, gdy komunikat jest wysyłany do IoT Hub, wywoływana jest ta funkcja, a komunikat jest przekazywany jako `event`, wraz z właściwościami odpowiadającymi adnotacjom omówionym w poprzedniej lekcji.

    The core of this function logs the event.

* `function.json` — zawiera konfigurację wyzwalacza. Główna konfiguracja znajduje się w sekcji o nazwie `bindings`. Powiązanie to połączenie między usługą Azure Functions a innymi usługami Azure. Ta funkcja ma powiązanie wejściowe z event hubem — łączy się z nim i odbiera dane.

    > 💁 Możesz też mieć powiązania wyjściowe, które wysyłają wynik funkcji do innej usługi. Możesz na przykład dodać powiązanie wyjściowe z bazą danych i zwrócić zdarzenie IoT Hub z funkcji, a zostanie ono automatycznie dodane do bazy danych.

    ✅ Poszukaj informacji: Przeczytaj o powiązaniach w dokumentacji [pojęć związanych z wyzwalaczami i powiązaniami Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    Sekcja `bindings` zawiera konfigurację powiązania. Interesujące wartości to:

  * `"type": "eventHubTrigger"` — informuje funkcję, że ma nasłuchiwać zdarzeń z event hubu
  * `"name": "events"` — to nazwa parametru używana dla zdarzeń event hubu. Jest zgodna z nazwą parametru w `main` funkcji w kodzie Pythona.
  * `"direction": "in"` — to powiązanie wejściowe; dane z event hubu trafiają do funkcji
  * `"connection": ""` — określa nazwę ustawienia, z którego należy odczytać parametry połączenia. Podczas lokalnego uruchamiania wartość ustawienia zostanie odczytana z pliku `local.settings.json` .

    > 💁 Parametrów połączenia nie można przechowywać w pliku `function.json` , trzeba je odczytywać z ustawień. Dzięki temu nie ujawnisz ich przypadkowo.

1. Z powodu [błędu w szablonie Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), pole `function.json` ma nieprawidłową wartość dla pola `cardinality` . Zmień wartość tego pola z `many` na `one`:

    ```json
    "cardinality": "one",
    ```

1. Zmień wartość `"connection"` w pliku `function.json` , aby wskazywała nową wartość dodaną do pliku `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 Pamiętaj — musi wskazywać ustawienie, a nie zawierać rzeczywiste parametry połączenia.

1. Parametry połączenia zawierają wartość `eventHubName` , więc wartość tego pola w pliku `function.json` należy wyczyścić. Zmień ją na pusty ciąg:

    ```json
    "eventHubName": "",
    ```

### Zadanie — uruchomienie wyzwalacza zdarzeń

1. Upewnij się, że monitor zdarzeń IoT Hub nie jest uruchomiony. Jeśli działa jednocześnie z aplikacją Functions, aplikacja Functions nie będzie mogła nawiązać połączenia i odbierać zdarzeń.

    > 💁 Wiele aplikacji może łączyć się z punktami końcowymi IoT Hub, używając różnych *grup odbiorców*. Zostaną one omówione w późniejszej lekcji.

1. Aby uruchomić aplikację Functions, wykonaj w terminalu VS Code następujące polecenie

    ```sh
    func start
    ```

    Aplikacja Functions uruchomi się i wykryje funkcję `iot-hub-trigger` . Następnie przetworzy wszystkie zdarzenia wysłane do IoT Hub w ciągu ostatniego dnia.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    Każde wywołanie funkcji zostanie otoczone blokiem `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` w danych wyjściowych, dzięki czemu zobaczysz, ile komunikatów przetworzono podczas każdego wywołania funkcji.

1. Upewnij się, że urządzenie IoT jest uruchomione. W aplikacji Functions zobaczysz nowe komunikaty o wilgotności gleby.

1. Zatrzymaj i uruchom ponownie aplikację Functions. Zobaczysz, że nie przetworzy ponownie wcześniejszych komunikatów — przetworzy tylko nowe.

> 💁 VS Code obsługuje również debugowanie aplikacji Functions. Możesz ustawiać punkty przerwania, klikając margines obok początku wiersza kodu albo umieszczając kursor w wierszu kodu i wybierając *Uruchom —> Przełącz punkt przerwania*, lub naciskając `F9`. Debuger możesz uruchomić, wybierając *Uruchom —> Rozpocznij debugowanie*, naciskając `F5`lub wybierając panel *Uruchamianie i debugowanie* i klikając przycisk **Rozpocznij debugowanie** . Dzięki temu możesz zobaczyć szczegóły przetwarzanych zdarzeń.

#### Rozwiązywanie problemów

* Jeśli pojawi się następujący błąd:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Sprawdź, czy Azurite jest uruchomiony i czy w pliku `AzureWebJobsStorage` ustawiono wartość `local.settings.json` . `UseDevelopmentStorage=true`.

* Jeśli pojawi się następujący błąd:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    Sprawdź, czy w pliku `cardinality` ustawiono wartość `function.json` . `one`.

* Jeśli pojawi się następujący błąd:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    Sprawdź, czy w pliku `eventHubName` ustawiono wartość `function.json` na pusty ciąg.

## Wysyłanie żądań metod bezpośrednich z kodu bezserwerowego

Dotychczas aplikacja Functions nasłuchiwała komunikatów z IoT Hub za pomocą punktu końcowego zgodnego z Event Hubs. Teraz musisz wysyłać polecenia do urządzenia IoT. W tym celu używa się innego połączenia z IoT Hub za pośrednictwem *Registry Manager*. Registry Manager to narzędzie, które pozwala sprawdzić, jakie urządzenia są zarejestrowane w IoT Hub, oraz komunikować się z nimi przez wysyłanie komunikatów z chmury do urządzenia, żądań metod bezpośrednich lub aktualizowanie bliźniaka urządzenia. Możesz też używać go do rejestrowania, aktualizowania i usuwania urządzeń IoT w IoT Hub.

Aby połączyć się z Registry Manager, potrzebujesz parametrów połączenia.

### Zadanie — pobranie parametrów połączenia Registry Manager

1. Aby pobrać parametry połączenia, uruchom następujące polecenie:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. W VS Code otwórz plik `local.settings.json` . Dodaj następującą dodatkową wartość wewnątrz sekcji `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    Zastąp `<connection string>` wartością z poprzedniego kroku. Aby uzyskać prawidłowy kod JSON, musisz dodać przecinek na końcu poprzedniego wiersza.

### Zadanie — wysłanie żądania metody bezpośredniej do urządzenia

1. Zestaw SDK dla Registry Manager jest dostępny jako pakiet Pip. Dodaj następujący wiersz do pliku `requirements.txt` , aby dodać zależność od tego pakietu:

    ```sh
    azure-iot-hub
    ```

1. Upewnij się, że środowisko wirtualne jest aktywne w terminalu VS Code, i uruchom następujące polecenie, aby zainstalować pakiety Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. Dodaj następujące instrukcje importu do pliku `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    Importuje to niektóre biblioteki systemowe, a także biblioteki służące do komunikacji z Registry Manager i wysyłania żądań metod bezpośrednich.

1. Usuń kod z wnętrza metody `main` , ale pozostaw samą metodę.

1. W metodzie `main` dodaj następujący kod:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    Ten kod pobiera treść zdarzenia zawierającą komunikat JSON wysłany przez urządzenie IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. Poniżej dodaj następujący kod:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    Ten kod pobiera z komunikatu poziom wilgotności gleby. Następnie sprawdza tę wartość i, w zależności od niej, tworzy klasę pomocniczą dla żądania metody bezpośredniej `relay_on` lub `relay_off` . Żądanie metody nie wymaga ładunku, więc wysyłany jest pusty dokument JSON.

1. Poniżej dodaj następujący kod:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    Ten kod wczytuje `REGISTRY_MANAGER_CONNECTION_STRING` z pliku `local.settings.json` . Wartości z tego pliku są udostępniane jako zmienne środowiskowe i można je odczytać za pomocą funkcji `os.environ` , która zwraca słownik zawierający wszystkie zmienne środowiskowe.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. Poniżej dodaj następujący kod:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    Ten kod informuje menedżera rejestru, aby wysłał żądanie metody bezpośredniej do urządzenia, które wysłało dane telemetryczne.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Uruchom aplikację Functions i upewnij się, że urządzenie IoT wysyła dane. Zobaczysz przetwarzane wiadomości i wysyłane żądania metod bezpośrednich. Wkładaj czujnik wilgotności gleby do ziemi i wyjmuj go z niej, aby obserwować zmiany wartości oraz włączanie i wyłączanie przekaźnika

> 💁 Ten kod znajdziesz w folderze [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## Wdróż kod bezserwerowy w chmurze

Kod działa już lokalnie, więc następnym krokiem jest wdrożenie aplikacji Functions w chmurze.

### Zadanie — utwórz zasoby w chmurze

Aplikację Functions należy wdrożyć do zasobu Functions App na platformie Azure, w utworzonej dla usługi IoT Hub grupie zasobów. Musisz też utworzyć na platformie Azure konto magazynu, które zastąpi emulowane konto używane lokalnie.

1. Uruchom następujące polecenie, aby utworzyć konto magazynu:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    Zastąp `<storage_name>` nazwą swojego konta magazynu. Musi być ona unikatowa globalnie, ponieważ stanowi część adresu URL używanego do uzyskiwania dostępu do konta magazynu. Nazwa może zawierać wyłącznie małe litery i cyfry, bez innych znaków, i może mieć maksymalnie 24 znaki. Użyj na przykład `sms` i dodaj na końcu unikatowy identyfikator, na przykład losowe słowa lub swoje imię.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. Uruchom następujące polecenie, aby utworzyć aplikację Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    Zastąp `<location>` lokalizacją używaną podczas tworzenia grupy zasobów w poprzedniej lekcji.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### Zadanie — prześlij ustawienia aplikacji

Podczas tworzenia aplikacji Functions zapisano niektóre ustawienia w pliku `local.settings.json` z parametrami połączenia z usługą IoT Hub. Należy je zapisać w ustawieniach aplikacji w aplikacji Function App na platformie Azure, aby kod mógł z nich korzystać.

> 🎓 Plik `local.settings.json` służy wyłącznie do lokalnych ustawień programistycznych i nie należy umieszczać go w systemie kontroli kodu źródłowego, takim jak GitHub. Po wdrożeniu w chmurze używa się ustawień aplikacji. Ustawienia aplikacji to pary klucz/— wartość przechowywane w chmurze i odczytywane ze zmiennych środowiskowych przez kod albo środowisko uruchomieniowe podczas łączenia kodu z usługą IoT Hub.

1. Uruchom następujące polecenie, aby ustawić ustawienie `IOT_HUB_CONNECTION_STRING` w ustawieniach aplikacji aplikacji Functions:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    Zastąp `<functions_app_name>` nazwą wybraną dla aplikacji Functions.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. Powtórz powyższy krok, ale ustaw wartość `REGISTRY_MANAGER_CONNECTION_STRING` na odpowiednią wartość z pliku `local.settings.json` .

Po uruchomieniu tych poleceń zostanie również wyświetlona lista wszystkich ustawień aplikacji dla aplikacji Function App. Możesz jej użyć, aby sprawdzić, czy wartości zostały ustawione poprawnie.

> 💁 Zobaczysz, że wartość dla `AzureWebJobsStorage`jest już ustawiona. W pliku `local.settings.json` ustawiono wartość umożliwiającą korzystanie z lokalnego emulatora magazynu. Podczas tworzenia aplikacji Functions przekazano konto magazynu jako parametr, a ta wartość została automatycznie ustawiona w tym ustawieniu.

### Zadanie — wdróż aplikację Functions w chmurze

Aplikacja Functions jest już gotowa, więc można wdrożyć kod.

1. Uruchom następujące polecenie z terminala VS Code, aby opublikować aplikację Functions:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    Zastąp `<functions_app_name>` nazwą wybraną dla aplikacji Functions.

Kod zostanie spakowany i wysłany do aplikacji Functions, gdzie zostanie wdrożony i uruchomiony. Pojawi się wiele komunikatów w konsoli, a na końcu potwierdzenie wdrożenia i lista wdrożonych funkcji. W tym przypadku lista będzie zawierać tylko wyzwalacz.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

Upewnij się, że urządzenie IoT jest uruchomione. Zmień poziom wilgotności, regulując wilgotność gleby albo wkładając czujnik do ziemi i wyjmując go z niej. Zobaczysz, że przekaźnik włącza się i wyłącza wraz ze zmianą wilgotności gleby.

---

## 🚀 Wyzwanie

W poprzedniej lekcji kontrolowano czas działania przekaźnika, rezygnując z subskrypcji wiadomości MQTT, gdy przekaźnik był włączony, a także przez krótki czas po jego wyłączeniu. Nie możesz tutaj zastosować tej metody — nie możesz zrezygnować z subskrypcji wyzwalacza IoT Hub.

Zastanów się nad różnymi sposobami rozwiązania tego problemu w aplikacji Functions.

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## Powtórka i samodzielna nauka

* Przeczytaj o przetwarzaniu bezserwerowym na stronie [Przetwarzanie bezserwerowe w Wikipedii](https://wikipedia.org/wiki/Serverless_computing)
* Przeczytaj o korzystaniu z rozwiązań bezserwerowych na platformie Azure, w tym o dodatkowych przykładach, w artykule [Przejdź na rozwiązania bezserwerowe dla IoT — wpis na blogu Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Dowiedz się więcej o Azure Functions na kanale [Azure Functions w YouTube](https://www.youtube.com/c/AzureFunctions)

## Zadanie

[Dodaj ręczne sterowanie przekaźnikiem](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->