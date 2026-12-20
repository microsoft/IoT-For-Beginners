# Połącz swoje urządzenie z Internetem

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-4.7344e074ea68fa54.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ta lekcja została przeprowadzona w ramach [serii Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) organizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcja składała się z dwóch filmów — godzinnej lekcji i godzinnych konsultacji, podczas których dokładniej omówiono wybrane zagadnienia i udzielono odpowiedzi na pytania.

[![Lekcja 4: Połącz swoje urządzenie z Internetem](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcja 4: Połącz swoje urządzenie z Internetem — konsultacje](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknij powyższe obrazy, aby obejrzeć filmy

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Wprowadzenie

Litera **I** w skrócie IoT oznacza **Internet** — łączność z chmurą i usługi, które umożliwiają wiele funkcji urządzeń IoT: od zbierania pomiarów z czujników podłączonych do urządzenia po wysyłanie komunikatów sterujących siłownikami. Urządzenia IoT zwykle łączą się z pojedynczą usługą IoT w chmurze za pomocą standardowego protokołu komunikacyjnego, a ta usługa jest połączona z pozostałymi elementami aplikacji IoT — od usług AI podejmujących inteligentne decyzje na podstawie danych po aplikacje internetowe służące do sterowania lub raportowania.

> 🎓 Dane zebrane przez czujniki i wysłane do chmury nazywamy telemetrią.

Urządzenia IoT mogą odbierać komunikaty z chmury. Często zawierają one polecenia, czyli instrukcje wykonania czynności — wewnętrznie (takiej jak ponowne uruchomienie lub aktualizacja oprogramowania układowego), albo za pomocą siłownika (na przykład włączenie światła).

W tej lekcji przedstawimy niektóre protokoły komunikacyjne, których urządzenia IoT mogą używać do łączenia się z chmurą, oraz rodzaje danych, które mogą wysyłać lub odbierać. Praktycznie wykorzystasz oba te elementy, dodając sterowanie przez Internet do swojej lampki nocnej i przenosząc logikę sterowania diodą LED do kodu „serwera” uruchamianego lokalnie.

W tej lekcji omówimy:

* [Protokoły komunikacyjne](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Polecenia](#commands)

## Protokoły komunikacyjne

Urządzenia IoT wykorzystują wiele popularnych protokołów komunikacyjnych do komunikacji z Internetem. Najpopularniejsze opierają się na modelu komunikatów typu publikowanie/–subskrypcja, obsługiwanym przez pewien rodzaj brokera. Urządzenia IoT łączą się z brokerem, publikują telemetrię i subskrybują polecenia. Usługi w chmurze również łączą się z brokerem, subskrybują wszystkie komunikaty telemetryczne i publikują polecenia kierowane do konkretnych urządzeń lub ich grup.

![Urządzenia IoT łączą się z brokerem, publikują telemetrię i subskrybują polecenia. Usługi w chmurze łączą się z brokerem, subskrybują wszystkie komunikaty telemetryczne i wysyłają polecenia do określonych urządzeń.](../../../../../translated_images/pl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT to najpopularniejszy protokół komunikacyjny dla urządzeń IoT i jest tematem tej lekcji. Inne protokoły to między innymi AMQP i HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) to lekki, otwarty standard komunikacyjny, który umożliwia wysyłanie komunikatów między urządzeniami. Został zaprojektowany w 1999 roku do monitorowania rurociągów naftowych, a 15 lat później IBM udostępnił go jako otwarty standard.

MQTT opiera się na jednym brokerze i wielu klientach. Wszyscy klienci łączą się z brokerem, który kieruje komunikaty do odpowiednich klientów. Komunikaty są kierowane za pomocą nazwanych tematów, a nie wysyłane bezpośrednio do poszczególnych klientów. Klient może publikować w temacie, a wszystkie klienty, które go subskrybują, otrzymają komunikat.

![Urządzenie IoT publikujące telemetrię w /temacie telemetrycznym, który subskrybuje usługa w chmurze](../../../../../translated_images/pl/mqtt.cbf7f21d9adc3e17.webp)

✅ Zbadaj ten temat. Jeśli masz wiele urządzeń IoT, jak możesz zagwarantować, że broker MQTT obsłuży wszystkie komunikaty?

### Połącz urządzenie IoT z MQTT

Pierwszym krokiem do dodania sterowania przez Internet do lampki nocnej jest połączenie jej z brokerem MQTT.

#### Zadanie

Połącz urządzenie z brokerem MQTT.

W tej części lekcji połączysz lampkę nocną IoT z Internetem, aby można było zdalnie nią sterować. W dalszej części lekcji urządzenie IoT wyśle przez MQTT do publicznego brokera MQTT komunikat telemetryczny z poziomem natężenia światła. Odbierze go napisany przez Ciebie kod serwera. Sprawdzi on poziom natężenia światła i odeśle urządzeniu komunikat z poleceniem włączenia lub wyłączenia diody LED.

Przykładem zastosowania takiego rozwiązania w praktyce może być zbieranie danych z wielu czujników światła, zanim zapadnie decyzja o włączeniu oświetlenia w miejscu z dużą liczbą lamp, na przykład na stadionie. Dzięki temu światła nie zostaną włączone, jeśli chmurą lub ptakiem zasłonięty zostanie tylko jeden czujnik, a pozostałe wykryją wystarczającą ilość światła.

✅ W jakich innych sytuacjach przed wysłaniem poleceń trzeba ocenić dane z wielu czujników?

Zamiast zajmować się złożonym konfigurowaniem brokera MQTT w ramach tego zadania, możesz skorzystać z publicznego serwera testowego, który uruchamia [Eclipse Mosquitto](https://www.mosquitto.org), brokera MQTT o otwartym kodzie źródłowym. Ten broker testowy jest publicznie dostępny pod adresem [test.mosquitto.org](https://test.mosquitto.org)i nie wymaga zakładania konta, dzięki czemu świetnie nadaje się do testowania klientów i serwerów MQTT.

> 💁 Ten broker testowy jest publiczny i niezabezpieczony. Każdy może nasłuchiwać publikowanych przez Ciebie komunikatów, dlatego nie należy używać go do przesyłania danych, które powinny pozostać prywatne

![Schemat przepływu w zadaniu: odczyt i sprawdzanie poziomu natężenia światła oraz sterowanie diodą LED](../../../../../translated_images/pl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Wykonaj odpowiednie poniższe czynności, aby połączyć urządzenie z brokerem MQTT:

* [Arduino — Wio Terminal](wio-terminal-mqtt.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-mqtt.md)

### Bliższe omówienie MQTT

Tematy mogą mieć hierarchiczną strukturę, a klienci mogą subskrybować różne poziomy hierarchii za pomocą symboli wieloznacznych. Możesz na przykład wysyłać komunikaty telemetryczne dotyczące temperatury do `/telemetry/temperature` tematu, a komunikaty dotyczące wilgotności do `/telemetry/humidity` tematu, a następnie w aplikacji w chmurze subskrybować `/telemetry/*` temat, aby otrzymywać komunikaty telemetryczne dotyczące zarówno temperatury, jak i wilgotności.

Komunikaty można wysyłać z określonym poziomem jakości usługi (QoS), który określa gwarancję dostarczenia komunikatu.

* Co najwyżej raz — komunikat jest wysyłany tylko raz, a klient i broker nie podejmują dodatkowych działań, by potwierdzić jego dostarczenie (wysyłanie bez potwierdzenia).
* Co najmniej raz — nadawca wielokrotnie ponawia wysyłanie komunikatu, aż otrzyma potwierdzenie (dostarczenie potwierdzone).
* Dokładnie raz — nadawca i odbiorca przeprowadzają dwustopniowe uzgadnianie, aby zagwarantować, że odbiorca otrzyma tylko jedną kopię komunikatu (dostarczenie gwarantowane).

✅ W jakich sytuacjach potrzebne może być dostarczenie gwarantowane zamiast wysyłania bez potwierdzenia?

Choć nazwa oznacza Message Queueing (co rozwija skrót MQTT), protokół ten nie obsługuje kolejek komunikatów. Oznacza to, że po rozłączeniu i ponownym połączeniu klient nie otrzyma komunikatów wysłanych w czasie rozłączenia, z wyjątkiem tych, których przetwarzanie rozpoczął już z użyciem mechanizmu QoS. Komunikatom można ustawić flagę zachowania. Jeśli jest ustawiona, broker MQTT przechowa ostatni komunikat wysłany w danym temacie z tą flagą i wyśle go do wszystkich klientów, które później zasubskrybują ten temat. Dzięki temu klienci zawsze otrzymają najnowszy komunikat.

MQTT obsługuje również funkcję keep alive, która sprawdza, czy połączenie nadal działa podczas długich przerw między komunikatami.

> 🦟 [Mosquitto od Eclipse Foundation](https://mosquitto.org) udostępnia bezpłatny broker MQTT, który możesz uruchomić samodzielnie, aby eksperymentować z MQTT, a także publiczny broker MQTT do testowania kodu, dostępny pod adresem [test.mosquitto.org](https://test.mosquitto.org).

Połączenia MQTT mogą być publiczne i otwarte albo szyfrowane i zabezpieczone nazwami użytkowników i hasłami lub certyfikatami.

> 💁 MQTT komunikuje się za pośrednictwem TCP/IP, tego samego podstawowego protokołu sieciowego co HTTP, ale przez inny port. Możesz też używać MQTT przez websockets, aby komunikować się z aplikacjami internetowymi działającymi w przeglądarce, lub w sytuacjach, gdy zapory sieciowe albo inne reguły sieciowe blokują standardowe połączenia MQTT.

## Telemetria

Słowo „telemetria” pochodzi od greckich rdzeni oznaczających zdalny pomiar. Telemetria to gromadzenie danych z czujników i wysyłanie ich do chmury.

> 💁 Jedno z pierwszych urządzeń telemetrycznych wynaleziono we Francji w 1874 roku. Przesyłało ono w czasie rzeczywistym dane o pogodzie i pokrywie śnieżnej z Mont Blanc do Paryża. Wykorzystywało przewody, ponieważ technologie bezprzewodowe nie były wówczas dostępne.

Wróćmy do przykładu inteligentnego termostatu z Lekcji 1.

![Termostat połączony z Internetem, korzystający z wielu czujników pokojowych](../../../../../translated_images/pl/telemetry.21e5d8b97649d2eb.webp)

Termostat ma czujniki temperatury do zbierania danych telemetrycznych. Najprawdopodobniej ma jeden wbudowany czujnik temperatury i może łączyć się z wieloma zewnętrznymi czujnikami temperatury za pomocą protokołu bezprzewodowego, takiego jak [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Przykładowe dane telemetryczne, które mógłby wysyłać:

| Nazwa | Wartość | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperatura zmierzona przez wbudowany czujnik temperatury termostatu |
| `livingroom_temperature` | 19°C | Temperatura zmierzona przez zdalny czujnik temperatury o nazwie `livingroom` wskazującej pomieszczenie, w którym się znajduje |
| `bedroom_temperature` | 21°C | Temperatura zmierzona przez zdalny czujnik temperatury o nazwie `bedroom` wskazującej pomieszczenie, w którym się znajduje |

Usługa w chmurze może następnie wykorzystać te dane telemetryczne do podejmowania decyzji o tym, jakie polecenia wysłać, aby sterować ogrzewaniem.

### Wysyłanie telemetrii z urządzenia IoT

Kolejnym krokiem do dodania sterowania przez Internet do lampki nocnej jest wysyłanie danych telemetrycznych o poziomie natężenia światła do brokera MQTT w temacie telemetrycznym.

#### Zadanie — wysyłanie telemetrii z urządzenia IoT

Wysyłaj dane telemetryczne o poziomie natężenia światła do brokera MQTT.

Dane są wysyłane w formacie JSON — skrót od JavaScript Object Notation — standardzie kodowania danych tekstowych w postaci par/klucz–wartość.

✅ Jeśli nie znasz jeszcze formatu JSON, możesz dowiedzieć się o nim więcej w [dokumentacji JSON.org](https://www.json.org/).

Wykonaj odpowiednie poniższe czynności, aby wysyłać telemetrię z urządzenia do brokera MQTT:

* [Arduino — Wio Terminal](wio-terminal-telemetry.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-telemetry.md)

### Odbieranie telemetrii z brokera MQTT

Wysyłanie telemetrii nie ma sensu, jeśli po drugiej stronie nikt jej nie nasłuchuje. Dane telemetryczne dotyczące poziomu natężenia światła muszą być odbierane i przetwarzane przez odpowiedni program. Taki kod „serwera” można wdrożyć w usłudze w chmurze jako część większej aplikacji IoT, ale tutaj uruchomisz go lokalnie na komputerze (lub na swoim Pi, jeśli programujesz bezpośrednio na nim). Kod serwera to aplikacja w języku Python, która nasłuchuje komunikatów MQTT zawierających dane o poziomie natężenia światła. W dalszej części lekcji sprawisz, że będzie ona odpowiadać komunikatem z poleceniem włączenia lub wyłączenia diody LED.

✅ Zbadaj ten temat: co dzieje się z komunikatami MQTT, jeśli nikt ich nie nasłuchuje?

#### Instalowanie Pythona i VS Code

Jeśli Python i VS Code nie są zainstalowane lokalnie, musisz zainstalować oba te programy, aby napisać kod serwera. Jeśli używasz wirtualnego urządzenia IoT lub pracujesz na Raspberry Pi, możesz pominąć ten krok, ponieważ oba programy powinny być już zainstalowane i skonfigurowane.

##### Zadanie — zainstaluj Pythona i VS Code

Zainstaluj Pythona i VS Code.

1. Zainstaluj Pythona. Instrukcje instalacji najnowszej wersji Pythona znajdziesz na stronie [pobrań Pythona](https://www.python.org/downloads/) .

1. Zainstaluj Visual Studio Code (VS Code). To edytor, którego będziesz używać do pisania kodu w języku Python dla urządzenia wirtualnego. Instrukcje instalacji VS Code znajdziesz w [dokumentacji VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Jeśli wolisz korzystać z innego narzędzia, możesz użyć dowolnego środowiska IDE lub edytora Pythona podczas tych lekcji. Instrukcje będą jednak oparte na korzystaniu z VS Code.

1. Zainstaluj rozszerzenie Pylance dla VS Code. To rozszerzenie zapewnia obsługę języka Python w VS Code. Instrukcje jego instalacji znajdziesz w [dokumentacji rozszerzenia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Konfigurowanie wirtualnego środowiska Pythona

Jedną z przydatnych funkcji Pythona jest możliwość instalowania [pakietów pip](https://pypi.org) — są to pakiety kodu napisane przez inne osoby i opublikowane w Internecie. Pakiet pip można zainstalować na komputerze jednym poleceniem, a następnie używać go w swoim kodzie. Za pomocą pip zainstalujesz pakiet umożliwiający komunikację przez MQTT.

Domyślnie po zainstalowaniu pakietu jest on dostępny na całym komputerze, co może prowadzić do problemów z wersjami pakietów — na przykład jedna aplikacja może zależeć od wersji pakietu, która przestaje działać po zainstalowaniu nowej wersji na potrzeby innej aplikacji. Aby obejść ten problem, możesz użyć [wirtualnego środowiska Python](https://docs.python.org/3/library/venv.html), czyli kopii Pythona w osobnym folderze. Po zainstalowaniu pakietów pip będą one dostępne tylko w tym folderze.

##### Zadanie — skonfiguruj wirtualne środowisko Python

Skonfiguruj wirtualne środowisko Python i zainstaluj pakiety MQTT za pomocą pip.

1. W terminalu lub wierszu polecenia uruchom poniższe polecenie w wybranej lokalizacji, aby utworzyć nowy katalog i przejść do niego:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Teraz uruchom poniższe polecenie, aby utworzyć wirtualne środowisko w folderze `.venv` folderze

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Musisz jawnie wywołać `python3` aby utworzyć wirtualne środowisko, na wypadek gdyby oprócz Pythona 3 był zainstalowany Python 2 (najnowsza wersja). Jeśli masz zainstalowanego Pythona 2, wywołanie `python` uruchomi Pythona 2 zamiast Pythona 3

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

    * W systemie macOS lub Linux uruchom:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te polecenia należy uruchamiać z tej samej lokalizacji, w której uruchomiono polecenie tworzące wirtualne środowisko. Nigdy nie musisz przechodzić do folderu `.venv` — zawsze uruchamiaj polecenie aktywacji oraz polecenia instalujące pakiety lub uruchamiające kod z folderu, w którym znajdowałeś się podczas tworzenia wirtualnego środowiska.

1. Po aktywowaniu wirtualnego środowiska domyślne polecenie `python` uruchomi wersję Pythona, za pomocą której utworzono wirtualne środowisko. Uruchom poniższe polecenie, aby sprawdzić wersję:

    ```sh
    python --version
    ```

    Wynik będzie podobny do następującego:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Używaj obecnie wspieranej wersji Pythona. Paho-MQTT 2 wymaga Pythona w wersji 3.7 lub nowszej. Jeśli masz zbyt starą wersję Pythona, zainstaluj wspieraną wersję i utwórz ponownie to wirtualne środowisko.

1. Uruchom poniższe polecenia, aby zainstalować pakiet pip dla [Paho-MQTT](https://pypi.org/project/paho-mqtt/), popularnej biblioteki MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ten pakiet pip zostanie zainstalowany tylko w wirtualnym środowisku i nie będzie dostępny poza nim.

#### Napisz kod serwera

Kod serwera można teraz napisać w Pythonie.

##### Zadanie — napisz kod serwera

Napisz kod serwera.

1. W terminalu lub wierszu polecenia uruchom poniższe polecenie w wirtualnym środowisku, aby utworzyć plik Pythona o nazwie `app.py`:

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

1. Po uruchomieniu VS Code aktywuje wirtualne środowisko Python. Informację o tym zobaczysz na dolnym pasku stanu:

    ![VS Code z wybranym wirtualnym środowiskiem](../../../../../translated_images/pl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jeśli terminal VS Code był już uruchomiony podczas startu VS Code, wirtualne środowisko nie będzie w nim aktywne. Najłatwiej zamknąć terminal, używając przycisku **Zakończ aktywne wystąpienie terminala** :

    ![Przycisk VS Code „Zakończ aktywne wystąpienie terminala”](../../../../../translated_images/pl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Uruchom nowy terminal VS Code, wybierając *Terminal —> Nowy terminal albo naciskając `` CTRL+` ``. W nowym terminalu zostanie załadowane wirtualne środowisko, a polecenie jego aktywacji będzie widoczne w terminalu. Nazwa wirtualnego środowiska (`.venv`) będzie również widoczna w wierszu polecenia:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otwórz plik `app.py` w eksploratorze VS Code i dodaj poniższy kod:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Zastąp `<ID>` w wierszu 6 unikatowym identyfikatorem użytym podczas tworzenia kodu urządzenia.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. W terminalu VS Code uruchom poniższe polecenie, aby uruchomić aplikację Python:

    ```sh
    python app.py
    ```

    Aplikacja zacznie nasłuchiwać wiadomości z urządzenia IoT.

1. Upewnij się, że urządzenie działa i wysyła komunikaty telemetryczne. Zmieniaj poziom oświetlenia wykrywany przez urządzenie fizyczne lub wirtualne. Odbierane wiadomości będą wyświetlane w terminalu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Plik app.py w wirtualnym środowisku nightlight musi działać, aby plik app.py w wirtualnym środowisku nightlight-server mógł odbierać wysyłane wiadomości.

> 💁 Ten kod znajdziesz w folderze [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Jak często należy wysyłać dane telemetryczne?

Ważną kwestią dotyczącą telemetrii jest częstotliwość pomiarów i wysyłania danych. Odpowiedź brzmi: to zależy. Częste pomiary pozwalają szybciej reagować na zmiany, ale zużywają więcej energii, wymagają większej przepustowości, generują więcej danych i potrzebują większych zasobów chmurowych do przetwarzania. Pomiary muszą być wystarczająco częste, ale nie przesadnie częste.

W przypadku termostatu pomiar co kilka minut prawdopodobnie w zupełności wystarczy, ponieważ temperatura nie zmienia się zbyt często. Jeśli pomiary będą wykonywane tylko raz dziennie, możesz ogrzewać dom do temperatury nocnej w środku słonecznego dnia. Z kolei pomiar co sekundę oznaczałby tysiące niepotrzebnie powielonych odczytów temperatury, które obciążałyby łącze internetowe i przepustowość użytkowników (co stanowi problem dla osób z ograniczonym pakietem danych), zużywałyby więcej energii, co może być problemem w przypadku urządzeń zasilanych bateryjnie, takich jak zdalne czujniki, a także zwiększałyby koszty zasobów chmurowych dostawcy potrzebnych do ich przetwarzania i przechowywania.

Jeśli monitorujesz dane dotyczące maszyn w fabryce, których awaria mogłaby spowodować katastrofalne szkody i straty rzędu milionów dolarów, pomiary wykonywane kilka razy na sekundę mogą być konieczne. Lepiej zużyć więcej przepustowości, niż przeoczyć dane telemetryczne wskazujące, że maszynę trzeba zatrzymać i naprawić, zanim się zepsuje.

> 💁 W takiej sytuacji możesz rozważyć użycie urządzenia brzegowego, które najpierw przetworzy dane telemetryczne, aby ograniczyć zależność od Internetu.

### Utrata łączności

Połączenia internetowe bywają zawodne, a przerwy w działaniu są częste. Co powinno zrobić w takich okolicznościach urządzenie IoT — utracić dane czy przechować je do czasu przywrócenia łączności? Odpowiedź znów brzmi: to zależy.

W przypadku termostatu dane można prawdopodobnie odrzucić po wykonaniu nowego pomiaru temperatury. System grzewczy nie musi wiedzieć, że 20 minut temu było 20,5°C, jeśli teraz temperatura wynosi 19°C — to aktualna temperatura decyduje o tym, czy ogrzewanie ma być włączone.

W przypadku maszyn warto zachowywać dane, zwłaszcza jeśli służą do wykrywania trendów. Istnieją modele uczenia maszynowego, które wykrywają anomalie w strumieniach danych, analizując dane z określonego przedziału czasu (na przykład z ostatniej godziny) i wyszukując nietypowe wartości. Często wykorzystuje się to do konserwacji predykcyjnej: szuka się oznak, że coś może się wkrótce zepsuć, aby naprawić to lub wymienić, zanim do tego dojdzie. Możesz chcieć wysyłać wszystkie dane telemetryczne z maszyny, aby można je było przetworzyć pod kątem wykrywania anomalii. Gdy urządzenie IoT ponownie połączy się z Internetem, wyśle wtedy wszystkie dane telemetryczne zebrane podczas przerwy w połączeniu.

Projektanci urządzeń IoT powinni też rozważyć, czy urządzenia będą przydatne podczas przerwy w dostępie do Internetu lub utraty sygnału spowodowanej lokalizacją. Inteligentny termostat powinien móc podejmować ograniczone decyzje dotyczące sterowania ogrzewaniem, jeśli z powodu awarii nie może wysyłać danych telemetrycznych do chmury.

[![To ferrari zostało unieruchomione, ponieważ ktoś próbował je zaktualizować pod ziemią, gdzie nie ma zasięgu sieci komórkowej](../../../../../translated_images/pl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT obsługiwało utratę łączności, kod urządzenia i serwera musi odpowiadać za dostarczanie wiadomości, jeśli jest to konieczne. Można na przykład wymagać, aby na każdą wysłaną wiadomość odpowiadała kolejna wiadomość na temacie odpowiedzi, a jeśli odpowiedź nie nadejdzie, ręcznie umieszczać wiadomości w kolejce do późniejszego ponownego wysłania.

## Polecenia

Polecenia to wiadomości wysyłane z chmury do urządzenia, które instruują je, co ma zrobić. Najczęściej polega to na sterowaniu jakimś wyjściem za pomocą elementu wykonawczego, ale polecenie może też dotyczyć samego urządzenia, na przykład jego ponownego uruchomienia albo zebrania dodatkowych danych telemetrycznych i odesłania ich w odpowiedzi na polecenie.

![Termostat połączony z Internetem, który otrzymuje polecenie włączenia ogrzewania](../../../../../translated_images/pl/commands.d6c06bbbb3a02cce.webp)

Termostat może otrzymać z chmury polecenie włączenia ogrzewania. Jeśli na podstawie danych telemetrycznych ze wszystkich czujników usługa chmurowa zdecyduje, że ogrzewanie powinno być włączone, wyśle odpowiednie polecenie.

### Wysyłanie poleceń do brokera MQTT

Kolejnym krokiem w tworzeniu sterowanej przez Internet lampki nocnej jest dodanie do kodu serwera wysyłania poleceń do urządzenia IoT, aby sterować światłem na podstawie wykrywanego przez nie poziomu oświetlenia.

1. Otwórz kod serwera w VS Code

1. Dodaj poniższy wiersz po deklaracji `client_telemetry_topic` aby określić temat, na który mają być wysyłane polecenia:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Dodaj poniższy kod na końcu funkcji `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Ten kod wysyła do tematu poleceń wiadomość JSON z wartością `led_on` ustawioną na true lub false, zależnie od tego, czy poziom oświetlenia jest niższy niż 300. Jeśli jest niższy niż 300, wysyłana jest wartość true, która instruuje urządzenie, aby włączyło diodę LED.

1. Uruchom kod tak jak poprzednio

1. Zmieniaj poziom oświetlenia wykrywany przez urządzenie fizyczne lub wirtualne. Odbierane wiadomości i wysyłane polecenia będą wyświetlane w terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dane telemetryczne i polecenia są wysyłane na pojedynczy temat. Oznacza to, że dane telemetryczne z wielu urządzeń będą widoczne na tym samym temacie telemetrycznym, a polecenia dla wielu urządzeń — na tym samym temacie poleceń. Jeśli chcesz wysyłać polecenie do konkretnego urządzenia, możesz użyć wielu tematów, których nazwy zawierają unikatowy identyfikator urządzenia, na przykład `/commands/device1`, `/commands/device2`. Dzięki temu urządzenie może nasłuchiwać wiadomości przeznaczonych tylko dla niego.

> 💁 Ten kod znajdziesz w folderze [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obsługa poleceń na urządzeniu IoT

Skoro serwer wysyła już polecenia, możesz dodać do urządzenia IoT kod, który będzie je obsługiwał i sterował diodą LED.

Wykonaj odpowiedni poniższy krok, aby nasłuchiwać poleceń z brokera MQTT:

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-commands.md)

Po napisaniu i uruchomieniu tego kodu poeksperymentuj ze zmianą poziomu oświetlenia. Obserwuj dane wyjściowe serwera i urządzenia oraz diodę LED podczas zmieniania poziomu oświetlenia.

### Utrata łączności

Co powinna zrobić usługa chmurowa, jeśli musi wysłać polecenie do urządzenia IoT, które jest offline? Odpowiedź znów brzmi: to zależy.

Jeśli najnowsze polecenie zastępuje wcześniejsze, wcześniejsze można prawdopodobnie zignorować. Jeśli usługa chmurowa wyśle polecenie włączenia ogrzewania, a następnie polecenie jego wyłączenia, polecenie włączenia można zignorować i nie wysyłać go ponownie.

Jeśli polecenia muszą być przetwarzane po kolei, na przykład podnieś ramię robota, a następnie zamknij chwytak, należy wysłać je we właściwej kolejności po przywróceniu łączności.

✅ Jak urządzenie lub kod serwera mogą w razie potrzeby zagwarantować, że polecenia będą zawsze wysyłane i obsługiwane po kolei za pośrednictwem MQTT?

---

## 🚀 Wyzwanie

Wyzwanie z trzech poprzednich lekcji polegało na wymienieniu jak największej liczby urządzeń IoT znajdujących się w domu, szkole lub miejscu pracy oraz ustaleniu, czy są oparte na mikrokontrolerach, komputerach jednopłytkowych, czy też na połączeniu obu tych rozwiązań. Zastanów się również, jakich czujników i elementów wykonawczych używają.

Zastanów się, jakie wiadomości te urządzenia mogą wysyłać lub odbierać. Jakie dane telemetryczne wysyłają? Jakie wiadomości lub polecenia mogą otrzymywać? Czy uważasz, że są bezpieczne?

## Test po lekcji

[Test po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Powtórka i samodzielna nauka

Przeczytaj więcej o MQTT na [stronie MQTT w Wikipedii](https://wikipedia.org/wiki/MQTT).

Spróbuj uruchomić własny broker MQTT za pomocą [Mosquitto](https://www.mosquitto.org) i połącz się z nim z urządzenia IoT oraz kodu serwera.

> 💁 Wskazówka — domyślnie Mosquitto nie zezwala na połączenia anonimowe (czyli połączenia bez nazwy użytkownika i hasła), ani na połączenia spoza komputera, na którym jest uruchomiony.
> Możesz to naprawić, używając [`mosquitto.conf` pliku konfiguracyjnego](https://www.mosquitto.org/man/mosquitto-conf-5.html) z następującą zawartością:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadanie

[Porównaj MQTT z innymi protokołami komunikacyjnymi, wskazując podobieństwa i różnice](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->