# Połącz urządzenie z Internetem

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-4.7344e074ea68fa54.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ta lekcja została przeprowadzona w ramach serii [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) organizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcja składała się z 2 filmów — godzinnej lekcji i godzinnych konsultacji, podczas których dokładniej omówiono wybrane zagadnienia i udzielono odpowiedzi na pytania.

[![Lekcja 4: Połącz urządzenie z Internetem](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcja 4: Połącz urządzenie z Internetem — konsultacje](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknij powyższe obrazy, aby obejrzeć filmy

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Wprowadzenie

Litera **I** w skrócie IoT oznacza **Internet** — czyli łączność z chmurą i usługi, które udostępniają wiele funkcji urządzeń IoT: od zbierania pomiarów z czujników podłączonych do urządzenia po wysyłanie komunikatów sterujących siłownikami. Urządzenia IoT zazwyczaj łączą się z pojedynczą usługą IoT w chmurze za pomocą standardowego protokołu komunikacyjnego, a usługa ta łączy się z pozostałymi elementami aplikacji IoT — od usług AI podejmujących inteligentne decyzje na podstawie danych po aplikacje internetowe służące do sterowania lub raportowania.

> 🎓 Dane zebrane przez czujniki i wysłane do chmury nazywamy telemetrią.

Urządzenia IoT mogą odbierać komunikaty z chmury. Często zawierają one polecenia, czyli instrukcje wykonania jakiejś czynności — wewnątrz urządzenia (na przykład ponownego uruchomienia lub aktualizacji oprogramowania układowego), albo za pomocą siłownika (na przykład włączenia światła).

W tej lekcji poznasz niektóre protokoły komunikacyjne, za pomocą których urządzenia IoT mogą łączyć się z chmurą, oraz rodzaje danych, które mogą wysyłać i odbierać. W praktyce wykorzystasz oba te elementy, dodając sterowanie przez Internet do swojej lampki nocnej i przenosząc logikę sterowania diodą LED do kodu „serwera” uruchamianego lokalnie.

W tej lekcji omówimy:

* [Protokoły komunikacyjne](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrię](#telemetry)
* [Polecenia](#commands)

## Protokoły komunikacyjne

Urządzenia IoT używają wielu popularnych protokołów komunikacyjnych do komunikowania się z Internetem. Najpopularniejsze z nich opierają się na modelu publikowania/i subskrybowania wiadomości za pośrednictwem pewnego rodzaju brokera. Urządzenia IoT łączą się z brokerem, publikują telemetrię i subskrybują polecenia. Usługi w chmurze również łączą się z brokerem, subskrybują wszystkie wiadomości telemetryczne i publikują polecenia kierowane do konkretnych urządzeń lub ich grup.

![Urządzenia IoT łączą się z brokerem, publikują telemetrię i subskrybują polecenia. Usługi w chmurze łączą się z brokerem, subskrybują wszystkie wiadomości telemetryczne i wysyłają polecenia do konkretnych urządzeń.](../../../../../translated_images/pl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT jest najpopularniejszym protokołem komunikacyjnym dla urządzeń IoT i został omówiony w tej lekcji. Inne protokoły to AMQP i HTTP/oraz HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) to lekki, otwarty standard protokołu przesyłania wiadomości między urządzeniami. Został opracowany w 1999 roku do monitorowania rurociągów naftowych, a 15 lat później został udostępniony przez IBM jako otwarty standard.

MQTT wykorzystuje jednego brokera i wielu klientów. Wszyscy klienci łączą się z brokerem, który przekazuje wiadomości odpowiednim klientom. Wiadomości są kierowane za pomocą nazwanych tematów, a nie wysyłane bezpośrednio do pojedynczego klienta. Klient może publikować wiadomości w danym temacie, a wszystkie klienty, które go subskrybują, otrzymają te wiadomości.

![Urządzenie IoT publikujące telemetrię w temacie /telemetry, a usługa w chmurze subskrybująca ten temat](../../../../../translated_images/pl/mqtt.cbf7f21d9adc3e17.webp)

✅ Dowiedz się więcej. Jeśli masz wiele urządzeń IoT, jak możesz zagwarantować, że broker MQTT obsłuży wszystkie wiadomości?

### Połącz urządzenie IoT z MQTT

Pierwszym krokiem do dodania sterowania przez Internet do lampki nocnej jest połączenie jej z brokerem MQTT.

#### Zadanie

Połącz urządzenie z brokerem MQTT.

W tej części lekcji połączysz lampkę nocną IoT z Internetem, aby można było sterować nią zdalnie. Później urządzenie IoT wyśle przez MQTT wiadomość telemetryczną z poziomem natężenia światła do publicznego brokera MQTT. Odbierze ją napisany przez Ciebie kod serwera, który sprawdzi poziom natężenia światła i odeśle do urządzenia wiadomość z poleceniem włączenia lub wyłączenia diody LED.

Przykładem zastosowania takiego rozwiązania w praktyce może być gromadzenie danych z wielu czujników światła przed podjęciem decyzji o włączeniu oświetlenia w miejscu, gdzie jest wiele lamp, na przykład na stadionie. Pozwoliłoby to uniknąć włączenia oświetlenia, gdy chmura lub ptak zasłoni tylko jeden czujnik, a pozostałe wykryją wystarczającą ilość światła.

✅ W jakich innych sytuacjach przed wysłaniem poleceń trzeba ocenić dane z wielu czujników?

Zamiast zajmować się konfiguracją brokera MQTT na potrzeby tego zadania, możesz skorzystać z publicznego serwera testowego opartego na [Eclipse Mosquitto](https://www.mosquitto.org), brokerze MQTT o otwartym kodzie źródłowym. Ten broker testowy jest publicznie dostępny pod adresem [test.mosquitto.org](https://test.mosquitto.org)i nie wymaga zakładania konta, dzięki czemu świetnie nadaje się do testowania klientów i serwerów MQTT.

> 💁 Ten broker testowy jest publiczny i niezabezpieczony. Każdy może nasłuchiwać publikowanych przez Ciebie wiadomości, dlatego nie należy przesyłać za jego pośrednictwem danych, które powinny pozostać prywatne

![Schemat blokowy zadania przedstawiający odczytywanie i sprawdzanie poziomu natężenia światła oraz sterowanie diodą LED](../../../../../translated_images/pl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Wykonaj odpowiednie poniższe kroki, aby połączyć urządzenie z brokerem MQTT:

* [Arduino — Wio Terminal](wio-terminal-mqtt.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-mqtt.md)

### Bliższe spojrzenie na MQTT

Tematy mogą mieć hierarchię, a klienci mogą subskrybować różne poziomy hierarchii, używając symboli wieloznacznych. Na przykład możesz wysyłać wiadomości telemetryczne o temperaturze do tematu `/telemetry/temperature` , a wiadomości o wilgotności do tematu `/telemetry/humidity` , a następnie w aplikacji chmurowej subskrybować temat `/telemetry/*` , aby odbierać wiadomości telemetryczne dotyczące zarówno temperatury, jak i wilgotności.

Wiadomości można wysyłać z określonym poziomem jakości usługi (QoS), który określa gwarancję dostarczenia wiadomości.

* Co najwyżej raz — wiadomość jest wysyłana tylko raz, a klient i broker nie podejmują dodatkowych działań, aby potwierdzić jej dostarczenie (wyślij i zapomnij).
* Co najmniej raz — nadawca wielokrotnie ponawia wysyłanie wiadomości, aż do otrzymania potwierdzenia (dostarczenie potwierdzone).
* Dokładnie raz — nadawca i odbiorca wykonują dwustopniową wymianę potwierdzeń, aby zagwarantować, że otrzymana zostanie tylko jedna kopia wiadomości (gwarantowane dostarczenie).

✅ W jakich sytuacjach może być wymagane gwarantowane dostarczenie wiadomości zamiast podejścia „wyślij i zapomnij”?

Mimo że nazwa oznacza Message Queueing (od czego pochodzi skrót MQTT), protokół ten w rzeczywistości nie obsługuje kolejek wiadomości. Oznacza to, że jeśli klient rozłączy się, a następnie ponownie połączy, nie otrzyma wiadomości wysłanych podczas rozłączenia — wyjątkiem są wiadomości, których przetwarzanie rozpoczął już z użyciem mechanizmu QoS. Wiadomości można oznaczyć flagą retained. Jeśli jest ustawiona, broker MQTT zapisze ostatnią wiadomość opublikowaną w danym temacie z tą flagą i wyśle ją klientom, którzy później zasubskrybują ten temat. Dzięki temu klienci zawsze otrzymają najnowszą wiadomość.

MQTT obsługuje również funkcję keep alive, która sprawdza, czy połączenie nadal działa w długich przerwach między wiadomościami.

> 🦟 [Mosquitto od Eclipse Foundation](https://mosquitto.org) udostępnia bezpłatny broker MQTT, który możesz uruchomić samodzielnie, aby eksperymentować z MQTT, a także publiczny broker MQTT do testowania kodu, dostępny pod adresem [test.mosquitto.org](https://test.mosquitto.org).

Połączenia MQTT mogą być publiczne i otwarte albo szyfrowane i zabezpieczone nazwami użytkowników i hasłami lub certyfikatami.

> 💁 MQTT komunikuje się przez TCP/IP — ten sam bazowy protokół sieciowy co HTTP, ale za pośrednictwem innego portu. Możesz również używać MQTT przez websockets do komunikacji z aplikacjami internetowymi uruchomionymi w przeglądarce albo w sytuacjach, gdy zapory sieciowe lub inne reguły sieciowe blokują standardowe połączenia MQTT.

## Telemetria

Słowo „telemetria” wywodzi się z greckich słów oznaczających zdalny pomiar. Telemetria to gromadzenie danych z czujników i wysyłanie ich do chmury.

> 💁 Jedno z pierwszych urządzeń telemetrycznych wynaleziono we Francji w 1874 roku. Przesyłało ono w czasie rzeczywistym dane pogodowe i informacje o grubości pokrywy śnieżnej z Mont Blanc do Paryża. Wykorzystywało przewody, ponieważ technologie bezprzewodowe nie były wtedy dostępne.

Wróćmy do przykładu inteligentnego termostatu z lekcji 1.

![Termostat połączony z Internetem, korzystający z wielu czujników pokojowych](../../../../../translated_images/pl/telemetry.21e5d8b97649d2eb.webp)

Termostat ma czujniki temperatury służące do zbierania danych telemetrycznych. Najprawdopodobniej ma jeden wbudowany czujnik temperatury i może łączyć się z wieloma zewnętrznymi czujnikami temperatury za pomocą protokołu bezprzewodowego, takiego jak [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Przykładowe dane telemetryczne, które mógłby wysyłać:

| Nazwa | Wartość | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperatura zmierzona przez wbudowany czujnik temperatury termostatu |
| `livingroom_temperature` | 19°C | Temperatura zmierzona przez zdalny czujnik temperatury o nazwie `livingroom` , która wskazuje pomieszczenie, w którym się znajduje |
| `bedroom_temperature` | 21°C | Temperatura zmierzona przez zdalny czujnik temperatury o nazwie `bedroom` , która wskazuje pomieszczenie, w którym się znajduje |

Usługa w chmurze może następnie wykorzystać te dane telemetryczne do podjęcia decyzji o tym, jakie polecenia wysłać w celu sterowania ogrzewaniem.

### Wysyłanie telemetrii z urządzenia IoT

Kolejnym krokiem do dodania sterowania przez Internet do lampki nocnej jest wysłanie danych telemetrycznych o poziomie natężenia światła do brokera MQTT w temacie telemetrycznym.

#### Zadanie — wysyłanie telemetrii z urządzenia IoT

Wysyłaj dane telemetryczne o poziomie natężenia światła do brokera MQTT.

Dane są wysyłane w formacie JSON — skrót od JavaScript Object Notation, standardu kodowania danych tekstowych w postaci par/klucz-wartość.

✅ Jeśli nie znasz jeszcze formatu JSON, więcej informacji znajdziesz w [dokumentacji JSON.org](https://www.json.org/).

Wykonaj odpowiednie poniższe kroki, aby wysłać telemetrię z urządzenia do brokera MQTT:

* [Arduino — Wio Terminal](wio-terminal-telemetry.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-telemetry.md)

### Odbieranie telemetrii z brokera MQTT

Wysyłanie telemetrii nie ma sensu, jeśli nikt po drugiej stronie jej nie nasłuchuje. Dane telemetryczne o poziomie natężenia światła muszą być odbierane i przetwarzane. Tego rodzaju kod „serwera” można wdrożyć w usłudze chmurowej jako część większej aplikacji IoT, ale w tym przypadku uruchomisz go lokalnie na swoim komputerze (lub na Raspberry Pi, jeśli programujesz bezpośrednio na nim). Kod serwera to aplikacja w języku Python, która nasłuchuje przez MQTT wiadomości telemetrycznych zawierających poziom natężenia światła. Później w tej lekcji sprawisz, że aplikacja będzie odsyłać wiadomości z poleceniami włączania lub wyłączania diody LED.

✅ Dowiedz się więcej: Co dzieje się z wiadomościami MQTT, jeśli nikt ich nie nasłuchuje?

#### Instalowanie Python i VS Code

Jeśli nie masz lokalnie zainstalowanych Python i VS Code, musisz zainstalować oba te narzędzia, aby napisać kod serwera. Jeśli korzystasz z wirtualnego urządzenia IoT lub pracujesz na Raspberry Pi, możesz pominąć ten krok, ponieważ te narzędzia powinny być już zainstalowane i skonfigurowane.

##### Zadanie — instalowanie Python i VS Code

Zainstaluj Python i VS Code.

1. Zainstaluj Python. Instrukcje instalacji najnowszej wersji Python znajdziesz na stronie [pobierania Python](https://www.python.org/downloads/) .

1. Zainstaluj Visual Studio Code (VS Code). To edytor, którego użyjesz do pisania kodu wirtualnego urządzenia w języku Python. Instrukcje instalacji VS Code znajdziesz w [dokumentacji VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Jeśli wolisz inne narzędzie, możesz używać dowolnego środowiska IDE lub edytora języka Python. W instrukcjach do tych lekcji zakładamy jednak korzystanie z VS Code.

1. Zainstaluj rozszerzenie Pylance do VS Code. Rozszerzenie to zapewnia obsługę języka Python w VS Code. Instrukcje instalacji tego rozszerzenia znajdziesz w [dokumentacji rozszerzenia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Konfigurowanie środowiska wirtualnego Python

Jedną z potężnych funkcji języka Python jest możliwość instalowania [pakietów pip](https://pypi.org) — pakietów z kodem napisanym przez innych i opublikowanym w Internecie. Pakiet pip można zainstalować na komputerze za pomocą jednego polecenia, a następnie używać go w swoim kodzie. Użyjesz pip do zainstalowania pakietu umożliwiającego komunikację przez MQTT.

Domyślnie po zainstalowaniu pakietu jest on dostępny na całym komputerze, co może prowadzić do problemów z wersjami pakietów — na przykład gdy jedna aplikacja wymaga wersji pakietu, która przestaje działać po zainstalowaniu nowszej wersji na potrzeby innej aplikacji. Aby obejść ten problem, możesz użyć [wirtualnego środowiska Python](https://docs.python.org/3/library/venv.html), czyli zasadniczo kopii Pythona w osobnym folderze. Instalowane pakiety pip będą trafiać tylko do tego folderu.

##### Zadanie — skonfiguruj wirtualne środowisko Python

Skonfiguruj wirtualne środowisko Python i zainstaluj pakiety MQTT pip.

1. W terminalu lub wierszu poleceń uruchom poniższe polecenie w wybranej lokalizacji, aby utworzyć nowy katalog i przejść do niego:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Następnie uruchom poniższe polecenie, aby utworzyć wirtualne środowisko w folderze `.venv` folderze

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Musisz jawnie wywołać `python3` aby utworzyć wirtualne środowisko, na wypadek gdyby oprócz Pythona 3 był zainstalowany Python 2 (najnowszą wersję). Jeśli masz zainstalowanego Pythona 2, wywołanie `python` spowoduje użycie Pythona 2 zamiast Pythona 3

1. Aktywuj wirtualne środowisko:

    * W systemie Windows:
        * Jeśli używasz wiersza polecenia lub wiersza polecenia w Windows Terminal, uruchom:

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

    > 💁 Te polecenia należy uruchamiać w tej samej lokalizacji, w której uruchomiono polecenie tworzące wirtualne środowisko. Nie trzeba przechodzić do folderu `.venv` , polecenie aktywacji oraz polecenia instalowania pakietów i uruchamiania kodu należy zawsze wykonywać z folderu, w którym utworzono wirtualne środowisko.

1. Po aktywowaniu wirtualnego środowiska domyślne polecenie `python` uruchomi wersję Pythona, która posłużyła do utworzenia wirtualnego środowiska. Uruchom poniższe polecenie, aby sprawdzić wersję:

    ```sh
    python --version
    ```

    Wynik będzie podobny do poniższego:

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

1. W terminalu lub wierszu poleceń uruchom poniższe polecenie w wirtualnym środowisku, aby utworzyć plik Python o nazwie `app.py`:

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

1. Po uruchomieniu VS Code aktywuje wirtualne środowisko Python. Informacja o tym pojawi się na dolnym pasku stanu:

    ![VS Code z wybranym wirtualnym środowiskiem](../../../../../translated_images/pl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jeśli terminal VS Code był już uruchomiony podczas uruchamiania VS Code, wirtualne środowisko nie będzie w nim aktywne. Najłatwiej zamknąć terminal za pomocą przycisku **Zakończ aktywne wystąpienie terminala** :

    ![Przycisk Zakończ aktywne wystąpienie terminala w VS Code](../../../../../translated_images/pl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Uruchom nowy terminal VS Code, wybierając *Terminal —> Nowy terminal lub naciskając `` CTRL+` ``. W nowym terminalu zostanie załadowane wirtualne środowisko, a polecenie jego aktywacji pojawi się w terminalu. Nazwa wirtualnego środowiska (`.venv`) pojawi się również w wierszu polecenia:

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

    Plik app.py w wirtualnym środowisku nightlight musi być uruchomiony, aby plik app.py w wirtualnym środowisku nightlight-server mógł odbierać wysyłane wiadomości.

> 💁 Ten kod znajdziesz w folderze [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Jak często należy wysyłać dane telemetryczne?

Jedną z ważnych kwestii związanych z telemetrią jest częstotliwość pomiaru i wysyłania danych. Odpowiedź brzmi: to zależy. Częste pomiary pozwalają szybciej reagować na zmiany, ale zużywają więcej energii, zwiększają wykorzystanie pasma i ilość generowanych danych oraz wymagają większych zasobów chmurowych do ich przetwarzania. Pomiary powinny być dostatecznie częste, ale nie nadmiernie częste.

W przypadku termostatu pomiar co kilka minut prawdopodobnie w zupełności wystarczy, ponieważ temperatura nie zmienia się aż tak często. Jeśli pomiar będzie wykonywany tylko raz dziennie, może się okazać, że ogrzewanie domu będzie działać w nocy, gdy temperatury są niższe, także w środku słonecznego dnia. Z kolei pomiar co sekundę wygeneruje tysiące niepotrzebnie powielonych odczytów temperatury, które będą obciążać łącze internetowe użytkowników i zużywać dostępne pasmo (co stanowi problem dla osób korzystających z taryf z ograniczonym transferem danych), zwiększy zużycie energii, co może być problemem w przypadku urządzeń zasilanych bateriami, takich jak zdalne czujniki, oraz podniesie koszty przetwarzania i przechowywania danych przez dostawcę zasobów chmurowych.

Jeśli monitorujesz dane dotyczące maszyn w fabryce, których awaria mogłaby spowodować katastrofalne zniszczenia i milionowe straty, pomiary kilka razy na sekundę mogą być konieczne. Lepiej marnować pasmo niż przeoczyć dane telemetryczne wskazujące, że maszynę należy zatrzymać i naprawić, zanim się zepsuje.

> 💁 W takiej sytuacji możesz rozważyć użycie urządzenia brzegowego do wstępnego przetwarzania danych telemetrycznych, aby ograniczyć zależność od Internetu.

### Utrata łączności

Połączenia internetowe bywają zawodne i często występują przerwy w działaniu sieci. Jak w takich okolicznościach powinno zachować się urządzenie IoT — utracić dane czy przechować je do czasu przywrócenia łączności? Odpowiedź ponownie brzmi: to zależy.

W przypadku termostatu dane prawdopodobnie można odrzucić po wykonaniu kolejnego pomiaru temperatury. System ogrzewania nie musi wiedzieć, że 20 minut temu było 20,5°C, jeśli teraz temperatura wynosi 19°C. O tym, czy ogrzewanie ma być włączone, czy wyłączone, decyduje aktualna temperatura.

W przypadku maszyn warto przechowywać dane, zwłaszcza jeśli służą do wyszukiwania trendów. Istnieją modele uczenia maszynowego, które wykrywają anomalie w strumieniach danych, analizując dane z określonego przedziału czasu (na przykład z ostatniej godziny) i wyszukując w nich anomalie. Takie rozwiązania są często stosowane w konserwacji predykcyjnej, która polega na wyszukiwaniu oznak możliwej awarii, aby można było naprawić lub wymienić urządzenie, zanim do niej dojdzie. Możesz chcieć wysyłać wszystkie dane telemetryczne z maszyny, aby można je było przetworzyć w celu wykrywania anomalii. Gdy urządzenie IoT ponownie połączy się z siecią, wyśle więc wszystkie dane telemetryczne zgromadzone podczas przerwy w dostępie do Internetu.

Projektanci urządzeń IoT powinni również rozważyć, czy urządzenia te mogą być używane podczas przerwy w dostępie do Internetu lub utraty sygnału spowodowanej lokalizacją. Inteligentny termostat powinien móc podejmować ograniczone decyzje dotyczące sterowania ogrzewaniem, jeśli z powodu awarii nie może wysyłać danych telemetrycznych do chmury.

[![To Ferrari zostało unieruchomione, bo ktoś próbował je zaktualizować pod ziemią, gdzie nie ma zasięgu sieci komórkowej](../../../../../translated_images/pl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT obsługiwało utratę łączności, kod urządzenia i serwera musi odpowiadać za zapewnienie dostarczenia wiadomości, jeśli jest to konieczne. Można na przykład wymagać, aby każda wysłana wiadomość otrzymała odpowiedź na osobnym temacie odpowiedzi, a jeśli odpowiedź nie nadejdzie, ręcznie umieścić wiadomość w kolejce, by wysłać ją ponownie później.

## Polecenia

Polecenia to wiadomości wysyłane przez chmurę do urządzenia, instruujące je, co ma zrobić. Najczęściej polega to na przekazaniu jakiegoś sygnału wyjściowego za pośrednictwem elementu wykonawczego, ale może też być instrukcją dla samego urządzenia, na przykład poleceniem ponownego uruchomienia, zebrania dodatkowych danych telemetrycznych i odesłania ich w odpowiedzi na polecenie.

![Termostat połączony z Internetem odbierający polecenie włączenia ogrzewania](../../../../../translated_images/pl/commands.d6c06bbbb3a02cce.webp)

Termostat może otrzymać z chmury polecenie włączenia ogrzewania. Na podstawie danych telemetrycznych ze wszystkich czujników usługa chmurowa może zdecydować, że ogrzewanie powinno być włączone, i wysłać odpowiednie polecenie.

### Wysyłanie poleceń do brokera MQTT

Następnym krokiem w przypadku naszej sterowanej przez Internet lampki nocnej jest dodanie do kodu serwera funkcji wysyłającej polecenie do urządzenia IoT, aby sterować światłem na podstawie wykrywanego poziomu oświetlenia.

1. Otwórz kod serwera w VS Code

1. Dodaj poniższy wiersz po deklaracji `client_telemetry_topic` aby określić, do którego tematu wysyłać polecenia:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Dodaj poniższy kod na końcu funkcji `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Ten kod wysyła do tematu poleceń wiadomość JSON, w której wartość `led_on` jest ustawiana na true lub false w zależności od tego, czy poziom oświetlenia jest mniejszy niż 300. Jeśli poziom oświetlenia jest mniejszy niż 300, wysyłana jest wartość true, która instruuje urządzenie, aby włączyło diodę LED.

1. Uruchom kod tak jak poprzednio

1. Zmieniaj poziom oświetlenia wykrywany przez urządzenie fizyczne lub wirtualne. Odbierane wiadomości i wysyłane polecenia będą wyświetlane w terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dane telemetryczne i polecenia są wysyłane do pojedynczego tematu. Oznacza to, że dane telemetryczne z wielu urządzeń pojawią się w tym samym temacie telemetrycznym, a polecenia dla wielu urządzeń — w tym samym temacie poleceń. Jeśli chcesz wysłać polecenie do konkretnego urządzenia, możesz użyć wielu tematów, których nazwy będą zawierały unikatowy identyfikator urządzenia, na przykład `/commands/device1`, `/commands/device2`. Dzięki temu urządzenie może nasłuchiwać wiadomości przeznaczonych tylko dla niego.

> 💁 Ten kod znajdziesz w folderze [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obsługa poleceń na urządzeniu IoT

Teraz, gdy serwer wysyła polecenia, możesz dodać do urządzenia IoT kod, który będzie je obsługiwać i sterować diodą LED.

Wykonaj odpowiedni krok poniżej, aby nasłuchiwać poleceń z brokera MQTT:

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-commands.md)

Po napisaniu i uruchomieniu tego kodu poeksperymentuj ze zmianą poziomu oświetlenia. Obserwuj dane wyjściowe serwera i urządzenia oraz diodę LED podczas zmieniania poziomu oświetlenia.

### Utrata łączności

Co powinna zrobić usługa chmurowa, jeśli musi wysłać polecenie do urządzenia IoT, które jest offline? Odpowiedź ponownie brzmi: to zależy.

Jeśli najnowsze polecenie zastępuje wcześniejsze, prawdopodobnie można zignorować wcześniejsze polecenia. Jeśli usługa chmurowa wyśle polecenie włączenia ogrzewania, a następnie polecenie jego wyłączenia, można zignorować polecenie włączenia i nie wysyłać go ponownie.

Jeśli polecenia muszą być przetwarzane po kolei, na przykład najpierw podnieś ramię robota, a potem zamknij chwytak, należy wysłać je we właściwej kolejności po przywróceniu łączności.

✅ Jak można zapewnić, że urządzenie lub kod serwera będzie w razie potrzeby zawsze wysyłać i obsługiwać polecenia MQTT we właściwej kolejności?

---

## 🚀 Wyzwanie

Wyzwanie z trzech ostatnich lekcji polegało na wypisaniu jak największej liczby urządzeń IoT znajdujących się w domu, szkole lub miejscu pracy oraz określeniu, czy są oparte na mikrokontrolerach, komputerach jednopłytkowych, czy też na połączeniu obu tych rozwiązań. Zastanów się też, jakich czujników i elementów wykonawczych używają.

Zastanów się, jakie wiadomości te urządzenia mogą wysyłać lub odbierać. Jakie dane telemetryczne wysyłają? Jakie wiadomości lub polecenia mogą odbierać? Czy uważasz, że są bezpieczne?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Powtórka i samodzielna nauka

Więcej informacji o MQTT znajdziesz na [stronie MQTT w Wikipedii](https://wikipedia.org/wiki/MQTT).

Spróbuj uruchomić własny broker MQTT za pomocą [Mosquitto](https://www.mosquitto.org) i połącz się z nim z poziomu swojego urządzenia IoT oraz kodu serwera.

> 💁 Wskazówka — domyślnie Mosquitto nie zezwala na połączenia anonimowe (czyli na łączenie się bez nazwy użytkownika i hasła), ani na połączenia spoza komputera, na którym jest uruchomiony.
> Możesz to naprawić za pomocą pliku [`mosquitto.conf` konfiguracyjnego](https://www.mosquitto.org/man/mosquitto-conf-5.html) z następującą zawartością:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadanie

[Porównaj MQTT z innymi protokołami komunikacyjnymi pod kątem podobieństw i różnic](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->