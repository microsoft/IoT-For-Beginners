# Wytrenuj detektor jakości owoców

![Schematyczny przegląd tej lekcji](../../../../../translated_images/pl/lesson-15.843d21afdc6fb2bb.webp)

> Schemat autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

Ten film przedstawia usługę Azure Custom Vision, która będzie omawiana w tej lekcji.

[![Custom Vision – uczenie maszynowe jeszcze nigdy nie było tak proste | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Wprowadzenie

Niedawny rozwój sztucznej inteligencji (AI) i uczenia maszynowego (ML) oferuje współczesnym programistom szeroki wachlarz możliwości. Modele ML można trenować tak, aby rozpoznawały różne obiekty na obrazach, w tym niedojrzałe owoce. Można je wykorzystać w urządzeniach IoT do sortowania plonów podczas zbiorów albo w trakcie przetwarzania w fabrykach lub magazynach.

W tej lekcji poznasz klasyfikację obrazów, czyli wykorzystanie modeli ML do rozróżniania obrazów przedstawiających różne obiekty. Dowiesz się, jak wytrenować klasyfikator obrazów, aby odróżniał dobre owoce od złych — niedojrzałych, przejrzałych, obitych lub zgniłych.

W tej lekcji omówimy:

* [Wykorzystanie AI i ML do sortowania żywności](#using-ai-and-ml-to-sort-food)
* [Klasyfikacja obrazów za pomocą uczenia maszynowego](#image-classification-via-machine-learning)
* [Trenowanie klasyfikatora obrazów](#train-an-image-classifier)
* [Testowanie klasyfikatora obrazów](#test-your-image-classifier)
* [Ponowne trenowanie klasyfikatora obrazów](#retrain-your-image-classifier)

## Wykorzystanie AI i ML do sortowania żywności

Wyżywienie całej populacji świata jest trudne, zwłaszcza przy cenach, które sprawiają, że żywność jest dostępna dla wszystkich. Jednym z największych kosztów jest praca, dlatego rolnicy coraz częściej sięgają po automatyzację i narzędzia takie jak IoT, aby ograniczyć jej koszty. Ręczne zbiory wymagają dużego nakładu pracy (i często są wyczerpujące), dlatego zastępują je maszyny, zwłaszcza w bogatszych krajach. Korzystanie z maszyn do zbiorów pozwala oszczędzać, ale ma też wadę — trudniej sortować żywność już podczas zbiorów.

Nie wszystkie plony dojrzewają równomiernie. Na przykład na krzewie pomidorów mogą wciąż znajdować się zielone owoce, mimo że większość nadaje się już do zbioru. Choć wczesne zrywanie tych owoców to marnotrawstwo, rolnikowi łatwiej i taniej jest zebrać wszystko maszynowo, a niedojrzałe plony wyrzucić później.

✅ Przyjrzyj się różnym owocom lub warzywom — rosnącym w pobliskich gospodarstwach albo w Twoim ogrodzie, bądź tym w sklepach. Czy wszystkie są tak samo dojrzałe, czy widzisz różnice?

Wraz z upowszechnieniem zautomatyzowanych zbiorów sortowanie plonów przeniosło się z pola do fabryki. Żywność przesuwała się na długich taśmociągach, a zespoły pracowników przeglądały plony i usuwały wszystko, co nie spełniało wymagań jakościowych. Dzięki maszynom zbiory były tańsze, ale ręczne sortowanie żywności nadal generowało koszty.

![Wykryty czerwony pomidor przesuwa się dalej bez przeszkód. Wykryty zielony pomidor zostaje dźwignią strącony do pojemnika na odpady](../../../../../translated_images/pl/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Kolejnym etapem było wykorzystanie maszyn do sortowania, wbudowanych w kombajn lub używanych w zakładach przetwórczych. Pierwsza generacja tych urządzeń wykorzystywała czujniki optyczne do wykrywania kolorów i sterowała siłownikami, które za pomocą dźwigni lub podmuchów powietrza zrzucały zielone pomidory do pojemnika na odpady, a czerwonym pozwalały jechać dalej systemem taśmociągów.

Na tym filmie, gdy pomidory spadają z jednej taśmy na drugą, zielone owoce są wykrywane i strącane do pojemnika za pomocą dźwigni.

✅ Jakie warunki musiałyby panować w fabryce lub na polu, aby te czujniki optyczne działały prawidłowo?

Najnowsze wersje tych maszyn sortujących wykorzystują AI i ML. Korzystają z modeli wytrenowanych do odróżniania dobrych plonów od złych nie tylko na podstawie oczywistych różnic w kolorze, takich jak zielone i czerwone pomidory, ale także subtelniejszych różnic w wyglądzie, które mogą wskazywać na chorobę lub obicia.

## Klasyfikacja obrazów za pomocą uczenia maszynowego

W tradycyjnym programowaniu pobierasz dane, stosujesz do nich algorytm i otrzymujesz wynik. Na przykład w poprzednim projekcie użyto współrzędnych GPS i geofence, zastosowano algorytm udostępniony przez Azure Maps i otrzymano informację, czy punkt znajduje się wewnątrz geofence, czy poza nim. Podajesz więcej danych i otrzymujesz więcej wyników.

![W tradycyjnym programowaniu dane wejściowe i algorytm dają wynik. Uczenie maszynowe wykorzystuje dane wejściowe i wyjściowe do trenowania modelu, który może przyjmować nowe dane wejściowe, aby generować nowe wyniki](../../../../../translated_images/pl/traditional-vs-ml.5c20c169621fa539.webp)

Uczenie maszynowe odwraca ten proces — zaczynasz od danych i znanych wyników, a algorytm uczenia maszynowego uczy się na podstawie danych. Następnie możesz użyć wytrenowanego algorytmu, zwanego *modelem uczenia maszynowego* lub *modelem*, i wprowadzić nowe dane, aby uzyskać nowe wyniki.

> 🎓 Proces, w którym algorytm uczenia maszynowego uczy się na podstawie danych, nazywa się *trenowaniem*. Dane wejściowe i znane wyniki nazywamy *danymi treningowymi*.

Na przykład możesz podać modelowi miliony zdjęć niedojrzałych bananów jako dane treningowe, ustawiając wynik treningu na `unripe`, a także miliony zdjęć dojrzałych bananów jako dane treningowe z wynikiem ustawionym na `ripe`. Algorytm ML utworzy wtedy model na podstawie tych danych. Następnie możesz podać temu modelowi nowe zdjęcie banana, a on przewidzi, czy przedstawia ono dojrzałego, czy niedojrzałego banana.

> 🎓 Wyniki modeli ML nazywamy *przewidywaniami*

![Dwa banany: jeden dojrzały, z przewidywanym prawdopodobieństwem dojrzałości 99,7% i niedojrzałości 0,3%, oraz jeden niedojrzały, z przewidywanym prawdopodobieństwem dojrzałości 1,4% i niedojrzałości 98,6%](../../../../../translated_images/pl/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modele ML nie udzielają odpowiedzi binarnej, lecz podają prawdopodobieństwa. Na przykład model może otrzymać zdjęcie banana i przewidzieć, że jest on `ripe` dojrzały z prawdopodobieństwem 99,7%, a `unripe` niedojrzały z prawdopodobieństwem 0,3%. Kod wybierze wtedy najbardziej prawdopodobną klasę i uzna, że banan jest dojrzały.

Model ML używany do wykrywania takich obrazów nazywa się *klasyfikatorem obrazów* — otrzymuje on oznaczone obrazy, a następnie klasyfikuje nowe obrazy na podstawie tych oznaczeń.

> 💁 To duże uproszczenie. Istnieje wiele innych sposobów trenowania modeli, które nie zawsze wymagają oznaczonych wyników, na przykład uczenie nienadzorowane. Jeśli chcesz dowiedzieć się więcej o ML, zapoznaj się z kursem [ML dla początkujących — 24-lekcyjnym programem nauki uczenia maszynowego](https://aka.ms/ML-beginners).

## Trenowanie klasyfikatora obrazów

Aby skutecznie wytrenować klasyfikator obrazów, potrzebujesz milionów obrazów. Okazuje się jednak, że po wytrenowaniu klasyfikatora na milionach lub miliardach różnorodnych obrazów możesz użyć go ponownie i wytrenować na nowo za pomocą niewielkiego zestawu obrazów, uzyskując świetne wyniki. Ten proces nazywa się *transferem uczenia*.

> 🎓 Transfer uczenia polega na przeniesieniu wiedzy z istniejącego modelu ML do nowego modelu, trenowanego na podstawie nowych danych.

Po wytrenowaniu klasyfikatora obrazów na wielu różnych obrazach jego wewnętrzne mechanizmy doskonale rozpoznają kształty, kolory i wzory. Transfer uczenia pozwala wykorzystać to, czego model nauczył się już o rozpoznawaniu elementów obrazu, do rozpoznawania nowych obrazów.

![Gdy potrafisz rozpoznawać kształty, można je łączyć w różne konfiguracje, tworząc łódź lub kota](../../../../../translated_images/pl/shapes-to-images.1a309f0ea88dd66f.webp)

Możesz wyobrazić to sobie jako książeczki dla dzieci z kształtami: gdy potrafisz rozpoznać półkole, prostokąt i trójkąt, możesz rozpoznać żaglówkę lub kota, zależnie od ułożenia tych kształtów. Klasyfikator obrazów rozpoznaje kształty, a transfer uczenia uczy go, jakie połączenie tworzy łódź, kota lub dojrzałego banana.

Istnieje wiele narzędzi, które mogą Ci w tym pomóc, w tym usługi w chmurze umożliwiające trenowanie modelu, a następnie korzystanie z niego za pośrednictwem internetowych interfejsów API.

> 💁 Trenowanie tych modeli wymaga dużej mocy obliczeniowej, zwykle zapewnianej przez procesory graficzne (GPU). Ten sam specjalistyczny sprzęt, dzięki któremu gry na konsoli Xbox wyglądają tak niesamowicie, można też wykorzystać do trenowania modeli uczenia maszynowego. Korzystając z chmury, możesz wynająć na potrzebny czas wydajne komputery z procesorami GPU i uzyskać potrzebną moc obliczeniową.

## Custom Vision

Custom Vision to działające w chmurze narzędzie do trenowania klasyfikatorów obrazów. Pozwala trenować klasyfikator przy użyciu niewielkiej liczby obrazów. Możesz przesyłać obrazy za pośrednictwem portalu internetowego, internetowego interfejsu API lub zestawu SDK, przypisując każdemu obrazowi *etykietę* określającą jego klasę. Następnie trenujesz model i testujesz jego działanie. Gdy uznasz, że model działa dobrze, możesz opublikować jego wersje, do których będzie można uzyskać dostęp za pośrednictwem internetowego interfejsu API lub zestawu SDK.

![Logo Azure Custom Vision](../../../../../translated_images/pl/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Model Custom Vision można wytrenować, używając zaledwie 5 obrazów dla każdej klasy, ale im więcej, tym lepiej. Lepsze wyniki można uzyskać, używając co najmniej 30 obrazów.

Custom Vision należy do zestawu narzędzi AI firmy Microsoft o nazwie Cognitive Services. To narzędzia AI, z których można korzystać bez trenowania lub po krótkim treningu. Obejmują rozpoznawanie i tłumaczenie mowy, rozumienie języka oraz analizę obrazów. Są dostępne jako usługi platformy Azure w ramach bezpłatnej warstwy.

> 💁 Bezpłatna warstwa w zupełności wystarczy, aby utworzyć i wytrenować model, a następnie używać go podczas prac programistycznych. Ograniczenia bezpłatnej warstwy opisano na stronie [Limity i przydziały Custom Vision w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Zadanie — utwórz zasób Cognitive Services

Aby korzystać z Custom Vision, musisz najpierw utworzyć w Azure za pomocą interfejsu wiersza polecenia Azure dwa zasoby Cognitive Services: jeden do trenowania w Custom Vision i drugi do przewidywania w Custom Vision.

1. Utwórz grupę zasobów dla tego projektu o nazwie `fruit-quality-detector`

1. Użyj następującego polecenia, aby utworzyć bezpłatny zasób do trenowania w Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zastąp `<location>` lokalizacją używaną podczas tworzenia grupy zasobów.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Użyj `S0` sku, jeśli masz już bezpłatne konto korzystające z dowolnej usługi Cognitive Services.

1. Użyj następującego polecenia, aby utworzyć bezpłatny zasób do przewidywania w Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zastąp `<location>` lokalizacją używaną podczas tworzenia grupy zasobów.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Zadanie — utwórz projekt klasyfikatora obrazów

1. Otwórz portal Custom Vision pod adresem [CustomVision.ai](https://customvision.ai)i zaloguj się za pomocą konta Microsoft używanego na koncie Azure.

1. Wykonaj instrukcje z sekcji [Tworzenie nowego projektu w przewodniku Szybki start: tworzenie klasyfikatora w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) aby utworzyć nowy projekt Custom Vision. Interfejs użytkownika może ulec zmianie, a dokumentacja jest zawsze najbardziej aktualnym źródłem informacji.

    Nazwij projekt `fruit-quality-detector`.

    Podczas tworzenia projektu pamiętaj, aby użyć `fruit-quality-detector-training` utworzonego wcześniej zasobu. Wybierz typ projektu *Klasyfikacja* typ klasyfikacji *Wieloklasowa* oraz domenę *Żywność* .

    ![Ustawienia projektu Custom Vision o nazwie fruit-quality-detector, bez opisu, z zasobem fruit-quality-detector-training, typem projektu ustawionym na klasyfikację, typem klasyfikacji ustawionym na wieloklasowy i domeną ustawioną na żywność](../../../../../translated_images/pl/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Poświęć chwilę na zapoznanie się z interfejsem Custom Vision dla klasyfikatora obrazów.

### Zadanie — wytrenuj klasyfikator obrazów

Aby wytrenować klasyfikator obrazów, potrzebujesz wielu zdjęć owoców dobrej i złej jakości, które oznaczysz jako dobre lub złe, na przykład dojrzałego i przejrzałego banana.

> 💁 Te klasyfikatory mogą klasyfikować obrazy przedstawiające dowolne obiekty, więc jeśli nie masz pod ręką owoców różnej jakości, możesz użyć dwóch różnych rodzajów owoców albo zdjęć kotów i psów!

Najlepiej, aby na każdym zdjęciu był tylko owoc, a tło było jednakowe albo bardzo zróżnicowane. Upewnij się, że w tle nie ma niczego, co wskazuje na to, czy owoc jest dojrzały, czy niedojrzały.

> 💁 Ważne, aby tło ani konkretne przedmioty niezwiązane z klasyfikowanym obiektem nie były charakterystyczne dla danej etykiety. W przeciwnym razie klasyfikator może klasyfikować obrazy na podstawie tła. Pewien klasyfikator raka skóry wytrenowano na zdjęciach znamion — zarówno zwykłych, jak i nowotworowych — przy czym na wszystkich zdjęciach nowotworowych znajdowały się linijki służące do pomiaru. Okazało się, że klasyfikator z niemal 100-procentową dokładnością rozpoznawał linijki na zdjęciach, a nie znamiona nowotworowe.

Klasyfikatory obrazów działają w bardzo niskiej rozdzielczości. Na przykład usługa Custom Vision może przyjmować obrazy treningowe i obrazy do predykcji o rozdzielczości do 10240x10240, ale trenuje model i uruchamia go na obrazach o rozdzielczości 227x227. Większe obrazy są zmniejszane do tego rozmiaru, dlatego upewnij się, że klasyfikowany obiekt zajmuje dużą część obrazu. W przeciwnym razie może być zbyt mały na obrazie używanym przez klasyfikator.

1. Zbierz zdjęcia do klasyfikatora. Do jego wytrenowania potrzebujesz co najmniej 5 zdjęć dla każdej etykiety, ale im więcej, tym lepiej. Przyda się też kilka dodatkowych zdjęć do przetestowania klasyfikatora. Wszystkie zdjęcia powinny przedstawiać ten sam obiekt, ale być różne. Na przykład:

    * Zrób co najmniej 7 zdjęć dwóch dojrzałych bananów, fotografując każdy z nich pod kilkoma różnymi kątami (5 do treningu, 2 do testów), ale najlepiej więcej.

        ![Zdjęcia dwóch różnych bananów](../../../../../translated_images/pl/banana-training-images.530eb203346d73bc.webp)

    * Powtórz te same czynności z dwoma niedojrzałymi bananami

    Powinieneś mieć co najmniej 10 obrazów treningowych: przynajmniej 5 dojrzałych i 5 niedojrzałych, a także 4 obrazy testowe: 2 dojrzałe i 2 niedojrzałe. Obrazy powinny być w formacie PNG lub JPEG i mieć mniej niż 6 MB. Jeśli na przykład utworzysz je za pomocą iPhone’a, mogą to być obrazy HEIC o wysokiej rozdzielczości, które trzeba będzie przekonwertować i być może zmniejszyć. Im więcej obrazów, tym lepiej; liczba dojrzałych i niedojrzałych powinna być zbliżona.

    Jeśli nie masz zarówno dojrzałych, jak i niedojrzałych owoców, możesz użyć różnych owoców albo dowolnych dwóch dostępnych przedmiotów. Przykładowe obrazy znajdziesz też w folderze [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) z dojrzałymi i niedojrzałymi bananami, których możesz użyć.

1. Postępuj zgodnie z instrukcjami w sekcji [przesyłanie i oznaczanie obrazów w przewodniku Szybki start dotyczącego tworzenia klasyfikatora w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) aby przesłać obrazy treningowe. Oznacz dojrzałe owoce jako `ripe`, a niedojrzałe jako `unripe`.

    ![Okna dialogowe przesyłania przedstawiające przesyłanie zdjęć dojrzałych i niedojrzałych bananów](../../../../../translated_images/pl/image-upload-bananas.0751639f3815e0ec.webp)

1. Postępuj zgodnie z instrukcjami w sekcji [trenowanie klasyfikatora w przewodniku Szybki start dotyczącego tworzenia klasyfikatora w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) aby wytrenować klasyfikator obrazów na przesłanych obrazach.

    Pojawi się możliwość wyboru typu treningu. Wybierz **Szybki trening**.

Następnie rozpocznie się trenowanie klasyfikatora. Jego ukończenie zajmie kilka minut.

> 🍌 Jeśli zdecydujesz się zjeść owoce podczas trenowania klasyfikatora, upewnij się najpierw, że masz wystarczająco dużo obrazów do testów!

## Testowanie klasyfikatora obrazów

Po wytrenowaniu klasyfikatora możesz go przetestować, podając mu nowy obraz do sklasyfikowania.

### Zadanie — przetestuj klasyfikator obrazów

1. Postępuj zgodnie z instrukcjami w sekcji [testowanie modelu w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) aby przetestować klasyfikator obrazów. Użyj utworzonych wcześniej obrazów testowych, a nie obrazów użytych do treningu.

    ![Niedojrzały banan, sklasyfikowany jako niedojrzały z prawdopodobieństwem 98,9% i jako dojrzały z prawdopodobieństwem 1,1%](../../../../../translated_images/pl/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Wypróbuj wszystkie dostępne obrazy testowe i sprawdź prawdopodobieństwa.

## Ponowne trenowanie klasyfikatora obrazów

Podczas testowania klasyfikator może nie zwracać oczekiwanych wyników. Klasyfikatory obrazów wykorzystują uczenie maszynowe do przewidywania, co znajduje się na obrazie. Opierają się przy tym na prawdopodobieństwie, że określone cechy obrazu wskazują na jego zgodność z daną etykietą. Klasyfikator nie rozumie, co znajduje się na obrazie — nie wie, czym jest banan ani co sprawia, że banan jest bananem, a nie łodzią. Możesz ulepszyć klasyfikator, ponownie go trenując na obrazach, które błędnie sklasyfikował.

Za każdym razem, gdy tworzysz predykcję za pomocą opcji szybkiego testu, obraz i wyniki są zapisywane. Możesz użyć tych obrazów do ponownego wytrenowania modelu.

### Zadanie — ponownie wytrenuj klasyfikator obrazów

1. Postępuj zgodnie z instrukcjami w sekcji [używanie przewidywanego obrazu do trenowania w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) aby ponownie wytrenować model, przypisując każdemu obrazowi prawidłową etykietę.

1. Po ponownym wytrenowaniu modelu przetestuj go na nowych obrazach.

---

## 🚀 Wyzwanie

Jak myślisz, co by się stało, gdybyś użył zdjęcia truskawki z modelem wytrenowanym na bananach, zdjęcia dmuchanego banana, osoby w kostiumie banana, a nawet żółtej postaci z kreskówki, takiej jak ktoś z Simpsonów?

Wypróbuj i sprawdź wyniki predykcji. Obrazy do testów możesz znaleźć za pomocą [wyszukiwarki obrazów Bing](https://www.bing.com/images/trending).

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Powtórka i samodzielna nauka

* Podczas trenowania klasyfikatora mogłeś zobaczyć wartości *precyzji*, *czułości*, oraz *AP* oceniające utworzony model. Dowiedz się więcej o tych wartościach w sekcji [ocena klasyfikatora w przewodniku Szybki start dotyczącym tworzenia klasyfikatora w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Dowiedz się, jak ulepszyć klasyfikator, w sekcji [ulepszanie modelu Custom Vision w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Wytrenuj klasyfikator dla wielu owoców i warzyw](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->