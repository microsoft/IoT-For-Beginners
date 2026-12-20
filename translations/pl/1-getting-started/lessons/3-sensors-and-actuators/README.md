# Interakcja ze światem fizycznym za pomocą czujników i elementów wykonawczych

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ta lekcja odbyła się w ramach serii [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) organizowanej przez [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcja składała się z 2 filmów — godzinnej lekcji oraz godzinnej sesji pytań i odpowiedzi, podczas której dokładniej omówiono niektóre zagadnienia i udzielono odpowiedzi na pytania.

[![Lekcja 3: Interakcja ze światem fizycznym za pomocą czujników i elementów wykonawczych](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lekcja 3: Interakcja ze światem fizycznym za pomocą czujników i elementów wykonawczych — sesja pytań i odpowiedzi](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Kliknij powyższe obrazy, aby obejrzeć filmy

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Wprowadzenie

Ta lekcja przedstawia dwa ważne pojęcia dotyczące urządzeń IoT — czujniki i elementy wykonawcze. W praktyce użyjesz obu: dodasz czujnik światła do projektu IoT, a następnie dodasz diodę LED sterowaną poziomem światła, tworząc w ten sposób lampkę nocną.

Na tej lekcji omówimy:

* [Czym są czujniki?](#what-are-sensors)
* [Używanie czujnika](#use-a-sensor)
* [Rodzaje czujników](#sensor-types)
* [Czym są elementy wykonawcze?](#what-are-actuators)
* [Używanie elementu wykonawczego](#use-an-actuator)
* [Rodzaje elementów wykonawczych](#actuator-types)

## Czym są czujniki?

Czujniki to urządzenia sprzętowe, które wykrywają zjawiska w świecie fizycznym — mierzą jedną lub więcej otaczających je właściwości i przesyłają informacje do urządzenia IoT. Czujniki obejmują ogromną gamę urządzeń, ponieważ można mierzyć wiele różnych rzeczy — od właściwości naturalnych, takich jak temperatura powietrza, po interakcje fizyczne, takie jak ruch.

Do popularnych czujników należą:

* Czujniki temperatury — mierzą temperaturę powietrza lub temperaturę substancji, w której są zanurzone. W przypadku hobbystów i programistów często łączy się je w jednym czujniku z czujnikami ciśnienia powietrza i wilgotności.
* Przyciski — wykrywają naciśnięcie.
* Czujniki światła — wykrywają natężenie światła i mogą mierzyć określone kolory, światło UV, światło podczerwone lub ogólnie światło widzialne.
* Kamery — rejestrują obraz świata, robiąc zdjęcia lub przesyłając strumieniowo wideo.
* Akcelerometry — wykrywają ruch w wielu kierunkach.
* Mikrofony — wykrywają dźwięk, mierząc jego ogólne natężenie lub kierunek.

✅ Zrób rozeznanie. Jakie czujniki ma Twój telefon?

Wszystkie czujniki mają jedną wspólną cechę — przekształcają to, co wykrywają, w sygnał elektryczny, który może zinterpretować urządzenie IoT. Sposób interpretacji tego sygnału elektrycznego zależy od czujnika oraz protokołu komunikacyjnego używanego do komunikacji z urządzeniem IoT.

## Używanie czujnika

Skorzystaj z odpowiedniego przewodnika poniżej, aby dodać czujnik do urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-sensor.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-sensor.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-sensor.md)

## Rodzaje czujników

Czujniki są analogowe lub cyfrowe.

### Czujniki analogowe

Niektóre z najprostszych czujników to czujniki analogowe. Urządzenie IoT dostarcza do nich napięcie, elementy czujnika modyfikują to napięcie, a wartość napięcia zwracanego przez czujnik jest mierzona, aby określić jego odczyt.

> 🎓 Napięcie to miara siły, która wprawia w ruch prąd elektryczny między dwoma punktami, na przykład między dodatnim i ujemnym biegunem baterii. Na przykład standardowa bateria AA ma napięcie 1,5 V (V to symbol wolta) i może przepychać prąd z siłą 1,5 V od bieguna dodatniego do ujemnego. Różne urządzenia elektryczne wymagają do działania różnych napięć. Na przykład dioda LED może świecić przy napięciu od 2 do 3 V, ale żarówka żarnikowa o mocy 100 W potrzebuje 240 V. Więcej informacji o napięciu znajdziesz na [stronie Wikipedii poświęconej napięciu](https://wikipedia.org/wiki/Voltage).

Przykładem takiego czujnika jest potencjometr. To pokrętło, które można obracać między dwiema pozycjami, a czujnik mierzy jego obrót.

![Potencjometr ustawiony w połowie zakresu: podano 5 V, a na wyjściu uzyskano 3,8 V](../../../../../translated_images/pl/potentiometer.35a348b9ce22f6ec.webp)

Urządzenie IoT podaje na potencjometr sygnał elektryczny o określonym napięciu, na przykład (5 V). Regulacja potencjometru zmienia napięcie na jego drugim wyjściu. Wyobraź sobie potencjometr z pokrętłem oznaczonym skalą od 0 do [11](https://wikipedia.org/wiki/Up_to_eleven), taki jak regulator głośności we wzmacniaczu. Gdy potencjometr jest ustawiony w pozycji całkowicie wyłączonej, (0) wtedy na wyjściu pojawi się 0 V (0 woltów) . Gdy jest ustawiony w pozycji maksymalnej, (11)na wyjściu pojawi się 5 V (5 woltów) .

> 🎓 To uproszczony opis. Więcej informacji o potencjometrach i rezystorach zmiennych znajdziesz na [stronie Wikipedii poświęconej potencjometrom](https://wikipedia.org/wiki/Potentiometer).

Napięcie wychodzące z czujnika jest następnie odczytywane przez urządzenie IoT, które może na nie zareagować. W zależności od czujnika napięcie może być dowolną wartością albo odpowiadać standardowej jednostce. Na przykład analogowy czujnik temperatury oparty na [termistorze](https://wikipedia.org/wiki/Thermistor) zmienia swoją rezystancję w zależności od temperatury. Napięcie wyjściowe można następnie przeliczyć w kodzie na temperaturę w kelwinach, a odpowiednio także na °C lub °F.

✅ Jak myślisz, co się stanie, jeśli czujnik zwróci napięcie wyższe niż to, które zostało do niego doprowadzone (na przykład z zewnętrznego źródła zasilania)? ⛔️ NIE sprawdzaj tego.

#### Konwersja analogowo-cyfrowa

Urządzenia IoT są cyfrowe — nie potrafią działać z wartościami analogowymi, obsługują wyłącznie zera i jedynki. Oznacza to, że wartości z czujników analogowych trzeba przekształcić w sygnał cyfrowy, zanim będzie można je przetworzyć. Wiele urządzeń IoT ma przetworniki analogowo-cyfrowe (ADC) służące do przekształcania wejść analogowych w cyfrowe reprezentacje ich wartości. Czujniki mogą też współpracować z przetwornikami ADC za pośrednictwem płytki rozszerzeń. Na przykład w ekosystemie Seeed Grove z Raspberry Pi czujniki analogowe podłącza się do określonych portów na nakładce umieszczanej na Pi i podłączonej do jego pinów GPIO. Nakładka ta zawiera przetwornik ADC, który przekształca napięcie w sygnał cyfrowy przesyłany przez piny GPIO Pi.

Wyobraź sobie, że do urządzenia IoT działającego przy napięciu 3,3 V podłączono analogowy czujnik światła, który zwraca wartość 1 V. Ta wartość 1 V nic nie znaczy w świecie cyfrowym, dlatego trzeba ją przekształcić. Napięcie zostanie zamienione na wartość analogową przy użyciu skali zależnej od urządzenia i czujnika. Przykładowo czujnik światła Seeed Grove zwraca wartości od 0 do 1023. W przypadku tego czujnika działającego przy napięciu 3,3 V napięciu wyjściowemu 1 V odpowiadałaby wartość 300. Urządzenie IoT nie może obsługiwać wartości 300 jako wartości analogowej, więc nakładka Grove przekształciłaby ją na `0000000100101100`— binarną reprezentację liczby 300. Następnie urządzenie IoT przetworzyłoby tę wartość.

✅ Jeśli nie znasz systemu binarnego, poświęć chwilę na zapoznanie się ze sposobem zapisywania liczb za pomocą zer i jedynek. Dobrym miejscem na początek jest [lekcja BBC Bitesize wprowadzająca do systemu binarnego](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Z perspektywy programowania wszystkim tym zwykle zajmują się biblioteki dołączone do czujników, więc nie musisz samodzielnie przeprowadzać konwersji. W przypadku czujnika światła Grove możesz użyć biblioteki Python i wywołać `light` właściwość albo użyć biblioteki Arduino i wywołać `analogRead` , aby uzyskać wartość 300.

### Czujniki cyfrowe

Czujniki cyfrowe, podobnie jak analogowe, wykrywają otoczenie, wykorzystując zmiany napięcia elektrycznego. Różnica polega na tym, że generują sygnał cyfrowy — albo mierzą tylko dwa stany, albo korzystają z wbudowanego przetwornika ADC. Czujniki cyfrowe stają się coraz powszechniejsze, ponieważ pozwalają uniknąć konieczności używania przetwornika ADC na płytce rozszerzeń lub w samym urządzeniu IoT.

Najprostszym czujnikiem cyfrowym jest przycisk lub przełącznik. Taki czujnik ma dwa stany: włączony i wyłączony.

![Do przycisku doprowadzane jest napięcie 5 V. Gdy nie jest naciśnięty, zwraca 0 V, a po naciśnięciu — 5 V](../../../../../translated_images/pl/button.eadb560b77ac45e5.webp)

Piny urządzeń IoT, takie jak piny GPIO, mogą bezpośrednio odczytywać ten sygnał jako 0 lub 1. Jeśli wysłane napięcie jest takie samo jak napięcie zwrócone, odczytana wartość wynosi 1; w przeciwnym razie wynosi 0. Nie ma potrzeby przekształcania sygnału — może on przyjąć tylko wartość 1 lub 0.

> 💁 Napięcia nigdy nie są dokładne, zwłaszcza że elementy czujnika stawiają pewien opór, dlatego zwykle dopuszcza się pewien margines tolerancji. Na przykład piny GPIO Raspberry Pi działają przy napięciu 3,3 V i odczytują sygnał zwrotny powyżej 1,8 V jako 1, a poniżej 1,8 V jako 0.

* Do przycisku doprowadzane jest napięcie 3,3 V. Przycisk jest wyłączony, więc na wyjściu pojawia się 0 V, co daje wartość 0
* Do przycisku doprowadzane jest napięcie 3,3 V. Przycisk jest włączony, więc na wyjściu pojawia się 3,3 V, co daje wartość 1

Bardziej zaawansowane czujniki cyfrowe odczytują wartości analogowe, a następnie przekształcają je w sygnały cyfrowe za pomocą wbudowanych przetworników ADC. Na przykład cyfrowy czujnik temperatury nadal korzysta z termopary, podobnie jak czujnik analogowy, i mierzy zmianę napięcia spowodowaną rezystancją termopary przy danej temperaturze. Zamiast zwracać wartość analogową i polegać na urządzeniu lub płytce rozszerzeń, które przekształcą ją w sygnał cyfrowy, przetwornik ADC wbudowany w czujnik zamienia tę wartość i przesyła ją do urządzenia IoT jako ciąg zer i jedynek. Zera i jedynki są przesyłane tak samo jak sygnał cyfrowy z przycisku: 1 oznacza pełne napięcie, a 0 — napięcie 0 V.

![Cyfrowy czujnik temperatury przekształcający odczyt analogowy w dane binarne, gdzie 0 oznacza 0 V, a 1 — 5 V, przed przesłaniem danych do urządzenia IoT](../../../../../translated_images/pl/temperature-as-digital.85004491b977bae1.webp)

Przesyłanie danych cyfrowych pozwala czujnikom działać bardziej złożenie i wysyłać bardziej szczegółowe dane, a nawet dane zaszyfrowane w przypadku czujników wymagających bezpiecznej komunikacji. Przykładem jest kamera. To czujnik, który rejestruje obraz i przesyła go jako dane cyfrowe zawierające obraz — zwykle w skompresowanym formacie, takim jak JPEG — do odczytania przez urządzenie IoT. Kamera może nawet przesyłać strumieniowo wideo, rejestrując obrazy i wysyłając całe klatki jedna po drugiej albo skompresowany strumień wideo.

## Czym są elementy wykonawcze?

Elementy wykonawcze są przeciwieństwem czujników — przekształcają sygnał elektryczny z urządzenia IoT w oddziaływanie na świat fizyczny, na przykład emisję światła lub dźwięku albo poruszanie silnikiem.

Do popularnych elementów wykonawczych należą:

* Dioda LED — po włączeniu emituje światło
* Głośnik — emituje dźwięk zależnie od przesłanego sygnału; może to być prosty brzęczyk lub głośnik odtwarzający muzykę
* Silnik krokowy — przekształca sygnał w określony obrót, na przykład obrót pokrętła o 90°
* Przekaźnik — przełącznik, który można włączyć lub wyłączyć za pomocą sygnału elektrycznego. Pozwala on użyć niskiego napięcia z urządzenia IoT do włączania urządzeń zasilanych wyższym napięciem.
* Ekrany — bardziej złożone elementy wykonawcze, które wyświetlają informacje na wielosegmentowym wyświetlaczu. Mogą to być zarówno proste wyświetlacze LED, jak i monitory wideo o wysokiej rozdzielczości.

✅ Zrób rozeznanie. Jakie elementy wykonawcze ma Twój telefon?

## Używanie elementu wykonawczego

Skorzystaj z odpowiedniego przewodnika poniżej, aby dodać do urządzenia IoT element wykonawczy sterowany przez czujnik i zbudować lampkę nocną IoT. Urządzenie będzie zbierać dane o natężeniu światła z czujnika światła i używać diody LED jako elementu wykonawczego, który emituje światło, gdy wykryty poziom światła jest zbyt niski.

![Schemat blokowy zadania pokazujący odczyt i sprawdzanie poziomu światła oraz włączanie diody LED](../../../../../translated_images/pl/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino — Wio Terminal](wio-terminal-actuator.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-actuator.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-actuator.md)

## Rodzaje elementów wykonawczych

Podobnie jak czujniki, elementy wykonawcze są analogowe lub cyfrowe.

### Analogowe elementy wykonawcze

Analogowe elementy wykonawcze przyjmują sygnał analogowy i przekształcają go w pewien rodzaj oddziaływania, którego intensywność zależy od dostarczonego napięcia.

Przykładem jest ściemniana lampa, taka jak te używane w domu. Ilość napięcia dostarczanego do lampy określa jej jasność.

![Lampa przygaszona przy niższym napięciu i jaśniej świecąca przy wyższym napięciu](../../../../../translated_images/pl/dimmable-light.9ceffeb195dec1a8.webp)

Podobnie jak w przypadku czujników, rzeczywiste urządzenie IoT działa na sygnałach cyfrowych, a nie analogowych. Oznacza to, że aby wysłać sygnał analogowy, urządzenie IoT potrzebuje przetwornika cyfrowo-analogowego (DAC), wbudowanego bezpośrednio w urządzenie IoT lub znajdującego się na płytce złączy. Przetworzy on zera i jedynki z urządzenia IoT na napięcie analogowe, którego może użyć element wykonawczy.

✅ Jak myślisz, co się stanie, jeśli urządzenie IoT wyśle napięcie wyższe, niż może obsłużyć element wykonawczy?
⛔️ NIE testuj tego.

#### Modulacja szerokości impulsu

Inną metodą przekształcania sygnałów cyfrowych z urządzenia IoT w sygnał analogowy jest modulacja szerokości impulsu. Polega ona na wysyłaniu wielu krótkich impulsów cyfrowych, które działają tak, jakby były sygnałem analogowym.

Możesz na przykład użyć PWM do sterowania prędkością silnika.

Wyobraź sobie, że sterujesz silnikiem zasilanym napięciem 5 V. Wysyłasz do silnika krótki impuls, przełączając napięcie na wysokie (5 V) na dwie setne sekundy (0,02 s). W tym czasie silnik może obrócić się o jedną dziesiątą obrotu, czyli o 36°. Następnie sygnał jest wstrzymywany na dwie setne sekundy (0,02 s), a wysyłany jest sygnał niski (0 V). Każdy cykl włączenia i wyłączenia trwa 0,04 s. Następnie cykl się powtarza.

![Obrót silnika z modulacją szerokości impulsu przy 150 obr./min](../../../../../translated_images/pl/pwm-motor-150rpm.83347ac04ca38482.webp)

Oznacza to, że w ciągu jednej sekundy wysyłasz 25 impulsów 5 V o długości 0,02 s, które obracają silnik; po każdym z nich następuje trwająca 0,02 s przerwa z napięciem 0 V, podczas której silnik się nie obraca. Każdy impuls obraca silnik o jedną dziesiątą obrotu, co oznacza, że silnik wykonuje 2,5 obrotu na sekundę. Za pomocą sygnału cyfrowego udało Ci się obracać silnik z prędkością 2,5 obrotu na sekundę, czyli 150 [obrotów na minutę](https://wikipedia.org/wiki/Revolutions_per_minute) (niestandardowa jednostka prędkości obrotowej).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Gdy sygnał PWM jest włączony przez połowę czasu, a przez drugą połowę wyłączony, mówimy o [wypełnieniu 50%](https://wikipedia.org/wiki/Duty_cycle). Wypełnienie określa się jako procent czasu, przez jaki sygnał jest w stanie wysokim, w stosunku do czasu, przez jaki jest w stanie niskim.

![Obrót silnika z modulacją szerokości impulsu przy 75 obr./min](../../../../../translated_images/pl/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Możesz zmienić prędkość silnika, zmieniając długość impulsów. Na przykład w tym samym silniku możesz zachować czas cyklu 0,04 s, skrócić impuls włączający do 0,01 s, a wydłużyć impuls wyłączający do 0,03 s. Liczba impulsów na sekundę pozostaje taka sama (25), ale każdy impuls włączający jest o połowę krótszy. Impuls o połowę krótszy obraca silnik tylko o jedną dwudziestą obrotu, a przy 25 impulsach na sekundę silnik wykona 1,25 obrotu na sekundę, czyli 75 obr./min. Zmieniając prędkość impulsów sygnału cyfrowego, zmniejszysz o połowę prędkość silnika analogowego.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Jak zapewnić płynny obrót silnika, zwłaszcza przy niskich prędkościach? Czy użyć niewielu długich impulsów z długimi przerwami, czy wielu bardzo krótkich impulsów z bardzo krótkimi przerwami?

> 💁 Niektóre czujniki również używają PWM do przekształcania sygnałów analogowych w cyfrowe.

> 🎓 Więcej o modulacji szerokości impulsu przeczytasz na stronie [Modulacja szerokości impulsu w Wikipedii](https://wikipedia.org/wiki/Pulse-width_modulation).

### Cyfrowe elementy wykonawcze

Cyfrowe elementy wykonawcze, podobnie jak cyfrowe czujniki, mają albo dwa stany sterowane wysokim lub niskim napięciem, albo wbudowany przetwornik DAC, który umożliwia przekształcenie sygnału cyfrowego w analogowy.

Prostym cyfrowym elementem wykonawczym jest dioda LED. Gdy urządzenie wysyła sygnał cyfrowy 1, podawane jest wysokie napięcie i dioda LED się świeci. Gdy wysyłany jest sygnał cyfrowy 0, napięcie spada do 0 V i dioda LED gaśnie.

![Dioda LED jest wyłączona przy napięciu 0 V, a włączona przy 5 V](../../../../../translated_images/pl/led.ec6d94f66676a174.webp)

✅ Jakie inne proste, dwustanowe elementy wykonawcze przychodzą Ci do głowy? Jednym z przykładów jest elektrozawór, czyli elektromagnes, który można uruchomić, aby na przykład przesunąć rygiel drzwi, blokując je/lub odblokowując.

Bardziej zaawansowane cyfrowe elementy wykonawcze, takie jak ekrany, wymagają przesyłania danych cyfrowych w określonych formatach. Zazwyczaj są dostarczane z bibliotekami ułatwiającymi wysyłanie odpowiednich danych do sterowania nimi.

---

## 🚀 Wyzwanie

Wyzwanie z dwóch poprzednich lekcji polegało na wypisaniu jak największej liczby urządzeń IoT znajdujących się w domu, szkole lub miejscu pracy oraz ustaleniu, czy są oparte na mikrokontrolerach, komputerach jednopłytkowych, czy też na obu tych rozwiązaniach.

Do jakich czujników i elementów wykonawczych podłączone jest każde z wymienionych przez Ciebie urządzeń? Jakie jest przeznaczenie każdego z podłączonych do tych urządzeń czujników i elementów wykonawczych?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Powtórka i samodzielna nauka

* Poczytaj o elektryczności i obwodach na stronie [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Poczytaj o różnych typach czujników temperatury w przewodniku [Seeed Studios dotyczącym czujników temperatury](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Poczytaj o diodach LED na stronie [Wikipedia: dioda LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Zadanie

[Poszukaj informacji o czujnikach i elementach wykonawczych](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->