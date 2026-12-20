# Geostrefy

![Szkicowy przegląd tej lekcji](../../../../../translated_images/pl/lesson-14.63980c5150ae3c15.webp)

> Szkic autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ten film przedstawia geostrefy i sposób korzystania z nich w usłudze Azure Maps — tematy, które zostaną omówione w tej lekcji:

[![Geofencing z Azure Maps w programie Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Test przed lekcją

[Test przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Wprowadzenie

W ciągu ostatnich 3 lekcji korzystałeś z IoT, aby śledzić ciężarówki przewożące produkty z Twojego gospodarstwa do zakładu przetwórczego. Zarejestrowałeś dane GPS, wysłałeś je do chmury w celu przechowywania i zwizualizowałeś je na mapie. Kolejnym krokiem w zwiększaniu wydajności łańcucha dostaw jest otrzymywanie alertu, gdy ciężarówka zbliża się do zakładu przetwórczego, aby ekipa potrzebna do rozładunku mogła przygotować wózki widłowe i inny sprzęt przed przyjazdem pojazdu. Dzięki temu rozładunek będzie szybki, a Ty nie będziesz płacić za oczekiwanie ciężarówki i kierowcy.

W tej lekcji dowiesz się o geostrefach — zdefiniowanych obszarach geograficznych, takich jak teren znajdujący się w odległości 2 minut jazdy od zakładu przetwórczego — oraz o tym, jak sprawdzić, czy współrzędne GPS znajdują się wewnątrz geostrefy czy poza nią, aby ustalić, czy czujnik GPS dotarł do danego obszaru, czy go opuścił.

W tej lekcji omówimy:

* [Czym są geostrefy](#what-are-geofences)
* [Definiowanie geostrefy](#defining-a-geofence)
* [Sprawdzanie punktów względem geostrefy](#testing-points-against-a-geofence)
* [Korzystanie z geostref w kodzie bezserwerowym](#use-geofences-from-serverless-code)

> 🗑 To ostatnia lekcja w tym projekcie, więc po jej ukończeniu i wykonaniu zadania nie zapomnij usunąć usług w chmurze. Będziesz ich potrzebować do wykonania zadania, więc najpierw je ukończ.
>
> W razie potrzeby skorzystaj z [przewodnika dotyczącego czyszczenia projektu](../../../clean-up.md) , aby dowiedzieć się, jak to zrobić.

## Czym są geostrefy

Geostrefa to wirtualna granica rzeczywistego obszaru geograficznego. Geostrefy mogą mieć kształt okręgów zdefiniowanych przez punkt i promień (na przykład okręgu o średnicy 100 m wokół budynku)lub wielokątów obejmujących obszar, taki jak strefa szkolna, granice miasta albo kampus uniwersytecki lub biurowy.

![Przykłady geostref: okrągła geostrefa wokół firmowego sklepu Microsoft i wielokątna geostrefa wokół zachodniego kampusu Microsoft](../../../../../translated_images/pl/geofence-examples.172fbc534665769f.webp)

> 💁 Być może korzystałeś już z geostref, nawet o tym nie wiedząc. Jeśli ustawiałeś przypomnienie oparte na lokalizacji w aplikacji Przypomnienia na iOS lub Google Keep, korzystałeś z geostrefy. Te aplikacje tworzą geostrefę na podstawie podanej lokalizacji i wysyłają alert, gdy telefon wkracza do tej strefy.

Istnieje wiele powodów, dla których warto wiedzieć, czy pojazd znajduje się wewnątrz geostrefy, czy poza nią:

* Przygotowanie do rozładunku — powiadomienie o przyjeździe pojazdu na miejsce pozwala ekipie przygotować się do jego rozładunku, skracając czas oczekiwania pojazdu. Dzięki temu kierowca może zrealizować więcej dostaw w ciągu dnia i mniej czasu spędzać na oczekiwaniu.
* Zgodność z przepisami podatkowymi — niektóre kraje, takie jak Nowa Zelandia, naliczają podatek drogowy dla pojazdów z silnikiem Diesla na podstawie masy pojazdu, ale tylko podczas jazdy po drogach publicznych. Geostrefy umożliwiają śledzenie przebiegu po drogach publicznych, a nie prywatnych drogach na terenach takich jak gospodarstwa rolne czy obszary wyrębu.
* Monitorowanie kradzieży — jeśli pojazd powinien pozostawać na określonym obszarze, na przykład na terenie gospodarstwa, a opuści geostrefę, mógł zostać skradziony.
* Zgodność z ograniczeniami lokalizacji — niektóre części terenu zakładu pracy, gospodarstwa lub fabryki mogą być niedostępne dla określonych pojazdów. Na przykład pojazdy przewożące sztuczne nawozy i pestycydy nie powinny wjeżdżać na pola, na których uprawia się produkty ekologiczne. Jeśli pojazd wjedzie do takiej geostrefy, oznacza to naruszenie zasad, o czym można powiadomić kierowcę.

✅ Czy przychodzą Ci do głowy inne zastosowania geostref?

Azure Maps, czyli usługa użyta w poprzedniej lekcji do wizualizacji danych GPS, pozwala definiować geostrefy, a następnie sprawdzać, czy punkt znajduje się wewnątrz geostrefy, czy poza nią.

## Definiowanie geostrefy

Geostrefy definiuje się za pomocą GeoJSON, tak samo jak punkty dodane do mapy w poprzedniej lekcji. W tym przypadku zamiast być obiektem typu `FeatureCollection` składającym się z `Point` wartości, jest obiektem typu `FeatureCollection` zawierającym `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Każdy punkt wielokąta jest zdefiniowany jako para długości i szerokości geograficznej w tablicy, a punkty te znajdują się w tablicy ustawionej jako `coordinates`. W `Point` z poprzedniej lekcji `coordinates` była tablicą zawierającą 2 wartości: szerokość i długość geograficzną, natomiast dla `Polygon` jest to tablica tablic zawierających 2 wartości: długość i szerokość geograficzną.

> 💁 Pamiętaj, że GeoJSON używa `longitude, latitude` dla punktów, a nie `latitude, longitude`

Tablica współrzędnych wielokąta zawsze zawiera o jeden wpis więcej niż liczba jego punktów. Ostatni wpis jest taki sam jak pierwszy, co zamyka wielokąt. Na przykład prostokąt ma 5 punktów.

![Prostokąt ze współrzędnymi](../../../../../translated_images/pl/polygon-points.302193da381cb415.webp)

Na powyższym obrazie znajduje się prostokąt. Współrzędne wielokąta zaczynają się w lewym górnym rogu od 47,-122, następnie biegną w prawo do 47,-121, w dół do 46,-121, w prawo do 46,-122, a potem z powrotem do punktu początkowego 47,-122. Wielokąt ma więc 5 punktów: lewy górny, prawy górny, prawy dolny, lewy dolny, a następnie lewy górny, który zamyka kształt.

✅ Spróbuj utworzyć wielokąt GeoJSON obejmujący Twój dom lub szkołę. Użyj narzędzia takiego jak [GeoJSON.io](https://geojson.io/).

### Zadanie — zdefiniuj geostrefę

Aby korzystać z geostrefy w Azure Maps, najpierw trzeba ją przekazać na konto Azure Maps. Po przekazaniu otrzymasz unikatowy identyfikator, który pozwoli sprawdzić punkt względem geostrefy. Aby przekazać geostrefy do Azure Maps, musisz użyć internetowego interfejsu API usługi Maps. Możesz wywołać internetowy interfejs API Azure Maps za pomocą narzędzia o nazwie [curl](https://curl.se).

> 🎓 Curl to narzędzie wiersza poleceń służące do wysyłania żądań do punktów końcowych sieci

1. Jeśli używasz systemu Linux, macOS lub nowszej wersji systemu Windows 10, prawdopodobnie masz już zainstalowany curl. Uruchom w terminalu lub wierszu poleceń następujące polecenie, aby to sprawdzić:

    ```sh
    curl --version
    ```

    Jeśli nie widzisz informacji o wersji curl, musisz zainstalować go ze strony [pobierania curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Utwórz plik GeoJSON zawierający wielokąt. Będziesz go testować za pomocą czujnika GPS, więc utwórz wielokąt wokół swojej bieżącej lokalizacji. Możesz utworzyć go ręcznie, edytując podany powyżej przykład GeoJSON, albo użyć narzędzia takiego jak [GeoJSON.io](https://geojson.io/).

    Plik GeoJSON musi zawierać obiekt `FeatureCollection`, zawierający obiekt `Feature` z elementem `geometry` typu `Polygon`.

    Musisz **KONIECZNIE** dodać również element `properties` na tym samym poziomie co element `geometry` , który musi zawierać element `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Jeśli użyjesz [GeoJSON.io](https://geojson.io/), musisz ręcznie dodać ten element do pustego `properties` elementu — po pobraniu pliku JSON albo w edytorze JSON aplikacji.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Zapisz ten plik jako `geofence.json`, a następnie w terminalu lub konsoli przejdź do miejsca, w którym został zapisany.

1. Uruchom następujące polecenie curl, aby utworzyć geostrefę:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Zastąp `<subscription_key>` w adresie URL kluczem API konta Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Podczas wywoływania internetowego punktu końcowego można przekazywać parametry do wywołania, dodając `?` a następnie pary klucz-wartość w postaci `key=value`, oddzielone znakiem `&`.

1. Azure Maps nie przetwarza tego natychmiast, dlatego musisz sprawdzić, czy żądanie przekazania danych zostało ukończone, korzystając z adresu URL podanego w nagłówku `location` . Wykonaj żądanie GET do tej lokalizacji, aby sprawdzić stan. Klucz subskrypcji należy dodać na końcu `location` adresu URL, dodając `&subscription-key=<subscription_key>` na końcu i zastępując `<subscription_key>` kluczem API konta Azure Maps. Uruchom następujące polecenie:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Zastąp `<location>` wartością z nagłówka `location` , a `<subscription_key>` kluczem API konta Azure Maps.

1. Sprawdź wartość `status` w odpowiedzi. Jeśli nie wynosi `Succeeded`, odczekaj minutę i spróbuj ponownie.

1. Gdy stan zmieni się na `Succeeded`, sprawdź `resourceLocation` w odpowiedzi. Zawiera on szczegóły dotyczące unikatowego identyfikatora (znanego jako UDID) obiektu GeoJSON. UDID to wartość po `metadata/`, bez uwzględnienia `api-version`. Na przykład, jeśli `resourceLocation` ma wartość:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID będzie mieć wartość `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Sprawdzanie punktów względem geostrefy

Po przekazaniu wielokąta do Azure Maps możesz sprawdzić punkt, aby ustalić, czy znajduje się on wewnątrz geostrefy, czy poza nią. W tym celu wysyłasz żądanie do internetowego interfejsu API, przekazując UDID geostrefy oraz szerokość i długość geograficzną sprawdzanego punktu.

Wysyłając to żądanie, możesz również przekazać wartość o nazwie `searchBuffer`. Określa ona dokładność wyników zwracanych przez interfejs API usługi Maps. Wynika to z faktu, że GPS nie jest idealnie dokładny, a wskazywane lokalizacje mogą czasami odbiegać o kilka metrów lub więcej. Domyślna wartość buforu wyszukiwania wynosi 50 m, ale można ustawić wartość od 0 m do 500 m.

Wśród wyników zwróconych przez wywołanie interfejsu API znajduje się `distance` odległość mierzona do najbliższego punktu na krawędzi geostrefy. Jest dodatnia, gdy punkt znajduje się poza geostrefą, i ujemna, gdy jest wewnątrz niej. Jeśli odległość jest mniejsza niż bufor wyszukiwania, zwracana jest rzeczywista odległość w metrach; w przeciwnym razie wartość wynosi 999 lub -999. Wartość 999 oznacza, że punkt znajduje się poza geostrefą w odległości większej niż bufor wyszukiwania, a -999 — że jest wewnątrz geostrefy w odległości większej niż bufor wyszukiwania.

![Geostrefa z buforem wyszukiwania 50 m wokół niej](../../../../../translated_images/pl/search-buffer-and-distance.e6a79af3898183c7.webp)

Na powyższym obrazie geostrefa ma bufor wyszukiwania o szerokości 50 m.

* Punkt w środku geostrefy, daleko wewnątrz buforu wyszukiwania, ma odległość równą **-999**
* Punkt położony daleko poza buforem wyszukiwania ma odległość równą **999**
* Punkt wewnątrz geostrefy i buforu wyszukiwania, w odległości 6 m od geostrefy, ma odległość równą **6 m**
* Punkt poza geostrefą, ale wewnątrz buforu wyszukiwania, w odległości 39 m od geostrefy, ma odległość równą **39 m**

Podejmując decyzje na podstawie lokalizacji pojazdu, należy znać odległość od krawędzi geostrefy i uwzględniać ją wraz z innymi informacjami, takimi jak inne odczyty GPS, prędkość i dane o drogach.

Wyobraź sobie na przykład, że odczyty GPS wskazują, iż pojazd porusza się drogą biegnącą wzdłuż geostrefy. Jeśli pojedynczy niedokładny odczyt GPS umieści pojazd wewnątrz geostrefy, mimo że nie ma tam dostępu dla pojazdów, taki odczyt można zignorować.

![Ślad GPS pokazujący pojazd jadący drogą 520 obok kampusu Microsoft, z odczytami GPS wzdłuż drogi, z wyjątkiem jednego odczytu na terenie kampusu, wewnątrz geofence](../../../../../translated_images/pl/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Na powyższym obrazie widać geofence obejmujący część kampusu Microsoft. Czerwona linia pokazuje ciężarówkę jadącą drogą 520, a kółka wskazują odczyty GPS. Większość z nich jest dokładna i znajduje się przy drodze 520, ale jeden niedokładny odczyt znajduje się wewnątrz geofence. Nie ma możliwości, aby ten odczyt był prawidłowy — nie ma żadnych dróg, którymi ciężarówka mogłaby nagle zjechać z drogi 520 na teren kampusu, a następnie wrócić na drogę 520. Kod sprawdzający tę geofence musi uwzględniać poprzednie odczyty, zanim zareaguje na wyniki testu geofence.

✅ Jakie dodatkowe dane trzeba sprawdzić, aby ocenić, czy odczyt GPS można uznać za prawidłowy?

### Zadanie — testowanie punktów względem geofence

1. Zacznij od utworzenia adresu URL zapytania do internetowego interfejsu API. Ma on następujący format:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Zastąp `<subscription_key>` kluczem API dla konta Azure Maps.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Użyj curl, aby wysłać żądanie GET pod ten adres URL:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Jeśli otrzymasz kod odpowiedzi `BadRequest`, z błędem:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > oznacza to, że w pliku GeoJSON brakuje sekcji `properties` z elementem `geometryId`. Popraw plik GeoJSON, a następnie ponownie wykonaj powyższe kroki, aby przesłać go ponownie i uzyskać nowy UDID.

1. Odpowiedź będzie zawierać listę `geometries`, po jednym dla każdego wielokąta zdefiniowanego w pliku GeoJSON użytym do utworzenia geofence. Każda geometria ma 3 interesujące pola: `distance`, `nearestLat` oraz `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` i `nearestLon` to szerokość i długość geograficzna punktu na krawędzi geofence, który znajduje się najbliżej testowanej lokalizacji.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Powtórz te czynności wielokrotnie dla lokalizacji wewnątrz geofence i poza nim.

## Korzystanie z geofence w kodzie bezserwerowym

Możesz teraz dodać nowy wyzwalacz do aplikacji Functions, aby sprawdzać dane zdarzeń GPS z IoT Hub względem geofence.

### Grupy odbiorców

Jak pamiętasz z poprzednich lekcji, IoT Hub umożliwia ponowne odtwarzanie zdarzeń, które zostały odebrane przez centrum, ale nie zostały przetworzone. Co jednak się stanie, jeśli połączy się wiele wyzwalaczy? Skąd centrum będzie wiedzieć, który z nich przetworzył poszczególne zdarzenia?

Odpowiedź brzmi: nie potrafi! Możesz za to zdefiniować wiele oddzielnych połączeń do odczytywania zdarzeń, z których każde może zarządzać ponownym odtwarzaniem nieprzeczytanych komunikatów. Są one nazywane *grupami odbiorców*. Podczas łączenia się z punktem końcowym możesz określić, z którą grupą odbiorców chcesz się połączyć. Każdy składnik aplikacji będzie łączyć się z inną grupą odbiorców

![Jeden IoT Hub z 3 grupami odbiorców rozsyłającymi te same komunikaty do 3 różnych aplikacji Functions](../../../../../translated_images/pl/consumer-groups.a3262e26fc27ba20.webp)

Teoretycznie z każdą grupą odbiorców może połączyć się maksymalnie 5 aplikacji i wszystkie będą otrzymywać przychodzące komunikaty. Zgodnie z najlepszymi praktykami tylko jedna aplikacja powinna uzyskiwać dostęp do każdej grupy odbiorców. Pozwala to uniknąć wielokrotnego przetwarzania komunikatów i zapewnia prawidłowe przetworzenie wszystkich zakolejkowanych komunikatów po ponownym uruchomieniu. Jeśli na przykład uruchomisz aplikację Functions lokalnie, a jednocześnie będzie ona działać w chmurze, obie aplikacje będą przetwarzać komunikaty, co doprowadzi do wielokrotnego zapisywania obiektów blob na koncie magazynu.

Jeśli przejrzysz plik `function.json` dla wyzwalacza IoT Hub utworzonego we wcześniejszej lekcji, w sekcji wiązania wyzwalacza event hub zobaczysz grupę odbiorców:

```json
"consumerGroup": "$Default"
```

Podczas tworzenia IoT Hub otrzymujesz domyślnie utworzoną grupę odbiorców `$Default` . Jeśli chcesz dodać kolejny wyzwalacz, możesz to zrobić, używając nowej grupy odbiorców.

> 💁 W tej lekcji użyjesz innej funkcji do testowania geofence niż tej, która służy do przechowywania danych GPS. Ma to pokazać, jak korzystać z grup odbiorców oraz oddzielać kod, aby był łatwiejszy do odczytania i zrozumienia. W aplikacji produkcyjnej można zaprojektować architekturę na wiele sposobów — umieścić oba zadania w jednej funkcji, użyć wyzwalacza na koncie magazynu, aby uruchomić funkcję sprawdzającą geofence, albo użyć wielu funkcji. Nie ma jednego „właściwego sposobu” — wybór zależy od pozostałej części aplikacji i Twoich potrzeb.

### Zadanie — tworzenie nowej grupy odbiorców

1. Uruchom następujące polecenie, aby utworzyć dla IoT Hub nową grupę odbiorców o nazwie `geofence` :

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla IoT Hub.

1. Aby wyświetlić wszystkie grupy odbiorców IoT Hub, uruchom następujące polecenie:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla IoT Hub. Zostanie wyświetlona lista wszystkich grup odbiorców.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Gdy we wcześniejszej lekcji uruchomiono monitor zdarzeń IoT Hub, połączył się on z grupą odbiorców `$Default` . Dlatego nie można jednocześnie uruchomić monitora zdarzeń i wyzwalacza zdarzeń. Jeśli chcesz uruchomić oba, możesz użyć innych grup odbiorców dla wszystkich aplikacji funkcji, a dla monitora zdarzeń pozostawić `$Default` .

### Zadanie — tworzenie nowego wyzwalacza IoT Hub

1. Dodaj nowy wyzwalacz zdarzeń IoT Hub do aplikacji funkcji `gps-trigger` utworzonej we wcześniejszej lekcji. Nazwij tę funkcję `geofence-trigger`.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia wyzwalacza zdarzeń IoT Hub z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Skonfiguruj parametry połączenia IoT Hub w pliku `function.json` . Wartość `local.settings.json` jest współdzielona przez wszystkie wyzwalacze w aplikacji Function App.

1. Zaktualizuj wartość `consumerGroup` w pliku `function.json` , aby wskazywała nową `geofence` grupę odbiorców:

    ```json
    "consumerGroup": "geofence"
    ```

1. W tym wyzwalaczu musisz użyć klucza subskrypcji konta Azure Maps, więc dodaj nowy wpis do pliku `local.settings.json` o nazwie `MAPS_KEY`.

1. Uruchom aplikację Functions, aby sprawdzić, czy łączy się z usługą i przetwarza komunikaty. Uruchomiona zostanie również funkcja `iot-hub-trigger` z poprzedniej lekcji, która będzie przesyłać obiekty blob do magazynu.

    > Aby uniknąć zduplikowanych odczytów GPS w magazynie obiektów blob, możesz zatrzymać aplikację Functions działającą w chmurze. W tym celu użyj następującego polecenia:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zastąp `<functions_app_name>` nazwą używaną dla aplikacji Functions.
    >
    > Możesz ją później ponownie uruchomić za pomocą następującego polecenia:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Zastąp `<functions_app_name>` nazwą używaną dla aplikacji Functions.

### Zadanie — testowanie geofence z poziomu wyzwalacza

Wcześniej w tej lekcji użyto curl do wysłania zapytania dotyczącego geofence, aby sprawdzić, czy punkt znajduje się wewnątrz niej, czy poza nią. Podobne żądanie internetowe można wysłać z poziomu wyzwalacza.

1. Aby wysłać zapytanie dotyczące geofence, potrzebujesz jej UDID. Dodaj nowy wpis do pliku `local.settings.json` o nazwie `GEOFENCE_UDID` i ustaw tę wartość.

1. Otwórz plik `__init__.py` z nowego wyzwalacza `geofence-trigger` .

1. Dodaj następujący import na początku pliku:

    ```python
    import json
    import os
    import requests
    ```

    Pakiet `requests` umożliwia wykonywanie wywołań internetowych interfejsów API. Azure Maps nie ma zestawu SDK dla języka Python, dlatego aby korzystać z niego w kodzie Pythona, musisz wykonywać wywołania internetowych interfejsów API.

1. Dodaj następujące 2 wiersze na początku metody `main` , aby pobrać klucz subskrypcji Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. W pętli `for event in events` dodaj poniższy kod, aby pobrać szerokość i długość geograficzną z każdego zdarzenia:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Ten kod konwertuje dane JSON z treści zdarzenia na słownik, a następnie wyodrębnia `lat` oraz `lon` z pola `gps` .

1. Podczas korzystania z `requests`zamiast budować długi adres URL, tak jak w przypadku curl, możesz użyć samej części adresu URL i przekazać parametry jako słownik. Dodaj poniższy kod, aby zdefiniować wywoływany adres URL i skonfigurować parametry:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Elementy słownika `params` będą odpowiadać parom klucz-wartość użytym podczas wywoływania internetowego interfejsu API za pomocą curl.

1. Dodaj poniższe wiersze kodu, aby wywołać internetowy interfejs API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Ten kod wywołuje adres URL z parametrami i otrzymuje obiekt odpowiedzi.

1. Dodaj poniższy kod:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Ten kod zakłada, że istnieje 1 geometria, i pobiera odległość z tej pojedynczej geometrii. Następnie rejestruje różne komunikaty w zależności od odległości.

1. Uruchom ten kod. W wynikach rejestrowania zobaczysz, czy współrzędne GPS znajdują się wewnątrz geofence, czy poza nią; jeśli punkt jest oddalony o mniej niż 50 m, zobaczysz również odległość. Wypróbuj ten kod z różnymi geofence odpowiadającymi lokalizacji czujnika GPS; spróbuj przemieszczać czujnik (na przykład podłączony przez Wi-Fi do telefonu komórkowego, lub użyć różnych współrzędnych na wirtualnym urządzeniu IoT) i sprawdź, jak to wpływa na wynik.

1. Gdy wszystko będzie gotowe, wdróż ten kod do aplikacji Functions w chmurze. Pamiętaj o wdrożeniu nowych ustawień aplikacji.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji przesyłania ustawień aplikacji z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji wdrażania aplikacji Functions z projektu 2, lekcji 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Ten kod znajdziesz w folderze [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Wyzwanie

W tej lekcji dodano jedną geofence za pomocą pliku GeoJSON zawierającego pojedynczy wielokąt. Można jednocześnie przesłać wiele wielokątów, pod warunkiem że mają różne wartości `geometryId` w sekcji `properties` .

Spróbuj przesłać plik GeoJSON zawierający wiele wielokątów i zmodyfikować kod tak, aby znajdował wielokąt, do którego współrzędne GPS są najbliżej lub w którego obrębie się znajdują.

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Przegląd i samodzielna nauka

* Więcej informacji o geofence i niektórych przypadkach ich użycia znajdziesz na stronie [Geofencing w Wikipedii](https://en.wikipedia.org/wiki/Geo-fence).
* Więcej informacji o interfejsie API geofence Azure Maps znajdziesz w dokumentacji [Microsoft Azure Maps Spatial — Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Więcej informacji o grupach odbiorców znajdziesz w dokumentacji [Funkcje i terminologia w Azure Event Hubs — odbiorcy zdarzeń w dokumentacji Microsoft](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Zadanie

[Wysyłanie powiadomień za pomocą Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->