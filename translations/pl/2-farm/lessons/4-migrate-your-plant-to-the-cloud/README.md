# Przenieś swoją roślinę do chmury

![Przegląd tej lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ta lekcja została przeprowadzona w ramach serii [IoT dla początkujących: projekt 2 — rolnictwo cyfrowe](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) zorganizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Połącz urządzenie z chmurą za pomocą Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Wprowadzenie

Na poprzedniej lekcji dowiedziałeś się, jak połączyć roślinę z brokerem MQTT i sterować przekaźnikiem za pomocą kodu serwera uruchomionego lokalnie. To podstawa zautomatyzowanego systemu nawadniania połączonego z internetem, stosowanego zarówno przy pojedynczych roślinach w domu, jak i w gospodarstwach komercyjnych.

Urządzenie IoT komunikowało się z publicznym brokerem MQTT, aby zademonstrować podstawowe zasady, ale nie jest to najbardziej niezawodne ani bezpieczne rozwiązanie. Na tej lekcji poznasz chmurę i możliwości IoT oferowane przez publiczne usługi chmurowe. Dowiesz się również, jak przenieść swoją roślinę z publicznego brokera MQTT do jednej z tych usług chmurowych.

Na tej lekcji omówimy:

* [Czym jest chmura?](#what-is-the-cloud)
* [Utworzenie subskrypcji chmurowej](#create-a-cloud-subscription)
* [Chmurowe usługi IoT](#cloud-iot-services)
* [Utworzenie usługi IoT w chmurze](#create-an-iot-service-in-the-cloud)
* [Komunikacja z IoT Hub](#communicate-with-iot-hub)
* [Połączenie urządzenia z usługą IoT](#connect-your-device-to-the-iot-service)

## Czym jest chmura?

Zanim pojawiła się chmura, gdy firma chciała udostępniać usługi swoim pracownikom (takie jak bazy danych lub przechowywanie plików), albo publicznie (takie jak witryny internetowe), budowała i obsługiwała centrum danych. Mogło ono mieścić się w pokoju z kilkoma komputerami albo w budynku pełnym komputerów. Firma zarządzała wszystkim, w tym:

* Zakupem komputerów
* Konserwacją sprzętu
* Zasilaniem i chłodzeniem
* Siecią
* Bezpieczeństwem, w tym zabezpieczeniem budynku i oprogramowania na komputerach
* Instalacją i aktualizacjami oprogramowania

Mogło to być bardzo kosztowne, wymagać zatrudnienia wielu specjalistów i utrudniać szybkie wprowadzanie zmian. Na przykład sklep internetowy, który chciał przygotować się na wzmożony ruch w okresie świątecznym, musiał planować z kilkumiesięcznym wyprzedzeniem zakup dodatkowego sprzętu, jego konfigurację i instalację, a także instalację oprogramowania obsługującego sprzedaż. Gdy okres świąteczny się kończył, a sprzedaż spadała, pozostawały mu nieużywane komputery, za które już zapłacił, czekające na kolejny intensywny sezon.

✅ Czy uważasz, że dzięki temu firmy mogłyby szybko reagować? Gdyby internetowy sklep odzieżowy nagle zyskał popularność, bo ktoś zauważył celebrytę w jego ubraniach, czy byłby w stanie dostatecznie szybko zwiększyć moc obliczeniową, aby obsłużyć nagły napływ zamówień?

### Komputer kogoś innego

O chmurze często żartobliwie mówi się, że to „komputer kogoś innego”. Początkowy pomysł był prosty — zamiast kupować komputery, wypożyczasz je od kogoś innego. Ten ktoś, czyli dostawca usług chmurowych, zarządzałby ogromnymi centrami danych. Odpowiadałby za zakup i instalację sprzętu, zasilanie i chłodzenie, sieć, zabezpieczenia budynków, aktualizacje sprzętu i oprogramowania — za wszystko. Jako klient wypożyczałbyś potrzebne komputery, zwiększając ich liczbę w okresach wzrostu zapotrzebowania, a następnie ją zmniejszając, gdy zapotrzebowanie spada. Takie centra danych znajdują się na całym świecie.

![Centrum danych Microsoftu w chmurze](../../../../../translated_images/pl/azure-region-existing.73f704604f2aa6cb.webp)
![Planowana rozbudowa centrum danych Microsoftu w chmurze](../../../../../translated_images/pl/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Te centra danych mogą zajmować wiele kilometrów kwadratowych. Powyższe zdjęcia wykonano kilka lat temu w centrum danych Microsoftu w chmurze. Przedstawiają jego początkową powierzchnię oraz planowaną rozbudowę. Teren przygotowany pod rozbudowę ma ponad 5 kilometrów kwadratowych.

> 💁 Te centra danych zużywają tak dużo energii, że niektóre mają własne elektrownie. Ze względu na ich rozmiar i poziom inwestycji ze strony dostawców chmury są zazwyczaj bardzo przyjazne dla środowiska. Są wydajniejsze niż ogromna liczba małych centrów danych, działają głównie w oparciu o energię odnawialną, a dostawcy chmury ciężko pracują nad ograniczeniem ilości odpadów i zużycia wody oraz sadzą lasy w ramach rekompensaty za te wycięte pod budowę centrów danych. Więcej o działaniach jednego z dostawców chmury na rzecz zrównoważonego rozwoju przeczytasz na stronie [Azure poświęconej zrównoważonemu rozwojowi](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Zrób rozeznanie: poczytaj o największych chmurach, takich jak [Azure firmy Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) lub [GCP firmy Google](https://cloud.google.com). Ile mają centrów danych i gdzie znajdują się one na świecie?

Korzystanie z chmury pozwala firmom obniżyć koszty i skupić się na tym, co robią najlepiej, pozostawiając specjalistyczną wiedzę o chmurze dostawcy usług. Firmy nie muszą już wynajmować ani kupować powierzchni w centrach danych, płacić różnym dostawcom za łączność i energię ani zatrudniać specjalistów. Zamiast tego mogą opłacać jedną miesięczną fakturę dostawcy chmury, który zajmie się wszystkim.

Dostawca chmury może następnie wykorzystać korzyści skali, by obniżyć koszty: kupować komputery hurtowo po niższych cenach, inwestować w narzędzia ograniczające nakład pracy związany z konserwacją, a nawet projektować i budować własny sprzęt, aby ulepszać swoją ofertę chmurową.

### Microsoft Azure

Azure to chmura dla programistów firmy Microsoft i właśnie z niej będziesz korzystać podczas tych lekcji. Poniższy film zawiera krótkie omówienie platformy Azure:

[![Film z omówieniem platformy Azure](../../../../../translated_images/pl/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Utworzenie subskrypcji chmurowej

Aby korzystać z usług w chmurze, musisz zarejestrować subskrypcję u dostawcy usług chmurowych. Na potrzeby tej lekcji zarejestrujesz subskrypcję Microsoft Azure. Jeśli masz już subskrypcję Azure, możesz pominąć to zadanie. Opisane tutaj informacje o subskrypcji były aktualne w chwili pisania, ale mogą ulec zmianie.

> 💁 Jeśli korzystasz z tych lekcji w swojej szkole, możesz już mieć dostępną subskrypcję Azure. Zapytaj nauczyciela.

Możesz zarejestrować jeden z dwóch rodzajów bezpłatnej subskrypcji Azure:

* **Azure dla uczniów** — to subskrypcja przeznaczona dla uczniów i studentów w wieku co najmniej 18 lat. Do rejestracji nie potrzebujesz karty kredytowej — wystarczy szkolny adres e-mail, który potwierdzi, że się uczysz. Po rejestracji otrzymasz$do wykorzystania na zasoby chmurowe, a także dostęp do bezpłatnych usług, w tym bezpłatnej wersji usługi IoT. Subskrypcja jest ważna przez 12 miesięcy i możesz ją odnawiać co roku, dopóki się uczysz.

* **Bezpłatna subskrypcja Azure** — to subskrypcja dla osób, które się nie uczą. Do jej założenia potrzebujesz karty kredytowej, ale nie zostaniesz nią obciążony — służy ona jedynie do potwierdzenia, że jesteś prawdziwą osobą, a nie botem. Otrzymasz $do wykorzystania na dowolne usługi w ciągu pierwszych 30 dni, a także bezpłatne plany usług Azure. Po wykorzystaniu środków z subskrypcji karta nie zostanie obciążona, chyba że zmienisz subskrypcję na płatną, rozliczaną zgodnie ze zużyciem.

> 💁 Microsoft oferuje również subskrypcję Azure dla uczniów poniżej 18. roku życia, ale w chwili pisania tego tekstu nie obsługuje ona żadnych usług IoT.

### Zadanie — zarejestruj bezpłatną subskrypcję chmurową

Jeśli masz co najmniej 18 lat i się uczysz, możesz zarejestrować subskrypcję Azure dla uczniów. Musisz potwierdzić swój status za pomocą szkolnego adresu e-mail. Możesz to zrobić na jeden z dwóch sposobów:

* Zarejestruj się, aby otrzymać pakiet dla studentów GitHub pod adresem [education.github.com/pack](https://education.github.com/pack). Zyskasz dostęp do wielu narzędzi i ofert, w tym GitHub i Microsoft Azure. Po zarejestrowaniu się w pakiecie dla studentów możesz aktywować ofertę Azure dla uczniów.

* Zarejestruj się bezpośrednio, aby założyć konto Azure dla uczniów pod adresem [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Jeśli Twój szkolny adres e-mail nie zostanie rozpoznany, zgłoś [problem w tym repozytorium](https://github.com/Microsoft/IoT-For-Beginners/issues) , a sprawdzimy, czy można dodać go do listy dozwolonych adresów e-mail w ramach Azure dla uczniów.

Jeśli się nie uczysz lub nie masz prawidłowego szkolnego adresu e-mail, możesz zarejestrować bezpłatną subskrypcję Azure.

* Zarejestruj się, aby uzyskać bezpłatną subskrypcję Azure pod adresem [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Chmurowe usługi IoT

Publiczny testowy broker MQTT, z którego korzystasz, świetnie sprawdza się podczas nauki, ale ma kilka wad w zastosowaniach komercyjnych:

* Niezawodność — to bezpłatna usługa bez żadnych gwarancji, którą można w każdej chwili wyłączyć
* Bezpieczeństwo — usługa jest publiczna, więc każdy może nasłuchiwać przesyłanych przez Ciebie danych telemetrycznych lub wysyłać polecenia sterujące sprzętem
* Wydajność — usługa jest przeznaczona do obsługi zaledwie kilku wiadomości testowych, więc nie poradziłaby sobie z dużą liczbą wysyłanych wiadomości
* Wykrywanie urządzeń — nie ma możliwości sprawdzenia, jakie urządzenia są połączone

Chmurowe usługi IoT rozwiązują te problemy. Są utrzymywane przez dużych dostawców chmury, którzy intensywnie inwestują w niezawodność i reagują na pojawiające się problemy. Mają wbudowane zabezpieczenia, które uniemożliwiają hakerom odczytywanie danych lub wysyłanie nieautoryzowanych poleceń. Są również wydajne — mogą obsługiwać miliony wiadomości dziennie i skalować się w zależności od potrzeb dzięki wykorzystaniu chmury.

> 💁 Za te zalety płaci się miesięczny abonament, ale większość dostawców chmury oferuje bezpłatną wersję swojej usługi IoT, z ograniczoną liczbą wiadomości dziennie lub urządzeń, które mogą się łączyć. Taka bezpłatna wersja zwykle w zupełności wystarcza, aby programista mógł poznać usługę. Na tej lekcji będziesz korzystać z bezpłatnej wersji.

Urządzenia IoT łączą się z usługą chmurową za pomocą zestawu SDK urządzenia (biblioteki zawierającej kod ułatwiający korzystanie z funkcji usługi)albo bezpośrednio za pośrednictwem protokołu komunikacyjnego, takiego jak MQTT lub HTTP. Zestaw SDK urządzenia jest zwykle najprostszym rozwiązaniem, ponieważ zajmuje się wszystkim za Ciebie, na przykład określa, na jakie tematy publikować wiadomości lub których tematów nasłuchiwać, a także jak obsługiwać zabezpieczenia.

![Urządzenia łączą się z usługą za pomocą zestawu SDK urządzenia. Kod serwera również łączy się z usługą za pośrednictwem zestawu SDK](../../../../../translated_images/pl/iot-service-connectivity.7e873847921a5d6f.webp)

Następnie urządzenie komunikuje się za pośrednictwem tej usługi z innymi częściami aplikacji — podobnie jak wcześniej wysyłałeś dane telemetryczne i odbierałeś polecenia przez MQTT. Zwykle odbywa się to za pomocą zestawu SDK usługi lub podobnej biblioteki. Wiadomości z urządzenia trafiają do usługi, skąd mogą je odczytywać inne komponenty aplikacji, a następnie można wysyłać wiadomości z powrotem do urządzenia.

![Urządzenia bez prawidłowego klucza tajnego nie mogą łączyć się z usługą IoT](../../../../../translated_images/pl/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Usługi te zapewniają bezpieczeństwo, przechowując informacje o wszystkich urządzeniach, które mogą się łączyć i wysyłać dane. Urządzenia mogą być wcześniej rejestrowane w usłudze albo otrzymywać tajne klucze lub certyfikaty, których używają do samodzielnej rejestracji przy pierwszym połączeniu. Nieznane urządzenia nie mogą się połączyć — usługa odrzuca ich połączenia i ignoruje wysyłane przez nie wiadomości.

✅ Zrób rozeznanie: Jakie są wady otwartej usługi IoT, z którą może połączyć się dowolne urządzenie lub kod? Czy możesz znaleźć konkretne przykłady wykorzystania takiej usługi przez hakerów?

Inne komponenty aplikacji mogą łączyć się z usługą IoT, sprawdzać, jakie urządzenia są połączone lub zarejestrowane, a także komunikować się z nimi bezpośrednio — pojedynczo lub grupowo.

> 💁 Usługi IoT oferują również dodatkowe możliwości, a dostawcy chmury udostępniają inne usługi i aplikacje, które można z nimi połączyć. Jeśli na przykład chcesz przechowywać w bazie danych wszystkie wiadomości telemetryczne wysyłane przez urządzenia, zwykle wystarczy kilka kliknięć w narzędziu konfiguracyjnym dostawcy chmury, aby połączyć usługę z bazą danych i przesyłać do niej dane.

## Utworzenie usługi IoT w chmurze

Mając już subskrypcję Azure, możesz zarejestrować się w usłudze IoT. Usługa IoT firmy Microsoft nazywa się Azure IoT Hub.

![Logo Azure IoT Hub](../../../../../translated_images/pl/azure-iot-hub-logo.28a19de76d0a1932.webp)

Poniższy film zawiera krótkie omówienie Azure IoT Hub:

[![Film z omówieniem Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

✅ Poświęć chwilę na zapoznanie się z tematem i przeczytaj omówienie IoT Hub w [dokumentacji Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Usługi chmurowe dostępne na platformie Azure można skonfigurować za pomocą portalu internetowego lub interfejsu wiersza poleceń (CLI). W tym zadaniu użyjesz interfejsu CLI.

### Zadanie — zainstaluj Azure CLI

Aby korzystać z Azure CLI, musisz najpierw zainstalować je na komputerze PC lub Mac.

1. Postępuj zgodnie z instrukcjami w [dokumentacji Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) , aby zainstalować interfejs CLI.

1. Azure CLI obsługuje wiele rozszerzeń, które dodają możliwości zarządzania różnymi usługami Azure. Zainstaluj rozszerzenie IoT, uruchamiając następujące polecenie w wierszu poleceń lub terminalu:

    ```sh
    az extension add --name azure-iot
    ```

1. Uruchom w wierszu poleceń lub terminalu następujące polecenie, aby zalogować się do subskrypcji Azure za pomocą Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Jeśli masz wiele subskrypcji Azure, na przykład jedną przyznaną przez szkołę oraz własną subskrypcję Azure for Students, musisz wybrać tę, której chcesz używać. Uruchom następujące polecenie, aby wyświetlić wszystkie subskrypcje, do których masz dostęp:

    ```sh
    az account list --output table
    ```

    W wynikach zobaczysz nazwę każdej subskrypcji wraz z jej `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Aby wybrać subskrypcję, której chcesz używać, użyj następującego polecenia:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Zastąp `<SubscriptionId>` identyfikatorem subskrypcji, której chcesz używać. Po uruchomieniu tego polecenia ponownie uruchom polecenie wyświetlające Twoje konta. Zobaczysz, że kolumna `IsDefault` będzie oznaczona jako `True` dla właśnie wybranej subskrypcji.

### Zadanie — utwórz grupę zasobów

Usługi Azure, takie jak instancje usługi IoT Hub, maszyny wirtualne, bazy danych czy usługi AI, nazywane są **zasobami**. Każdy zasób musi należeć do **grupy zasobów**, czyli logicznej grupy obejmującej co najmniej jeden zasób.

> 💁 Grupy zasobów pozwalają zarządzać wieloma usługami jednocześnie. Na przykład po ukończeniu wszystkich lekcji w ramach tego projektu możesz usunąć grupę zasobów, a wszystkie zawarte w niej zasoby zostaną automatycznie usunięte.

1. Na całym świecie znajduje się wiele centrów danych platformy Azure, podzielonych na regiony. Podczas tworzenia zasobu lub grupy zasobów Azure musisz określić, gdzie ma on zostać utworzony. Uruchom następujące polecenie, aby wyświetlić listę lokalizacji:

    ```sh
    az account list-locations --output table
    ```

    Zobaczysz listę lokalizacji. Będzie ona długa.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Zanotuj wartość z kolumny `Name` dla najbliższego Ci regionu. Mapę regionów znajdziesz na stronie [Geografie platformy Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Uruchom następujące polecenie, aby utworzyć grupę zasobów o nazwie `soil-moisture-sensor`. Nazwy grup zasobów muszą być unikatowe w ramach subskrypcji.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Zastąp `<location>` lokalizacją wybraną w poprzednim kroku.

### Zadanie — utwórz usługę IoT Hub

Możesz teraz utworzyć zasób IoT Hub w swojej grupie zasobów.

1. Użyj następującego polecenia, aby utworzyć zasób IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą swojej usługi IoT Hub. Nazwa ta musi być unikatowa globalnie — nikt inny nie może utworzyć usługi IoT Hub o tej samej nazwie. Jest ona używana w adresie URL wskazującym usługę, dlatego musi być unikatowa. Użyj na przykład nazwy `soil-moisture-sensor-` i dodaj na końcu unikatowy identyfikator, na przykład losowe słowa lub swoje imię i nazwisko.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Trwa tworzenie usługi IoT Hub. Może to potrwać około minuty.

## Komunikacja z usługą IoT Hub

W poprzedniej lekcji użyto protokołu MQTT i wysyłano wiadomości tam i z powrotem na różne tematy, z których każdy miał inne przeznaczenie. Zamiast wysyłać wiadomości na różne tematy, usługa IoT Hub udostępnia kilka określonych sposobów komunikacji urządzenia z usługą Hub oraz usługi Hub z urządzeniem.

> 💁 Pod spodem komunikacja między usługą IoT Hub a urządzeniem może odbywać się za pomocą protokołów MQTT, HTTPS lub AMQP.

* Z urządzenia do chmury (D2C) — są to wiadomości wysyłane z urządzenia do usługi IoT Hub, na przykład dane telemetryczne. Następnie kod aplikacji może je odczytać z usługi IoT Hub.

    > 🎓 Pod spodem usługa IoT Hub korzysta z usługi Azure o nazwie [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Wiadomości wysyłane do usługi Hub są często nazywane zdarzeniami, gdy odczytujesz je w kodzie.

* Z chmury do urządzenia (C2D) — są to wiadomości wysyłane z kodu aplikacji za pośrednictwem usługi IoT Hub do urządzenia IoT

* Żądania metod bezpośrednich — są to wiadomości wysyłane z kodu aplikacji za pośrednictwem usługi IoT Hub do urządzenia IoT, aby zażądać wykonania określonej czynności, na przykład sterowania elementem wykonawczym. Te wiadomości wymagają odpowiedzi, aby kod aplikacji mógł sprawdzić, czy zostały pomyślnie przetworzone.

* Bliźniaki urządzeń — są to dokumenty JSON, które są synchronizowane między urządzeniem a usługą IoT Hub i służą do przechowywania ustawień lub innych właściwości zgłaszanych przez urządzenie albo takich, które należy ustawić na urządzeniu (nazywanych żądanymi) przez usługę IoT Hub.

Usługa IoT Hub może przechowywać wiadomości i żądania metod bezpośrednich przez określony czas (domyślnie przez jeden dzień), więc jeśli urządzenie lub kod aplikacji utraci połączenie, po ponownym połączeniu nadal będzie można odebrać wiadomości wysłane podczas jego braku. Bliźniaki urządzeń są przechowywane w usłudze IoT Hub na stałe, dzięki czemu urządzenie może w dowolnym momencie ponownie się połączyć i pobrać najnowszy bliźniak urządzenia.

✅ Zrób rozeznanie: Więcej informacji o tych typach wiadomości znajdziesz w dokumencie [Wskazówki dotyczące komunikacji z urządzenia do chmury](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)oraz w dokumencie [Wskazówki dotyczące komunikacji z chmury do urządzenia](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) w dokumentacji usługi IoT Hub.

## Połącz urządzenie z usługą IoT

Po utworzeniu usługi Hub urządzenie IoT może się z nią połączyć. Z usługą mogą łączyć się tylko zarejestrowane urządzenia, dlatego najpierw musisz zarejestrować swoje urządzenie. Podczas rejestracji możesz uzyskać ciąg połączenia, którego urządzenie użyje do nawiązania połączenia. Ciąg połączenia jest przypisany do konkretnego urządzenia i zawiera informacje o usłudze IoT Hub, urządzeniu oraz tajny klucz, który umożliwia temu urządzeniu połączenie.

> 🎓 Ciąg połączenia to ogólne określenie tekstu zawierającego szczegóły połączenia. Używa się go podczas łączenia z usługami IoT Hub, bazami danych i wieloma innymi usługami. Zwykle składa się z identyfikatora usługi, takiego jak adres URL, oraz informacji zabezpieczających, na przykład tajnego klucza. Te dane są przekazywane do zestawów SDK, aby połączyć się z usługą.

> ⚠️ Ciągi połączenia należy przechowywać w bezpiecznym miejscu! Zagadnienia bezpieczeństwa zostaną omówione dokładniej na jednej z kolejnych lekcji.

### Zadanie — zarejestruj urządzenie IoT

Urządzenie IoT można zarejestrować w usłudze IoT Hub za pomocą interfejsu wiersza poleceń Azure CLI.

1. Uruchom następujące polecenie, aby zarejestrować urządzenie:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Gdy urządzenie IoT łączy się z usługą IoT Hub za pomocą zestawu SDK, musi użyć ciągu połączenia zawierającego adres URL usługi Hub oraz tajny klucz. Uruchom następujące polecenie, aby pobrać ciąg połączenia:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

1. Zapisz ciąg połączenia wyświetlony w wynikach — będzie Ci później potrzebny.

### Zadanie — połącz urządzenie IoT z chmurą

Postępuj zgodnie z odpowiednim przewodnikiem, aby połączyć urządzenie IoT z chmurą:

* [Arduino — Wio Terminal](wio-terminal-connect-hub.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-connect-hub.md)

### Zadanie — monitoruj zdarzenia

Na razie nie będziesz aktualizować kodu serwera. Zamiast tego możesz użyć interfejsu Azure CLI do monitorowania zdarzeń z urządzenia IoT.

1. Upewnij się, że urządzenie IoT działa i wysyła dane telemetryczne dotyczące wilgotności gleby

1. Uruchom następujące polecenie w wierszu polecenia lub terminalu, aby monitorować wiadomości wysyłane do usługi IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Zawartość elementu `payload` będzie odpowiadać wiadomości wysłanej przez urządzenie IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Do tych wiadomości automatycznie dołączanych jest kilka właściwości, na przykład znacznik czasu ich wysłania. Nazywa się je *adnotacjami*. Aby wyświetlić wszystkie adnotacje wiadomości, użyj następującego polecenia:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Wartości czasu w adnotacjach są podane w formacie [czasu UNIX](https://wikipedia.org/wiki/Unix_time), który określa liczbę sekund od północy 1<sup>stycznia</sup> 1970 roku.

    Exit the event monitor when you are done.

### Zadanie — steruj urządzeniem IoT

Możesz również użyć interfejsu Azure CLI, aby wywoływać metody bezpośrednie na urządzeniu IoT.

1. Uruchom następujące polecenie w wierszu polecenia lub terminalu, aby wywołać metodę `relay_on` na urządzeniu IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Zastąp `<hub_name>` nazwą używaną dla usługi IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Powtórz powyższy krok, ale ustaw wartość `--method-name` na `relay_off`. Zobaczysz, że przekaźnik się wyłączy, a urządzenie IoT wyświetli odpowiedni komunikat.

---

## 🚀 Wyzwanie

Bezpłatna warstwa usługi IoT Hub pozwala na 8 000 wiadomości dziennie. Napisany przez Ciebie kod wysyła wiadomości telemetryczne co 10 sekund. Ile wiadomości dziennie zostanie wysłanych, jeśli wysyłana jest jedna wiadomość co 10 sekund?

Zastanów się, jak często należy wysyłać pomiary wilgotności gleby. Jak zmienić kod, aby zmieścić się w bezpłatnej warstwie i sprawdzać wilgotność tak często, jak to potrzebne, ale nie za często? A co, jeśli chcesz dodać drugie urządzenie?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Powtórka i samodzielna nauka

Zestaw SDK usługi IoT Hub jest oprogramowaniem open source zarówno dla Arduino, jak i Pythona. W repozytoriach kodu w serwisie GitHub znajdziesz wiele przykładów pokazujących, jak korzystać z różnych funkcji usługi IoT Hub.

* Jeśli używasz urządzenia Wio Terminal, zajrzyj do [przykładów Arduino w serwisie GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Jeśli używasz urządzenia Raspberry Pi lub urządzenia wirtualnego, zajrzyj do [przykładów Pythona w serwisie GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Zadanie

[Poznaj usługi chmurowe](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->