# Wprowadzenie do IoT

![Ilustrowany przegląd tej lekcji](../../../../../translated_images/pl/lesson-1.2606670fa61ee904.webp)

> Ilustracja autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

Ta lekcja była prowadzona w ramach [serii Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) z [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcja składała się z 2 filmów: godzinnej lekcji oraz godzinnego dyżuru, podczas którego dokładniej omawiano wybrane zagadnienia i odpowiadano na pytania.

[![Lekcja 1: Wprowadzenie do IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lekcja 1: Wprowadzenie do IoT — dyżur](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kliknij powyższe obrazy, aby obejrzeć filmy

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Wprowadzenie

Ta lekcja obejmuje podstawowe zagadnienia związane z Internetem rzeczy i pomoże Ci rozpocząć konfigurację sprzętu.

W tej lekcji omówimy:

* [Czym jest „Internet rzeczy”?](#what-is-the-internet-of-things)
* [Urządzenia IoT](#iot-devices)
* [Konfiguracja urządzenia](#set-up-your-device)
* [Zastosowania IoT](#applications-of-iot)
* [Przykłady urządzeń IoT, które mogą znajdować się w Twoim otoczeniu](#examples-of-iot-devices-you-may-have-around-you)

## Czym jest „Internet rzeczy”?

Termin „Internet rzeczy” został ukuty przez [Kevina Ashtona](https://wikipedia.org/wiki/Kevin_Ashton) w 1999 roku na określenie łączenia Internetu ze światem fizycznym za pomocą czujników. Od tego czasu termin ten jest używany do opisywania dowolnego urządzenia, które wchodzi w interakcję z otaczającym je światem fizycznym — zbiera dane z czujników lub umożliwia rzeczywiste interakcje za pomocą elementów wykonawczych (urządzenia wykonujące takie czynności jak włączanie przełącznika lub diody LED), zazwyczaj połączone z innymi urządzeniami lub Internetem.

> **Czujniki** gromadzą informacje ze świata, na przykład mierzą prędkość, temperaturę lub lokalizację.
>
> **Elementy wykonawcze** przekształcają sygnały elektryczne w rzeczywiste działania, takie jak uruchomienie przełącznika, włączenie świateł, odtwarzanie dźwięków lub wysyłanie sygnałów sterujących do innego sprzętu, na przykład w celu włączenia gniazdka elektrycznego.

IoT jako dziedzina technologii to coś więcej niż same urządzenia — obejmuje usługi w chmurze, które mogą przetwarzać dane z czujników lub wysyłać polecenia do elementów wykonawczych podłączonych do urządzeń IoT. Obejmuje też urządzenia, które nie mają połączenia z Internetem lub go nie potrzebują; często określa się je mianem urządzeń brzegowych. Urządzenia te mogą samodzielnie przetwarzać dane z czujników i reagować na nie, zwykle przy użyciu modeli AI trenowanych w chmurze.

IoT to szybko rozwijająca się dziedzina technologii. Szacuje się, że do końca 2020 roku wdrożono i podłączono do Internetu 30 miliardów urządzeń IoT. Przewiduje się, że do 2025 roku urządzenia IoT będą gromadzić niemal 80 zettabajtów danych, czyli 80 bilionów gigabajtów. To naprawdę dużo danych!

![Wykres przedstawiający liczbę aktywnych urządzeń IoT na przestrzeni lat, ze wzrostem od poniżej 5 miliardów w 2015 roku do ponad 30 miliardów w 2025 roku](../../../../../images/connected-iot-devices.svg)

✅ Poszukaj informacji: Jaka część danych generowanych przez urządzenia IoT jest faktycznie wykorzystywana, a jaka marnowana? Dlaczego tak wiele danych jest ignorowanych?

Te dane są kluczem do sukcesu IoT. Aby odnieść sukces jako programista IoT, musisz zrozumieć, jakie dane należy gromadzić, jak je gromadzić, jak podejmować na ich podstawie decyzje oraz jak w razie potrzeby wykorzystywać te decyzje do oddziaływania na świat fizyczny.

## Urządzenia IoT

Litera **T** w IoT oznacza **rzeczy** — urządzenia, które wchodzą w interakcję z otaczającym je światem fizycznym, zbierając dane z czujników lub umożliwiając rzeczywiste interakcje za pomocą elementów wykonawczych.

Urządzenia przeznaczone do zastosowań produkcyjnych lub komercyjnych, takie jak konsumenckie opaski fitness czy sterowniki maszyn przemysłowych, są zazwyczaj projektowane na zamówienie. Wykorzystują niestandardowe płytki drukowane, a czasem nawet niestandardowe procesory, zaprojektowane z myślą o konkretnym zadaniu — czy to na tyle małe, by zmieścić się na nadgarstku, czy wystarczająco wytrzymałe, by działać w fabryce o wysokiej temperaturze, dużym obciążeniu lub silnych wibracjach.

Jako programista uczący się o IoT lub tworzący prototyp urządzenia musisz zacząć od zestawu dla programistów. To uniwersalne urządzenia IoT zaprojektowane z myślą o programistach, często wyposażone w funkcje, których nie ma w urządzeniu produkcyjnym, takie jak zestaw zewnętrznych pinów do podłączania czujników lub elementów wykonawczych, sprzęt ułatwiający debugowanie czy dodatkowe zasoby, które niepotrzebnie zwiększałyby koszty produkcji na dużą skalę.

Takie zestawy dla programistów zazwyczaj dzielą się na dwie kategorie: mikrokontrolery i komputery jednopłytkowe. Przedstawimy je tutaj, a w następnej lekcji omówimy je bardziej szczegółowo.

> 💁 Twój telefon również można uznać za uniwersalne urządzenie IoT z wbudowanymi czujnikami i elementami wykonawczymi. Różne aplikacje korzystają z nich na różne sposoby i łączą się z różnymi usługami w chmurze. Możesz nawet znaleźć samouczki IoT, które wykorzystują aplikację na telefonie jako urządzenie IoT.

### Mikrokontrolery

Mikrokontroler (nazywany również MCU, skrót od microcontroller unit) to mały komputer składający się z:

🧠 Jednego lub kilku procesorów (CPU) — „mózgu” mikrokontrolera, który uruchamia program

💾 Pamięci (RAM i pamięci programu) — w której przechowywane są program, dane i zmienne

🔌 Programowalnych pinów wejściowych/i wyjściowych (I/O) — połączeń umożliwiających komunikację z urządzeniami peryferyjnymi (podłączonymi urządzeniami) takimi jak czujniki i elementy wykonawcze

Mikrokontrolery to zazwyczaj niedrogie urządzenia obliczeniowe, a średnie ceny tych wykorzystywanych w sprzęcie projektowanym na zamówienie spadły do około US$0.50, a niektóre urządzenia kosztują zaledwie US$0.03. Ceny zestawów dla programistów zaczynają się już od US$4, a rosną wraz z dodawaniem kolejnych funkcji. Zestaw [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), zestaw dla programistów z mikrokontrolerem od [Seeed studios](https://www.seeedstudio.com) wyposażony w czujniki, elementy wykonawcze, Wi-Fi i ekran, kosztuje około US$30.

![Wio Terminal](../../../../../translated_images/pl/wio-terminal.b8299ee16587db9a.webp)

> 💁 Szukając informacji o mikrokontrolerach w Internecie, uważaj na wyszukiwanie terminu **MCU** , ponieważ znajdziesz wtedy wiele wyników dotyczących Marvel Cinematic Universe, a nie mikrokontrolerów.

Mikrokontrolery projektuje się tak, aby można je było zaprogramować do wykonywania ograniczonej liczby bardzo konkretnych zadań, a nie jako komputery ogólnego przeznaczenia, takie jak komputery PC czy Mac. Poza bardzo specyficznymi przypadkami nie można podłączyć do nich monitora, klawiatury i myszy, by używać ich do typowych zadań.

Zestawy dla programistów z mikrokontrolerami są zazwyczaj wyposażone w dodatkowe czujniki i elementy wykonawcze. Większość płytek ma co najmniej jedną diodę LED, którą można zaprogramować, a także inne elementy, takie jak standardowe złącza umożliwiające dodawanie czujników lub elementów wykonawczych z różnych ekosystemów producentów albo wbudowane czujniki (zwykle te najpopularniejsze, na przykład czujniki temperatury). Niektóre mikrokontrolery mają wbudowaną łączność bezprzewodową, na przykład Bluetooth lub Wi-Fi, albo dodatkowe mikrokontrolery na płytce, które ją zapewniają.

> 💁 Mikrokontrolery programuje się zazwyczaj w języku C/C++.

### Komputery jednopłytkowe

Komputer jednopłytkowy to niewielkie urządzenie obliczeniowe, które zawiera wszystkie elementy kompletnego komputera na jednej małej płytce. Jego parametry są zbliżone do parametrów komputera stacjonarnego lub laptopa PC albo Mac. Urządzenie uruchamia pełny system operacyjny, ale jest niewielkie, zużywa mniej energii i jest znacznie tańsze.

![Raspberry Pi 4](../../../../../translated_images/pl/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi to jeden z najpopularniejszych komputerów jednopłytkowych.

Podobnie jak mikrokontrolery, komputery jednopłytkowe mają procesor, pamięć oraz piny wejściowe/i wyjściowe, ale są też wyposażone w dodatkowe funkcje, takie jak układ graficzny umożliwiający podłączenie monitorów, wyjścia audio i porty USB do podłączenia klawiatur, myszy oraz innych standardowych urządzeń USB, na przykład kamer internetowych lub zewnętrznych nośników danych. Programy są przechowywane na kartach SD lub dyskach twardych razem z systemem operacyjnym, a nie w układzie pamięci wbudowanym w płytkę.

> 🎓 Możesz myśleć o komputerze jednopłytkowym jako o mniejszej i tańszej wersji komputera PC lub Mac, na którym czytasz ten tekst, wyposażonej dodatkowo w piny GPIO (wejścia ogólnego przeznaczenia/i wyjścia) umożliwiające interakcję z czujnikami i elementami wykonawczymi.

Komputery jednopłytkowe to w pełni funkcjonalne komputery, więc można je programować w dowolnym języku. Urządzenia IoT programuje się zazwyczaj w języku Python.

### Wybór sprzętu na potrzeby pozostałych lekcji

We wszystkich kolejnych lekcjach znajdziesz zadania, w których urządzenie IoT będzie służyło do interakcji ze światem fizycznym i komunikacji z chmurą. Każda lekcja uwzględnia 3 opcje urządzeń: Arduino (z wykorzystaniem Wio Terminal firmy Seeed Studios), komputer jednopłytkowy — fizyczne urządzenie (Raspberry Pi 4) lub wirtualny komputer jednopłytkowy działający na komputerze PC lub Mac.

Informacje o sprzęcie potrzebnym do wykonania wszystkich zadań znajdziesz w [przewodniku po sprzęcie](../../../hardware.md).

> 💁 Nie musisz kupować żadnego sprzętu IoT, aby wykonać zadania — możesz zrobić wszystko, korzystając z wirtualnego komputera jednopłytkowego.

Wybór sprzętu należy do Ciebie — zależy od tego, co masz dostępne w domu lub szkole oraz jaki język programowania znasz lub chcesz poznać. Oba warianty sprzętu korzystają z tego samego ekosystemu czujników, więc jeśli zaczniesz od jednego, możesz przejść na drugi bez konieczności wymiany większości zestawu. Wirtualny komputer jednopłytkowy pozwoli Ci uczyć się tak, jakbyś korzystał z Raspberry Pi, a większość kodu będzie można przenieść na Pi, jeśli później zdobędziesz urządzenie i czujniki.

### Zestaw Arduino dla programistów

Jeśli chcesz nauczyć się programowania mikrokontrolerów, możesz wykonywać zadania z użyciem urządzenia Arduino. Potrzebujesz podstawowej znajomości języka C/C++ jako języków programowania, ponieważ lekcje będą omawiać tylko kod związany z platformą Arduino, używanymi czujnikami i elementami wykonawczymi oraz bibliotekami służącymi do komunikacji z chmurą.

W zadaniach będziemy używać [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) z [rozszerzeniem PlatformIO do programowania mikrokontrolerów](https://platformio.org). Jeśli dobrze znasz to narzędzie, możesz też używać Arduino IDE, ale nie będą dostępne instrukcje.

### Zestaw dla programistów z komputerem jednopłytkowym

Jeśli chcesz nauczyć się programowania IoT na komputerach jednopłytkowych, możesz wykonywać zadania z użyciem Raspberry Pi lub urządzenia wirtualnego działającego na komputerze PC albo Mac.

Potrzebujesz podstawowej znajomości programowania w Pythonie, ponieważ lekcje będą omawiać tylko kod związany z używanymi czujnikami i elementami wykonawczymi oraz bibliotekami służącymi do komunikacji z chmurą.

> 💁 Jeśli chcesz nauczyć się programować w Pythonie, obejrzyj te dwie serie filmów:
>
> * [Python dla początkujących](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Więcej materiałów o Pythonie dla początkujących](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

W zadaniach będziemy używać [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Jeśli używasz Raspberry Pi, możesz uruchomić je w pełnej, desktopowej wersji Raspberry Pi OS i programować bezpośrednio na Pi za pomocą [wersji VS Code dla Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), albo uruchomić Pi w trybie bez monitora, klawiatury i myszy, a programować na komputerze PC lub Mac za pomocą VS Code z [rozszerzeniem Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , które umożliwia połączenie z Pi oraz edytowanie, debugowanie i uruchamianie kodu tak, jakby programowało się bezpośrednio na tym urządzeniu.

Jeśli wybierzesz urządzenie wirtualne, będziesz programować bezpośrednio na swoim komputerze. Zamiast uzyskiwać dostęp do czujników i elementów wykonawczych, użyjesz narzędzia symulującego ten sprzęt: będzie ono dostarczać określone przez Ciebie wartości z czujników i wyświetlać na ekranie wyniki działania elementów wykonawczych.

## Konfiguracja urządzenia

Zanim zaczniesz programować urządzenie IoT, musisz wykonać kilka czynności konfiguracyjnych. Postępuj zgodnie z odpowiednimi instrukcjami poniżej, zależnie od tego, jakiego urządzenia będziesz używać.

> 💁 Jeśli nie masz jeszcze urządzenia, zajrzyj do [przewodnika po sprzęcie](../../../hardware.md) , który pomoże Ci zdecydować, jakiego urządzenia użyć i jaki dodatkowy sprzęt kupić. Nie musisz kupować sprzętu — wszystkie projekty można uruchomić na sprzęcie wirtualnym.

Instrukcje zawierają linki do zewnętrznych stron internetowych twórców używanego sprzętu lub narzędzi. Dzięki temu zawsze będziesz korzystać z aktualnych instrukcji dotyczących różnych narzędzi i urządzeń.

Wykonaj odpowiednie instrukcje konfiguracji urządzenia i ukończ projekt „Hello World”. Będzie to pierwszy krok do stworzenia lampki nocnej IoT w ciągu 4 lekcji tej części kursu wprowadzającego.

* [Arduino — Wio Terminal](wio-terminal.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device.md)

✅ Zarówno z Arduino, jak i z komputerami jednopłytkowymi będziesz używać VS Code. Jeśli jeszcze go nie używałeś, przeczytaj więcej na [stronie VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Zastosowania IoT

IoT obejmuje bardzo wiele zastosowań, które można podzielić na kilka szerokich kategorii:

* Konsumenckie IoT
* Komercyjne IoT
* Przemysłowe IoT
* Infrastrukturalne IoT

✅ Przeprowadź krótkie rozeznanie: dla każdego z opisanych poniżej obszarów znajdź jeden konkretny przykład, którego nie ma w tekście.

### Konsumenckie IoT

Konsumenckie IoT obejmuje urządzenia IoT, które konsumenci kupują i używają w domu. Niektóre z tych urządzeń są niezwykle przydatne, na przykład inteligentne głośniki, inteligentne systemy ogrzewania i roboty odkurzające. Przydatność innych jest wątpliwa, na przykład sterowane głosem krany, których nie da się potem zakręcić, bo polecenia głosowego nie słychać przez szum płynącej wody.

Urządzenia konsumenckiego IoT pomagają ludziom lepiej funkcjonować w swoim otoczeniu, zwłaszcza miliardowi osób z niepełnosprawnościami. Roboty odkurzające mogą zapewnić czyste podłogi osobom z ograniczoną mobilnością, które nie mogą odkurzać samodzielnie; piekarniki sterowane głosem pozwalają osobom z ograniczonym wzrokiem lub sprawnością ruchową podgrzewać piekarniki za pomocą samego głosu; monitory zdrowia umożliwiają pacjentom samodzielne monitorowanie przewlekłych chorób, zapewniając częstsze i bardziej szczegółowe informacje o ich stanie. Urządzenia te stają się tak powszechne, że używają ich nawet małe dzieci, na przykład uczniowie uczący się zdalnie podczas pandemii COVID-19, którzy ustawiają minutniki w urządzeniach inteligentnego domu, by kontrolować czas nauki, albo alarmy przypominające o nadchodzących lekcjach.

✅ Jakie urządzenia konsumenckiego IoT masz przy sobie lub w domu?

### Komercyjne IoT

Komercyjne IoT obejmuje wykorzystanie IoT w miejscu pracy. W biurze mogą być używane czujniki obecności i ruchu, które sterują oświetleniem i ogrzewaniem, aby wyłączać światła i ogrzewanie, gdy nie są potrzebne, ograniczając koszty i emisję dwutlenku węgla. W fabryce urządzenia IoT mogą wykrywać zagrożenia dla bezpieczeństwa, takie jak pracownicy bez kasków ochronnych lub hałas przekraczający niebezpieczny poziom. W handlu detalicznym urządzenia IoT mogą mierzyć temperaturę w chłodniach i ostrzegać właściciela sklepu, gdy temperatura w lodówce lub zamrażarce wykracza poza wymagany zakres, albo monitorować towary na półkach, aby wskazywać pracownikom, które produkty trzeba uzupełnić. Branża transportowa coraz częściej polega na IoT do monitorowania lokalizacji pojazdów, rejestrowania przebiegu na potrzeby opłat drogowych, kontrolowania czasu pracy kierowców i przestrzegania przez nich przerw albo powiadamiania personelu o zbliżaniu się pojazdu do bazy, aby przygotować załadunek lub rozładunek.

✅ Jakie komercyjne urządzenia IoT znajdują się w Twojej szkole lub miejscu pracy?

### Przemysłowe IoT (IIoT)

Przemysłowe IoT, czyli IIoT, to wykorzystanie urządzeń IoT do sterowania maszynami i zarządzania nimi na dużą skalę. Obejmuje ono szeroki zakres zastosowań — od fabryk po rolnictwo cyfrowe.

Fabryki wykorzystują urządzenia IoT na wiele sposobów. Maszyny można monitorować za pomocą wielu czujników, które śledzą takie parametry jak temperatura, drgania i prędkość obrotowa. Następnie można analizować te dane i zatrzymać maszynę, gdy jej parametry wykraczają poza określone tolerancje — na przykład gdy pracuje zbyt gorąca i zostaje wyłączona. Dane te można także gromadzić i analizować przez dłuższy czas, aby prowadzić konserwację predykcyjną. Modele AI analizują wtedy dane z okresu poprzedzającego awarię i wykorzystują je do przewidywania kolejnych awarii, zanim do nich dojdzie.

Rolnictwo cyfrowe ma kluczowe znaczenie dla wyżywienia rosnącej populacji planety, zwłaszcza dwóch miliardów ludzi w 500 milionach gospodarstw domowych, które utrzymują się z [rolnictwa na własne potrzeby](https://wikipedia.org/wiki/Subsistence_agriculture). Rolnictwo cyfrowe może obejmować zarówno pojedyncze czujniki kosztujące kilka dolarów, jak i ogromne instalacje komercyjne. Rolnik może zacząć od monitorowania temperatur i wykorzystywania [stopniodni](https://wikipedia.org/wiki/Growing_degree-day) do przewidywania, kiedy plony będą gotowe do zbioru. Może połączyć monitorowanie wilgotności gleby z automatycznymi systemami nawadniania, aby dostarczać roślinom tyle wody, ile potrzebują — ani mniej, ani więcej — i zapobiegać wysychaniu upraw bez marnowania wody. Rolnicy idą nawet o krok dalej i wykorzystują drony, dane satelitarne oraz AI do monitorowania wzrostu upraw, chorób i jakości gleby na rozległych terenach rolniczych.

✅ Jakie inne urządzenia IoT mogłyby pomóc rolnikom?

### IoT w infrastrukturze

IoT w infrastrukturze polega na monitorowaniu i kontrolowaniu lokalnej oraz globalnej infrastruktury, z której ludzie korzystają na co dzień.

[Inteligentne miasta](https://wikipedia.org/wiki/Smart_city) to obszary miejskie, które wykorzystują urządzenia IoT do gromadzenia danych o mieście i poprawiania jego funkcjonowania. W zarządzaniu tymi miastami zwykle współpracują samorządy, środowiska akademickie i lokalne firmy, monitorując i zarządzając różnymi zagadnieniami — od transportu po parkowanie i zanieczyszczenie. Na przykład w Kopenhadze w Danii zanieczyszczenie powietrza jest istotne dla mieszkańców, dlatego jest mierzone, a dane służą do wskazywania tras rowerowych i biegowych o najczystszym powietrzu.

[Inteligentne sieci energetyczne](https://wikipedia.org/wiki/Smart_grid) umożliwiają dokładniejszą analizę zapotrzebowania na energię dzięki gromadzeniu danych o zużyciu na poziomie poszczególnych gospodarstw domowych. Dane te pomagają podejmować decyzje na szczeblu krajowym, na przykład dotyczące lokalizacji nowych elektrowni, a także na poziomie indywidualnym, dostarczając użytkownikom informacji o tym, ile energii zużywają i kiedy, a nawet podpowiedzi, jak obniżyć koszty, na przykład ładując samochody elektryczne w nocy.

✅ Gdyby można było dodać urządzenia IoT do pomiaru dowolnej rzeczy w Twojej okolicy, co by to było?

## Przykłady urządzeń IoT, które mogą znajdować się wokół Ciebie

Zdziwiłbyś się, jak wiele urządzeń IoT znajduje się wokół Ciebie. Piszę to z domu i mam następujące urządzenia połączone z Internetem, wyposażone w inteligentne funkcje, takie jak sterowanie za pomocą aplikacji lub głosu albo możliwość wysyłania danych na mój telefon:

* Kilka inteligentnych głośników
* Lodówka, zmywarka, piekarnik i kuchenka mikrofalowa
* Monitor zużycia energii z paneli słonecznych
* Inteligentne gniazdka
* Wideodomofon i kamery bezpieczeństwa
* Inteligentny termostat z wieloma inteligentnymi czujnikami pokojowymi
* Napęd do bramy garażowej
* Domowe systemy rozrywki i telewizory sterowane głosem
* Oświetlenie
* Opaski i urządzenia do monitorowania kondycji i zdrowia

Wszystkie te typy urządzeń mają czujniki i/lub siłowniki oraz łączą się z Internetem. Mogę sprawdzić w telefonie, czy brama garażowa jest otwarta, i poprosić inteligentny głośnik, żeby ją zamknął. Mogę nawet ustawić minutnik, żeby brama zamknęła się automatycznie, jeśli w nocy nadal będzie otwarta. Gdy dzwoni dzwonek, mogę zobaczyć w telefonie, kto stoi przed drzwiami, niezależnie od tego, gdzie jestem na świecie, i porozmawiać z tą osobą przez głośnik i mikrofon wbudowane w dzwonek. Mogę monitorować poziom glukozy we krwi, tętno i rytm snu, szukając w danych zależności, które pomogą mi poprawić zdrowie. Mogę sterować oświetleniem przez chmurę i siedzieć po ciemku, gdy przestaje działać moje połączenie z Internetem.

---

## 🚀 Wyzwanie

Wymień jak najwięcej urządzeń IoT znajdujących się w Twoim domu, szkole lub miejscu pracy — może ich być więcej, niż myślisz!

## Test po wykładzie

[Test po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Powtórka i samodzielna nauka

Dowiedz się więcej o korzyściach i niepowodzeniach projektów konsumenckiego IoT. Poszukaj w serwisach informacyjnych artykułów o przypadkach, w których coś poszło nie tak, na przykład o problemach z prywatnością, sprzętem lub brakiem łączności.

Kilka przykładów:

* Sprawdź konto na Twitterze **[Internet of Sh*t](https://twitter.com/internetofshit)** *(ostrzeżenie: wulgaryzmy)* — znajdziesz tam dobre przykłady nieudanych projektów konsumenckiego IoT.
* [c|net — Mój Apple Watch uratował mi życie: 5 osób opowiada swoje historie](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net — Technik ADT przyznaje się do podglądania przez lata obrazu z kamer klientów](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(ostrzeżenie: podglądanie bez zgody)*

## Zadanie

[Zbadaj projekt IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->