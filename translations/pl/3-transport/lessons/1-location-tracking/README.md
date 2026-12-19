# Śledzenie lokalizacji

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnotka autorstwa [Nityi Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Wprowadzenie

Główny proces dostarczania żywności od rolnika do konsumenta polega na załadowaniu skrzynek z płodami rolnymi na ciężarówki, statki, samoloty lub inne komercyjne środki transportu, a następnie dostarczeniu żywności w określone miejsce — bezpośrednio do klienta albo do centralnego punktu lub magazynu, gdzie zostanie przetworzona. Cały proces od początku do końca, od gospodarstwa rolnego do konsumenta, jest częścią procesu nazywanego *łańcuchem dostaw*. Poniższy film z W. P. Carey School of Business na Arizona State University szczegółowo omawia ideę łańcucha dostaw i sposób zarządzania nim.

[![Na czym polega zarządzanie łańcuchem dostaw? Film z W. P. Carey School of Business na Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

Dodanie urządzeń IoT może znacznie usprawnić łańcuch dostaw, umożliwiając zarządzanie lokalizacją towarów, lepsze planowanie transportu i obsługi towarów oraz szybsze reagowanie na problemy.

W przypadku zarządzania flotą pojazdów, takich jak ciężarówki, warto wiedzieć, gdzie w danej chwili znajduje się każdy pojazd. Pojazdy można wyposażyć w czujniki GPS, które przesyłają swoją lokalizację do systemów IoT, dzięki czemu właściciele mogą dokładnie określić ich położenie, zobaczyć przebytą trasę i wiedzieć, kiedy dotrą do celu. Większość pojazdów porusza się poza zasięgiem sieci Wi-Fi, dlatego do przesyłania tego rodzaju danych wykorzystują sieci komórkowe. Czasami czujnik GPS jest wbudowany w bardziej złożone urządzenia IoT, takie jak elektroniczne dzienniki pokładowe. Urządzenia te śledzą czas, przez jaki ciężarówka jest w trasie, aby zapewnić przestrzeganie przez kierowców lokalnych przepisów dotyczących czasu pracy.

W tej lekcji dowiesz się, jak śledzić lokalizację pojazdu za pomocą systemu (GPS) .

W tej lekcji omówimy:

* [Połączone pojazdy](#connected-vehicles)
* [Współrzędne geograficzne](#geospatial-coordinates)
* [Systemy pozycjonowania globalnego (GPS)](#global-positioning-systems-gps)
* [Odczytywanie danych z czujnika GPS](#read-gps-sensor-data)
* [Dane GPS NMEA](#nmea-gps-data)
* [Dekodowanie danych z czujnika GPS](#decode-gps-sensor-data)

## Połączone pojazdy

IoT zmienia sposób transportu towarów, umożliwiając tworzenie flot *połączonych pojazdów*. Pojazdy te są połączone z centralnymi systemami IT, do których przesyłają informacje o swojej lokalizacji i inne dane z czujników. Flota połączonych pojazdów przynosi wiele korzyści:

* Śledzenie lokalizacji — można w dowolnym momencie dokładnie określić położenie pojazdu, co pozwala:

  * Otrzymywać powiadomienia o zbliżaniu się pojazdu do celu, aby przygotować ekipę do rozładunku
  * Lokalizować skradzione pojazdy
  * Łączyć dane o lokalizacji i trasie z informacjami o utrudnieniach w ruchu, aby umożliwić zmianę trasy pojazdu w trakcie podróży
  * Przestrzegać przepisów podatkowych. Niektóre kraje pobierają od pojazdów opłaty zależne od liczby kilometrów przejechanych po drogach publicznych (takie jak [opłata RUC w Nowej Zelandii](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), dlatego wiedza o tym, czy pojazd porusza się po drogach publicznych, czy prywatnych, ułatwia obliczenie należnego podatku.
  * Wiedzieć, dokąd wysłać ekipę serwisową w razie awarii

* Telemetria kierowcy — możliwość sprawdzania, czy kierowcy przestrzegają ograniczeń prędkości, pokonują zakręty z odpowiednią prędkością, odpowiednio wcześnie i skutecznie hamują oraz jeżdżą bezpiecznie. Połączone pojazdy mogą być również wyposażone w kamery rejestrujące zdarzenia. Dane te można powiązać z ubezpieczeniem, dzięki czemu dobrzy kierowcy mogą uzyskać niższe stawki.

* Przestrzeganie limitów czasu pracy kierowców — dopilnowanie, aby kierowcy prowadzili pojazdy tylko przez dozwolony prawem czas, ustalany na podstawie momentów włączania i wyłączania silnika.

Korzyści te można łączyć — na przykład połączenie kontroli czasu pracy kierowców ze śledzeniem lokalizacji pozwala zmienić trasę kierowcy, jeśli nie jest w stanie dotrzeć do celu w dozwolonym czasie prowadzenia pojazdu. Można je również łączyć z innymi danymi telemetrycznymi dotyczącymi pojazdu, takimi jak dane o temperaturze z ciężarówek chłodniczych. Dzięki temu można zmienić trasę pojazdu, jeśli na obecnej trasie nie dałoby się utrzymać wymaganej temperatury towarów.

> 🎓 Logistyka to proces transportowania towarów z jednego miejsca do drugiego, na przykład z gospodarstwa rolnego do supermarketu przez jeden lub więcej magazynów. Rolnik pakuje skrzynki pomidorów, które są ładowane na ciężarówkę, dostarczane do centralnego magazynu, a następnie umieszczane na drugiej ciężarówce, która może przewozić różne rodzaje płodów rolnych. Towary te trafiają później do supermarketu.

Podstawowym elementem śledzenia pojazdów jest GPS — czujniki, które mogą określić swoje położenie w dowolnym miejscu na Ziemi. W tej lekcji dowiesz się, jak korzystać z czujnika GPS, zaczynając od poznania sposobu określania położenia na Ziemi.

## Współrzędne geograficzne

Współrzędne geograficzne służą do określania punktów na powierzchni Ziemi, podobnie jak współrzędne pozwalają wskazać piksel na ekranie komputera lub umiejscowić ściegi w hafcie krzyżykowym. Pojedynczy punkt określa para współrzędnych. Na przykład kampus Microsoftu w Redmond w stanie Waszyngton w USA znajduje się na współrzędnych 47.6423109, -122.1390293.

### Szerokość i długość geograficzna

Ziemia jest kulą — obiektem trójwymiarowym. Z tego względu punkty określa się, dzieląc ją na 360 stopni, tak jak w geometrii okręgów. Szerokość geograficzna określa liczbę stopni w kierunku północnym lub południowym, a długość geograficzna — w kierunku wschodnim lub zachodnim.

> 💁 Nikt tak naprawdę nie wie, dlaczego okręgi podzielono na 360 stopni. Strona Wikipedii poświęcona [kątowi (stopniowemu) opisuje](https://wikipedia.org/wiki/Degree_(angle)) kilka możliwych przyczyn.

![Równoleżniki: 90° na biegunie północnym, 45° w połowie drogi między biegunem północnym a równikiem, 0° na równiku, -45° w połowie drogi między równikiem a biegunem południowym oraz -90° na biegunie południowym](../../../../../translated_images/pl/latitude-lines.11d8d91dfb2014a5.webp)

Szerokość geograficzną mierzy się za pomocą linii okrążających Ziemię i biegnących równolegle do równika. Dzielą one półkulę północną i południową na obszary po 90°. Równik znajduje się na 0°, biegun północny na 90°, czyli 90° szerokości północnej, a biegun południowy na -90°, czyli 90° szerokości południowej.

Długość geograficzną mierzy się jako liczbę stopni w kierunku wschodnim lub zachodnim. Początkowy południk 0° długości geograficznej, zwany *południkiem zerowym*, został wyznaczony w 1884 roku jako linia biegnąca od bieguna północnego do bieguna południowego przez [Królewskie Obserwatorium Astronomiczne w Greenwich w Anglii](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Południki biegnące od -180° na zachód od południka zerowego, przez 0° na południku zerowym, do 180° na wschód od południka zerowego](../../../../../translated_images/pl/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Południk to umowna linia prosta biegnąca od bieguna północnego do bieguna południowego, tworząca półokrąg.

Aby zmierzyć długość geograficzną punktu, mierzy się liczbę stopni wzdłuż równika od południka zerowego do południka przechodzącego przez ten punkt. Długość geograficzna wynosi od -180°, czyli 180° na zachód, przez 0° na południku zerowym, do 180°, czyli 180° na wschód. Wartości 180° i -180° oznaczają ten sam punkt — antypołudnik, czyli południk 180°. Jest to południk położony po przeciwnej stronie Ziemi niż południk zerowy.

> 💁 Antypołudnika nie należy mylić z międzynarodową linią zmiany daty, która przebiega mniej więcej w tym samym miejscu, ale nie jest linią prostą i zmienia przebieg, aby omijać granice geopolityczne.

✅ Poszukaj informacji: spróbuj znaleźć szerokość i długość geograficzną swojego aktualnego położenia.

### Stopnie, minuty i sekundy a stopnie dziesiętne

Tradycyjnie pomiary szerokości i długości geograficznej wykonywano w systemie sześćdziesiątkowym, czyli o podstawie 60. Był to system liczbowy używany przez starożytnych Babilończyków, którzy jako pierwsi dokonywali pomiarów i zapisywali czas oraz odległość. Prawdopodobnie na co dzień używasz systemu sześćdziesiątkowego, nawet nie zdając sobie z tego sprawy — dzieląc godziny na 60 minut, a minuty na 60 sekund.

Długość i szerokość geograficzną mierzy się w stopniach, minutach i sekundach; jedna minuta to/60 stopnia, a jedna sekunda to/60 minuty.

Na przykład na równiku:

* 1° szerokości geograficznej to **111,3 kilometra**
* 1 minuta szerokości geograficznej to 111,3/60 = **1,855 kilometra**
* 1 sekunda szerokości geograficznej to 1,855/60 = **0,031 kilometra**

Minutę oznacza się pojedynczym cudzysłowem, a sekundę — podwójnym. Na przykład 2 stopnie, 17 minut i 43 sekundy zapisuje się jako 2°17'43". Ułamki sekund zapisuje się w postaci dziesiętnej, na przykład pół sekundy to 0°0'0.5".

Komputery nie działają w systemie o podstawie 60, dlatego przy korzystaniu z danych GPS w większości systemów komputerowych współrzędne podaje się w stopniach dziesiętnych. Na przykład 2°17'43" to 2.295277. Zazwyczaj pomija się symbol stopnia.

Współrzędne punktu zawsze podaje się jako `latitude, longitude`, więc wcześniejszy przykład kampusu Microsoftu na współrzędnych 47.6423109,-122.117198 ma:

* Szerokość geograficzną 47.6423109 (47.6423109 stopnia na północ od równika)
* Długość geograficzną -122.1390293 (122.1390293 stopnia na zachód od południka zerowego).

![Kampus Microsoftu na współrzędnych 47.6423109,-122.117198](../../../../../translated_images/pl/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Systemy pozycjonowania globalnego (GPS)

Systemy GPS wykorzystują wiele satelitów krążących wokół Ziemi, aby określić Twoje położenie. Prawdopodobnie korzystasz z GPS, nawet o tym nie wiedząc — aby znaleźć swoją lokalizację w aplikacji mapowej w telefonie, takiej jak Apple Maps lub Google Maps, sprawdzić, gdzie znajduje się Twój przejazd w aplikacji przewozowej, takiej jak Uber lub Lyft, albo używać nawigacji satelitarnej (GPS) w samochodzie.

> 🎓 Satelity w systemie nawigacji satelitarnej to satelity GPS!

Systemy GPS działają dzięki satelitom, które wysyłają sygnał zawierający aktualne położenie każdego z nich oraz dokładny znacznik czasu. Sygnały te są przesyłane za pomocą fal radiowych i odbierane przez antenę czujnika GPS. Czujnik GPS wykrywa te sygnały i, korzystając z bieżącego czasu, mierzy, ile czasu zajęło dotarcie sygnału z satelity do czujnika. Ponieważ prędkość fal radiowych jest stała, czujnik GPS może na podstawie wysłanego znacznika czasu obliczyć odległość dzielącą go od satelity. Łącząc dane z co najmniej 3 satelitów z przesłanymi pozycjami, czujnik GPS może dokładnie określić swoje położenie na Ziemi.

> 💁 Czujniki GPS potrzebują anten, aby wykrywać fale radiowe. Anteny wbudowane w ciężarówki i samochody z pokładowym GPS są umieszczane w miejscu zapewniającym dobry sygnał, zwykle na przedniej szybie lub dachu. Jeśli korzystasz z osobnego systemu GPS, takiego jak smartfon lub urządzenie IoT, musisz zadbać o to, aby wbudowana w niego antena miała niezakłócony widok na niebo — na przykład przez umieszczenie urządzenia na przedniej szybie.

![Znając odległość od czujnika do wielu satelitów, można obliczyć jego położenie](../../../../../translated_images/pl/gps-satellites.04acf1148fe25fbf.webp)

Satelity GPS krążą wokół Ziemi i nie znajdują się w stałym punkcie nad czujnikiem, dlatego dane o położeniu zawierają również wysokość nad poziomem morza, a także szerokość i długość geograficzną.

Dawniej dokładność GPS była ograniczana przez amerykańskie wojsko do około 5 metrów. Ograniczenie to zniesiono w 2000 roku, co umożliwiło uzyskanie dokładności do 30 centymetrów. Nie zawsze da się osiągnąć taką dokładność ze względu na zakłócenia sygnału.

✅ Jeśli masz smartfon, uruchom aplikację mapową i sprawdź dokładność określania lokalizacji. Wykrycie przez telefon wielu satelitów i uzyskanie dokładniejszego położenia może zająć chwilę.

> 💁 Satelity są wyposażone w niezwykle dokładne zegary atomowe, ale ich wskazania różnią się o 38 mikrosekund (0,0000038 sekundy) na dobę w porównaniu z zegarami atomowymi na Ziemi. Wynika to ze spowalniania czasu wraz ze wzrostem prędkości, zgodnie z przewidywaniami szczególnej i ogólnej teorii względności Einsteina — satelity poruszają się szybciej niż obraca się Ziemia. To przesunięcie posłużyło do potwierdzenia przewidywań szczególnej i ogólnej teorii względności, a przy projektowaniu systemów GPS trzeba je uwzględniać. Dosłownie: czas na satelicie GPS płynie wolniej.

Systemy GPS zostały opracowane i wdrożone przez wiele państw i unii politycznych, w tym USA, Rosję, Japonię, Indie, UE i Chiny. Nowoczesne czujniki GPS mogą łączyć się z większością tych systemów, aby szybciej i dokładniej określać położenie.

> 🎓 Zespoły satelitów w poszczególnych systemach nazywa się konstelacjami.

## Odczytywanie danych z czujnika GPS

Większość czujników GPS przesyła dane GPS przez UART.

> ⚠️ UART omówiono w [projekcie 2, lekcji 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). W razie potrzeby wróć do tej lekcji.

Możesz użyć czujnika GPS w swoim urządzeniu IoT, aby uzyskać dane GPS.

### Zadanie — podłącz czujnik GPS i odczytaj dane GPS

Skorzystaj z odpowiedniego przewodnika, aby odczytać dane GPS za pomocą swojego urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-gps-sensor.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-gps-sensor.md)

## Dane GPS NMEA

Po uruchomieniu kodu w danych wyjściowych można było zobaczyć coś, co mogło wyglądać na bełkot. W rzeczywistości są to standardowe dane GPS i każda ich część ma znaczenie.

Czujniki GPS wysyłają dane w postaci komunikatów NMEA, zgodnie ze standardem NMEA 0183. NMEA to skrót od [National Marine Electronics Association](https://www.nmea.org), amerykańskiej organizacji branżowej, która ustanawia standardy komunikacji między urządzeniami elektronicznymi używanymi na morzu.

> 💁 Ten standard jest zastrzeżony i kosztuje co najmniej$2,000, ale wystarczająco dużo informacji na jego temat jest dostępnych publicznie, że większość standardu została odtworzona metodą inżynierii wstecznej i może być wykorzystywana w oprogramowaniu open source oraz innym kodzie niekomercyjnym.

Te komunikaty są oparte na tekście. Każdy komunikat składa się ze *zdania* zaczynającego się od `$` znaku, po którym następują 2 znaki wskazujące źródło komunikatu (np. GP dla amerykańskiego systemu GPS, GN dla GLONASS, rosyjskiego systemu GPS), oraz 3 znaki wskazujące typ komunikatu. Pozostała część komunikatu zawiera pola oddzielone przecinkami i kończy się znakiem nowej linii.

Oto niektóre typy komunikatów, które można odbierać:

| Typ | Opis |
| ---- | ----------- |
| GGA | Dane o ustaleniu pozycji GPS, w tym szerokość i długość geograficzna oraz wysokość czujnika GPS, a także liczba satelitów widocznych podczas ustalania pozycji. |
| ZDA | Bieżąca data i godzina, w tym lokalna strefa czasowa |
| GSV | Szczegóły dotyczące widocznych satelitów — czyli satelitów, od których czujnik GPS może odbierać sygnały |

> 💁 Dane GPS zawierają znaczniki czasu, więc w razie potrzeby urządzenie IoT może pobierać godzinę z czujnika GPS, zamiast korzystać z serwera NTP lub wewnętrznego zegara czasu rzeczywistego.

Komunikat GGA zawiera bieżącą lokalizację w `(dd)dmm.mmmm` formacie, wraz z pojedynczym znakiem wskazującym kierunek. W `d` tym formacie stopnie zapisuje się jako `m` minuty, a sekundy jako ułamki dziesiętne minut. Na przykład 2°17'43" to 217.716666667 — 2 stopnie i 17.716666667 minuty.

Znakiem kierunku może być `N` lub `S` dla szerokości geograficznej, oznaczające północ lub południe, albo `E` lub `W` dla długości geograficznej, oznaczające wschód lub zachód. Na przykład szerokość geograficzna 2°17'43" miałaby znak kierunku `N`, a -2°17'43" — znak kierunku `S`.

Na przykład zdanie NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Część dotycząca szerokości geograficznej to `4738.538654,N`, co po przeliczeniu daje 47.6423109 stopnia w zapisie dziesiętnym. `4738.538654` to 47.6423109, a kierunek to `N` (północ), więc szerokość geograficzna jest dodatnia.

* Część dotycząca długości geograficznej to `12208.341758,W`, co po przeliczeniu daje -122.1390293 stopnia w zapisie dziesiętnym. `12208.341758` to 122.1390293°, a kierunek to `W` (zachód), więc długość geograficzna jest ujemna.

## Dekodowanie danych z czujnika GPS

Zamiast korzystać z surowych danych NMEA, lepiej zdekodować je do bardziej użytecznego formatu. Istnieje wiele bibliotek open source, które pomagają wyodrębnić przydatne dane z surowych komunikatów NMEA.

### Zadanie — dekodowanie danych z czujnika GPS

Wykonaj odpowiednie instrukcje, aby zdekodować dane z czujnika GPS za pomocą urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-decode.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-gps-decode.md)

---

## 🚀 Wyzwanie

Napisz własny dekoder NMEA! Zamiast polegać na bibliotekach innych firm do dekodowania zdań NMEA, spróbuj napisać własny dekoder, który wyodrębni z nich szerokość i długość geograficzną.

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Powtórka i samodzielna nauka

* Przeczytaj więcej o współrzędnych geograficznych na stronie [Wikipedia poświęconej układowi współrzędnych geograficznych](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Dowiedz się więcej o południkach zerowych innych ciał niebieskich niż Ziemia na stronie [Wikipedia poświęconej południkowi zerowemu](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Poznaj różne systemy GPS opracowane przez rządy i związki polityczne na całym świecie, na przykład w UE, Japonii, Rosji, Indiach i USA.

## Zadanie

[Poznaj inne dane GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->