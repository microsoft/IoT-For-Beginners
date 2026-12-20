# Przechowywanie danych o lokalizacji

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-12.ca7f53039712a3ec.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Wprowadzenie

Na poprzedniej lekcji dowiedziałeś się, jak używać czujnika GPS do zbierania danych o lokalizacji. Aby wykorzystać te dane do wizualizacji lokalizacji ciężarówki z żywnością i jej trasy, trzeba wysłać je do usługi IoT w chmurze, a następnie gdzieś zapisać.

Na tej lekcji poznasz różne sposoby przechowywania danych IoT i dowiesz się, jak zapisywać dane z usługi IoT za pomocą kodu bezserwerowego.

Na tej lekcji omówimy:

* [Dane ustrukturyzowane i nieustrukturyzowane](#structured-and-unstructured-data)
* [Wysyłanie danych GPS do usługi IoT Hub](#send-gps-data-to-an-iot-hub)
* [Ścieżki gorące, ciepłe i zimne](#hot-warm-and-cold-paths)
* [Obsługa zdarzeń GPS za pomocą kodu bezserwerowego](#handle-gps-events-using-serverless-code)
* [Konta usługi Azure Storage](#azure-storage-accounts)
* [Łączenie kodu bezserwerowego z magazynem danych](#connect-your-serverless-code-to-storage)

## Dane ustrukturyzowane i nieustrukturyzowane

Systemy komputerowe przetwarzają dane, które mogą przybierać rozmaite formy i mieć różne rozmiary. Mogą to być pojedyncze liczby, duże ilości tekstu, filmy i obrazy, a także dane IoT. Dane można zazwyczaj podzielić na dwie kategorie: *ustrukturyzowane* dane i *nieustrukturyzowane* dane.

* **Dane ustrukturyzowane** to dane o dobrze zdefiniowanej, sztywnej strukturze, która się nie zmienia i zwykle odpowiada tabelom danych powiązanym ze sobą relacjami. Przykładem są dane osobowe, takie jak imię i nazwisko, data urodzenia oraz adres.

* **Dane nieustrukturyzowane** to dane bez dobrze zdefiniowanej, sztywnej struktury, w tym dane, których struktura może się często zmieniać. Przykładem są dokumenty, takie jak teksty lub arkusze kalkulacyjne.

✅ Poszukaj informacji: Czy potrafisz podać inne przykłady danych ustrukturyzowanych i nieustrukturyzowanych?

> 💁 Istnieją również dane częściowo ustrukturyzowane. Mają strukturę, ale nie pasują do stałych tabel danych

Dane IoT są zazwyczaj uznawane za dane nieustrukturyzowane.

Wyobraź sobie, że instalujesz urządzenia IoT we flocie pojazdów dużego gospodarstwa rolnego. Możesz chcieć używać różnych urządzeń w różnych typach pojazdów. Na przykład:

* W pojazdach rolniczych, takich jak traktory, potrzebujesz danych GPS, aby upewnić się, że pracują na właściwych polach
* W ciężarówkach dostawczych przewożących żywność do magazynów potrzebujesz danych GPS oraz danych o prędkości i przyspieszeniu, aby upewnić się, że kierowca prowadzi bezpiecznie, a także informacji o tożsamości kierowcy i danych o rozpoczęciu/oraz zakończeniu jazdy, aby zapewnić przestrzeganie przez kierowcę lokalnych przepisów dotyczących czasu pracy
* W chłodniach potrzebujesz również danych o temperaturze, aby upewnić się, że żywność nie nagrzeje się ani nie schłodzi nadmiernie i nie zepsuje podczas transportu

Te dane mogą się stale zmieniać. Na przykład jeśli urządzenie IoT znajduje się w kabinie ciężarówki, wysyłane przez nie dane mogą się zmieniać wraz ze zmianą naczepy; może ono na przykład wysyłać dane o temperaturze tylko wtedy, gdy jest używana naczepa chłodnicza.

✅ Jakie inne dane IoT można zbierać? Pomyśl o rodzajach ładunków przewożonych przez ciężarówki, a także o danych dotyczących konserwacji.

Dane te różnią się w zależności od pojazdu, ale wszystkie są wysyłane do tej samej usługi IoT w celu przetworzenia. Usługa IoT musi potrafić przetwarzać te nieustrukturyzowane dane i przechowywać je w sposób umożliwiający ich wyszukiwanie lub analizowanie, a jednocześnie obsługiwać różne struktury tych danych.

### Magazyny danych SQL i NoSQL

Bazy danych to usługi, które umożliwiają przechowywanie i wyszukiwanie danych. Bazy danych dzielą się na dwa typy: SQL i NoSQL

#### Bazy danych SQL

Pierwszymi bazami danych były relacyjne systemy zarządzania bazami danych (RDBMS), czyli relacyjne bazy danych. Nazywa się je również bazami danych SQL — od języka Structured Query Language (SQL) używanego do interakcji z nimi w celu dodawania, usuwania i aktualizowania danych lub wykonywania zapytań. Bazy te mają schemat, czyli dobrze zdefiniowany zestaw tabel danych, podobny do arkusza kalkulacyjnego. Każda tabela zawiera wiele nazwanych kolumn. Wstawiając dane, dodajesz wiersz do tabeli i umieszczasz wartości w poszczególnych kolumnach. Dzięki temu dane mają bardzo sztywną strukturę — kolumny mogą pozostać puste, ale aby dodać nową kolumnę, trzeba zmienić bazę danych i wypełnić jej wartości dla istniejących wierszy. Te bazy danych są relacyjne, ponieważ jedna tabela może być powiązana z inną.

![Relacyjna baza danych, w której identyfikator tabeli użytkowników jest powiązany z kolumną identyfikatora użytkownika w tabeli zakupów, a identyfikator tabeli produktów z identyfikatorem produktu w tabeli zakupów](../../../../../translated_images/pl/sql-database.be160f12bfccefd3.webp)

Na przykład jeśli przechowujesz dane osobowe użytkowników w tabeli, każdy użytkownik będzie mieć unikatowy wewnętrzny identyfikator używany w wierszu tabeli zawierającym jego imię i nazwisko oraz adres. Jeśli zechcesz przechowywać inne informacje o tym użytkowniku, takie jak jego zakupy, w kolejnej tabeli, umieścisz w niej kolumnę z identyfikatorem użytkownika. Wyszukując użytkownika, możesz użyć jego identyfikatora, aby pobrać dane osobowe z jednej tabeli, a informacje o zakupach z innej.

Bazy danych SQL doskonale nadają się do przechowywania danych ustrukturyzowanych oraz do sytuacji, w których chcesz mieć pewność, że dane są zgodne ze schematem.

✅ Jeśli wcześniej nie korzystałeś z SQL, poświęć chwilę na zapoznanie się z nim na stronie [SQL w Wikipedii](https://wikipedia.org/wiki/SQL).

Do popularnych baz danych SQL należą Microsoft SQL Server, MySQL i PostgreSQL.

✅ Poszukaj informacji: Zapoznaj się z niektórymi z tych baz danych SQL i ich możliwościami.

#### Bazy danych NoSQL

Bazy danych NoSQL nazywają się NoSQL, ponieważ nie mają tak sztywnej struktury jak bazy danych SQL. Nazywa się je również bazami dokumentowymi, ponieważ mogą przechowywać nieustrukturyzowane dane, takie jak dokumenty.

> 💁 Mimo swojej nazwy niektóre bazy danych NoSQL umożliwiają używanie języka SQL do wykonywania zapytań dotyczących danych.

![Dokumenty w folderach bazy danych NoSQL](../../../../../translated_images/pl/noqsl-database.62d24ccf5b73f60d.webp)

Bazy danych NoSQL nie mają z góry określonego schematu ograniczającego sposób przechowywania danych. Zamiast tego można wstawiać dowolne dane nieustrukturyzowane, zwykle w postaci dokumentów JSON. Dokumenty te można organizować w folderach, podobnie jak pliki na komputerze. Każdy dokument może zawierać inne pola niż pozostałe. Jeśli na przykład przechowujesz dane IoT z pojazdów rolniczych, niektóre dokumenty mogą zawierać pola z danymi akcelerometru i prędkości, a inne — pola dotyczące temperatury w naczepie. Jeśli dodasz nowy typ ciężarówki, na przykład wyposażony we wbudowaną wagę do monitorowania masy przewożonych produktów, urządzenie IoT będzie mogło dodać to nowe pole, a dane zostaną zapisane bez konieczności wprowadzania zmian w bazie danych.

Do popularnych baz danych NoSQL należą Azure CosmosDB, MongoDB i CouchDB.

✅ Poszukaj informacji: Zapoznaj się z niektórymi z tych baz danych NoSQL i ich możliwościami.

Na tej lekcji będziesz używać magazynu NoSQL do przechowywania danych IoT.

## Wysyłanie danych GPS do usługi IoT Hub

Na poprzedniej lekcji zbierałeś dane GPS za pomocą czujnika GPS podłączonego do urządzenia IoT. Aby przechowywać te dane IoT w chmurze, musisz wysłać je do usługi IoT. Ponownie użyjesz Azure IoT Hub — tej samej usługi IoT w chmurze, z której korzystałeś w poprzednim projekcie.

![Wysyłanie telemetrii GPS z urządzenia IoT do usługi IoT Hub](../../../../../translated_images/pl/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Zadanie — wysyłanie danych GPS do usługi IoT Hub

1. Utwórz nową usługę IoT Hub, korzystając z bezpłatnej warstwy.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia usługi IoT Hub z projektu 2, lekcji 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Pamiętaj, aby utworzyć nową grupę zasobów. Nazwij nową grupę zasobów `gps-sensor`, a nowej usłudze IoT Hub nadaj unikatową nazwę opartą na `gps-sensor`, na przykład `gps-sensor-<your name>`.

    > 💁 Jeśli nadal masz usługę IoT Hub z poprzedniego projektu, możesz użyć jej ponownie. Podczas tworzenia innych usług pamiętaj o podaniu nazwy tej usługi IoT Hub oraz grupy zasobów, do której należy.

1. Dodaj nowe urządzenie do usługi IoT Hub. Nadaj temu urządzeniu nazwę `gps-sensor`. Pobierz parametry połączenia urządzenia.

1. Zaktualizuj kod urządzenia tak, aby wysyłał dane GPS do nowej usługi IoT Hub, używając parametrów połączenia urządzenia z poprzedniego kroku.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji podłączania urządzenia do usługi IoT z projektu 2, lekcji 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Wysyłaj dane GPS w formacie JSON zgodnym z poniższym wzorem:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Wysyłaj dane GPS co minutę, aby nie wyczerpać dziennego limitu wiadomości.

Jeśli korzystasz z urządzenia Wio Terminal, pamiętaj, aby dodać wszystkie wymagane biblioteki i ustawić czas za pomocą serwera NTP. Kod powinien również odczytać wszystkie dane z portu szeregowego przed wysłaniem lokalizacji GPS, korzystając z istniejącego kodu z poprzedniej lekcji. Do utworzenia dokumentu JSON użyj poniższego kodu:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Jeśli korzystasz z wirtualnego urządzenia IoT, pamiętaj, aby zainstalować wszystkie potrzebne biblioteki w środowisku wirtualnym.

W przypadku Raspberry Pi i wirtualnego urządzenia IoT użyj istniejącego kodu z poprzedniej lekcji, aby pobrać wartości szerokości i długości geograficznej, a następnie wyślij je w prawidłowym formacie JSON, korzystając z poniższego kodu:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Ten kod znajdziesz w folderze [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) lub [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Uruchom kod urządzenia i upewnij się, że wiadomości są przesyłane do usługi IoT Hub, używając polecenia `az iot hub monitor-events` CLI.

## Ścieżki gorące, ciepłe i zimne

Dane przesyłane z urządzenia IoT do chmury nie zawsze są przetwarzane w czasie rzeczywistym. Niektóre dane wymagają przetwarzania w czasie rzeczywistym, inne można przetworzyć nieco później, a jeszcze inne — znacznie później. Przepływ danych do różnych usług, które przetwarzają je w różnym czasie, określa się mianem ścieżek gorącej, ciepłej i zimnej.

### Ścieżka gorąca

Ścieżka gorąca odnosi się do danych, które należy przetworzyć w czasie rzeczywistym lub niemal w czasie rzeczywistym. Dane ze ścieżki gorącej wykorzystuje się do alertów, na przykład powiadomień o zbliżaniu się pojazdu do bazy lub o zbyt wysokiej temperaturze w chłodni.

Aby korzystać z danych ze ścieżki gorącej, kod powinien reagować na zdarzenia natychmiast po ich odebraniu przez usługi w chmurze.

### Ścieżka ciepła

Ścieżka ciepła odnosi się do danych, które można przetworzyć krótko po ich odebraniu, na przykład na potrzeby raportowania lub krótkoterminowych analiz. Dane ze ścieżki ciepłej można wykorzystać do tworzenia dziennych raportów o przebiegu pojazdów na podstawie danych zebranych poprzedniego dnia.

Dane ze ścieżki ciepłej są przechowywane po odebraniu przez usługę w chmurze — w magazynie danych, do którego można szybko uzyskać dostęp.

### Ścieżka zimna

Ścieżka zimna odnosi się do danych historycznych, przechowywanych długoterminowo i przetwarzanych w razie potrzeby. Można na przykład wykorzystać ścieżkę zimną do tworzenia rocznych raportów o przebiegu pojazdów lub analizowania tras w celu znalezienia najwydajniejszej trasy i obniżenia kosztów paliwa.

Dane ze ścieżki zimnej są przechowywane w hurtowniach danych — bazach danych zaprojektowanych do przechowywania dużych ilości danych, które nigdy się nie zmieniają i można szybko oraz łatwo wyszukiwać. Zwykle aplikacja chmurowa ma regularne zadanie uruchamiane codziennie, co tydzień lub co miesiąc, które przenosi dane z magazynu ścieżki ciepłej do hurtowni danych.

✅ Zastanów się nad danymi zebranymi do tej pory podczas tych lekcji. Czy są to dane ze ścieżki gorącej, ciepłej czy zimnej?

## Obsługa zdarzeń GPS za pomocą kodu bezserwerowego

Gdy dane zaczną napływać do usługi IoT Hub, możesz napisać kod bezserwerowy nasłuchujący zdarzeń publikowanych w punkcie końcowym zgodnym z Event Hubs. Jest to ścieżka ciepła — dane te zostaną zapisane i wykorzystane na następnej lekcji do raportowania przebiegu trasy.

![Wysyłanie telemetrii GPS z urządzenia IoT do usługi IoT Hub, a następnie do usługi Azure Functions za pomocą wyzwalacza centrum zdarzeń](../../../../../translated_images/pl/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Zadanie — obsługa zdarzeń GPS za pomocą kodu bezserwerowego

1. Utwórz aplikację Azure Functions za pomocą interfejsu wiersza polecenia Azure Functions. Użyj środowiska Python i utwórz ją w folderze o nazwie `gps-trigger`, a następnie użyj tej samej nazwy dla projektu aplikacji Functions. Pamiętaj, aby utworzyć środowisko wirtualne do jej obsługi.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia projektu Azure Functions z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Dodaj wyzwalacz zdarzeń IoT Hub korzystający z punktu końcowego usługi IoT Hub zgodnego z Event Hubs.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia wyzwalacza zdarzeń IoT Hub z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Ustaw parametry połączenia punktu końcowego zgodnego z Event Hubs w pliku `local.settings.json` , a następnie użyj klucza dla tego wpisu w pliku `function.json` .

1. Użyj aplikacji Azurite jako lokalnego emulatora magazynu danych

1. Uruchom aplikację Functions i upewnij się, że odbiera zdarzenia z urządzenia GPS. Sprawdź też, czy urządzenie IoT jest uruchomione i wysyła dane GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Konta usługi Azure Storage

![Logo usługi Azure Storage](../../../../../translated_images/pl/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage to uniwersalna usługa przechowywania danych, która pozwala przechowywać dane na wiele różnych sposobów. Można przechowywać dane jako obiekty blob, w kolejkach, tabelach lub jako pliki — i to wszystko jednocześnie.

### Magazyn obiektów blob

Słowo *Blob* oznacza duże obiekty binarne, ale stało się określeniem wszelkich danych nieustrukturyzowanych. W magazynie obiektów blob można przechowywać dowolne dane — od dokumentów JSON zawierających dane IoT po pliki graficzne i filmowe. Magazyn obiektów blob wykorzystuje pojęcie *kontenerów*, nazywanych zasobnikami, w których można przechowywać dane, podobnie jak w tabelach relacyjnej bazy danych. Kontenery te mogą zawierać jeden lub więcej folderów do przechowywania obiektów blob, a każdy folder może zawierać kolejne foldery — podobnie jak pliki na dysku twardym komputera.

W tej lekcji użyjesz magazynu obiektów blob do przechowywania danych IoT.

✅ Dowiedz się więcej: zapoznaj się z [usługą Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Magazyn tabel

Magazyn tabel pozwala przechowywać dane częściowo ustrukturyzowane. Magazyn tabel jest w rzeczywistości bazą danych NoSQL, więc nie wymaga wcześniejszego zdefiniowania zestawu tabel. Został jednak zaprojektowany do przechowywania danych w co najmniej jednej tabeli, z unikatowymi kluczami określającymi każdy wiersz.

✅ Dowiedz się więcej: zapoznaj się z [usługą Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Magazyn kolejek

Magazyn kolejek pozwala przechowywać w kolejce wiadomości o rozmiarze do 64 KB. Wiadomości można dodawać na końcu kolejki i odczytywać z jej początku. Kolejki przechowują wiadomości bezterminowo, o ile jest wystarczająco dużo miejsca, dzięki czemu można przechowywać je przez długi czas, a następnie odczytać w razie potrzeby. Na przykład, jeśli chcesz raz w miesiącu przetwarzać dane GPS, możesz codziennie przez miesiąc dodawać je do kolejki, a pod koniec miesiąca przetworzyć wszystkie wiadomości z kolejki.

✅ Dowiedz się więcej: zapoznaj się z [usługą Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Magazyn plików

Magazyn plików umożliwia przechowywanie plików w chmurze, a aplikacje i urządzenia mogą się z nim łączyć za pomocą standardowych protokołów branżowych. Pliki można zapisywać w magazynie plików, a następnie zamontować go jako dysk na komputerze PC lub Mac.

✅ Dowiedz się więcej: zapoznaj się z [usługą Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Łączenie kodu bezserwerowego z magazynem danych

Aplikacja funkcji musi teraz połączyć się z magazynem obiektów blob, aby przechowywać wiadomości z usługi IoT Hub. Można to zrobić na 2 sposoby:

* W kodzie funkcji połącz się z magazynem obiektów blob za pomocą zestawu SDK języka Python dla magazynu obiektów blob i zapisuj dane jako obiekty blob
* Użyj powiązania wyjściowego funkcji, aby powiązać wartość zwracaną przez funkcję z magazynem obiektów blob i automatycznie zapisywać w nim obiekt blob

W tej lekcji użyjesz zestawu SDK języka Python, aby zobaczyć, jak korzystać z magazynu obiektów blob.

![Wysyłanie danych telemetrycznych GPS z urządzenia IoT do usługi IoT Hub, a następnie do usługi Azure Functions za pomocą wyzwalacza centrum zdarzeń i zapisywanie ich w magazynie obiektów blob](../../../../../translated_images/pl/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Dane zostaną zapisane jako obiekt blob JSON w następującym formacie:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Zadanie — połącz kod bezserwerowy z magazynem danych

1. Utwórz konto usługi Azure Storage. Nadaj mu nazwę, na przykład `gps<your name>`.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia konta magazynu z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  jeśli to konieczne.

    Jeśli nadal masz konto magazynu z poprzedniego projektu, możesz użyć go ponownie.

    > 💁 To samo konto magazynu możesz wykorzystać później w tej lekcji do wdrożenia aplikacji Azure Functions.

1. Uruchom następujące polecenie, aby uzyskać parametry połączenia konta magazynu:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Zastąp `<storage_name>` nazwą konta magazynu utworzonego w poprzednim kroku.

1. Dodaj nowy wpis do pliku `local.settings.json` z parametrami połączenia konta magazynu, używając wartości z poprzedniego kroku. Nadaj mu nazwę `STORAGE_CONNECTION_STRING`

1. Dodaj poniższy wpis do pliku `requirements.txt` aby zainstalować pakiety Pip usługi Azure Storage:

    ```sh
    azure-storage-blob
    ```

    Zainstaluj pakiety z tego pliku w środowisku wirtualnym.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. W pliku `__init__.py` dla elementu `iot-hub-trigger`dodaj następujące instrukcje importu:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Moduł `json` system będzie używany do odczytu i zapisu JSON, moduł `os` system będzie używany do odczytu parametrów połączenia, a moduł `uuid` system będzie używany do generowania unikatowego identyfikatora odczytu GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Przed metodą `main` dodaj następującą funkcję pomocniczą:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Zestaw SDK języka Python dla obiektów blob nie ma metody pomocniczej, która tworzy kontener, jeśli jeszcze nie istnieje. Ten kod wczyta parametry połączenia z pliku `local.settings.json` lub (z ustawień aplikacji po wdrożeniu w chmurze), a następnie utworzy obiekt klasy `BlobServiceClient` służący do interakcji z kontem magazynu obiektów blob. Następnie przejdzie przez wszystkie kontenery na koncie magazynu obiektów blob w poszukiwaniu kontenera o podanej nazwie. Jeśli go znajdzie, zwróci obiekt klasy `ContainerClient` umożliwiający interakcję z kontenerem w celu tworzenia obiektów blob. Jeśli go nie znajdzie, kontener zostanie utworzony, a klient nowego kontenera zostanie zwrócony.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. W przeciwieństwie do danych o wilgotności gleby, w tym przypadku chcemy przechowywać każde zdarzenie, dlatego dodaj następujący kod wewnątrz pętli `for event in events:` w funkcji `main` , poniżej instrukcji `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Ten kod pobiera identyfikator urządzenia z metadanych zdarzenia, a następnie używa go do utworzenia nazwy obiektu blob. Obiekty blob można przechowywać w folderach, a identyfikator urządzenia będzie nazwą folderu, dzięki czemu wszystkie zdarzenia GPS danego urządzenia znajdą się w jednym folderze. Nazwa obiektu blob składa się z nazwy tego folderu i nazwy dokumentu, oddzielonych ukośnikami, podobnie jak ścieżki w systemach Linux i macOS (a także w systemie Windows, który używa jednak ukośników odwrotnych). Nazwa dokumentu to unikatowy identyfikator wygenerowany za pomocą modułu języka Python `uuid` , z typem pliku `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Dodaj poniższy kod:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Ten kod pobiera klienta kontenera za pomocą klasy pomocniczej `get_or_create_container` , a następnie uzyskuje obiekt klienta obiektu blob na podstawie jego nazwy. Klienci obiektów blob mogą wskazywać istniejące obiekty blob lub — jak w tym przypadku — nowe obiekty blob.

1. Dodaj poniższy kod:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Ten kod tworzy treść obiektu blob, która zostanie zapisana w magazynie obiektów blob. Jest to dokument JSON zawierający identyfikator urządzenia, czas wysłania danych telemetrycznych do usługi IoT Hub oraz współrzędne GPS z danych telemetrycznych.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Dodaj poniższy kod:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Ten kod rejestruje, że za chwilę zostanie zapisany obiekt blob, wraz z jego szczegółami, a następnie przesyła treść obiektu blob jako zawartość nowego obiektu blob.

1. Uruchom aplikację Functions. W danych wyjściowych zobaczysz zapisywane obiekty blob dla wszystkich zdarzeń GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Upewnij się, że monitor zdarzeń usługi IoT Hub nie jest uruchomiony w tym samym czasie.

> 💁 Ten kod znajdziesz w folderze [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Zadanie — sprawdź przesłane obiekty blob

1. Aby wyświetlić utworzone obiekty blob, możesz użyć narzędzia [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), bezpłatnego narzędzia umożliwiającego przeglądanie kont magazynu i zarządzanie nimi, albo interfejsu wiersza polecenia.

    1. Aby skorzystać z interfejsu wiersza polecenia, najpierw potrzebujesz klucza konta. Uruchom następujące polecenie, aby go uzyskać:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Zastąp `<storage_name>` nazwą konta magazynu.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Zastąp `<storage_name>` nazwą konta magazynu, a `<key1>` wartością `key1` skopiowaną w ostatnim kroku.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Pobierz jeden z obiektów blob za pomocą następującego polecenia:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Zastąp `<storage_name>` nazwą konta magazynu, a `<key1>` wartością `key1` skopiowaną we wcześniejszym kroku.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Zadanie — wdroż aplikację Functions w chmurze

Aplikacja Functions działa już poprawnie, więc możesz wdrożyć ją w chmurze.

1. Utwórz nową aplikację Azure Functions, korzystając z utworzonego wcześniej konta magazynu. Nadaj jej nazwę, na przykład `gps-sensor-` i dodaj na końcu unikatowy identyfikator, na przykład losowe słowa lub swoje imię.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia aplikacji Functions z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) jeśli to konieczne.

1. Prześlij wartości `IOT_HUB_CONNECTION_STRING` i `STORAGE_CONNECTION_STRING` do ustawień aplikacji

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji przesyłania ustawień aplikacji z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) jeśli to konieczne.

1. Wdróż lokalną aplikację Functions w chmurze.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji wdrażania aplikacji Functions z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) jeśli to konieczne.

---

## 🚀 Wyzwanie

Dane GPS nie są całkowicie dokładne, a wykryte lokalizacje mogą być przesunięte o kilka metrów, a nawet więcej — szczególnie w tunelach i na obszarach z wysokimi budynkami.

Zastanów się, jak nawigacja satelitarna może sobie z tym poradzić. Jakimi danymi dysponuje Twoja nawigacja samochodowa, które pozwalają jej lepiej przewidywać Twoje położenie?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Powtórka i samodzielna nauka

* Przeczytaj o danych ustrukturyzowanych na [stronie „Model danych” w Wikipedii](https://wikipedia.org/wiki/Data_model)
* Przeczytaj o danych częściowo ustrukturyzowanych na [stronie „Dane częściowo ustrukturyzowane” w Wikipedii](https://wikipedia.org/wiki/Semi-structured_data)
* Przeczytaj o danych nieustrukturyzowanych na [stronie „Dane nieustrukturyzowane” w Wikipedii](https://wikipedia.org/wiki/Unstructured_data)
* Więcej informacji o usłudze Azure Storage i różnych typach magazynu znajdziesz w [dokumentacji usługi Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Zadanie domowe

[Zapoznaj się z powiązaniami funkcji](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->