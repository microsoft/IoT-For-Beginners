# Bliższe spojrzenie na IoT

![Ilustrowane podsumowanie tej lekcji](../../../../../translated_images/pl/lesson-2.324b0580d620c25e.webp)

> Ilustracja: [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ta lekcja została poprowadzona w ramach serii [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) organizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcja składała się z 2 filmów — godzinnej lekcji oraz godzinnego spotkania, podczas którego dokładniej omówiono wybrane zagadnienia i udzielono odpowiedzi na pytania.

[![Lekcja 2: Bliższe spojrzenie na IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lekcja 2: Bliższe spojrzenie na IoT — spotkanie z pytaniami](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kliknij obrazy powyżej, aby obejrzeć filmy

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Wprowadzenie

W tej lekcji dokładniej przyjrzymy się niektórym zagadnieniom omówionym na poprzedniej lekcji.

W tej lekcji omówimy:

* [Składniki aplikacji IoT](#components-of-an-iot-application)
* [Bliższe spojrzenie na mikrokontrolery](#deeper-dive-into-microcontrollers)
* [Bliższe spojrzenie na komputery jednopłytkowe](#deeper-dive-into-single-board-computers)

## Składniki aplikacji IoT

Dwa składniki aplikacji IoT to *Internet* oraz *urządzenie*. Przyjrzyjmy się bliżej tym dwóm składnikom.

### Urządzenie

![Raspberry Pi 4](../../../../../translated_images/pl/raspberry-pi-4.fd4590d308c3d456.webp)

Część **urządzeniowa** IoT odnosi się do urządzenia, które może oddziaływać na świat fizyczny. Zazwyczaj są to małe i niedrogie komputery działające z niską szybkością i zużywające niewiele energii — na przykład proste mikrokontrolery z kilobajtami pamięci RAM (w przeciwieństwie do gigabajtów w komputerze PC) działające z częstotliwością zaledwie kilkuset megaherców (w przeciwieństwie do gigaherców w komputerze PC), a czasem zużywające tak mało energii, że mogą działać na bateriach przez tygodnie, miesiące, a nawet lata.

Urządzenia te oddziałują na świat fizyczny, wykorzystując czujniki do zbierania danych z otoczenia lub sterując wyjściami bądź elementami wykonawczymi, aby wprowadzać fizyczne zmiany. Typowym przykładem jest inteligentny termostat — urządzenie wyposażone w czujnik temperatury, sposób ustawiania żądanej temperatury, na przykład pokrętło lub ekran dotykowy, oraz połączenie z systemem ogrzewania lub chłodzenia, który można włączyć, gdy wykryta temperatura wykracza poza żądany zakres. Czujnik temperatury wykrywa, że w pomieszczeniu jest zbyt zimno, a element wykonawczy włącza ogrzewanie.

![Schemat przedstawiający temperaturę i pokrętło jako dane wejściowe urządzenia IoT oraz sterowanie grzejnikiem jako dane wyjściowe](../../../../../translated_images/pl/basic-thermostat.a923217fd1f37e5a.webp)

Istnieje wiele różnych urządzeń, które mogą pełnić funkcję urządzeń IoT — od sprzętu zaprojektowanego do wykrywania jednej rzeczy po urządzenia ogólnego przeznaczenia, a nawet smartfon.! Smartfon może wykorzystywać czujniki do wykrywania otaczającego go świata, a elementy wykonawcze do oddziaływania na niego — na przykład używać czujnika GPS do określania lokalizacji, a głośnika do przekazywania wskazówek nawigacyjnych prowadzących do celu.

✅ Pomyśl o innych urządzeniach w swoim otoczeniu, które odczytują dane z czujnika i wykorzystują je do podejmowania decyzji. Przykładem może być termostat w piekarniku. Czy potrafisz znaleźć inne?

### Internet

Część **internetowa** aplikacji IoT obejmuje aplikacje, z którymi urządzenie IoT może się łączyć, aby wysyłać i odbierać dane, a także inne aplikacje, które mogą przetwarzać dane z urządzenia IoT i pomagać podejmować decyzje dotyczące poleceń wysyłanych do jego elementów wykonawczych.

Typowa konfiguracja może obejmować usługę w chmurze, z którą łączy się urządzenie IoT. Usługa ta obsługuje między innymi kwestie bezpieczeństwa, odbiera wiadomości z urządzenia IoT i wysyła do niego wiadomości. Następnie łączy się z innymi aplikacjami, które mogą przetwarzać lub przechowywać dane z czujników albo łączyć je z danymi z innych systemów, aby podejmować decyzje.

Urządzenia nie zawsze łączą się z Internetem bezpośrednio przez Wi-Fi lub połączenie przewodowe. Niektóre korzystają z sieci kratowej, aby komunikować się ze sobą za pomocą technologii takich jak Bluetooth, i łączą się za pośrednictwem urządzenia-huba z dostępem do Internetu.

W przypadku inteligentnego termostatu łączyłby się on przez domową sieć Wi-Fi z usługą działającą w chmurze. Wysyłałby do niej dane o temperaturze, a te byłyby zapisywane w bazie danych, dzięki czemu właściciel domu mógłby sprawdzać bieżące i wcześniejsze temperatury w aplikacji na telefonie. Inna usługa w chmurze znałaby temperaturę ustawioną przez właściciela domu i wysyłałaby wiadomości do urządzenia IoT za pośrednictwem usługi chmurowej, informując system ogrzewania, czy ma się włączyć, czy wyłączyć.

![Schemat przedstawiający temperaturę i pokrętło jako dane wejściowe urządzenia IoT, dwukierunkową komunikację urządzenia IoT z chmurą, dwukierunkową komunikację chmury z telefonem oraz sterowanie grzejnikiem jako dane wyjściowe urządzenia IoT](../../../../../translated_images/pl/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Jeszcze inteligentniejsza wersja mogłaby korzystać ze sztucznej inteligencji w chmurze oraz danych z innych czujników podłączonych do innych urządzeń IoT, takich jak czujniki obecności wykrywające, które pomieszczenia są używane. Mogłaby też wykorzystywać dane o pogodzie, a nawet informacje z kalendarza, aby inteligentnie ustalać temperaturę. Na przykład mogłaby wyłączyć ogrzewanie, jeśli z kalendarza wynikałoby, że jesteś na urlopie, albo wyłączać je osobno w poszczególnych pomieszczeniach, zależnie od tego, z których korzystasz, z czasem coraz trafniej ucząc się na podstawie zebranych danych.

![Schemat przedstawiający wiele czujników temperatury i pokrętło jako dane wejściowe urządzenia IoT, dwukierunkową komunikację urządzenia IoT z chmurą, dwukierunkową komunikację chmury z telefonem, kalendarzem i usługą pogodową oraz sterowanie grzejnikiem jako dane wyjściowe urządzenia IoT](../../../../../translated_images/pl/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Jakie inne dane mogłyby pomóc zwiększyć inteligencję termostatu połączonego z Internetem?

### IoT na brzegu sieci

Chociaż litera I w skrócie IoT oznacza Internet, urządzenia te nie muszą łączyć się z Internetem. W niektórych przypadkach mogą łączyć się z urządzeniami brzegowymi — urządzeniami pełniącymi funkcję bramy, działającymi w sieci lokalnej, dzięki czemu można przetwarzać dane bez łączenia się przez Internet. Może to przyspieszyć działanie w przypadku dużej ilości danych lub wolnego połączenia internetowego. Umożliwia także pracę offline tam, gdzie dostęp do Internetu jest niemożliwy, na przykład na statku lub w rejonie klęski podczas działań humanitarnych, a także pozwala zachować prywatność danych. Niektóre urządzenia zawierają kod przetwarzający, utworzony za pomocą narzędzi chmurowych, który działa lokalnie i pozwala zbierać dane oraz reagować na nie bez podejmowania decyzji przy użyciu połączenia z Internetem.

Przykładem może być inteligentne urządzenie domowe, takie jak Apple HomePod, Amazon Alexa lub Google Home, które nasłuchuje Twojego głosu za pomocą modeli AI wytrenowanych w chmurze, ale działających lokalnie na urządzeniu. Urządzenia te „budzą się”, gdy zostanie wypowiedziane określone słowo lub fraza, i dopiero wtedy wysyłają mowę przez Internet do przetworzenia. Przestają ją wysyłać w odpowiednim momencie, na przykład gdy wykryją przerwę w wypowiedzi. Wszystko, co powiesz przed wybudzeniem urządzenia słowem aktywującym, oraz wszystko, co powiesz po zakończeniu nasłuchiwania, nie zostanie wysłane przez Internet do dostawcy urządzenia, a zatem pozostanie prywatne.

✅ Pomyśl o innych sytuacjach, w których prywatność jest ważna, dlatego lepiej byłoby przetwarzać dane na brzegu sieci niż w chmurze. Wskazówka: pomyśl o urządzeniach IoT wyposażonych w kamery lub inne urządzenia obrazujące.

### Bezpieczeństwo IoT

W przypadku każdego połączenia z Internetem bezpieczeństwo jest ważną kwestią. Istnieje stary żart, że litera „S” w IoT oznacza bezpieczeństwo (ang. Security) — w skrócie IoT nie ma litery „S”, co ma sugerować, że nie jest bezpieczny.

Urządzenia IoT łączą się z usługą w chmurze, dlatego są tak bezpieczne, jak ta usługa. Jeśli usługa chmurowa pozwala połączyć się dowolnemu urządzeniu, można przesyłać złośliwe dane lub przeprowadzać ataki wirusowe. Może to mieć bardzo realne konsekwencje, ponieważ urządzenia IoT oddziałują na inne urządzenia i sterują nimi. Na przykład robak [Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipulował zaworami w wirówkach, aby je uszkodzić. Hakerzy wykorzystali także [słabe zabezpieczenia, aby uzyskać dostęp do elektronicznych niań](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) i innych domowych urządzeń monitorujących.

> 💁 Czasami urządzenia IoT i urządzenia brzegowe działają w sieci całkowicie odizolowanej od Internetu, aby zapewnić prywatność i bezpieczeństwo danych. Nazywa się to [izolacją fizyczną od sieci (air-gapping)](https://wikipedia.org/wiki/Air_gap_(networking)).

## Bliższe spojrzenie na mikrokontrolery

Na poprzedniej lekcji przedstawiliśmy mikrokontrolery. Przyjrzyjmy się im teraz bliżej.

### Procesor

Procesor jest „mózgiem” mikrokontrolera. To on wykonuje kod i może wysyłać dane do dowolnych podłączonych urządzeń oraz odbierać od nich dane. Procesory mogą zawierać jeden lub więcej rdzeni — czyli w zasadzie jeden lub więcej procesorów, które mogą współpracować przy wykonywaniu kodu.

Procesory korzystają z zegara, który tyka miliony lub miliardy razy na sekundę. Każde tyknięcie, czyli cykl, synchronizuje działania, które może wykonywać procesor. Przy każdym tyknięciu procesor może wykonać instrukcję programu, na przykład pobrać dane z urządzenia zewnętrznego lub przeprowadzić obliczenie matematyczne. Ten regularny cykl pozwala zakończyć wszystkie działania, zanim zostanie przetworzona kolejna instrukcja.

Im szybszy cykl zegara, tym więcej instrukcji można przetworzyć w każdej sekundzie, a zatem tym szybszy jest procesor. Szybkość procesorów mierzy się w [hercach (Hz)](https://wikipedia.org/wiki/Hertz), jednostce miary, w której 1 Hz oznacza jeden cykl lub jedno tyknięcie zegara na sekundę.

> 🎓 Szybkość procesorów często podaje się w MHz lub GHz. 1 MHz to 1 milion Hz, a 1 GHz to 1 miliard Hz.

> 💁 Procesory wykonują programy, korzystając z [cyklu pobranie–dekodowanie–wykonanie](https://wikipedia.org/wiki/Instruction_cycle). Przy każdym tyknięciu zegara procesor pobiera z pamięci następną instrukcję, dekoduje ją, a następnie wykonuje, na przykład za pomocą jednostki arytmetyczno-logicznej (ALU) dodając 2 liczby. Wykonanie niektórych instrukcji zajmuje kilka cykli, więc kolejny cykl rozpocznie się przy następnym tyknięciu po zakończeniu instrukcji.

![Cykl pobrania, dekodowania i wykonania: pobranie instrukcji z programu przechowywanego w pamięci RAM, a następnie jej dekodowanie i wykonanie przez procesor](../../../../../translated_images/pl/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontrolery mają znacznie niższe częstotliwości zegara niż komputery stacjonarne i laptopy, a nawet większość smartfonów. Na przykład procesor Wio Terminal działa z częstotliwością 120 MHz, czyli wykonuje 120 000 000 cykli na sekundę.

✅ Przeciętny komputer PC lub Mac ma wielordzeniowy procesor działający z częstotliwością kilku gigaherców, co oznacza, że zegar tyka miliardy razy na sekundę. Sprawdź częstotliwość zegara swojego komputera i porównaj ją z częstotliwością Wio Terminal, aby ustalić, ile razy jest większa.

Każdy cykl zegara zużywa energię i wytwarza ciepło. Im szybciej zegar tyka, tym więcej energii jest zużywane i tym więcej ciepła powstaje. Komputery PC mają radiatory i wentylatory odprowadzające ciepło; bez nich przegrzałyby się i wyłączyły w ciągu kilku sekund. Mikrokontrolery często nie mają ani jednego, ani drugiego, ponieważ pracują znacznie chłodniej, a więc i wolniej. Komputery PC korzystają z zasilania sieciowego lub dużych baterii, które wystarczają na kilka godzin; mikrokontrolery mogą działać na małych bateriach przez dni, miesiące, a nawet lata. Mikrokontrolery mogą też mieć rdzenie działające z różnymi prędkościami i przełączać się na wolniejsze, energooszczędne rdzenie, gdy obciążenie procesora jest niewielkie, aby zmniejszyć zużycie energii.

> 💁 Niektóre komputery PC i Mac wykorzystują podobne połączenie szybkich, energochłonnych rdzeni oraz wolniejszych, energooszczędnych rdzeni, przełączając się między nimi w celu oszczędzania baterii. Na przykład układ M1 w najnowszych laptopach Apple może przełączać się między 4 rdzeniami wydajnościowymi a 4 rdzeniami energooszczędnymi, aby zoptymalizować czas pracy na baterii lub szybkość, zależnie od wykonywanego zadania.

✅ Poszukaj informacji: przeczytaj o procesorach w artykule Wikipedii [Procesor](https://wikipedia.org/wiki/Central_processing_unit)

#### Zadanie

Sprawdź informacje o Wio Terminal.

Jeśli korzystasz z Wio Terminal podczas tych lekcji, spróbuj znaleźć jego procesor. Znajdź sekcję *Przegląd sprzętu* na stronie produktu [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) zawierającą zdjęcie wnętrza urządzenia, a następnie spróbuj dostrzec procesor przez przezroczyste plastikowe okienko z tyłu.

### Pamięć

Mikrokontrolery mają zazwyczaj dwa rodzaje pamięci: pamięć programu i pamięć o dostępie swobodnym (RAM).

Pamięć programu jest nieulotna, co oznacza, że zapisane w niej dane pozostają po odłączeniu zasilania urządzenia. To w niej przechowywany jest kod programu.

RAM to pamięć używana przez program podczas działania; zawiera zmienne przydzielone przez program oraz dane zebrane z urządzeń peryferyjnych. RAM jest pamięcią ulotną — po odłączeniu zasilania jej zawartość zostaje utracona, co w praktyce powoduje zresetowanie programu.

> 🎓 Pamięć programu przechowuje kod i zachowuje go po odłączeniu zasilania.

> 🎓 RAM służy do uruchamiania programu i jest resetowana po odłączeniu zasilania.

Podobnie jak procesor, pamięć mikrokontrolera jest wielokrotnie mniejsza niż pamięć komputera PC lub Mac. Typowy komputer PC może mieć 8 gigabajtów (GB) pamięci RAM, czyli 8 000 000 000 bajtów. Każdy bajt wystarcza do przechowania jednej litery lub liczby z zakresu 0–255. Mikrokontroler może mieć zaledwie kilobajty (KB) pamięci RAM, przy czym kilobajt to 1000 bajtów. Wspomniany wcześniej Wio Terminal ma 192 KB pamięci RAM, czyli 192 000 bajtów — ponad 40 000 razy mniej niż przeciętny komputer PC!

Poniższy diagram pokazuje różnicę w wielkości między 192 KB a 8 GB — mała kropka pośrodku przedstawia 192 KB.

![Porównanie 192 KB i 8 GB — ponad 40 000 razy większe](../../../../../translated_images/pl/ram-comparison.6beb73541b42ac6f.webp)

Pamięć na programy jest również mniejsza niż w komputerze PC. Typowy komputer PC może mieć dysk twardy o pojemności 500 GB na programy, podczas gdy mikrokontroler może mieć zaledwie kilobajty lub kilka megabajtów (MB) pamięci (1 MB to 1000 KB, czyli 1 000 000 bajtów). Wio Terminal ma 4 MB pamięci na programy.

✅ Zrób krótkie rozeznanie: Ile pamięci RAM i miejsca na dane ma komputer, na którym czytasz ten tekst? Jak wypada to w porównaniu z mikrokontrolerem?

### Wejście/Wyjście

Mikrokontrolery potrzebują połączeń wejścia i wyjścia (I/O) do odczytywania danych z czujników i wysyłania sygnałów sterujących do elementów wykonawczych. Zazwyczaj mają kilka uniwersalnych pinów wejścia/wyjścia (GPIO) . Piny te można skonfigurować programowo jako wejściowe (czyli odbierające sygnał)lub wyjściowe (wysyłające sygnał).

🧠⬅️ Piny wejściowe służą do odczytywania wartości z czujników

🧠➡️ Piny wyjściowe wysyłają instrukcje do elementów wykonawczych

✅ Dowiesz się więcej na ten temat w kolejnej lekcji.

#### Zadanie

Poznaj Wio Terminal.

Jeśli korzystasz z Wio Terminal podczas tych lekcji, znajdź piny GPIO. Odszukaj sekcję *Schemat pinów* na stronie produktu [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) , aby dowiedzieć się, które piny są którymi. Do Wio Terminala dołączono naklejkę z numerami pinów, którą można umieścić z tyłu urządzenia. Przyklej ją teraz, jeśli jeszcze tego nie zrobiłeś.

### Rozmiar fizyczny

Mikrokontrolery są zazwyczaj niewielkie. Najmniejszy z nich, [Freescale Kinetis KL03 MCU, jest na tyle mały, że mieści się w wgłębieniu piłki golfowej](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Sam procesor w komputerze PC może mieć wymiary 40 mm × 40 mm, nie licząc radiatorów i wentylatorów niezbędnych, by procesor mógł pracować dłużej niż kilka sekund bez przegrzania — jest więc znacznie większy od całego mikrokontrolera. Zestaw deweloperski Wio Terminal z mikrokontrolerem, obudową, ekranem oraz różnymi złączami i podzespołami jest niewiele większy niż sam procesor Intel i9 i znacznie mniejszy niż procesor z radiatorem i wentylatorem!

| Urządzenie                          | Rozmiar                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| Procesor Intel i9, radiator i wentylator | 136 mm × 145 mm × 103 mm |

### Platformy i systemy operacyjne

Ze względu na niską szybkość i niewielką ilość pamięci mikrokontrolery nie uruchamiają systemu operacyjnego (OS) w rozumieniu znanym z komputerów stacjonarnych. System operacyjny, który sprawia, że komputer działa (Windows, Linux lub macOS) wymaga dużo pamięci i mocy obliczeniowej, aby wykonywać zadania, które są zupełnie niepotrzebne mikrokontrolerowi. Pamiętaj, że mikrokontrolery są zwykle programowane do wykonywania jednego lub kilku bardzo konkretnych zadań. Inaczej niż komputer ogólnego przeznaczenia, taki jak PC lub Mac, nie muszą obsługiwać interfejsu użytkownika, odtwarzać muzyki ani filmów, udostępniać narzędzi do pisania dokumentów lub kodu, uruchamiać gier ani przeglądać Internetu.

Aby zaprogramować mikrokontroler bez systemu operacyjnego, potrzebujesz narzędzi, które pozwolą zbudować kod w taki sposób, aby mikrokontroler mógł go uruchomić, korzystając z interfejsów API komunikujących się z urządzeniami peryferyjnymi. Każdy mikrokontroler jest inny, dlatego producenci zazwyczaj wspierają standardowe platformy, dzięki którym można korzystać ze standardowego „przepisu” na budowanie kodu i uruchamiać go na dowolnym mikrokontrolerze obsługującym daną platformę.

Mikrokontrolery można programować z użyciem systemu operacyjnego — często nazywanego systemem operacyjnym czasu rzeczywistego (RTOS), ponieważ takie systemy zaprojektowano do obsługi przesyłania danych do urządzeń peryferyjnych i z nich w czasie rzeczywistym. Są one bardzo lekkie i oferują takie funkcje jak:

* Wielowątkowość, która pozwala uruchamiać więcej niż jeden blok kodu jednocześnie — na wielu rdzeniach lub na jednym rdzeniu, naprzemiennie
* Obsługa sieci umożliwiająca bezpieczną komunikację przez Internet
* Graficzny interfejs użytkownika (GUI) elementy do tworzenia interfejsów użytkownika (UI) na urządzeniach wyposażonych w ekrany.

✅ Zapoznaj się z różnymi systemami RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) to prawdopodobnie najpopularniejsza platforma dla mikrokontrolerów, szczególnie wśród uczniów, hobbystów i twórców. Arduino to otwarta platforma elektroniczna łącząca oprogramowanie i sprzęt. Możesz kupić płytki zgodne z Arduino od samej firmy Arduino lub innych producentów, a następnie programować je z użyciem platformy Arduino.

Programy na płytki Arduino pisze się w języku C lub C++. Użycie C/C++ pozwala kompilować kod do bardzo małych rozmiarów i szybko go uruchamiać, co jest potrzebne na urządzeniach o ograniczonych zasobach, takich jak mikrokontrolery. Główna część aplikacji Arduino nazywana jest szkicem i jest kodem w języku C/C++ z 2 funkcjami — `setup` i `loop`. Po uruchomieniu płytki kod platformy Arduino wykona najpierw funkcję `setup` jeden raz, a następnie będzie uruchamiać funkcję `loop` wielokrotnie, bez przerwy, aż do odłączenia zasilania.

Kod konfiguracji umieszcza się w funkcji `setup` , na przykład kod łączący urządzenie z Wi-Fi i usługami chmurowymi lub inicjujący piny wejścia i wyjścia. W funkcji pętli umieszcza się kod przetwarzający dane, taki jak odczyt z czujnika i wysłanie wartości do chmury. Zwykle w każdej iteracji pętli dodaje się opóźnienie. Na przykład, jeśli dane z czujnika mają być wysyłane co 10 sekund, na końcu pętli można dodać 10-sekundowe opóźnienie, aby mikrokontroler mógł przejść w tryb uśpienia i oszczędzać energię, a następnie ponownie uruchomić pętlę po upływie 10 sekund.

![Szkic Arduino najpierw wykonuje funkcję setup, a potem wielokrotnie funkcję loop](../../../../../translated_images/pl/arduino-sketch.79590cb837ff7a7c.webp)

✅ Taka architektura programu nazywana jest *pętlą zdarzeń* lub *pętlą komunikatów*. Wiele aplikacji korzysta z niej wewnętrznie; jest to standard w większości aplikacji komputerowych działających w systemach takich jak Windows, macOS lub Linux. Pętla `loop` nasłuchuje komunikatów z elementów interfejsu użytkownika, takich jak przyciski, lub urządzeń, takich jak klawiatura, i reaguje na nie. Więcej informacji znajdziesz w tym [artykule o pętli zdarzeń](https://wikipedia.org/wiki/Event_loop).

Arduino udostępnia standardowe biblioteki do obsługi mikrokontrolerów i pinów wejścia/wyjścia, które pod spodem mają różne implementacje, pozwalające uruchamiać je na różnych mikrokontrolerach. Na przykład funkcja [`delay` funkcja](https://www.arduino.cc/reference/en/language/functions/time/delay/) wstrzyma program na określony czas, a [`digitalRead` funkcja](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) odczyta wartość `HIGH` lub `LOW` z podanego pinu, niezależnie od tego, na jakiej płytce uruchomiony jest kod. Dzięki tym standardowym bibliotekom kod Arduino napisany dla jednej płytki można ponownie skompilować dla dowolnej innej płytki Arduino i uruchomić, o ile piny są takie same, a płytki obsługują te same funkcje.

Dostępny jest rozbudowany ekosystem bibliotek Arduino innych producentów, które pozwalają dodawać do projektów Arduino nowe funkcje, na przykład obsługę czujników i elementów wykonawczych lub łączenie się z usługami chmurowymi IoT.

##### Zadanie

Poznaj Wio Terminal.

Jeśli korzystasz z Wio Terminal podczas tych lekcji, ponownie przejrzyj kod napisany w poprzedniej lekcji. Znajdź funkcję `setup` i `loop` . Obserwuj na wyjściu szeregowym, jak funkcja loop jest wielokrotnie wywoływana. Spróbuj dodać kod do funkcji `setup` , który zapisuje dane do portu szeregowego, i sprawdź, czy ten kod jest wywoływany tylko raz po każdym ponownym uruchomieniu. Uruchom ponownie urządzenie przełącznikiem zasilania z boku, aby sprawdzić, że funkcja jest wywoływana przy każdym ponownym uruchomieniu urządzenia.

## Bliższe spojrzenie na komputery jednopłytkowe

W poprzedniej lekcji przedstawiliśmy komputery jednopłytkowe. Przyjrzyjmy się im teraz dokładniej.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/pl/raspberry-pi-logo.4efaa16605cee054.webp)

Fundacja [Raspberry Pi](https://www.raspberrypi.org) to brytyjska organizacja charytatywna założona w 2009 roku w celu promowania informatyki, szczególnie na poziomie szkolnym. W ramach tej misji opracowała komputer jednopłytkowy o nazwie Raspberry Pi. Obecnie dostępne są 3 warianty Raspberry Pi: pełnowymiarowy, mniejszy Pi Zero oraz moduł obliczeniowy, który można wbudować w gotowe urządzenie IoT.

![Raspberry Pi 4](../../../../../translated_images/pl/raspberry-pi-4.fd4590d308c3d456.webp)

Najnowsza wersja pełnowymiarowego Raspberry Pi to Raspberry Pi 4B. Ma czterordzeniowy (4-rdzeniowy) procesor pracujący z częstotliwością 1,5 GHz, 2, 4 lub 8 GB pamięci RAM, gigabitowy Ethernet, Wi-Fi, 2 porty HDMI obsługujące ekrany 4K, port wyjścia audio i kompozytowego wideo, porty USB (2 × USB 2.0, 2 × USB 3.0), 40 pinów GPIO, złącze do modułu kamery Raspberry Pi i gniazdo karty SD. Wszystko to znajduje się na płytce o wymiarach 88 mm × 58 mm × 19,5 mm, zasilanej przez zasilacz USB-C 3 A. Ceny zaczynają się od$35, czyli znacznie mniej niż w przypadku komputera PC lub Mac.

> 💁 Dostępny jest również komputer Pi400 typu all-in-one z Pi4 wbudowanym w klawiaturę.

![Raspberry Pi Zero](../../../../../translated_images/pl/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero jest znacznie mniejszy i zużywa mniej energii. Ma jednordzeniowy procesor 1 GHz, 512 MB pamięci RAM, Wi-Fi (w modelu Zero W), pojedynczy port HDMI, port micro-USB, 40 pinów GPIO, złącze do modułu kamery Raspberry Pi i gniazdo karty SD. Ma wymiary 65 mm × 30 mm × 5 mm i zużywa bardzo mało energii. Model Zero kosztuje$5, a wersja W z Wi-Fi kosztuje$10.

> 🎓 Procesory w obu tych urządzeniach są procesorami ARM, w przeciwieństwie do procesorów Intel/AMD x86 lub x64 stosowanych w większości komputerów PC i Mac. Są podobne do procesorów używanych w niektórych mikrokontrolerach, a także w niemal wszystkich telefonach komórkowych, urządzeniu Microsoft Surface X i nowych komputerach Apple Mac opartych na układach Apple Silicon.

We wszystkich wariantach Raspberry Pi działa system Raspberry Pi OS, będący odmianą Debiana Linux. Dostępna jest wersja Lite bez pulpitu, idealna do projektów bez monitora, oraz pełna wersja ze środowiskiem graficznym, przeglądarką internetową, aplikacjami biurowymi, narzędziami programistycznymi i grami. Ponieważ system jest odmianą Debiana Linux, można zainstalować w nim dowolną aplikację lub narzędzie działające na Debianie i przeznaczone dla procesora ARM znajdującego się w Pi.

#### Zadanie

Poznaj Raspberry Pi.

Jeśli korzystasz z Raspberry Pi podczas tych lekcji, zapoznaj się z różnymi podzespołami znajdującymi się na płytce.

* Informacje o zastosowanych procesorach znajdziesz na [stronie dokumentacji sprzętu Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Zapoznaj się z procesorem zastosowanym w używanym przez Ciebie Pi.
* Znajdź piny GPIO. Więcej informacji o nich znajdziesz w [dokumentacji GPIO Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Skorzystaj z [przewodnika po pinach GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) , aby zidentyfikować poszczególne piny w swoim Pi.

### Programowanie komputerów jednopłytkowych

Komputery jednopłytkowe to pełnoprawne komputery z pełnym systemem operacyjnym. Oznacza to, że można programować je za pomocą szerokiego wyboru języków programowania, platform i narzędzi — inaczej niż mikrokontrolery, które zależą od obsługi danej płytki przez platformy takie jak Arduino. Większość języków programowania ma biblioteki umożliwiające dostęp do pinów GPIO w celu wysyłania i odbierania danych z czujników i elementów wykonawczych.

✅ Jakie języki programowania znasz? Czy są obsługiwane w systemie Linux?

Najpopularniejszym językiem programowania aplikacji IoT na Raspberry Pi jest Python. Istnieje ogromny ekosystem sprzętu zaprojektowanego dla Pi i niemal wszystkie jego elementy zawierają odpowiedni kod potrzebny do ich obsługi w postaci bibliotek Pythona. Część tego ekosystemu opiera się na tak zwanych „kapeluszach” (ang. hats) — nazywanych tak, ponieważ umieszcza się je na Pi jak kapelusz, a z płytką łączą się za pomocą dużego złącza do 40 pinów GPIO. Rozszerzenia te zapewniają dodatkowe możliwości, takie jak ekrany, czujniki, zdalnie sterowane samochody lub adaptery umożliwiające podłączenie czujników za pomocą standardowych przewodów.

### Zastosowanie komputerów jednopłytkowych w profesjonalnych wdrożeniach IoT

Komputery jednopłytkowe są używane we wdrożeniach profesjonalnych rozwiązań IoT, a nie tylko jako zestawy dla programistów. Mogą zapewniać zaawansowane możliwości sterowania sprzętem i wykonywania złożonych zadań, takich jak uruchamianie modeli uczenia maszynowego. Na przykład dostępny jest [moduł obliczeniowy Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) który zapewnia pełną moc Raspberry Pi 4, ale ma bardziej kompaktową i tańszą konstrukcję, pozbawioną większości portów, i jest przeznaczony do montażu w niestandardowym sprzęcie.

---

## 🚀 Wyzwanie

Wyzwanie z ostatniej lekcji polegało na wypisaniu jak największej liczby urządzeń IoT znajdujących się w domu, szkole lub miejscu pracy. Jak myślisz, czy każde z tych urządzeń jest zbudowane w oparciu o mikrokontroler lub komputer jednopłytkowy, a może o połączenie obu tych rozwiązań?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Powtórka i samodzielna nauka

* Przeczytaj [przewodnik Arduino dla początkujących](https://www.arduino.cc/en/Guide/Introduction) aby lepiej poznać platformę Arduino.
* Przeczytaj [wprowadzenie do Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) aby dowiedzieć się więcej o Raspberry Pi.
* Dowiedz się więcej o niektórych pojęciach i akronimach opisanych w artykule [Czym, u licha, są procesory CPU, MPU, MCU i GPU? w czasopiśmie Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Skorzystaj z tych przewodników oraz cen podanych po kliknięciu linków w [przewodniku po sprzęcie](../../../hardware.md) aby zdecydować, z której platformy sprzętowej chcesz skorzystać lub czy wolisz użyć urządzenia wirtualnego.

## Zadanie

[Porównaj mikrokontrolery i komputery jednopłytkowe](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->