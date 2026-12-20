# Trenowanie detektora obiektów

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-19.cf6973cecadf080c.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

Ten film przedstawia przegląd wykrywania obiektów za pomocą usługi Azure Custom Vision — usługi, którą omówimy na tej lekcji.

[![Custom Vision 2 — łatwe wykrywanie obiektów | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Wprowadzenie

W poprzednim projekcie użyto sztucznej inteligencji do wytrenowania klasyfikatora obrazów — modelu, który potrafi określić, czy obraz zawiera coś takiego jak dojrzałe lub niedojrzałe owoce. Innym typem modelu AI, którego można używać z obrazami, jest detektor obiektów. Takie modele nie klasyfikują obrazów za pomocą etykiet, lecz są trenowane do rozpoznawania obiektów i wyszukiwania ich na obrazach. Nie tylko wykrywają obecność obiektu na obrazie, ale także określają jego położenie. Dzięki temu można zliczać obiekty na obrazach.

Na tej lekcji poznasz wykrywanie obiektów, w tym jego zastosowanie w handlu detalicznym. Dowiesz się również, jak trenować detektor obiektów w chmurze.

Na tej lekcji omówimy:

* [Wykrywanie obiektów](#object-detection)
* [Zastosowanie wykrywania obiektów w handlu detalicznym](#use-object-detection-in-retail)
* [Trenowanie detektora obiektów](#train-an-object-detector)
* [Testowanie detektora obiektów](#test-your-object-detector)
* [Ponowne trenowanie detektora obiektów](#retrain-your-object-detector)

## Wykrywanie obiektów

Wykrywanie obiektów polega na wykrywaniu obiektów na obrazach z użyciem sztucznej inteligencji. W odróżnieniu od klasyfikatora obrazów wytrenowanego w poprzednim projekcie, wykrywanie obiektów nie polega na przewidywaniu najlepszej etykiety dla całego obrazu, lecz na znajdowaniu jednego lub większej liczby obiektów na obrazie.

### Wykrywanie obiektów a klasyfikacja obrazów

Klasyfikacja obrazów polega na klasyfikowaniu całego obrazu — określeniu prawdopodobieństwa, że cały obraz pasuje do każdej z etykiet. Otrzymujesz prawdopodobieństwa dla każdej etykiety użytej do trenowania modelu.

![Klasyfikacja obrazów orzechów nerkowca i koncentratu pomidorowego](../../../../../translated_images/pl/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

W powyższym przykładzie dwa obrazy sklasyfikowano za pomocą modelu wytrenowanego do rozpoznawania pojemników z orzechami nerkowca lub puszek koncentratu pomidorowego. Pierwszy obraz przedstawia pojemnik z orzechami nerkowca, a klasyfikator obrazów zwraca dwa wyniki:

| Etykieta            | Prawdopodobieństwo |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Drugi obraz przedstawia puszkę koncentratu pomidorowego, a wyniki to:

| Etykieta            | Prawdopodobieństwo |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Można użyć tych wartości wraz z wartością progową procentową, aby przewidzieć, co znajduje się na obrazie. Ale co, jeśli obraz przedstawia wiele puszek koncentratu pomidorowego albo zarówno orzechy nerkowca, jak i koncentrat pomidorowy? Wyniki prawdopodobnie nie byłyby tym, czego potrzebujesz. W takich sytuacjach przydaje się wykrywanie obiektów.

Wykrywanie obiektów polega na trenowaniu modelu do rozpoznawania obiektów. Zamiast przekazywać mu obrazy zawierające obiekt i oznaczać każdy obraz jedną lub drugą etykietą, zaznaczasz na obrazie obszar zawierający konkretny obiekt i przypisujesz mu etykietę. Na obrazie można oznaczyć jeden obiekt lub wiele obiektów. Dzięki temu model uczy się, jak wygląda sam obiekt, a nie tylko jak wyglądają obrazy, na których się znajduje.

Gdy użyjesz modelu do przewidywania dla obrazów, zamiast listy etykiet i wartości procentowych otrzymasz listę wykrytych obiektów wraz z ich ramkami ograniczającymi oraz prawdopodobieństwem, że obiekt pasuje do przypisanej etykiety.

> 🎓 *Ramki ograniczające* to prostokąty otaczające obiekt.

![Wykrywanie obiektów: orzechy nerkowca i koncentrat pomidorowy](../../../../../translated_images/pl/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Powyższy obraz zawiera zarówno pojemnik z orzechami nerkowca, jak i trzy puszki koncentratu pomidorowego. Detektor obiektów wykrył orzechy nerkowca i zwrócił ramkę ograniczającą, która je obejmuje, wraz z prawdopodobieństwem, że ramka zawiera ten obiekt — w tym przypadku 97,6%. Detektor wykrył również trzy puszki koncentratu pomidorowego i zwrócił trzy osobne ramki ograniczające, po jednej dla każdej wykrytej puszki. Każda ramka ma przypisaną wartość procentową oznaczającą prawdopodobieństwo, że zawiera puszkę koncentratu pomidorowego.

✅ Zastanów się nad różnymi sytuacjami, w których można wykorzystać modele AI analizujące obrazy. W których przypadkach potrzebna byłaby klasyfikacja, a w których wykrywanie obiektów?

### Jak działa wykrywanie obiektów

Wykrywanie obiektów wykorzystuje złożone modele uczenia maszynowego. Działają one poprzez podzielenie obrazu na wiele komórek, a następnie sprawdzają, czy środek ramki ograniczającej pokrywa się ze środkiem obrazu pasującego do jednego z obrazów użytych do trenowania modelu. Można to sobie wyobrazić jako uruchomienie klasyfikatora obrazów na różnych częściach obrazu w celu wyszukania dopasowań.

> 💁 To ogromne uproszczenie. Istnieje wiele technik wykrywania obiektów. Więcej informacji znajdziesz na stronie [Wykrywanie obiektów w Wikipedii](https://wikipedia.org/wiki/Object_detection).

Istnieje wiele różnych modeli umożliwiających wykrywanie obiektów. Jednym ze szczególnie znanych modeli jest [YOLO (You Only Look Once (patrzysz tylko raz))](https://pjreddie.com/darknet/yolo/), który działa niezwykle szybko i potrafi wykrywać 20 różnych klas obiektów, takich jak ludzie, psy, butelki i samochody.

✅ Zapoznaj się z modelem YOLO na stronie [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modele wykrywania obiektów można ponownie trenować z użyciem uczenia transferowego, aby wykrywały niestandardowe obiekty.

## Zastosowanie wykrywania obiektów w handlu detalicznym

Wykrywanie obiektów ma wiele zastosowań w handlu detalicznym. Oto niektóre z nich:

* **Sprawdzanie i zliczanie zapasów** — rozpoznawanie, kiedy na półkach kończą się zapasy. Jeśli zapasów jest za mało, można wysłać powiadomienie do pracowników lub robotów, aby uzupełnili półki.
* **Wykrywanie maseczek** — w sklepach, w których podczas zagrożeń dla zdrowia publicznego obowiązują zasady noszenia maseczek, wykrywanie obiektów może rozpoznawać osoby w maseczkach i bez nich.
* **Automatyczne naliczanie opłat** — wykrywanie produktów zdejmowanych z półek w sklepach samoobsługowych i odpowiednie naliczanie opłat klientom.
* **Wykrywanie zagrożeń** — rozpoznawanie uszkodzonych przedmiotów na podłodze lub rozlanych płynów oraz powiadamianie ekip sprzątających.

✅ Poszukaj informacji: jakie są inne zastosowania wykrywania obiektów w handlu detalicznym?

## Trenowanie detektora obiektów

Detektor obiektów można trenować za pomocą Custom Vision, podobnie jak trenowano klasyfikator obrazów.

### Zadanie — utwórz detektor obiektów

1. Utwórz grupę zasobów dla tego projektu o nazwie `stock-detector`

1. Utwórz bezpłatny zasób Custom Vision do trenowania i bezpłatny zasób Custom Vision do przewidywania w `stock-detector` grupie zasobów. Nadaj im nazwy `stock-detector-training` i `stock-detector-prediction`.

    > 💁 Możesz mieć tylko jeden bezpłatny zasób do trenowania i jeden do przewidywania, więc pamiętaj o usunięciu zasobów z wcześniejszych lekcji.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia zasobów do trenowania i przewidywania z projektu 4, lekcji 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Otwórz portal Custom Vision pod adresem [CustomVision.ai](https://customvision.ai)i zaloguj się za pomocą konta Microsoft użytego do konta Azure.

1. Postępuj zgodnie z sekcją [Tworzenie nowego projektu w przewodniku Szybki start dotyczącego tworzenia detektora obiektów w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) aby utworzyć nowy projekt Custom Vision. Interfejs użytkownika może się zmieniać, a dokumentacja jest zawsze najbardziej aktualnym źródłem informacji.

    Nazwij projekt `stock-detector`.

    Podczas tworzenia projektu pamiętaj, aby użyć utworzonego wcześniej zasobu `stock-detector-training` . Wybierz typ projektu *Wykrywanie obiektów* oraz domenę *Produkty na półkach* .

    ![Ustawienia projektu Custom Vision o nazwie fruit-quality-detector, bez opisu, z zasobem fruit-quality-detector-training, typem projektu ustawionym na klasyfikację, typem klasyfikacji ustawionym na wieloklasową i domeną ustawioną na żywność](../../../../../translated_images/pl/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domena produktów na półkach jest przeznaczona specjalnie do wykrywania zapasów na sklepowych półkach. Więcej informacji o różnych domenach znajdziesz w dokumentacji [Wybieranie domeny w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Poświęć trochę czasu na zapoznanie się z interfejsem Custom Vision dla detektora obiektów.

### Zadanie — wytrenuj detektor obiektów

Aby wytrenować model, potrzebny będzie zestaw obrazów zawierających obiekty, które chcesz wykrywać.

1. Zbierz obrazy zawierające wykrywany obiekt. Potrzebujesz co najmniej 15 obrazów każdego wykrywanego obiektu, przedstawiających go pod różnymi kątami i w różnym oświetleniu, ale im więcej, tym lepiej. Ten detektor obiektów korzysta z domeny *Produkty na półkach* , dlatego spróbuj przygotować obiekty tak, jakby znajdowały się na sklepowej półce. Potrzebnych będzie również kilka obrazów do przetestowania modelu. Jeśli wykrywasz więcej niż jeden obiekt, przygotuj obrazy testowe przedstawiające wszystkie obiekty.

    > 💁 Obrazy zawierające wiele różnych obiektów są zaliczane do minimum 15 obrazów dla każdego z tych obiektów.

    Obrazy powinny być w formacie png lub jpeg i mieć rozmiar mniejszy niż 6 MB. Jeśli na przykład utworzysz je za pomocą iPhone'a, mogą to być obrazy HEIC o wysokiej rozdzielczości, które trzeba będzie przekonwertować i być może zmniejszyć. Im więcej obrazów, tym lepiej. Warto też zadbać o podobną liczbę dojrzałych i niedojrzałych owoców.

    Model jest przeznaczony do produktów na półkach, dlatego spróbuj fotografować obiekty umieszczone na półkach.

    Przykładowe obrazy, których możesz użyć, znajdziesz w [folderze](../../../../../5-retail/lessons/1-train-stock-detector/images) z orzechami nerkowca i koncentratem pomidorowym.

1. Postępuj zgodnie z sekcją [Przekazywanie i oznaczanie obrazów w przewodniku Szybki start dotyczącego tworzenia detektora obiektów w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) aby przekazać obrazy treningowe. Utwórz odpowiednie etykiety zależnie od typów obiektów, które chcesz wykrywać.

    ![Okna dialogowe przekazywania obrazów przedstawiające przesyłanie zdjęć dojrzałych i niedojrzałych bananów](../../../../../translated_images/pl/image-upload-object-detector.77c7892c3093cb59.webp)

    Rysując ramki ograniczające wokół obiektów, dopasuj je ciasno do ich krawędzi. Oznaczenie wszystkich obrazów może zająć trochę czasu, ale narzędzie samo wykryje proponowane ramki ograniczające, co przyspieszy pracę.

    ![Oznaczanie koncentratu pomidorowego](../../../../../translated_images/pl/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Jeśli masz więcej niż 15 obrazów każdego obiektu, możesz wytrenować model po oznaczeniu 15 obrazów, a następnie skorzystać z funkcji **Sugerowane etykiety** . Funkcja ta użyje wytrenowanego modelu do wykrycia obiektów na nieoznaczonych obrazach. Możesz potwierdzić wykryte obiekty albo je odrzucić i ponownie narysować ramki ograniczające. Pozwala to zaoszczędzić *dużo* czasu.

1. Postępuj zgodnie z sekcją [Trenowanie detektora w przewodniku Szybki start dotyczącego tworzenia detektora obiektów w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) aby wytrenować detektor obiektów na oznaczonych obrazach.

    Pojawi się możliwość wyboru typu trenowania. Wybierz opcję **Szybkie trenowanie**.

Następnie detektor obiektów rozpocznie trenowanie. Jego ukończenie zajmie kilka minut.

## Testowanie detektora obiektów

Po wytrenowaniu detektora obiektów możesz go przetestować, przekazując nowe obrazy, na których ma wykrywać obiekty.

### Zadanie — przetestuj detektor obiektów

1. Użyj przycisku **Szybki test** aby przekazać obrazy testowe i sprawdzić, czy obiekty zostały wykryte. Użyj utworzonych wcześniej obrazów testowych, a nie obrazów użytych do trenowania.

    ![Wykryto 3 puszki koncentratu pomidorowego z prawdopodobieństwami 38%, 35,5% i 34,6%](../../../../../translated_images/pl/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Wypróbuj wszystkie dostępne obrazy testowe i sprawdź prawdopodobieństwa.

## Ponowne trenowanie detektora obiektów

Podczas testowania detektor obiektów może nie dawać oczekiwanych wyników, podobnie jak klasyfikatory obrazów z poprzedniego projektu. Możesz poprawić działanie detektora, ponownie trenując go na obrazach, które błędnie sklasyfikował.

Za każdym razem, gdy wykonujesz przewidywanie za pomocą opcji szybkiego testu, obraz i wyniki są zapisywane. Możesz użyć tych obrazów do ponownego trenowania modelu.

1. Użyj karty **Przewidywania** aby znaleźć obrazy użyte do testowania

1. Potwierdź prawidłowe wykrycia, usuń błędne i dodaj brakujące obiekty.

1. Ponownie wytrenuj i przetestuj model.

---

## 🚀 Wyzwanie

Co by się stało, gdyby użyć detektora obiektów z podobnie wyglądającymi produktami, takimi jak puszki koncentratu pomidorowego i krojonych pomidorów tej samej marki?

Jeśli masz produkty, które wyglądają podobnie, przetestuj je, dodając ich obrazy do detektora obiektów.

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Powtórka i samodzielna nauka

* Podczas trenowania detektora obiektów można było zobaczyć wartości *precyzji*, *czułości*, oraz *mAP* oceniające utworzony model. Dowiedz się więcej o tych wartościach, korzystając z sekcji [Ocena detektora w przewodniku Szybki start dotyczącego tworzenia detektora obiektów w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Więcej informacji o wykrywaniu obiektów znajdziesz na stronie [Wykrywanie obiektów w Wikipedii](https://wikipedia.org/wiki/Object_detection)

## Zadanie

[Porównanie domen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->