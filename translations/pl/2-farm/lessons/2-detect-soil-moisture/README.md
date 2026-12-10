# Wykrywanie wilgotności gleby

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-6.3e493b60eee85adc.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ta lekcja została poprowadzona w ramach serii [Projekt IoT dla początkujących 2 — Rolnictwo cyfrowe](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) z [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Czujniki wilgotności gleby i rolnictwo cyfrowe](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Wprowadzenie

W poprzedniej lekcji przyjrzeliśmy się pomiarowi właściwości otoczenia i wykorzystywaniu jej do przewidywania wzrostu roślin. Temperaturę można kontrolować, ale jest to kosztowne, ponieważ wymaga kontrolowanych warunków. Najłatwiejszą do kontrolowania właściwością otoczenia w przypadku roślin jest woda — coś, nad czym codziennie sprawuje się kontrolę za pomocą systemów nawadniania na dużą skalę, a także dzieci podlewających ogrody konewkami.

![Dziecko podlewające ogród](../../../../../translated_images/pl/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

W tej lekcji dowiesz się, jak mierzyć wilgotność gleby, a w następnej — jak sterować zautomatyzowanym systemem nawadniania. Ta lekcja wprowadza trzeci czujnik. Korzystałeś już z czujnika światła i czujnika temperatury, więc w tej lekcji dowiesz się również więcej o tym, jak czujniki i elementy wykonawcze komunikują się z urządzeniami IoT, aby lepiej zrozumieć, w jaki sposób czujnik wilgotności gleby może wysyłać dane do urządzenia IoT.

W tej lekcji omówimy:

* [Wilgotność gleby](#soil-moisture)
* [Jak czujniki komunikują się z urządzeniami IoT](#how-sensors-communicate-with-iot-devices)
* [Pomiar poziomu wilgotności gleby](#measure-the-moisture-levels-in-soil)
* [Kalibracja czujnika](#sensor-calibration)

## Wilgotność gleby

Rośliny potrzebują wody do wzrostu. Pobierają ją w całej roślinie, przy czym większość wchłania system korzeniowy. Roślina wykorzystuje wodę do trzech celów:

* [Fotosynteza](https://wikipedia.org/wiki/Photosynthesis) — rośliny przeprowadzają reakcję chemiczną z udziałem wody, dwutlenku węgla i światła, w wyniku której powstają węglowodany i tlen.
* [Transpiracja](https://wikipedia.org/wiki/Transpiration) — rośliny wykorzystują wodę do dyfuzji dwutlenku węgla z powietrza do wnętrza rośliny przez pory w liściach. Proces ten transportuje również składniki odżywcze w całej roślinie i ją chłodzi, podobnie jak pocenie się u ludzi.
* Struktura — rośliny potrzebują również wody, aby utrzymać swoją strukturę — składają się w 90% z wody (w przeciwieństwie do ludzi, których organizmy składają się z wody tylko w 60%), a woda ta utrzymuje sztywność komórek. Jeśli roślina nie otrzyma wystarczającej ilości wody, zwiędnie i w końcu obumrze.

![Woda jest wchłaniana przez korzenie rośliny, a następnie transportowana w jej obrębie i wykorzystywana do fotosyntezy oraz utrzymania struktury rośliny](../../../../../translated_images/pl/transpiration.b735aa34e4372e65.webp)

✅ Poszukaj informacji: ile wody jest tracone w procesie transpiracji?

System korzeniowy pobiera wodę z wilgotnej gleby, w której rośnie roślina. Jeśli gleba jest zbyt sucha, roślina nie może wchłonąć wystarczającej ilości wody, by rosnąć; jeśli jest zbyt mokra, korzenie nie mogą wchłonąć wystarczającej ilości tlenu niezbędnego do prawidłowego funkcjonowania. Prowadzi to do obumierania korzeni, a roślina nie jest w stanie pobrać wystarczającej ilości składników odżywczych, by przetrwać.

Aby zapewnić roślinom jak najlepsze warunki wzrostu, gleba nie może być ani zbyt mokra, ani zbyt sucha. Urządzenia IoT mogą w tym pomóc, mierząc wilgotność gleby i pozwalając rolnikowi podlewać rośliny tylko wtedy, gdy jest to potrzebne.

### Sposoby pomiaru wilgotności gleby

Istnieje wiele różnych typów czujników, których można użyć do pomiaru wilgotności gleby:

* Rezystancyjny — czujnik rezystancyjny ma 2 sondy, które umieszcza się w glebie. Prąd elektryczny jest wysyłany do jednej sondy i odbierany przez drugą. Czujnik mierzy następnie rezystancję gleby — czyli to, jak bardzo natężenie prądu spada przy drugiej sondzie. Woda dobrze przewodzi prąd elektryczny, dlatego im większa zawartość wody w glebie, tym mniejsza rezystancja.

    ![Rezystancyjny czujnik wilgotności gleby](../../../../../translated_images/pl/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Możesz zbudować rezystancyjny czujnik wilgotności gleby z dwóch metalowych elementów, na przykład gwoździ, umieszczonych w odległości kilku centymetrów od siebie, a następnie zmierzyć rezystancję między nimi za pomocą multimetru.

* Pojemnościowy — pojemnościowy czujnik wilgotności mierzy ilość ładunku elektrycznego, który można zgromadzić między dodatnią a ujemną płytką elektryczną, czyli [pojemność elektryczną](https://wikipedia.org/wiki/Capacitance). Pojemność elektryczna gleby zmienia się wraz ze zmianą poziomu wilgotności. Można ją przekształcić w napięcie, które urządzenie IoT może zmierzyć. Im bardziej wilgotna gleba, tym niższe napięcie na wyjściu.

    ![Pojemnościowy czujnik wilgotności gleby](../../../../../translated_images/pl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Oba te czujniki są analogowe i zwracają napięcie wskazujące wilgotność gleby. Jak więc to napięcie trafia do kodu? Zanim przejdziemy dalej do tych czujników, przyjrzyjmy się temu, jak czujniki i elementy wykonawcze komunikują się z urządzeniami IoT.

## Jak czujniki komunikują się z urządzeniami IoT

W dotychczasowych lekcjach poznaliśmy różne czujniki i elementy wykonawcze, które komunikowały się z zestawem deweloperskim IoT, jeśli wykonywałeś ćwiczenia ze sprzętem fizycznym. Jak jednak działa ta komunikacja? W jaki sposób pomiar rezystancji z czujnika wilgotności gleby staje się liczbą, której możesz używać w kodzie?

Aby komunikować się z większością czujników i elementów wykonawczych, potrzebujesz sprzętu oraz protokołu komunikacyjnego — czyli dokładnie zdefiniowanego sposobu przesyłania i odbierania danych. Weźmy na przykład pojemnościowy czujnik wilgotności gleby:

* W jaki sposób ten czujnik jest podłączony do urządzenia IoT?
* Jeśli mierzy napięcie, czyli sygnał analogowy, będzie potrzebował przetwornika ADC, który utworzy cyfrową reprezentację wartości. Ta wartość jest wysyłana jako zmienne napięcie, aby przesłać zera i jedynki — ale jak długo trwa wysyłanie każdego bitu?
* Jeśli czujnik zwraca wartość cyfrową, będzie to strumień zer i jedynek; jak długo trwa wysyłanie każdego bitu?
* Jeśli napięcie jest wysokie przez 0,1 s, czy oznacza to pojedynczy bit 1, dwa kolejne bity 1, czy dziesięć?
* W którym momencie zaczyna się liczba? Czy `00001101` to 25, czy pierwsze 5 bitów stanowi koniec poprzedniej wartości?

Sprzęt zapewnia fizyczne połączenie, za pośrednictwem którego przesyłane są dane, a różne protokoły komunikacyjne dbają o to, by dane były wysyłane lub odbierane we właściwy sposób, dzięki czemu można je zinterpretować.

### Piny General Purpose Input Output (GPIO)

GPIO to zestaw pinów, których można używać do podłączania sprzętu do urządzenia IoT. Są one często dostępne w zestawach deweloperskich IoT, takich jak Raspberry Pi lub Wio Terminal. Za pomocą pinów GPIO można korzystać z różnych protokołów komunikacyjnych omówionych w tej sekcji. Niektóre piny GPIO dostarczają napięcie, zwykle 3.3V lub 5V, niektóre są uziemieniem, a inne można programowo skonfigurować tak, by wysyłały napięcie (wyjście) lub je odbierały (wejście).

> 💁 Obwód elektryczny musi łączyć napięcie z uziemieniem za pośrednictwem używanego układu. Możesz myśleć o napięciu jak o dodatnim (+ve) biegunie baterii, a o uziemieniu jak o biegunie ujemnym (-ve).

Możesz używać pinów GPIO bezpośrednio z niektórymi czujnikami i elementami wykonawczymi, gdy interesują Cię tylko wartości włączone lub wyłączone — włączony oznacza stan wysoki, a wyłączony stan niski. Oto kilka przykładów:

* Przycisk. Możesz podłączyć przycisk między pinem 5V a pinem skonfigurowanym jako wejście. Po naciśnięciu przycisk zamyka obwód między pinem 5V a pinem wejściowym. W kodzie możesz odczytać napięcie na pinie wejściowym. Jeśli jest wysokie (5V), przycisk jest naciśnięty; jeśli jest niskie (0v), przycisk nie jest naciśnięty. Pamiętaj, że samo napięcie nie jest odczytywane — zamiast tego otrzymujesz sygnał cyfrowy 1 lub 0, zależnie od tego, czy napięcie przekracza określony próg.

    ![Do przycisku doprowadzane jest napięcie 5 V. Gdy nie jest naciśnięty, zwraca 0 V, czyli 0; gdy jest naciśnięty, zwraca 5 V, czyli 1](../../../../../translated_images/pl/button-with-digital.3749edea8eb885af.webp)

* Dioda LED. Możesz podłączyć diodę LED między pinem wyjściowym a pinem uziemienia (użyj rezystora, inaczej dioda LED się przepali). W kodzie możesz ustawić pin wyjściowy na stan wysoki, a wtedy będzie wysyłał 3.3V, tworząc obwód od pinu 3.3V, przez diodę LED, do pinu uziemienia. Spowoduje to zaświecenie diody LED.

    ![Do diody LED wysyłany jest sygnał 0 (3.3V), który ją zapala. Jeśli zostanie wysłany sygnał 0 (0v), dioda LED nie świeci.](../../../../../translated_images/pl/led-digital-control.13b9be14077ea49f.webp)

W przypadku bardziej zaawansowanych czujników można używać pinów GPIO do bezpośredniego wysyłania i odbierania danych cyfrowych z czujnikami i elementami wykonawczymi albo komunikować się z analogowymi czujnikami i elementami wykonawczymi za pośrednictwem płytek sterujących z przetwornikami ADC i DAC.

> 💁 Jeśli używasz Raspberry Pi w tych ćwiczeniach, nakładka Grove Base Hat zawiera sprzęt, który przekształca analogowe sygnały z czujników na sygnały cyfrowe, aby można je było przesyłać przez GPIO.

✅ Jeśli masz urządzenie IoT z pinami GPIO, znajdź te piny i diagram wskazujący, które z nich dostarczają napięcie, są uziemieniem lub można je programowo skonfigurować.

### Piny analogowe

Niektóre urządzenia, takie jak Arduino, udostępniają piny analogowe. Są one podobne do pinów GPIO, ale zamiast obsługiwać wyłącznie sygnał cyfrowy, mają przetwornik ADC, który przekształca zakresy napięcia na wartości liczbowe. Zazwyczaj przetwornik ADC ma rozdzielczość 10-bitową, co oznacza, że przekształca napięcia na wartości z zakresu 0–1,023.

Na przykład na płytce 3.3V, jeśli czujnik zwraca napięcie 3.3V, zwrócona wartość wyniesie 1,023. Jeśli zwrócone napięcie wyniesie 1.65v, zwrócona wartość będzie równa 511.

![Czujnik wilgotności gleby wysyła napięcie 3.3V i zwraca wartość 1.65v, czyli odczyt 511](../../../../../translated_images/pl/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 W lekcji 3, poświęconej lampce nocnej, czujnik światła zwracał wartość z zakresu 0–1,023. Jeśli używasz Wio Terminal, czujnik był podłączony do pinu analogowego. Jeśli używasz Raspberry Pi, czujnik był podłączony do pinu analogowego na nakładce Base Hat, która ma wbudowany przetwornik ADC umożliwiający komunikację przez piny GPIO. Wirtualne urządzenie zostało skonfigurowane tak, by wysyłać wartość z zakresu 0–1,023, symulując pin analogowy.

Czujniki wilgotności gleby działają na podstawie napięcia, dlatego korzystają z pinów analogowych i zwracają wartości z zakresu 0–1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, wymawiane *I-squared-C*, to protokół obsługujący wiele kontrolerów i wiele urządzeń peryferyjnych. Każde podłączone urządzenie może pełnić rolę kontrolera lub urządzenia peryferyjnego komunikującego się za pośrednictwem magistrali I<sup>2</sup>C (tak nazywa się system komunikacyjny przesyłający dane). Dane są wysyłane w adresowanych pakietach, a każdy pakiet zawiera adres podłączonego urządzenia, do którego jest przeznaczony.

> 💁 Ten model był wcześniej określany terminami master/slave, ale odchodzi się od tej terminologii ze względu na jej związek z niewolnictwem. [Open Source Hardware Association przyjęło określenia kontroler/urządzenie peryferyjne](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), ale nadal możesz spotkać się z odniesieniami do starej terminologii.

Urządzenia mają adres używany podczas podłączania do magistrali I<sup>2</sup>C. Zazwyczaj jest on na stałe zapisany w urządzeniu. Na przykład każdy typ czujnika Grove firmy Seeed ma ten sam adres, więc wszystkie czujniki światła mają taki sam adres, a wszystkie przyciski mają taki sam adres, różny od adresu czujników światła. W niektórych urządzeniach można zmienić adres, zmieniając ustawienia zworek lub lutując ze sobą piny.

Magistrala I<sup>2</sup>C składa się z 2 głównych przewodów i 2 przewodów zasilających:

| Przewód | Nazwa | Opis |
| ---- | --------- | ----------- |
| SDA | Dane szeregowe | Ten przewód służy do przesyłania danych między urządzeniami. |
| SCL | Zegar szeregowy | Ten przewód przesyła sygnał zegarowy z częstotliwością ustawioną przez kontroler. |
| VCC | Wspólny kolektor napięcia | Zasilanie urządzeń. Przewód ten jest podłączony do przewodów SDA i SCL, aby zapewnić im zasilanie przez rezystor podciągający, który wyłącza sygnał, gdy żadne urządzenie nie pełni roli kontrolera. |
| GND | Uziemienie | Zapewnia wspólne uziemienie obwodu elektrycznego. |

![Magistrala I2C z 3 urządzeniami podłączonymi do przewodów SDA i SCL, współdzielącymi wspólny przewód uziemienia](../../../../../translated_images/pl/i2c.83da845dde02256b.webp)

Aby wysłać dane, jedno z urządzeń wygeneruje warunek startu, sygnalizując gotowość do wysłania danych. Następnie stanie się kontrolerem. Kontroler wysyła wtedy adres urządzenia, z którym chce się komunikować, oraz informację, czy chce odczytać, czy zapisać dane. Po przesłaniu danych kontroler wysyła warunek stopu, aby zasygnalizować zakończenie. Następnie inne urządzenie może zostać kontrolerem i wysyłać lub odbierać dane.

Magistrala I<sup>2</sup>C ma ograniczenia prędkości i 3 różne tryby działające z ustalonymi prędkościami. Najszybszy jest tryb High Speed, którego maksymalna prędkość wynosi 3.4Mbps (megabitów na sekundę), choć bardzo niewiele urządzeń go obsługuje. Raspberry Pi ma na przykład ograniczenie do trybu fast o prędkości 400Kbps (kilobitów na sekundę). Tryb standardowy działa z prędkością 100Kbps.

> 💁 Jeśli używasz Raspberry Pi z nakładką Grove Base hat jako sprzętu IoT, zobaczysz na płytce kilka gniazd I<sup>2</sup>C, których możesz używać do komunikacji z czujnikami I<sup>2</sup>C. Analogowe czujniki Grove również używają I<sup>2</sup>C z przetwornikiem ADC do przesyłania wartości analogowych w postaci danych cyfrowych, więc użyty przez Ciebie czujnik światła symulował pin analogowy, a wartość była przesyłana przez I<sup>2</sup>C, ponieważ Raspberry Pi obsługuje tylko piny cyfrowe.

### Uniwersalny asynchroniczny nadajnik-odbiornik (UART)

UART wykorzystuje fizyczne układy, które umożliwiają komunikację dwóm urządzeniom. Każde urządzenie ma 2 piny komunikacyjne — nadawczy (Tx) i odbiorczy (Rx), przy czym pin Tx pierwszego urządzenia jest połączony z pinem Rx drugiego, a pin Tx drugiego urządzenia jest połączony z pinem Rx pierwszego. Umożliwia to przesyłanie danych w obu kierunkach.

* Urządzenie 1 wysyła dane ze swojego pinu Tx, które są odbierane przez urządzenie 2 na jego pinie Rx
* Urządzenie 1 odbiera dane na swoim pinie Rx, wysyłane przez urządzenie 2 z jego pinu Tx

![UART z pinem Tx jednego układu połączonym z pinem Rx drugiego i na odwrót](../../../../../translated_images/pl/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Dane są przesyłane po jednym bicie na raz, co określa się jako komunikację *szeregową*. Większość systemów operacyjnych i mikrokontrolerów ma *porty szeregowe*, czyli połączenia, które mogą wysyłać i odbierać dane szeregowe dostępne dla Twojego kodu.

Urządzenia UART mają [szybkość transmisji](https://wikipedia.org/wiki/Symbol_rate) (znaną również jako szybkość symbolowa), która określa prędkość wysyłania i odbierania danych w bitach na sekundę. Typowa szybkość transmisji to 9 600, co oznacza, że każdej sekundy przesyłanych jest 9 600 bitów (0 i 1) danych.

UART używa bitów startu i stopu — wysyła bit startu, aby zasygnalizować, że za chwilę wyśle bajt (8 bitów) danych, a następnie bit stopu po wysłaniu tych 8 bitów.

Szybkość UART zależy od sprzętu, ale nawet najszybsze implementacje nie przekraczają 6,5 Mbps (megabitów na sekundę, czyli milionów bitów — 0 lub 1 — przesyłanych w ciągu sekundy).

Możesz używać UART za pośrednictwem pinów GPIO — możesz ustawić jeden pin jako Tx, a drugi jako Rx, a następnie połączyć je z innym urządzeniem.

> 💁 Jeśli używasz Raspberry Pi z nakładką Grove Base hat jako sprzętu IoT, zobaczysz na płytce gniazdo UART, którego możesz użyć do komunikacji z czujnikami korzystającymi z protokołu UART.

### Szeregowy interfejs urządzeń peryferyjnych (SPI)

SPI jest przeznaczony do komunikacji na krótkie odległości, na przykład między mikrokontrolerem a urządzeniem pamięci masowej, takim jak pamięć flash. Opiera się na modelu kontroler/peryferia, w którym jeden kontroler (zwykle procesor urządzenia IoT) komunikuje się z wieloma urządzeniami peryferyjnymi. Kontroler zarządza wszystkim, wybierając urządzenie peryferyjne oraz wysyłając lub żądając danych.

> 💁 Podobnie jak w przypadku I<sup>2</sup>C, określenia kontroler i urządzenie peryferyjne zostały niedawno wprowadzone, więc możesz nadal spotykać się z wcześniejszymi terminami.

Kontrolery SPI używają 3 przewodów oraz 1 dodatkowego przewodu dla każdego urządzenia peryferyjnego. Urządzenia peryferyjne używają 4 przewodów. Są to:

| Przewód | Nazwa | Opis |
| ---- | --------- | ----------- |
| COPI | Wyjście kontrolera, wejście urządzenia peryferyjnego | Ten przewód służy do wysyłania danych z kontrolera do urządzenia peryferyjnego. |
| CIPO | Wejście kontrolera, wyjście urządzenia peryferyjnego | Ten przewód służy do wysyłania danych z urządzenia peryferyjnego do kontrolera. |
| SCLK | Zegar szeregowy | Ten przewód przesyła sygnał zegarowy z częstotliwością ustawioną przez kontroler. |
| CS   | Wybór układu | Kontroler ma wiele przewodów, po jednym dla każdego urządzenia peryferyjnego, a każdy przewód łączy się z przewodem CS odpowiedniego urządzenia peryferyjnego. |

![SPI z jednym kontrolerem i dwoma urządzeniami peryferyjnymi](../../../../../translated_images/pl/spi.297431d6f98b386b.webp)

Przewód CS służy do aktywowania jednego urządzenia peryferyjnego naraz, które komunikuje się za pośrednictwem przewodów COPI i CIPO. Gdy kontroler musi zmienić urządzenie peryferyjne, dezaktywuje przewód CS połączony z obecnie aktywnym urządzeniem, a następnie aktywuje przewód połączony z urządzeniem, z którym chce się komunikować.

SPI jest *pełnodupleksowy*, co oznacza, że kontroler może jednocześnie wysyłać i odbierać dane z tego samego urządzenia peryferyjnego za pomocą przewodów COPI i CIPO. SPI używa sygnału zegarowego na przewodzie SCLK, aby synchronizować urządzenia, więc w przeciwieństwie do bezpośredniego przesyłania danych przez UART nie wymaga bitów startu i stopu.

SPI nie ma określonych ograniczeń szybkości, a jego implementacje często mogą przesyłać wiele megabajtów danych na sekundę.

Zestawy dla programistów IoT często obsługują SPI za pośrednictwem niektórych pinów GPIO. Na przykład w Raspberry Pi możesz używać do SPI pinów GPIO 19, 21, 23, 24 i 26.

### Łączność bezprzewodowa

Niektóre czujniki mogą komunikować się za pomocą standardowych protokołów bezprzewodowych, takich jak Bluetooth (głównie Bluetooth Low Energy, czyli BLE), LoRaWAN (protokół sieciowy o niskim poborze mocy dla **Lo**ng **Ra**nge, czyli dalekiego zasięgu) lub Wi-Fi. Umożliwiają one korzystanie ze zdalnych czujników, które nie są fizycznie połączone z urządzeniem IoT.

Przykładem są komercyjne czujniki wilgotności gleby. Mierzą one wilgotność gleby na polu, a następnie przesyłają dane przez LoRaWan do urządzenia pełniącego funkcję koncentratora, które przetwarza dane lub wysyła je przez Internet. Dzięki temu czujnik może znajdować się z dala od urządzenia IoT zarządzającego danymi, co zmniejsza zużycie energii oraz ogranicza potrzebę stosowania dużych sieci Wi-Fi lub długich kabli.

BLE jest popularnym rozwiązaniem w zaawansowanych czujnikach, takich jak opaski fitness noszone na nadgarstku. Łączą one wiele czujników i przesyłają dane z czujników przez BLE do urządzenia IoT, którym jest Twój telefon.

✅ Czy masz przy sobie, w domu lub w szkole jakieś czujniki Bluetooth? Mogą to być czujniki temperatury, obecności, lokalizatory urządzeń lub urządzenia fitness.

Jednym z popularnych sposobów łączenia urządzeń komercyjnych jest Zigbee. Zigbee wykorzystuje Wi-Fi do tworzenia sieci kratowych między urządzeniami, w których każde urządzenie łączy się z jak największą liczbą pobliskich urządzeń, tworząc wiele połączeń przypominających pajęczą sieć. Gdy jedno urządzenie chce wysłać wiadomość do Internetu, może przesłać ją do najbliższych urządzeń, które przekazują ją dalej do innych pobliskich urządzeń i tak dalej, aż dotrze do koordynatora, który może wysłać ją do Internetu.

> 🐝 Nazwa Zigbee nawiązuje do tańca pszczół miodnych po ich powrocie do ula.

## Mierzenie poziomu wilgotności gleby

Poziom wilgotności gleby możesz zmierzyć za pomocą czujnika wilgotności gleby, urządzenia IoT oraz rośliny doniczkowej lub pobliskiego fragmentu gleby.

### Zadanie — zmierz wilgotność gleby

Wykonaj odpowiednie instrukcje, aby zmierzyć wilgotność gleby za pomocą urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-soil-moisture.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-soil-moisture.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-soil-moisture.md)

## Kalibracja czujników

Czujniki opierają się na pomiarze właściwości elektrycznych, takich jak rezystancja lub pojemność.

> 🎓 Rezystancja, mierzona w omach (Ω), określa opór stawiany przepływającemu przez dany obiekt prądowi elektrycznemu. Po przyłożeniu napięcia do materiału natężenie przepływającego przez niego prądu zależy od rezystancji tego materiału. Więcej informacji znajdziesz na [stronie Wikipedii poświęconej rezystancji elektrycznej](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Pojemność elektryczna, mierzona w faradach (F), określa zdolność elementu lub obwodu do gromadzenia i przechowywania energii elektrycznej. Więcej informacji na temat pojemności znajdziesz na [stronie Wikipedii poświęconej pojemności elektrycznej](https://wikipedia.org/wiki/Capacitance).

Te pomiary nie zawsze są przydatne — wyobraź sobie czujnik temperatury, który podaje pomiar 22.5KΩ! Zamiast tego zmierzoną wartość trzeba przeliczyć na użyteczną jednostkę poprzez kalibrację, czyli dopasowanie zmierzonych wartości do mierzonej wielkości, aby można było przeliczać nowe pomiary na właściwą jednostkę.

Niektóre czujniki są wstępnie skalibrowane. Na przykład czujnik temperatury użyty przez Ciebie podczas poprzedniej lekcji był już skalibrowany tak, aby zwracać pomiar temperatury w °C. W fabryce pierwszy wyprodukowany czujnik zostałby poddany działaniu różnych znanych temperatur, a jego rezystancja zostałaby zmierzona. Następnie wykorzystano by te dane do opracowania obliczenia, które przelicza zmierzoną wartość w Ω (jednostce rezystancji) na °C.

> 💁 Wzór na obliczenie rezystancji na podstawie temperatury nazywa się [równaniem Steinharta–Harta](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibracja czujnika wilgotności gleby

Wilgotność gleby mierzy się, określając zawartość wody metodą grawimetryczną lub objętościową.

* Metoda grawimetryczna określa masę wody w jednostce masy gleby, mierzoną jako liczba kilogramów wody na kilogram suchej gleby
* Metoda objętościowa określa objętość wody w jednostce objętości gleby, mierzoną jako liczba metrów sześciennych wody na metr sześcienny suchej gleby

> 🇺🇸 W przypadku Amerykanów, ze względu na spójność jednostek, pomiary można wykonywać w funtach zamiast kilogramów lub w stopach sześciennych zamiast metrów sześciennych.

Czujniki wilgotności gleby mierzą rezystancję elektryczną lub pojemność — wartość ta zależy nie tylko od wilgotności gleby, lecz także od jej rodzaju, ponieważ składniki gleby mogą zmieniać jej właściwości elektryczne. W idealnym przypadku czujniki należy skalibrować, czyli wykonać odczyty z czujnika i porównać je z pomiarami uzyskanymi bardziej naukową metodą. Na przykład laboratorium może obliczyć grawimetryczną wilgotność gleby na podstawie próbek z konkretnego pola, pobieranych kilka razy w roku. Wyniki te można następnie wykorzystać do kalibracji czujnika, dopasowując jego odczyty do grawimetrycznej wilgotności gleby.

![Wykres napięcia w zależności od zawartości wilgoci w glebie](../../../../../translated_images/pl/soil-moisture-to-voltage.df86d80cda158700.webp)

Powyższy wykres pokazuje, jak skalibrować czujnik. Napięcie jest rejestrowane dla próbki gleby, której wilgotność jest następnie mierzona w laboratorium poprzez porównanie masy wilgotnej próbki z jej suchą masą (najpierw mierzy się masę mokrej próbki, a potem suszy ją w piecu i ponownie waży). Po wykonaniu kilku pomiarów można je nanieść na wykres i dopasować do nich prostą. Prostą tę można następnie wykorzystać do przeliczania odczytów czujnika wilgotności gleby z urządzenia IoT na rzeczywiste pomiary wilgotności gleby.

💁 W przypadku rezystancyjnych czujników wilgotności gleby napięcie rośnie wraz ze wzrostem wilgotności gleby. W przypadku pojemnościowych czujników wilgotności gleby napięcie maleje wraz ze wzrostem wilgotności gleby, więc wykresy tych czujników byłyby nachylone w dół, a nie w górę.

![Wartość wilgotności gleby odczytana z wykresu metodą interpolacji](../../../../../translated_images/pl/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Powyższy wykres przedstawia odczyt napięcia z czujnika wilgotności gleby. Podążając od tego odczytu do linii na wykresie, można obliczyć rzeczywistą wilgotność gleby.

Dzięki takiemu podejściu rolnik musi uzyskać tylko kilka pomiarów laboratoryjnych dla pola, a następnie może używać urządzeń IoT do mierzenia wilgotności gleby, co znacznie przyspiesza wykonywanie pomiarów.

---

## 🚀 Wyzwanie

Czym różnią się rezystancyjne i pojemnościowe czujniki wilgotności gleby? Który typ — jeśli którykolwiek — będzie lepszy dla rolnika? Czy odpowiedź zmienia się w przypadku krajów rozwijających się i rozwiniętych?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Przegląd i samodzielna nauka

Zapoznaj się ze sprzętem i protokołami używanymi przez czujniki i elementy wykonawcze:

* [Strona Wikipedii poświęcona GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Strona Wikipedii poświęcona UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Strona Wikipedii poświęcona SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Strona Wikipedii poświęcona I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Strona Wikipedii poświęcona Zigbee](https://wikipedia.org/wiki/Zigbee)

## Zadanie

[Skalibruj swój czujnik](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->