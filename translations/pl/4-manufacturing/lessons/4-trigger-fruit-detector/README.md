# Uruchamianie wykrywania jakości owoców za pomocą czujnika

![Szkicowy przegląd tej lekcji](../../../../../translated_images/pl/lesson-18.92c32ed1d354caa5.webp)

> Szkic autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Wprowadzenie

Aplikacja IoT to nie tylko pojedyncze urządzenie, które zbiera dane i wysyła je do chmury. Częściej składa się z wielu urządzeń współpracujących ze sobą, by za pomocą czujników zbierać dane ze świata fizycznego, podejmować na ich podstawie decyzje i oddziaływać na świat fizyczny za pomocą siłowników lub wizualizacji.

Podczas tej lekcji dowiesz się więcej o projektowaniu złożonych aplikacji IoT, wykorzystujących wiele czujników i usług chmurowych do analizowania i przechowywania danych oraz prezentujących reakcję za pomocą siłownika. Nauczysz się projektować prototyp systemu kontroli jakości owoców, w tym wykorzystywać czujniki zbliżeniowe do uruchamiania aplikacji IoT oraz poznasz architekturę tego prototypu.

Podczas tej lekcji omówimy:

* [Projektowanie złożonych aplikacji IoT](#architect-complex-iot-applications)
* [Projektowanie systemu kontroli jakości owoców](#design-a-fruit-quality-control-system)
* [Uruchamianie kontroli jakości owoców za pomocą czujnika](#trigger-fruit-quality-checking-from-a-sensor)
* [Dane wykorzystywane przez system wykrywania jakości owoców](#data-used-for-a-fruit-quality-detector)
* [Wykorzystywanie urządzeń programistycznych do symulowania wielu urządzeń IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Przejście do środowiska produkcyjnego](#moving-to-production)

> 🗑 To ostatnia lekcja tego projektu, więc po jej ukończeniu i wykonaniu zadania pamiętaj o usunięciu usług chmurowych. Usługi będą potrzebne do wykonania zadania, więc najpierw je ukończ.
>
> W razie potrzeby zapoznaj się z [przewodnikiem dotyczącym czyszczenia projektu](../../../clean-up.md) , aby dowiedzieć się, jak to zrobić.

## Projektowanie złożonych aplikacji IoT

Aplikacje IoT składają się z wielu komponentów, w tym z różnych urządzeń i usług internetowych.

Aplikacje IoT można opisać jako *obiekty* (urządzenia) wysyłające dane, które generują *wnioski*. Te *wnioski* prowadzą do *działań* usprawniających działalność firmy lub proces. Przykładem jest silnik (obiekt) wysyłający dane o temperaturze. Dane te służą do oceny, czy silnik działa zgodnie z oczekiwaniami (wniosek). Wniosek pozwala proaktywnie ustalać priorytety harmonogramu konserwacji silnika (działanie).

* Różne obiekty zbierają różne dane.
* Usługi IoT pozwalają wyciągać wnioski z tych danych, czasami wzbogacając je o dane z dodatkowych źródeł.
* Na podstawie tych wniosków podejmuje się działania, takie jak sterowanie siłownikami w urządzeniach lub wizualizacja danych.

### Referencyjna architektura IoT

![Referencyjna architektura IoT](../../../../../translated_images/pl/iot-reference-architecture.2278b98b55c6d4e8.webp)

Powyższy diagram przedstawia referencyjną architekturę IoT.

> 🎓 *Architektura referencyjna* to przykładowa architektura, która może służyć jako punkt odniesienia podczas projektowania nowych systemów. W tym przypadku, tworząc nowy system IoT, możesz skorzystać z tej architektury, zastępując urządzenia i usługi własnymi, jeśli to potrzebne.

* **Obiekty** to urządzenia zbierające dane z czujników, które mogą korzystać z usług brzegowych do ich interpretacji, na przykład z klasyfikatorów obrazów służących do interpretowania danych obrazu. Dane z urządzeń są wysyłane do usługi IoT.
* **Wnioski** pochodzą z aplikacji bezserwerowych lub z analiz przeprowadzanych na przechowywanych danych.
* **Działania** mogą polegać na wysyłaniu poleceń do urządzeń lub wizualizacji danych, która pomaga ludziom podejmować decyzje.

![Referencyjna architektura IoT](../../../../../translated_images/pl/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Powyższy diagram przedstawia niektóre z komponentów i usług omawianych w dotychczasowych lekcjach oraz pokazuje, jak łączą się one w referencyjnej architekturze IoT.

* **Obiekty** — pisano już kod urządzeń do zbierania danych z czujników i analizowania obrazów przy użyciu Custom Vision, działającego zarówno w chmurze, jak i na urządzeniu brzegowym. Dane te były wysyłane do IoT Hub.
* **Wnioski** — używano Azure Functions do reagowania na wiadomości wysyłane do IoT Hub, a dane przechowywano w Azure Storage do późniejszej analizy.
* **Działania** — sterowano siłownikami na podstawie decyzji podejmowanych w chmurze i poleceń wysyłanych do urządzeń, a dane wizualizowano za pomocą Azure Maps.


✅ Pomyśl o innych używanych urządzeniach IoT, takich jak inteligentne urządzenia domowe. Jakie obiekty, wnioski i działania wiążą się z tym urządzeniem i jego oprogramowaniem?

Ten schemat można skalować w górę lub w dół zależnie od potrzeb, dodając więcej urządzeń i usług.

### Dane i bezpieczeństwo

Projektując architekturę systemu, należy nieustannie brać pod uwagę dane i bezpieczeństwo.

* Jakie dane urządzenie wysyła i odbiera?
* Jak należy zabezpieczać i chronić te dane?
* Jak należy kontrolować dostęp do urządzenia i usługi w chmurze?

✅ Zastanów się nad bezpieczeństwem danych z posiadanych przez Ciebie urządzeń IoT. Ile z tych danych ma charakter osobisty i powinno pozostać prywatne — zarówno podczas przesyłania, jak i przechowywania? Jakich danych nie należy przechowywać?

## Projektowanie systemu kontroli jakości owoców

Wykorzystajmy teraz pomysł obiektów, wniosków i działań, aby zaprojektować większą, kompleksową aplikację do wykrywania jakości owoców.

Wyobraź sobie, że masz zbudować system wykrywania jakości owoców do zastosowania w zakładzie przetwórczym. Owoce przemieszczają się na przenośniku taśmowym, a pracownicy ręcznie sprawdzają je i usuwają niedojrzałe sztuki. Aby obniżyć koszty, właściciel zakładu chce zautomatyzować ten proces.

✅ Jednym z trendów związanych z rozwojem IoT (i technologii ogólnie) jest zastępowanie pracy ręcznej przez maszyny. Poszukaj informacji: Ile miejsc pracy ma zniknąć z powodu IoT? Ile nowych miejsc pracy powstanie przy tworzeniu urządzeń IoT?

Musisz zbudować system, który wykrywa owoce pojawiające się na przenośniku, fotografuje je i sprawdza za pomocą modelu AI działającego na urządzeniu brzegowym. Wyniki są następnie wysyłane do chmury i tam przechowywane, a w przypadku wykrycia niedojrzałego owocu wysyłane jest powiadomienie, aby można go było usunąć.

|   |   |
| - | - |
| **Obiekty** | Czujnik wykrywający owoce pojawiające się na przenośniku<br>Kamera do fotografowania i klasyfikowania owoców<br>Urządzenie brzegowe z uruchomionym klasyfikatorem<br>Urządzenie powiadamiające o niedojrzałych owocach |
| **Wnioski** | Decyzja o sprawdzeniu dojrzałości owocu<br>Przechowywanie wyników klasyfikacji dojrzałości<br>Ustalenie, czy trzeba powiadomić o niedojrzałym owocu |
| **Działania** | Wysłanie do urządzenia polecenia sfotografowania owocu i sprawdzenia go za pomocą klasyfikatora obrazów<br>Wysłanie do urządzenia polecenia powiadomienia, że owoc jest niedojrzały |

### Tworzenie prototypu aplikacji

![Referencyjna architektura IoT do sprawdzania jakości owoców](../../../../../translated_images/pl/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Powyższy diagram przedstawia referencyjną architekturę prototypowej aplikacji.

* Urządzenie IoT z czujnikiem zbliżeniowym wykrywa nadjeżdżający owoc. Wysyła do chmury wiadomość informującą o wykryciu owocu.
* Aplikacja bezserwerowa w chmurze wysyła do innego urządzenia polecenie wykonania zdjęcia i sklasyfikowania obrazu.
* Urządzenie IoT z kamerą robi zdjęcie i przesyła je do działającego na urządzeniu brzegowym klasyfikatora obrazów. Wyniki są następnie wysyłane do chmury.
* Aplikacja bezserwerowa w chmurze przechowuje te informacje do późniejszej analizy, która pozwoli ustalić, jaki odsetek owoców jest niedojrzały. Jeśli owoc jest niedojrzały, aplikacja wysyła do innego urządzenia IoT polecenie powiadomienia pracowników fabryki za pomocą diody LED.

> 💁 Całą tę aplikację IoT można by zaimplementować na jednym urządzeniu, wbudowując w nie całą logikę uruchamiania klasyfikacji obrazów i sterowania diodą LED. IoT Hub mógłby służyć jedynie do śledzenia liczby wykrytych niedojrzałych owoców i konfigurowania urządzenia. W tej lekcji aplikacja została rozbudowana, aby pokazać koncepcje dotyczące aplikacji IoT na dużą skalę.

W ramach prototypu zaimplementujesz to wszystko na jednym urządzeniu. Jeśli korzystasz z mikrokontrolera, do uruchomienia klasyfikatora obrazów użyjesz osobnego urządzenia brzegowego. Większość potrzebnych informacji została już omówiona.

## Uruchamianie kontroli jakości owoców za pomocą czujnika

Urządzenie IoT potrzebuje jakiegoś sygnału wyzwalającego, który wskazuje, że owoc jest gotowy do klasyfikacji. Jednym ze sposobów jest pomiar odległości od czujnika, aby ustalić, czy owoc znajduje się we właściwym miejscu na przenośniku.

![Czujniki zbliżeniowe wysyłają wiązki laserowe w kierunku obiektów, takich jak banany, i mierzą czas powrotu odbitej wiązki](../../../../../translated_images/pl/proximity-sensor.f5cd752c77fb62fe.webp)

Czujników zbliżeniowych można używać do pomiaru odległości między czujnikiem a obiektem. Zazwyczaj wysyłają wiązkę promieniowania elektromagnetycznego, taką jak wiązka laserowa lub światło podczerwone, a następnie wykrywają promieniowanie odbite od obiektu. Czas między wysłaniem wiązki laserowej a powrotem odbitego sygnału można wykorzystać do obliczenia odległości obiektu od czujnika.

> 💁 Prawdopodobnie zdarzyło Ci się używać czujników zbliżeniowych, nawet o tym nie wiedząc. Większość smartfonów wyłącza ekran po przyłożeniu telefonu do ucha, aby zapobiec przypadkowemu zakończeniu połączenia płatkiem ucha. Działa to dzięki czujnikowi zbliżeniowemu, który podczas rozmowy wykrywa obiekt blisko ekranu i wyłącza obsługę dotykową, dopóki telefon nie znajdzie się w odpowiedniej odległości.

### Zadanie — uruchamianie wykrywania jakości owoców za pomocą czujnika odległości

Skorzystaj z odpowiedniego przewodnika, aby użyć czujnika zbliżeniowego do wykrywania obiektów za pomocą urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-proximity.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-proximity.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-proximity.md)

## Dane wykorzystywane przez system wykrywania jakości owoców

Prototypowy system wykrywania jakości owoców składa się z wielu komunikujących się ze sobą komponentów.

![Komunikujące się ze sobą komponenty](../../../../../translated_images/pl/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Czujnik zbliżeniowy mierzący odległość do owocu i wysyłający tę informację do IoT Hub
* Polecenie sterujące kamerą, wysyłane z IoT Hub do urządzenia z kamerą
* Wyniki klasyfikacji obrazu wysyłane do IoT Hub
* Polecenie sterujące diodą LED, która sygnalizuje niedojrzałość owocu, wysyłane z IoT Hub do urządzenia z diodą LED

Warto z góry określić strukturę tych wiadomości, zanim zaczniesz tworzyć aplikację.

> 💁 Niemal każdy doświadczony programista spędził kiedyś w swojej karierze godziny, dni, a nawet tygodnie na tropieniu błędów spowodowanych różnicami między wysyłanymi danymi a oczekiwanym formatem.

Na przykład: jeśli wysyłasz informacje o temperaturze, jak zdefiniujesz JSON? Możesz użyć pola o nazwie `temperature`, albo zastosować powszechnie używany skrót `temp`.

```json
{
    "temperature": 20.7
}
```

w porównaniu z:

```json
{
    "temp": 20.7
}
```

Musisz też wziąć pod uwagę jednostki — czy temperatura jest podawana w °C, czy w °F? Jeśli mierzysz temperaturę za pomocą urządzenia konsumenckiego i zmienisz wyświetlane jednostki, musisz zadbać o to, by jednostki wysyłane do chmury pozostały spójne.

✅ Poszukaj informacji: jak problemy z jednostkami przyczyniły się do katastrofy sondy $125 milionów Mars Climate Orbiter?

Zastanów się nad danymi wysyłanymi przez system wykrywania jakości owoców. Jak zdefiniujesz każdą wiadomość? Gdzie będziesz analizować dane i podejmować decyzje dotyczące tego, jakie dane wysyłać?

Na przykład — uruchamianie klasyfikacji obrazów za pomocą czujnika zbliżeniowego. Urządzenie IoT mierzy odległość, ale gdzie podejmowana jest decyzja? Czy urządzenie stwierdza, że owoc jest wystarczająco blisko, i wysyła wiadomość do IoT Hub z poleceniem uruchomienia klasyfikacji? Czy może wysyła pomiary odległości, a decyzję podejmuje IoT Hub?

Odpowiedź na takie pytania brzmi: to zależy. Każdy przypadek użycia jest inny, dlatego jako programista IoT musisz rozumieć tworzony system, sposób jego wykorzystania oraz wykrywane dane.

* Jeśli decyzja jest podejmowana przez IoT Hub, musisz wysłać wiele pomiarów odległości.
* Wysłanie zbyt wielu wiadomości zwiększa koszt korzystania z IoT Hub i ilość przepustowości wymaganej przez urządzenia IoT (zwłaszcza w fabryce z milionami urządzeń). Może to również spowolnić działanie urządzenia.
* Jeśli decyzję podejmujesz na urządzeniu, musisz zapewnić możliwość jego konfiguracji, aby precyzyjnie dostroić działanie maszyny.

## Wykorzystywanie urządzeń programistycznych do symulowania wielu urządzeń IoT

Aby zbudować prototyp, musisz użyć zestawu deweloperskiego IoT jako wielu urządzeń, które wysyłają dane telemetryczne i reagują na polecenia.

### Symulowanie wielu urządzeń IoT na Raspberry Pi lub wirtualnym sprzęcie IoT

Korzystając z komputera jednopłytkowego, takiego jak Raspberry Pi, możesz jednocześnie uruchamiać wiele aplikacji. Dzięki temu możesz symulować wiele urządzeń IoT, tworząc po jednej aplikacji dla każdego z nich. Możesz na przykład zaimplementować każde urządzenie w osobnym pliku Python i uruchomić pliki w różnych sesjach terminala.

> 💁 Pamiętaj, że niektóry sprzęt nie będzie działać, jeśli będzie używany jednocześnie przez wiele aplikacji.

### Symulowanie wielu urządzeń na mikrokontrolerze

Symulowanie wielu urządzeń na mikrokontrolerach jest trudniejsze. W przeciwieństwie do komputerów jednopłytkowych nie można uruchamiać jednocześnie wielu aplikacji — całą logikę poszczególnych urządzeń IoT trzeba zawrzeć w jednej aplikacji.

Oto kilka wskazówek, które ułatwią ten proces:

* Utwórz jedną lub więcej klas dla każdego urządzenia IoT — na przykład klasy o nazwach `DistanceSensor`, `ClassifierCamera`, `LEDController`. Każda z nich może mieć własne `setup` i `loop` metody wywoływane przez główną `setup` oraz `loop` funkcje.
* Obsługuj polecenia w jednym miejscu i w razie potrzeby kieruj je do odpowiedniej klasy urządzenia.
* W głównej `loop` funkcji należy uwzględnić czas działania każdego urządzenia. Jeśli na przykład jedna klasa urządzenia musi przetwarzać dane co 10 sekund, a inna co 1 sekundę, to w głównej `loop` funkcji użyj opóźnienia wynoszącego 1 sekundę. Każde `loop` wywołanie uruchamia odpowiedni kod dla urządzenia, które musi przetwarzać dane co sekundę. Użyj licznika, aby zliczać kolejne iteracje pętli, i przetwarzaj dane z drugiego urządzenia, gdy licznik osiągnie wartość 10 (a następnie zresetuj licznik).

## Przejście do produkcji

Prototyp będzie podstawą końcowego systemu produkcyjnego. Oto niektóre różnice, które pojawią się po przejściu do produkcji:

* Wytrzymałe komponenty — używanie sprzętu zaprojektowanego tak, aby wytrzymywał zakłócenia, wysoką temperaturę, wibracje i obciążenia występujące w fabryce.
* Korzystanie z komunikacji wewnętrznej — niektóre komponenty będą komunikować się bezpośrednio, z pominięciem chmury, i wysyłać do niej jedynie dane przeznaczone do przechowywania. Sposób realizacji zależy od konfiguracji fabryki: może to być komunikacja bezpośrednia albo uruchomienie części usługi IoT na brzegu sieci za pomocą urządzenia bramy.
* Opcje konfiguracji — każda fabryka i każdy przypadek użycia są inne, dlatego sprzęt musi być konfigurowalny. Na przykład czujnik zbliżeniowy może wymagać wykrywania różnych owoców z różnych odległości. Zamiast na stałe zakodować odległość, przy której ma zostać uruchomiona klasyfikacja, warto umożliwić jej konfigurację za pośrednictwem chmury, na przykład przy użyciu bliźniaka urządzenia
* Automatyczne usuwanie owoców — zamiast diody LED sygnalizującej niedojrzały owoc urządzenia automatycznie go usuwają.

✅ Poszukaj informacji: Czym jeszcze urządzenia produkcyjne różnią się od zestawów dla programistów?

---

## 🚀 Wyzwanie

W tej lekcji poznano niektóre zagadnienia dotyczące projektowania architektury systemu IoT. Przypomnij sobie poprzednie projekty. Jak wpisują się one w przedstawioną powyżej architekturę referencyjną?

Wybierz jeden z dotychczasowych projektów i zastanów się nad zaprojektowaniem bardziej złożonego rozwiązania, które łączy wiele funkcji wykraczających poza te omówione w projektach. Narysuj architekturę i zastanów się, jakich urządzeń oraz usług będziesz potrzebować.

Na przykład urządzenie do śledzenia pojazdu, które łączy GPS z czujnikami monitorującymi takie kwestie, jak temperatura w chłodni, czas pracy i postoju silnika oraz tożsamość kierowcy. Jakie urządzenia i usługi będą potrzebne? Jakie dane będą przesyłane? Jakie kwestie związane z bezpieczeństwem i prywatnością należy uwzględnić?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Powtórka i samodzielna nauka

* Przeczytaj więcej o architekturze IoT w [dokumentacji architektury referencyjnej Azure IoT w witrynie Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Przeczytaj więcej o bliźniakach urządzeń w [dokumentacji dotyczącej rozumienia i korzystania z bliźniaków urządzeń w usłudze IoT Hub w witrynie Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Przeczytaj w [artykule w Wikipedii o OPC-UA — protokole komunikacji maszyna–maszyna używanym w automatyce przemysłowej](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Zadanie

[Zbuduj detektor jakości owoców](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->