# Sprawdzanie zapasów za pomocą urządzenia IoT

![Ilustrowany przegląd tej lekcji](../../../../../translated_images/pl/lesson-20.0211df9551a8abb3.webp)

> Ilustracja: [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

## Test przed lekcją

[Test przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Wprowadzenie

W poprzedniej lekcji poznano różne zastosowania wykrywania obiektów w handlu detalicznym. Dowiedziano się również, jak trenować detektor obiektów do identyfikowania zapasów. W tej lekcji dowiesz się, jak używać detektora obiektów na urządzeniu IoT do liczenia zapasów.

W tej lekcji omówimy:

* [Liczenie zapasów](#stock-counting)
* [Wywoływanie detektora obiektów z urządzenia IoT](#call-your-object-detector-from-your-iot-device)
* [Ramki ograniczające](#bounding-boxes)
* [Ponowne trenowanie modelu](#retrain-the-model)
* [Liczenie zapasów](#count-stock)

> 🗑 To ostatnia lekcja w tym projekcie. Po jej ukończeniu i wykonaniu zadania nie zapomnij wyczyścić usług w chmurze. Usługi będą potrzebne do wykonania zadania, więc najpierw je ukończ.
>
> W razie potrzeby zapoznaj się z [przewodnikiem dotyczącym czyszczenia projektu](../../../clean-up.md) zawierającym instrukcje, jak to zrobić.

## Liczenie zapasów

Detektorów obiektów można używać do sprawdzania zapasów, zarówno do ich liczenia, jak i upewniania się, że znajdują się we właściwym miejscu. Urządzenia IoT z kamerami można rozmieścić w całym sklepie, aby monitorować zapasy, zaczynając od miejsc, w których uzupełnianie towarów jest szczególnie ważne, takich jak obszary z niewielką liczbą drogich produktów.

Na przykład jeśli kamera jest skierowana na zestaw półek, na których mieści się 8 puszek koncentratu pomidorowego, a detektor obiektów wykryje tylko 7 puszek, oznacza to, że jednej brakuje i trzeba uzupełnić zapas.

![7 puszek koncentratu pomidorowego na półce: 4 w górnym rzędzie i 3 poniżej](../../../../../translated_images/pl/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na powyższym obrazie detektor obiektów wykrył 7 puszek koncentratu pomidorowego na półce, na której mieści się 8 puszek. Urządzenie IoT może nie tylko wysłać powiadomienie o konieczności uzupełnienia zapasów, ale także wskazać lokalizację brakującego produktu. To ważna informacja, jeśli do uzupełniania półek używasz robotów.

> 💁 W zależności od sklepu i popularności produktu uzupełnianie zapasów prawdopodobnie nie nastąpiłoby, gdyby brakowała tylko 1 puszka. Trzeba zbudować algorytm określający, kiedy uzupełniać zapasy, na podstawie oferowanych produktów, klientów i innych kryteriów.

✅ W jakich innych sytuacjach można połączyć wykrywanie obiektów z robotami?

Czasami na półkach może znaleźć się niewłaściwy produkt. Przyczyną może być błąd człowieka podczas uzupełniania zapasów albo zmiana decyzji przez klienta, który odkłada produkt w pierwsze wolne miejsce. W przypadku produktów niepsujących się, takich jak żywność w puszkach, jest to niedogodność. Jeśli jednak chodzi o produkt łatwo psujący się, taki jak mrożonka lub produkt chłodzony, może to oznaczać, że nie będzie można go już sprzedać, ponieważ ustalenie, jak długo znajdował się poza zamrażarką, może być niemożliwe.

Wykrywanie obiektów można wykorzystać do wykrywania nieoczekiwanych produktów i powiadamiania człowieka lub robota, aby jak najszybciej odłożył produkt na miejsce.

![Puszka kukurydzy mini na półce z koncentratem pomidorowym](../../../../../translated_images/pl/stock-rogue-corn.be1f3ada8c457854.webp)

Na powyższym obrazie puszka kukurydzy mini została umieszczona na półce obok koncentratu pomidorowego. Detektor obiektów ją wykrył, dzięki czemu urządzenie IoT może powiadomić człowieka lub robota, aby odłożył puszkę na właściwe miejsce.

## Wywoływanie detektora obiektów z urządzenia IoT

Detektor obiektów wytrenowany w poprzedniej lekcji można wywołać z urządzenia IoT.

### Zadanie — opublikowanie iteracji detektora obiektów

Iteracje publikuje się w portalu Custom Vision.

1. Otwórz portal Custom Vision pod adresem [CustomVision.ai](https://customvision.ai) i zaloguj się, jeśli nie jest jeszcze otwarty. Następnie otwórz `stock-detector` projekt.

1. Wybierz kartę **Wydajność** z opcji u góry

1. Wybierz najnowszą iterację z listy *Iteracje* z boku

1. Wybierz przycisk **Opublikuj** dla tej iteracji

    ![Przycisk publikowania](../../../../../translated_images/pl/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. W oknie dialogowym *Publikowanie modelu* ustaw *zasób przewidywania* na `stock-detector-prediction` zasób utworzony w poprzedniej lekcji. Pozostaw nazwę bez zmian `Iteration2`, a następnie wybierz przycisk **Opublikuj** .

1. Po opublikowaniu wybierz przycisk **Adres URL przewidywania** . Zostaną wyświetlone szczegóły interfejsu API przewidywania, które będą potrzebne do wywołania modelu z urządzenia IoT. Dolna sekcja jest oznaczona etykietą *Jeśli masz plik obrazu*, i właśnie tych informacji potrzebujesz. Skopiuj wyświetlony adres URL, który będzie wyglądać mniej więcej tak:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Gdzie `<location>` to lokalizacja użyta podczas tworzenia zasobu Custom Vision, a `<id>` to długi identyfikator złożony z liter i cyfr.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Każda nowa opublikowana iteracja będzie miała inną nazwę. Jak można zmienić iterację używaną przez urządzenie IoT?

### Zadanie — wywołanie detektora obiektów z urządzenia IoT

Skorzystaj z odpowiedniego przewodnika poniżej, aby używać detektora obiektów z urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-object-detector.md)
* [Komputer jednopłytkowy — Raspberry Pi/Urządzenie wirtualne](single-board-computer-object-detector.md)

## Ramki ograniczające

Podczas korzystania z detektora obiektów otrzymujesz nie tylko wykryte obiekty wraz z ich tagami i prawdopodobieństwami, ale także ramki ograniczające tych obiektów. Określają one, gdzie detektor obiektów wykrył obiekt z podanym prawdopodobieństwem.

> 💁 Ramka ograniczająca to pole wyznaczające obszar zawierający wykryty obiekt, czyli jego granice.

Wyniki przewidywania wyświetlane na karcie **Przewidywania** w usłudze Custom Vision zawierają ramki ograniczające narysowane na obrazie przesłanym do przewidywania.

![4 puszki koncentratu pomidorowego na półce z przewidywaniami dla 4 wykryć: 35,8%, 33,5%, 25,7% i 16,6%](../../../../../translated_images/pl/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na powyższym obrazie wykryto 4 puszki koncentratu pomidorowego. W wynikach wokół każdego wykrytego obiektu na obrazie nałożono czerwony kwadrat, który wskazuje jego ramkę ograniczającą.

✅ Otwórz przewidywania w usłudze Custom Vision i sprawdź ramki ograniczające.

Ramki ograniczające opisuje się 4 wartościami: górą, lewą krawędzią, wysokością i szerokością. Wartości te mieszczą się w zakresie 0–1 i określają położenie jako procent rozmiaru obrazu. Początek układu współrzędnych (pozycja 0,0) znajduje się w lewym górnym rogu obrazu, więc wartość „góra” oznacza odległość od jego górnej krawędzi, a dolna krawędź ramki ograniczającej znajduje się w odległości równej wartości „góra” plus wysokość.

![Ramka ograniczająca wokół puszki koncentratu pomidorowego](../../../../../translated_images/pl/bounding-box.1420a7ea0d3d15f7.webp)

Powyższy obraz ma 600 pikseli szerokości i 800 pikseli wysokości. Ramka ograniczająca zaczyna się 320 pikseli od góry, co daje współrzędną górnej krawędzi równą 0,4 (800 × 0,4 = 320). Od lewej strony ramka ograniczająca zaczyna się w odległości 240 pikseli, co daje współrzędną lewej krawędzi równą 0,4 (600 × 0,4 = 240). Wysokość ramki ograniczającej wynosi 240 pikseli, co daje wartość wysokości równą 0,3 (800 × 0,3 = 240). Szerokość ramki ograniczającej wynosi 120 pikseli, co daje wartość szerokości równą 0,2 (600 × 0,2 = 120).

| Współrzędna | Wartość |
| ---------- | ----: |
| Góra        | 0.4   |
| Lewa krawędź       | 0.4   |
| Wysokość     | 0.3   |
| Szerokość      | 0.2   |

Użycie wartości procentowych z zakresu 0–1 sprawia, że niezależnie od rozmiaru obrazu ramka ograniczająca zaczyna się w odległości równej 0,4 jego szerokości i wysokości oraz ma wysokość równą 0,3 wysokości obrazu i szerokość równą 0,2 jego szerokości.

Ramki ograniczające można łączyć z prawdopodobieństwami, aby ocenić dokładność wykrywania. Detektor obiektów może na przykład wykryć kilka nakładających się obiektów, np. jedną puszkę znajdującą się wewnątrz drugiej. Kod może sprawdzić ramki ograniczające, stwierdzić, że jest to niemożliwe, i zignorować obiekty, których ramki w znacznym stopniu nakładają się na ramki innych obiektów.

![Dwie nakładające się ramki ograniczające wokół puszki koncentratu pomidorowego](../../../../../translated_images/pl/overlap-object-detection.d431e03cae75072a.webp)

W powyższym przykładzie jedna ramka ograniczająca wskazywała przewidywaną puszkę koncentratu pomidorowego z prawdopodobieństwem 78,3%. Druga ramka ograniczająca jest nieco mniejsza i mieści się wewnątrz pierwszej; prawdopodobieństwo wynosi 64,3%. Kod może sprawdzić ramki ograniczające, zauważyć, że całkowicie się pokrywają, i zignorować niższe prawdopodobieństwo, ponieważ jedna puszka nie może znajdować się wewnątrz drugiej.

✅ Czy przychodzi Ci do głowy sytuacja, w której wykrycie jednego obiektu wewnątrz drugiego jest prawidłowe?

## Ponowne trenowanie modelu

Podobnie jak w przypadku klasyfikatora obrazów, model można ponownie wytrenować przy użyciu danych zarejestrowanych przez urządzenie IoT. Wykorzystanie rzeczywistych danych zapewni prawidłowe działanie modelu na urządzeniu IoT.

W przeciwieństwie do klasyfikatora obrazów nie wystarczy oznaczyć obrazu. Trzeba sprawdzić każdą ramkę ograniczającą wykrytą przez model. Jeśli ramka obejmuje niewłaściwy obiekt, należy ją usunąć, a jeśli znajduje się w niewłaściwym miejscu — skorygować.

### Zadanie — ponowne trenowanie modelu

1. Upewnij się, że za pomocą urządzenia IoT zarejestrowano różnorodne obrazy.

1. Na karcie **Przewidywania** wybierz obraz. Zobaczysz czerwone ramki wskazujące ramki ograniczające wykrytych obiektów.

1. Sprawdź każdą ramkę ograniczającą. Najpierw ją wybierz — pojawi się wyskakujące okienko z tagiem. W razie potrzeby użyj uchwytów w narożnikach ramki, aby zmienić jej rozmiar. Jeśli tag jest nieprawidłowy, usuń go przyciskiem **X** i dodaj prawidłowy tag. Jeśli ramka ograniczająca nie obejmuje żadnego obiektu, usuń ją przyciskiem kosza.

1. Po zakończeniu zamknij edytor. Obraz zostanie przeniesiony z karty **Przewidywania** na kartę **Obrazy treningowe** . Powtórz tę czynność dla wszystkich przewidywań.

1. Użyj przycisku **Trenuj** , aby ponownie wytrenować model. Po zakończeniu treningu opublikuj iterację i zaktualizuj urządzenie IoT, aby korzystało z adresu URL nowej iteracji.

1. Ponownie wdroż kod i przetestuj urządzenie IoT.

## Liczenie zapasów

Łącząc liczbę wykrytych obiektów z ramkami ograniczającymi, można policzyć zapasy na półce.

### Zadanie — liczenie zapasów

Skorzystaj z odpowiedniego przewodnika poniżej, aby policzyć zapasy na podstawie wyników detektora obiektów na urządzeniu IoT:

* [Arduino — Wio Terminal](wio-terminal-count-stock.md)
* [Komputer jednopłytkowy — Raspberry Pi/Urządzenie wirtualne](single-board-computer-count-stock.md)

---

## 🚀 Wyzwanie

Czy potrafisz wykrywać niewłaściwe produkty? Wytrenuj model na wielu obiektach, a następnie zaktualizuj aplikację tak, aby powiadamiała o wykryciu niewłaściwego produktu.

Możesz pójść o krok dalej i wykrywać produkty leżące obok siebie na tej samej półce, a następnie sprawdzać, czy coś odłożono w niewłaściwe miejsce, określając limity dla ramek ograniczających.

## Test po lekcji

[Test po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Powtórka i samodzielna nauka

* Dowiedz się więcej o projektowaniu kompleksowego systemu wykrywania zapasów z przewodnika dotyczącego wzorca [wykrywania braku zapasów na brzegu sieci w dokumentacji Microsoft](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Poznaj inne sposoby tworzenia kompleksowych rozwiązań dla handlu detalicznego, łączących różne usługi IoT i chmurowe, oglądając [Kulisy rozwiązania dla handlu detalicznego — warsztaty praktyczne! film w serwisie YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Zadanie

[Użyj detektora obiektów na urządzeniu brzegowym](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->