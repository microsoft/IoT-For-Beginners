# Przewiduj wzrost roślin za pomocą IoT

![Ilustrowany przegląd tej lekcji](../../../../../translated_images/pl/lesson-5.42b234299279d263.webp)

> Ilustracja autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Wprowadzenie

Rośliny potrzebują do wzrostu kilku rzeczy: wody, dwutlenku węgla, składników odżywczych, światła i ciepła. W tej lekcji dowiesz się, jak obliczać tempo wzrostu i dojrzewania roślin, mierząc temperaturę powietrza.

W tej lekcji omówimy:

* [Rolnictwo cyfrowe](#digital-agriculture)
* [Dlaczego temperatura jest ważna w rolnictwie?](#why-is-temperature-important-when-farming)
* [Pomiar temperatury otoczenia](#measure-ambient-temperature)
* [Stopniodni wzrostu (GDD)](#growing-degree-days)
* [Obliczanie GDD na podstawie danych z czujnika temperatury](#calculate-gdd-using-temperature-sensor-data)

## Rolnictwo cyfrowe

Rolnictwo cyfrowe zmienia sposób uprawiania ziemi dzięki narzędziom do gromadzenia, przechowywania i analizowania danych z gospodarstw. Obecnie żyjemy w okresie, który Światowe Forum Ekonomiczne określa mianem „czwartej rewolucji przemysłowej”, a rozwój rolnictwa cyfrowego nazwano „czwartą rewolucją rolniczą” lub „Rolnictwem 4.0”.

> 🎓 Termin rolnictwo cyfrowe obejmuje również cały „łańcuch wartości w rolnictwie”, czyli drogę produktu od gospodarstwa do stołu. Obejmuje śledzenie jakości produktów podczas ich transportu i przetwarzania, systemy magazynowe i e-commerce, a nawet aplikacje do wynajmu ciągników!

Zmiany te pozwalają rolnikom zwiększać plony, zużywać mniej nawozów i pestycydów oraz efektywniej gospodarować wodą. Choć rozwiązania te są stosowane głównie w bogatszych krajach, ceny czujników i innych urządzeń powoli spadają, dzięki czemu stają się one bardziej dostępne w krajach rozwijających się.

Oto niektóre techniki umożliwiane przez rolnictwo cyfrowe:

* Pomiar temperatury — pomiary temperatury pozwalają rolnikom przewidywać wzrost i dojrzewanie roślin.
* Automatyczne nawadnianie — pomiar wilgotności gleby i włączanie systemów nawadniających, gdy gleba jest zbyt sucha, zamiast nawadniania według harmonogramu. Nawadnianie według harmonogramu może prowadzić do niedostatecznego podlewania upraw podczas gorącej, suchej pogody albo do ich nadmiernego podlewania w czasie deszczu. Podlewając rośliny tylko wtedy, gdy gleba tego potrzebuje, rolnicy mogą zoptymalizować zużycie wody.
* Zwalczanie szkodników — rolnicy mogą używać kamer w automatycznych robotach lub dronach do wykrywania szkodników, a następnie stosować pestycydy tylko tam, gdzie są potrzebne. Pozwala to ograniczyć ich zużycie i spływanie do lokalnych zasobów wodnych.

✅ Zrób rozeznanie. Jakie inne techniki stosuje się, aby zwiększyć plony?

> 🎓 Termin „rolnictwo precyzyjne” oznacza obserwowanie, mierzenie i reagowanie w odniesieniu do poszczególnych pól, a nawet ich części. Obejmuje to pomiar ilości wody, składników odżywczych i szkodników oraz odpowiednie reagowanie, na przykład podlewanie tylko niewielkiej części pola.

## Dlaczego temperatura jest ważna w rolnictwie?

Podczas nauki o roślinach większość uczniów dowiaduje się, jak ważne są woda, światło, dwutlenek węgla (CO<sub>2</sub>) ₂ i składniki odżywcze. Rośliny potrzebują również ciepła, aby rosnąć — dlatego kwitną wiosną, gdy temperatura wzrasta, dlatego przebiśniegi i żonkile mogą wykiełkować po krótkim okresie ciepłej pogody, a także dlatego szklarnie i cieplarnie tak dobrze wspomagają wzrost roślin.

> 🎓 Cieplarnie i szklarnie pełnią podobną funkcję, ale różnią się w istotny sposób. Cieplarnie są ogrzewane sztucznie, co pozwala rolnikom dokładniej kontrolować temperaturę. Szklarnie wykorzystują ciepło słoneczne, a regulacja temperatury zwykle ogranicza się do okien lub innych otworów, przez które można odprowadzić ciepło.

Rośliny mają temperaturę bazową, czyli minimalną, temperaturę optymalną oraz temperaturę maksymalną, określane na podstawie średnich temperatur dobowych.

* Temperatura bazowa — minimalna średnia dobowa temperatura potrzebna roślinie do wzrostu.
* Temperatura optymalna — najlepsza średnia dobowa temperatura, przy której wzrost jest największy.
* Temperatura maksymalna — najwyższa temperatura, którą roślina może znieść. Po jej przekroczeniu roślina wstrzymuje wzrost, próbując oszczędzać wodę i przetrwać.

> 💁 Są to średnie temperatury, uśrednione na podstawie temperatur dziennych i nocnych. Rośliny potrzebują również różnych temperatur w dzień i w nocy, aby wydajniej przeprowadzać fotosyntezę i oszczędzać energię nocą.

Każdy gatunek roślin ma inne wartości temperatury bazowej, optymalnej i maksymalnej. Dlatego niektóre rośliny dobrze rosną w gorących krajach, a inne w chłodniejszych.

✅ Zrób rozeznanie. Sprawdź, czy możesz znaleźć temperaturę bazową którejś z roślin w swoim ogrodzie, szkole lub pobliskim parku.

![Wykres pokazujący wzrost tempa wzrostu roślin wraz ze wzrostem temperatury, a następnie jego spadek, gdy temperatura staje się zbyt wysoka](../../../../../translated_images/pl/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Powyższy wykres przedstawia przykładową zależność tempa wzrostu od temperatury. Poniżej temperatury bazowej wzrost nie zachodzi. Tempo wzrostu zwiększa się aż do osiągnięcia temperatury optymalnej, a następnie spada. Po osiągnięciu temperatury maksymalnej wzrost ustaje.

Kształt tego wykresu zależy od gatunku rośliny. U niektórych tempo wzrostu gwałtownie spada powyżej temperatury optymalnej, a u innych rośnie wolniej od temperatury bazowej do optymalnej.

> 💁 Aby uzyskać najlepszy wzrost, rolnik musi znać te trzy wartości temperatury i rozumieć kształt wykresów dla uprawianych roślin.

Jeśli rolnik może kontrolować temperaturę, na przykład w komercyjnej cieplarni, może dostosować ją do potrzeb swoich roślin. Na przykład w komercyjnej cieplarni, w której uprawia się pomidory, temperatura może być ustawiona na około 25°C w dzień i 20°C w nocy, aby zapewnić jak najszybszy wzrost.

> 🍅 Połączenie takich temperatur ze sztucznym oświetleniem, nawozami i kontrolowanym poziomem CO<sub>2</sub> ₂ pozwala komercyjnym producentom uprawiać i zbierać plony przez cały rok.

## Pomiar temperatury otoczenia

Czujniki temperatury można wykorzystać wraz z urządzeniami IoT do pomiaru temperatury otoczenia.

### Zadanie — pomiar temperatury

Wykonaj odpowiedni poradnik, aby monitorować temperaturę za pomocą urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-temp.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-temp.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-temp.md)

## Stopniodni wzrostu

Stopniodni wzrostu (znane również jako jednostki stopniodni wzrostu) to sposób mierzenia wzrostu roślin na podstawie temperatury. Zakładając, że roślina ma wystarczającą ilość wody, składników odżywczych i CO<sub>2</sub>₂, o tempie wzrostu decyduje temperatura.

Stopniodni wzrostu, czyli GDD, oblicza się dla każdego dnia jako średnią temperaturę dobową w stopniach Celsjusza pomniejszoną o temperaturę bazową rośliny, jeśli ta średnia jest od niej wyższa. Każda roślina potrzebuje określonej liczby GDD, aby rosnąć, zakwitnąć lub wydać i dojrzeć plon. Im więcej GDD w ciągu dnia, tym szybciej roślina będzie rosła.

> 🇺🇸 W Stanach Zjednoczonych stopniodni wzrostu można również obliczać w stopniach Fahrenheita. 5 GDD<sup>C</sup> (stopniodni wzrostu w stopniach Celsjusza) to równowartość 9 GDD<sup>F</sup> (stopniodni wzrostu w stopniach Fahrenheita).

Pełny wzór na GDD jest nieco skomplikowany, ale często stosuje się uproszczone równanie, które daje dobre przybliżenie:

![GDD = T max + T min podzielone przez 2, a następnie pomniejszone o T base](../../../../../translated_images/pl/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** — liczba stopniodni wzrostu
* **T<sub>max</sub>** — maksymalna temperatura dobowa w stopniach Celsjusza
* **T<sub>min</sub>** — minimalna temperatura dobowa w stopniach Celsjusza
* **T<sub>base</sub>** — temperatura bazowa rośliny w stopniach Celsjusza

> 💁 Istnieją różne warianty uwzględniające T<sub>max</sub> powyżej 30°C lub T<sub>min</sub> poniżej T<sub>base</sub>, ale na razie je pominiemy.

### Przykład — kukurydza/Kukurydza 🌽

W zależności od odmiany kukurydza (czyli maize) potrzebuje od 800 do 2700 GDD, aby dojrzeć. Jej temperatura bazowa wynosi 10°C.

Pierwszego dnia, w którym temperatura przekroczyła temperaturę bazową, zmierzono następujące wartości:

| Pomiar | Temperatura °C |
| :---------- | :-----: |
| Maksymalna     | 16      |
| Minimalna     | 12      |

Podstawmy te wartości do obliczenia:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Otrzymujemy następujące obliczenie:

![GDD = 16 + 12 podzielone przez 2, a następnie pomniejszone o 10, co daje wynik 4](../../../../../translated_images/pl/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Tego dnia kukurydza uzyskała 4 GDD. Zakładając, że dana odmiana potrzebuje 800 GDD, aby dojrzeć, do osiągnięcia dojrzałości będzie potrzebować jeszcze 796 GDD.

✅ Zrób rozeznanie. Sprawdź, czy możesz znaleźć liczbę GDD potrzebną do osiągnięcia dojrzałości lub wydania plonów przez którąś z roślin w swoim ogrodzie, szkole lub pobliskim parku.

## Obliczanie GDD na podstawie danych z czujnika temperatury

Rośliny nie rosną według stałego kalendarza — na przykład nie można zasadzić nasiona i wiedzieć, że roślina wyda owoce dokładnie 100 dni później. Rolnik może jedynie oszacować, ile czasu zajmie wzrost rośliny, a następnie codziennie sprawdzać, czy uprawy są już gotowe.

Na dużym gospodarstwie wymaga to ogromnego nakładu pracy i stwarza ryzyko, że rolnik przeoczy uprawy, które dojrzeją wcześniej, niż się spodziewano. Mierząc temperaturę, rolnik może obliczyć, ile GDD zgromadziła roślina, i sprawdzać ją dopiero, gdy zbliża się przewidywany termin dojrzałości.

Gromadząc dane o temperaturze za pomocą urządzenia IoT, rolnik może automatycznie otrzymywać powiadomienia, gdy rośliny zbliżają się do dojrzałości. Typowa architektura takiego rozwiązania zakłada, że urządzenia IoT mierzą temperaturę, a następnie publikują dane telemetryczne przez Internet, na przykład za pomocą MQTT. Kod serwera nasłuchuje tych danych i zapisuje je w wybranym miejscu, na przykład w bazie danych. Dzięki temu można później analizować dane, na przykład w ramach nocnego zadania obliczać GDD za dany dzień, sumować dotychczasowe GDD dla każdej uprawy i wysyłać powiadomienia, gdy roślina zbliża się do dojrzałości.

![Dane telemetryczne są wysyłane na serwer, a następnie zapisywane w bazie danych](../../../../../translated_images/pl/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kod serwera może również wzbogacać dane o dodatkowe informacje. Na przykład urządzenie IoT może wysłać identyfikator wskazujący, które to urządzenie, a kod serwera może na tej podstawie ustalić jego lokalizację i sprawdzić, jakie uprawy monitoruje. Może też dodać podstawowe dane, takie jak bieżąca godzina, ponieważ niektóre urządzenia IoT nie mają sprzętu potrzebnego do dokładnego odmierzania czasu albo wymagają dodatkowego kodu, aby pobrać aktualną godzinę z Internetu.

✅ Jak myślisz, dlaczego na różnych polach mogą panować różne temperatury?

### Zadanie — publikowanie informacji o temperaturze

Wykonaj odpowiedni poradnik, aby publikować dane o temperaturze za pomocą MQTT przy użyciu urządzenia IoT, tak by można je było później analizować:

* [Arduino — Wio Terminal](wio-terminal-temp-publish.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-temp-publish.md)

### Zadanie — przechwytywanie i zapisywanie informacji o temperaturze

Gdy urządzenie IoT publikuje już dane telemetryczne, można napisać kod serwera, który będzie je odbierać i zapisywać. Zamiast zapisywać dane w bazie danych, kod serwera zapisze je w pliku z wartościami oddzielonymi przecinkami (CSV) . Pliki CSV przechowują dane tekstowe w wierszach, a poszczególne wartości oddzielone są przecinkami; każdy rekord znajduje się w nowym wierszu. To wygodny, czytelny dla człowieka i dobrze obsługiwany sposób zapisywania danych w pliku.

Plik CSV będzie zawierał dwie kolumny — *data* i *temperatura*. Kolumna *data* zostanie ustawiona na bieżącą datę i godzinę odebrania wiadomości przez serwer, a wartość w kolumnie *temperatura* będzie pochodzić z wiadomości telemetrycznej.

1. Powtórz kroki z lekcji 4, aby utworzyć kod serwera odbierający dane telemetryczne. Nie musisz dodawać kodu do publikowania poleceń.

    Wykonaj następujące kroki:

    * Skonfiguruj i aktywuj wirtualne środowisko Pythona

    * Zainstaluj pakiet pip paho-mqtt

    * Napisz kod nasłuchujący wiadomości MQTT publikowanych w temacie telemetrycznym

      > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji z lekcji 4 dotyczących tworzenia aplikacji w Pythonie do odbierania danych telemetrycznych](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nazwij folder tego projektu `temperature-sensor-server`.

1. Upewnij się, że `client_name` odzwierciedla ten projekt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Dodaj następujące instrukcje importu na początku pliku, pod istniejącymi instrukcjami:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Importuje to bibliotekę do odczytu plików, bibliotekę do obsługi plików CSV oraz bibliotekę ułatwiającą pracę z datami i godzinami.

1. Dodaj poniższy kod przed funkcją `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ten kod definiuje stałe określające nazwę pliku, do którego będą zapisywane dane, oraz nazwy nagłówków kolumn w pliku CSV. Pierwszy wiersz pliku CSV tradycyjnie zawiera nagłówki kolumn oddzielone przecinkami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Dodaj następujący kod na końcu `handle_telemetry` funkcji:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ten kod otwiera plik CSV, a następnie dopisuje na jego końcu nowy wiersz. Wiersz zawiera bieżącą datę i godzinę w czytelnym dla człowieka formacie, a następnie temperaturę otrzymaną z urządzenia IoT. Dane są zapisywane w formacie [ISO 8601](https://wikipedia.org/wiki/ISO_8601) ze strefą czasową, ale bez mikrosekund.

1. Uruchom ten kod tak jak poprzednio i upewnij się, że urządzenie IoT wysyła dane. Plik CSV o nazwie `temperature.csv` zostanie utworzony w tym samym folderze. Po jego otwarciu zobaczysz daty/godziny i pomiary temperatury:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Uruchom ten kod na jakiś czas, aby zebrać dane. Najlepiej uruchomić go na cały dzień, żeby zgromadzić wystarczająco dużo danych do obliczeń GDD.

    > 💁 Jeśli używasz wirtualnego urządzenia IoT, zaznacz pole wyboru losowania i ustaw zakres, aby za każdym razem nie otrzymywać tej samej temperatury.
    ![Zaznacz pole wyboru losowania i ustaw zakres](../../../../../translated_images/pl/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jeśli chcesz uruchomić to na cały dzień, musisz upewnić się, że komputer, na którym działa kod serwera, nie przejdzie w tryb uśpienia. Możesz zmienić ustawienia zasilania albo uruchomić coś takiego jak [ten skrypt Pythona utrzymujący system w stanie aktywności](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Ten kod znajdziesz w folderze [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Zadanie — obliczanie GDD na podstawie zapisanych danych

Po zebraniu przez serwer danych o temperaturze można obliczyć GDD dla rośliny.

Ręczne wykonanie tego obliczenia obejmuje następujące kroki:

1. Znajdź temperaturę bazową dla danej rośliny. Na przykład dla truskawek temperatura bazowa wynosi 10°C.

1. Na podstawie `temperature.csv`, znajdź najwyższą i najniższą temperaturę w danym dniu

1. Oblicz GDD, korzystając z podanego wcześniej wzoru

Na przykład, jeśli najwyższa temperatura w danym dniu wynosi 25°C, a najniższa 12°C:

![GDD = (25 + 12) podzielone przez 2, a następnie od wyniku odejmij 10, co daje 8,5](../../../../../translated_images/pl/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Zatem truskawki zgromadziły **8.5** GDD. Truskawki potrzebują około 250 GDD, aby wydać owoce, więc trzeba jeszcze trochę poczekać.

---

## 🚀 Wyzwanie

Do wzrostu roślin potrzebne jest coś więcej niż ciepło. Co jeszcze jest niezbędne?

Sprawdź, czy istnieją czujniki, które mogą to mierzyć. A co z elementami wykonawczymi, które mogą regulować te wartości? Jak połączyć jedno lub więcej urządzeń IoT, aby zoptymalizować wzrost roślin?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Powtórka i samodzielna nauka

* Przeczytaj więcej o rolnictwie cyfrowym na stronie [Wikipedii o rolnictwie cyfrowym](https://wikipedia.org/wiki/Digital_agriculture). Przeczytaj też więcej o rolnictwie precyzyjnym na stronie [Wikipedii o rolnictwie precyzyjnym](https://wikipedia.org/wiki/Precision_agriculture).
* Pełne obliczanie sumy temperatur efektywnych jest bardziej złożone niż przedstawione tu uproszczone obliczenie. Więcej o bardziej złożonym równaniu i postępowaniu z temperaturami poniżej wartości bazowej przeczytasz na stronie [Wikipedii o sumie temperatur efektywnych](https://wikipedia.org/wiki/Growing_degree-day).
* W przyszłości może zabraknąć żywności, jeśli nadal będziemy stosować te same metody uprawy. Więcej o zaawansowanych technologicznie technikach rolniczych dowiesz się z tego [filmu na YouTube o zaawansowanych technologicznie farmach przyszłości](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadanie

[Wizualizacja danych GDD za pomocą Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->