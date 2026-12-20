# Wizualizuj dane lokalizacyjne

![Ilustrowany przegląd tej lekcji](../../../../../translated_images/pl/lesson-13.a259db1485021be7.webp)

> Ilustracja: [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ten film przedstawia usługę Azure Maps z IoT, która zostanie omówiona w tej lekcji.

[![Azure Maps — korporacyjna platforma lokalizacyjna Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Wprowadzenie

W poprzedniej lekcji dowiedziałeś się, jak pobierać dane GPS z czujników i zapisywać je w chmurowym kontenerze magazynu za pomocą kodu bezserwerowego. Teraz dowiesz się, jak wizualizować te punkty na mapie Azure. Nauczysz się tworzyć mapę na stronie internetowej, poznasz format danych GeoJSON i dowiesz się, jak używać go do naniesienia na mapę wszystkich zarejestrowanych punktów GPS.

W tej lekcji omówimy:

* [Czym jest wizualizacja danych](#what-is-data-visualization)
* [Usługi mapowe](#map-services)
* [Tworzenie zasobu Azure Maps](#create-an-azure-maps-resource)
* [Wyświetlanie mapy na stronie internetowej](#show-a-map-on-a-web-page)
* [Format GeoJSON](#the-geojson-format)
* [Nanoszenie danych GPS na mapę za pomocą GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Ta lekcja obejmuje niewielką ilość kodu HTML i JavaScript. Jeśli chcesz dowiedzieć się więcej o tworzeniu stron internetowych z użyciem HTML i JavaScript, zapoznaj się z materiałami [Tworzenie stron internetowych dla początkujących](https://github.com/microsoft/Web-Dev-For-Beginners).

## Czym jest wizualizacja danych

Wizualizacja danych, jak sama nazwa wskazuje, polega na przedstawianiu danych w sposób ułatwiający ludziom ich zrozumienie. Zwykle kojarzy się z wykresami i diagramami, ale obejmuje dowolny graficzny sposób prezentowania danych, który pomaga ludziom nie tylko lepiej je zrozumieć, lecz także podejmować decyzje.

Prosty przykład — w projekcie dotyczącym gospodarstwa rejestrowałeś wcześniej odczyty wilgotności gleby. Tabela danych o wilgotności gleby zebranych co godzinę 1 czerwca 2021 r. mogłaby wyglądać następująco:

| Data             | Odczyt |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Zrozumienie tych danych może być trudne dla człowieka. To ściana liczb pozbawionych znaczenia. Pierwszym krokiem do wizualizacji tych danych może być przedstawienie ich na wykresie liniowym:

![Wykres liniowy przedstawiający powyższe dane](../../../../../translated_images/pl/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Można go dodatkowo ulepszyć, dodając linię wskazującą, kiedy automatyczny system nawadniania został włączony przy odczycie wilgotności gleby wynoszącym 450:

![Wykres liniowy wilgotności gleby z linią na poziomie 450](../../../../../translated_images/pl/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Ten wykres szybko pokazuje nie tylko poziom wilgotności gleby, lecz także momenty włączenia systemu nawadniania.

Wykresy nie są jedynym narzędziem do wizualizacji danych. Urządzenia IoT monitorujące pogodę mogą korzystać z aplikacji internetowych lub mobilnych, które przedstawiają warunki pogodowe za pomocą symboli, na przykład chmury w pochmurne dni czy chmury z deszczem w dni deszczowe. Istnieje wiele sposobów wizualizacji danych — zarówno poważnych, jak i zabawnych.

✅ Zastanów się, jak przedstawiano dane w sposób wizualny, który widziałeś. Które metody były najczytelniejsze i pozwalały najszybciej podejmować decyzje?

Najlepsze wizualizacje pozwalają ludziom szybko podejmować decyzje. Na przykład ściana wskaźników pokazujących najróżniejsze odczyty z maszyn przemysłowych jest trudna do szybkiego odczytania, ale migające czerwone światło informujące o awarii pozwala człowiekowi podjąć decyzję. Czasami najlepszą wizualizacją jest migające światło!

W przypadku danych GPS najczytelniejszym sposobem wizualizacji może być naniesienie ich na mapę. Na przykład mapa pokazująca samochody dostawcze może pomóc pracownikom zakładu przetwórczego ustalić, kiedy pojazdy przyjadą. Jeśli mapa pokazuje nie tylko pojazdy w ich aktualnych lokalizacjach, ale też informacje o zawartości samochodu, pracownicy zakładu mogą odpowiednio się przygotować — gdy zobaczą, że w pobliżu jest chłodnia, będą wiedzieć, że trzeba przygotować w niej miejsce.

## Usługi mapowe

Praca z mapami to ciekawe zagadnienie, a do wyboru jest wiele rozwiązań, takich jak Bing Maps, Leaflet, Open Street Maps i Google Maps. W tej lekcji poznasz [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) oraz dowiesz się, jak można za ich pomocą wyświetlać dane GPS.

![Logo Azure Maps](../../../../../translated_images/pl/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps to „zbiór usług geoprzestrzennych i zestawów SDK, które korzystają z aktualnych danych mapowych, aby zapewniać kontekst geograficzny aplikacjom internetowym i mobilnym”. Deweloperzy otrzymują narzędzia do tworzenia pięknych, interaktywnych map, które mogą między innymi wyznaczać zalecane trasy, przekazywać informacje o zdarzeniach drogowych, umożliwiać nawigację wewnątrz budynków, wyszukiwanie i sprawdzanie wysokości, a także udostępniać prognozy pogody.

✅ Wypróbuj kilka [przykładów kodu do obsługi map](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Mapy można wyświetlać jako puste płótno, kafelki, zdjęcia satelitarne, zdjęcia satelitarne z nałożonymi drogami, różne typy map w skali szarości, mapy z cieniowaniem pokazującym ukształtowanie terenu, mapy nocne oraz mapy o wysokim kontraście. Możesz otrzymywać aktualizacje map w czasie rzeczywistym, integrując je z [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Możesz kontrolować działanie i wygląd map, włączając różne kontrolki, które pozwalają mapie reagować na takie zdarzenia jak szczypanie, przeciąganie i kliknięcie. Aby kontrolować wygląd mapy, możesz dodawać warstwy zawierające bąbelki, linie, wielokąty, mapy cieplne i inne elementy. Wybór stylu mapy zależy od używanego zestawu SDK.

Możesz korzystać z interfejsów API usługi Azure Maps, używając [interfejsu API REST](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)lub [zestawu Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)albo — jeśli tworzysz aplikację mobilną — [zestawu Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

W tej lekcji użyjesz zestawu Web SDK, aby narysować mapę i wyświetlić na niej trasę lokalizacji GPS czujnika.

## Tworzenie zasobu Azure Maps

Pierwszym krokiem jest utworzenie konta Azure Maps.

### Zadanie — utwórz zasób Azure Maps

1. Uruchom w terminalu lub wierszu polecenia następujące polecenie, aby utworzyć zasób Azure Maps w `gps-sensor` grupie zasobów:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Spowoduje to utworzenie zasobu Azure Maps o nazwie `gps-sensor`. Używany plan `S1`jest płatny i obejmuje szereg funkcji, ale zapewnia również hojną liczbę bezpłatnych wywołań.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Potrzebny będzie klucz API zasobu map. Użyj następującego polecenia, aby go uzyskać:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Skopiuj `PrimaryKey` wartość.

## Wyświetlanie mapy na stronie internetowej

Teraz możesz przejść do kolejnego kroku, czyli wyświetlenia mapy na stronie internetowej. Użyjemy tylko jednego `html` pliku dla tej niewielkiej aplikacji internetowej; pamiętaj, że w środowisku produkcyjnym lub zespołowym aplikacja internetowa będzie najprawdopodobniej składać się z większej liczby elementów!

### Zadanie — wyświetl mapę na stronie internetowej

1. Utwórz na komputerze lokalnym folder, a następnie plik o nazwie index.html. Dodaj do niego znaczniki HTML, które będą zawierać mapę:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Mapa zostanie załadowana do `myMap` `div`. Kilka stylów pozwala jej wypełnić szerokość i wysokość strony.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Pod otwierającym znacznikiem `<head>` dodaj zewnętrzny arkusz stylów, aby kontrolować sposób wyświetlania mapy, oraz zewnętrzny skrypt z zestawu Web SDK, który będzie zarządzać jej działaniem:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Ten arkusz stylów zawiera ustawienia wyglądu mapy, a plik skryptu zawiera kod służący do jej załadowania. Dodawanie tego kodu przypomina dołączanie plików nagłówkowych C++ lub importowanie modułów Pythona.

1. Pod tym skryptem dodaj blok skryptu, który uruchomi mapę.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Zastąp `<subscription_key>` kluczem API swojego konta Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/pl/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Lepszym sposobem lokalnej pracy z aplikacjami internetowymi jest zainstalowanie [http-server](https://www.npmjs.com/package/http-server). Potrzebne będą [node.js](https://nodejs.org/) oraz [npm](https://www.npmjs.com/) zainstalowane przed użyciem tego narzędzia. Po zainstalowaniu tych narzędzi możesz przejść do lokalizacji pliku `index.html` i wpisać `http-server`. Aplikacja internetowa otworzy się na lokalnym serwerze WWW [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Format GeoJSON

Teraz, gdy masz już aplikację internetową z wyświetloną mapą, musisz pobrać dane GPS z konta magazynu i wyświetlić je na warstwie znaczników na mapie. Zanim to zrobimy, przyjrzyjmy się formatowi [GeoJSON](https://wikipedia.org/wiki/GeoJSON) wymaganemu przez usługę Azure Maps.

[GeoJSON](https://geojson.org/) to otwarta, standardowa specyfikacja JSON ze specjalnym formatowaniem przeznaczonym do obsługi danych geograficznych. Możesz się z nią zapoznać, testując przykładowe dane za pomocą [geojson.io](https://geojson.io), przydatnego również do debugowania plików GeoJSON.

Przykładowe dane GeoJSON wyglądają następująco:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Szczególnie interesujący jest sposób zagnieżdżenia danych jako `Feature` wewnątrz `FeatureCollection`. W tym obiekcie można znaleźć `geometry` z `coordinates` wskazującymi szerokość i długość geograficzną.

✅ Podczas tworzenia pliku geoJSON zwróć uwagę na kolejność `latitude` i `longitude` w obiekcie, w przeciwnym razie punkty nie pojawią się we właściwych miejscach! GeoJSON wymaga, aby dane punktów były podawane w kolejności `lon,lat` , a nie `lat,lon`.

`Geometry` może mieć różne typy, na przykład pojedynczy punkt lub wielokąt. W tym przykładzie jest to punkt z dwiema współrzędnymi: długością i szerokością geograficzną.

✅ Azure Maps obsługuje standardowy format GeoJSON oraz niektóre [rozszerzone funkcje](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , w tym możliwość rysowania okręgów i innych kształtów geometrycznych.

## Nanoszenie danych GPS na mapę za pomocą GeoJSON

Teraz możesz pobrać dane z magazynu utworzonego w poprzedniej lekcji. Przypominamy, że są one zapisane w postaci wielu plików w magazynie obiektów blob, dlatego musisz pobrać pliki i je przeanalizować, aby usługa Azure Maps mogła użyć tych danych.

### Zadanie — skonfiguruj dostęp do magazynu ze strony internetowej

Jeśli wykonasz wywołanie do magazynu, aby pobrać dane, możesz być zaskoczony błędami pojawiającymi się w konsoli przeglądarki. Dzieje się tak, ponieważ musisz ustawić uprawnienia dla [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) w tym magazynie, aby zezwolić zewnętrznym aplikacjom internetowym na odczyt jego danych.

> 🎓 CORS to skrót od „Cross-Origin Resource Sharing” i ze względów bezpieczeństwa zwykle trzeba go jawnie skonfigurować na platformie Azure. Zapobiega to dostępowi do Twoich danych ze strony, którym nie ufasz.

1. Uruchom następujące polecenie, aby włączyć CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Zastąp `<storage_name>` nazwą swojego konta magazynu. Zastąp `<key1>` kluczem konta magazynu.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Zadanie — wczytaj dane GPS z magazynu

1. Zastąp całą zawartość funkcji `init` następującym kodem:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Zastąp `<storage_name>` nazwą swojego konta magazynu. Zastąp `<subscription_key>` kluczem API do swojego konta Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Dodaj funkcję `loadJSON` do bloku skryptu, poniżej funkcji `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Ta funkcja jest wywoływana przez procedurę pobierania, aby przeanalizować dane JSON i przekształcić je w współrzędne długości i szerokości geograficznej w formacie GeoJSON.
    Po przeanalizowaniu dane są ustawiane jako część obiektu geoJSON `Feature`. Mapa zostanie zainicjowana, a wzdłuż trasy wyznaczonej przez Twoje dane pojawią się małe bąbelki:

1. Otwórz stronę HTML w przeglądarce. Zostanie wczytana mapa, a następnie wszystkie dane GPS z magazynu i wyświetlone na mapie.

    ![Mapa parku stanowego Saint Edward niedaleko Seattle, z okręgami przedstawiającymi trasę wzdłuż granicy parku](../../../../../translated_images/pl/map-path.896832e72dc696ff.webp)

> 💁 Ten kod znajdziesz w folderze [code](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Wyzwanie

Możliwość wyświetlania statycznych danych na mapie w postaci znaczników jest przydatna. Czy potrafisz rozbudować tę aplikację internetową, dodając animację i pokazując z upływem czasu trasę przebytą przez znaczniki na podstawie plików JSON ze znacznikami czasu? Oto [kilka przykładów](https://azuremapscodesamples.azurewebsites.net/) wykorzystania animacji na mapach.

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Powtórka i samodzielna nauka

Azure Maps jest szczególnie przydatne podczas pracy z urządzeniami IoT.

* Zapoznaj się z niektórymi zastosowaniami opisanymi w [dokumentacji Azure Maps w witrynie Microsoft Learn](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Pogłęb swoją wiedzę na temat tworzenia map i punktów orientacyjnych, korzystając z modułu [utwórz swoją pierwszą aplikację do wyznaczania tras za pomocą Azure Maps — samodzielny moduł szkoleniowy w witrynie Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Zadanie

[Wdróż swoją aplikację](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->