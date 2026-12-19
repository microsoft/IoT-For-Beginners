# Rozpoznawanie mowy za pomocą urządzenia IoT

![Przegląd tej lekcji w formie sketchnotatki](../../../../../translated_images/pl/lesson-21.e34de51354d6606f.webp)

> Sketchnotatka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ten film przedstawia przegląd usługi Azure Speech — tematu omawianego w tej lekcji:

[![Jak rozpocząć korzystanie z zasobu Speech w Cognitive Services z kanału Microsoft Azure w serwisie YouTube](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Wprowadzenie

'Alexa, ustaw timer na 12 minut'

'Alexa, sprawdź stan timera'

'Alexa, ustaw 8-minutowy timer o nazwie gotowanie brokułów na parze'

Inteligentne urządzenia stają się coraz powszechniejsze. Nie tylko jako inteligentne głośniki, takie jak HomePod, Echo i Google Home, lecz także jako elementy naszych telefonów, zegarków, a nawet opraw oświetleniowych i termostatów.

> 💁 W moim domu mam co najmniej 19 urządzeń z asystentami głosowymi — i to tylko te, o których wiem!

Sterowanie głosem zwiększa dostępność, umożliwiając osobom o ograniczonej sprawności ruchowej korzystanie z urządzeń. Dotyczy to zarówno trwałej niepełnosprawności, na przykład wrodzonego braku rąk, jak i czasowych ograniczeń, takich jak złamane ręce, albo sytuacji, gdy mamy zajęte ręce zakupami lub małymi dziećmi. Możliwość sterowania domem głosem zamiast rękami otwiera nowe możliwości. Okrzyknięcie „Hej Siri, zamknij bramę garażową” podczas przewijania niemowlęcia i radzenia sobie z niesfornym maluchem może niewielkim, ale skutecznym sposobem poprawić komfort życia.

Jednym z najpopularniejszych zastosowań asystentów głosowych jest ustawianie timerów, zwłaszcza kuchennych. Możliwość ustawiania wielu timerów samym głosem bardzo pomaga w kuchni — nie trzeba przerywać wyrabiania ciasta, mieszania zupy ani zmywać z rąk farszu do pierożków, żeby skorzystać z tradycyjnego minutnika.

W tej lekcji dowiesz się, jak dodać rozpoznawanie mowy do urządzeń IoT. Poznasz mikrofony jako czujniki, nauczysz się przechwytywać dźwięk z mikrofonu podłączonego do urządzenia IoT oraz używać AI do przekształcania usłyszanych słów w tekst. W dalszej części tego projektu zbudujesz inteligentny minutnik kuchenny, który umożliwia ustawianie timerów głosem w wielu językach.

W tej lekcji omówimy:

* [Mikrofony](#microphones)
* [Przechwytywanie dźwięku z urządzenia IoT](#capture-audio-from-your-iot-device)
* [Mowa na tekst](#speech-to-text)
* [Konwertowanie mowy na tekst](#convert-speech-to-text)

## Mikrofony

Mikrofony to czujniki analogowe, które przekształcają fale dźwiękowe w sygnały elektryczne. Drgania powietrza powodują niewielkie ruchy elementów mikrofonu, co z kolei wywołuje drobne zmiany sygnałów elektrycznych. Zmiany te są następnie wzmacniane, aby wygenerować sygnał wyjściowy.

### Rodzaje mikrofonów

Istnieje wiele rodzajów mikrofonów:

* Dynamiczne — mikrofony dynamiczne mają magnes przymocowany do ruchomej membrany, która porusza się w cewce z drutu, wytwarzając prąd elektryczny. Działa to odwrotnie niż w większości głośników, w których prąd elektryczny wprawia magnes w cewce w ruch, a ten porusza membraną i wytwarza dźwięk. Oznacza to, że głośniki mogą służyć jako mikrofony dynamiczne, a mikrofony dynamiczne jako głośniki. W urządzeniach takich jak interkomy, gdzie użytkownik albo słucha, albo mówi, ale nie robi obu rzeczy jednocześnie, jedno urządzenie może pełnić funkcję zarówno głośnika, jak i mikrofonu.

    Mikrofony dynamiczne nie potrzebują zasilania, aby działać — sygnał elektryczny powstaje wyłącznie w mikrofonie.

    ![Patti Smith śpiewająca do mikrofonu Shure SM58 (dynamicznego kardioidalnego) mikrofonu](../../../../../translated_images/pl/dynamic-mic.8babac890a2d80df.webp)

* Wstęgowe — mikrofony wstęgowe są podobne do dynamicznych, z tą różnicą, że zamiast membrany mają metalową wstęgę. Wstęga porusza się w polu magnetycznym, generując prąd elektryczny. Podobnie jak mikrofony dynamiczne, wstęgowe nie potrzebują zasilania, aby działać.

    ![Edmund Lowe, amerykański aktor, stojący przy mikrofonie radiowym (oznaczonym logo (NBC) Blue Network), trzymający scenariusz, 1942 r.](../../../../../translated_images/pl/ribbon-mic.eacc8e092c7441ca.webp)

* Pojemnościowe — mikrofony pojemnościowe mają cienką metalową membranę i nieruchomą metalową płytkę tylną. Do obu tych elementów doprowadzany jest prąd, a gdy membrana drga, zmienia się ładunek statyczny między płytkami, wytwarzając sygnał. Mikrofony pojemnościowe wymagają zasilania, nazywanego *zasilaniem phantomowym*.

    ![pojemnościowy mikrofon AKG Acoustics C451B z małą membraną](../../../../../translated_images/pl/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — mikrofony w systemach mikroelektromechanicznych, czyli MEMS, to mikrofony umieszczone na chipie. Mają czułą na ciśnienie membranę wytrawioną na krzemowym chipie i działają podobnie jak mikrofon pojemnościowy. Mogą być bardzo małe i zintegrowane z układami elektronicznymi.

    ![Mikrofon MEMS na płytce drukowanej](../../../../../translated_images/pl/mems-microphone.80574019e1f5e4d9.webp)

    Na powyższym obrazie chip oznaczony jako **LEWY** to mikrofon MEMS z maleńką membraną o szerokości poniżej jednego milimetra.

✅ Zrób małe rozeznanie: Jakie mikrofony masz w swoim otoczeniu — w komputerze, telefonie, zestawie słuchawkowym lub innych urządzeniach? Jakiego są typu?

### Dźwięk cyfrowy

Dźwięk jest sygnałem analogowym zawierającym bardzo szczegółowe informacje. Aby przekształcić go na postać cyfrową, trzeba próbkować sygnał wiele tysięcy razy na sekundę.

> 🎓 Próbkowanie polega na przekształcaniu sygnału dźwiękowego w wartość cyfrową, która odzwierciedla sygnał w danym momencie.

![Wykres liniowy przedstawiający sygnał z dyskretnymi punktami w stałych odstępach](../../../../../translated_images/pl/sampling.6f4fadb3f2d9dfe7.webp)

Dźwięk cyfrowy jest próbkowany za pomocą modulacji impulsowo-kodowej, czyli PCM. PCM polega na odczytywaniu napięcia sygnału i wybieraniu najbliższej dyskretnej wartości odpowiadającej temu napięciu, z określonego zakresu.

> 💁 Możesz myśleć o PCM jako o odpowiedniku modulacji szerokości impulsu, czyli PWM, stosowanym w czujnikach (PWM omówiono już w [lekcji 3 projektu wprowadzającego](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM przekształca sygnał analogowy na cyfrowy, a PWM — sygnał cyfrowy na analogowy.

Na przykład większość serwisów streamingowych oferuje dźwięk 16-bitowy lub 24-bitowy. Oznacza to, że przekształcają napięcie w wartość mieszczącą się w liczbie całkowitej 16- lub 24-bitowej. W przypadku dźwięku 16-bitowego wartość mieści się w zakresie od -32 768 do 32 767, a w przypadku 24-bitowego — od −8 388 608 do 8 388 607. Im więcej bitów, tym wierniej próbka oddaje to, co rzeczywiście słyszą nasze uszy.

> 💁 Być może słyszałeś(-aś) o dźwięku 8-bitowym, często nazywanym LoFi. Jest to dźwięk próbkowany z użyciem zaledwie 8 bitów, a więc o wartościach od -128 do 127. Pierwsze komputery ograniczały dźwięk do 8 bitów ze względu na ograniczenia sprzętowe, dlatego często spotyka się go w grach retro.

Próbki są pobierane wiele tysięcy razy na sekundę, z użyciem ściśle określonych częstotliwości próbkowania wyrażanych w kHz (tysięcy odczytów na sekundę). Serwisy streamingowe używają częstotliwości 48 kHz dla większości dźwięku, ale w niektórych plikach „bezstratnych” stosuje się nawet 96 kHz lub 192 kHz. Im wyższa częstotliwość próbkowania, tym wierniej dźwięk oddaje oryginał — do pewnego momentu. Trwa dyskusja, czy ludzie są w stanie usłyszeć różnicę powyżej 48 kHz.

✅ Zrób małe rozeznanie: Jeśli korzystasz z serwisu streamingowego, jakiej częstotliwości próbkowania i głębi bitowej używa? Jeśli słuchasz płyt CD, jaka jest częstotliwość próbkowania i głębia bitowa dźwięku z płyty CD?

Istnieje wiele różnych formatów danych dźwiękowych. Prawdopodobnie znasz pliki mp3 — dane dźwiękowe skompresowane tak, aby zajmowały mniej miejsca bez utraty jakości. Nieskompresowany dźwięk jest często zapisywany jako plik WAV. Plik ten zawiera 44 bajty informacji nagłówka, po których następują surowe dane dźwiękowe. Nagłówek zawiera takie informacje jak częstotliwość próbkowania (na przykład 16000 dla 16 kHz) i głębia bitowa (16 dla 16 bitów), a także liczba kanałów. Po nagłówku plik WAV zawiera surowe dane dźwiękowe.

> 🎓 Liczba kanałów określa, ile różnych strumieni dźwięku składa się na dźwięk. Na przykład dźwięk stereofoniczny z kanałem lewym i prawym ma 2 kanały. W przypadku dźwięku przestrzennego 7.1 w kinie domowym byłoby ich 8.

### Rozmiar danych dźwiękowych

Dane dźwiękowe są stosunkowo duże. Na przykład przechwytywanie nieskompresowanego dźwięku 16-bitowego z częstotliwością 16 kHz (wystarczającą do użycia z modelem mowy na tekst)wymaga 32 KB danych na każdą sekundę dźwięku:

* 16 bitów to 2 bajty na próbkę (1 bajt to 8 bitów).
* 16 kHz to 16 000 próbek na sekundę.
* 16 000 × 2 bajty = 32 000 bajtów na sekundę.

Może się wydawać, że to niewiele danych, ale dla mikrokontrolera z ograniczoną pamięcią może to być duża ilość. Na przykład Wio Terminal ma 192 KB pamięci, w której trzeba przechowywać kod programu i zmienne. Nawet jeśli kod programu byłby bardzo mały, nie dałoby się przechwycić więcej niż 5 sekund dźwięku.

Mikrokontrolery mogą korzystać z dodatkowej pamięci masowej, takiej jak karty SD lub pamięć flash. Budując urządzenie IoT przechwytujące dźwięk, musisz zadbać nie tylko o dodatkową pamięć, lecz także o to, aby kod zapisywał dźwięk z mikrofonu bezpośrednio w tej pamięci, a podczas wysyłania go do chmury przesyłał go z pamięci w ramach żądania internetowego. Dzięki temu unikniesz wyczerpania pamięci podczas próby przechowywania całego bloku danych dźwiękowych naraz.

## Przechwytywanie dźwięku z urządzenia IoT

Do urządzenia IoT można podłączyć mikrofon, aby przechwytywać dźwięk, który następnie będzie można przekształcić w tekst. Można też podłączyć głośniki, aby odtwarzać dźwięk. W późniejszych lekcjach posłużą one do przekazywania informacji zwrotnych w formie dźwiękowej, ale warto skonfigurować je już teraz, aby przetestować mikrofon.

### Zadanie — skonfiguruj mikrofon i głośniki

Skorzystaj z odpowiedniego przewodnika, aby skonfigurować mikrofon i głośniki dla swojego urządzenia IoT:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-microphone.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-microphone.md)

### Zadanie — przechwytywanie dźwięku

Skorzystaj z odpowiedniego przewodnika, aby przechwytywać dźwięk na swoim urządzeniu IoT:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-audio.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-audio.md)

## Mowa na tekst

Konwersja mowy na tekst, czyli rozpoznawanie mowy, polega na wykorzystaniu AI do przekształcania słów z sygnału dźwiękowego w tekst.

### Modele rozpoznawania mowy

Aby przekształcić mowę na tekst, próbki sygnału dźwiękowego są grupowane i przekazywane do modelu uczenia maszynowego opartego na rekurencyjnej sieci neuronowej (RNN). Jest to rodzaj modelu uczenia maszynowego, który może wykorzystywać wcześniejsze dane do podejmowania decyzji o napływających danych. Na przykład sieć RNN może rozpoznać w jednym bloku próbek dźwiękowych dźwięk „Hel”, a po otrzymaniu kolejnego bloku, który uzna za dźwięk „lo”, połączyć go z poprzednim i stwierdzić, że „Hello” jest poprawnym słowem, a następnie wybrać je jako wynik.

Modele uczenia maszynowego zawsze przyjmują dane o takim samym rozmiarze. Klasyfikator obrazów, który utworzyłeś(-aś) na wcześniejszej lekcji, zmienia rozmiar obrazów na ustalony i je przetwarza. Tak samo jest z modelami mowy — muszą one przetwarzać fragmenty dźwięku o stałym rozmiarze. Modele mowy muszą umieć łączyć wyniki wielu predykcji, aby uzyskać odpowiedź i rozróżnić na przykład „Hi” od „Highway” albo „flock” od „floccinaucinihilipilification”.

Modele mowy są na tyle zaawansowane, że rozumieją również kontekst i mogą poprawiać rozpoznane słowa w miarę przetwarzania kolejnych dźwięków. Na przykład jeśli powiesz „I went to the shops to get two bananas and an apple too” („Poszedłem do sklepu po dwa banany i jabłko”), użyjesz trzech słów brzmiących tak samo, ale zapisywanych inaczej — „to”, „two” i „too”. Modele mowy potrafią zrozumieć kontekst i wybrać właściwą pisownię słowa.

> 💁 Niektóre usługi rozpoznawania mowy można dostosować tak, aby lepiej działały w hałaśliwym otoczeniu, na przykład w fabrykach, albo rozpoznawały słowa specjalistyczne, takie jak nazwy substancji chemicznych. Dostosowanie polega na trenowaniu modelu na przykładowych nagraniach i ich transkrypcjach oraz wykorzystuje uczenie transferowe — tak samo jak podczas trenowania klasyfikatora obrazów na podstawie zaledwie kilku obrazów na wcześniejszej lekcji.

### Prywatność

Podczas korzystania z funkcji mowy na tekst w konsumenckim urządzeniu IoT prywatność ma ogromne znaczenie. Urządzenia te stale nasłuchują, więc jako użytkownik nie chcesz, aby wszystko, co mówisz, było wysyłane do chmury i przekształcane w tekst. Nie tylko zużywałoby to dużo przepustowości łącza internetowego, ale miałoby też poważne konsekwencje dla prywatności — zwłaszcza gdy niektórzy producenci inteligentnych urządzeń losowo wybierają nagrania, aby [ludzie mogli sprawdzić, czy odpowiadają tekstowi wygenerowanemu w celu ulepszenia modelu](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Chcesz, aby inteligentne urządzenie wysyłało dźwięk do chmury w celu przetworzenia tylko wtedy, gdy z niego korzystasz, a nie za każdym razem, gdy wykryje dźwięk w domu — może on przecież obejmować prywatne spotkania lub intymne rozmowy. Większość inteligentnych urządzeń działa za pomocą *słowa wybudzającego*, czyli kluczowej frazy, takiej jak „Alexa”, „Hej Siri” lub „OK Google”, która wybudza urządzenie i sprawia, że nasłuchuje ono tego, co mówisz, aż do wykrycia przerwy w wypowiedzi oznaczającej, że skończyłeś(-aś) mówić do urządzenia.

> 🎓 Wykrywanie słowa wybudzającego jest również określane jako *wykrywanie słów kluczowych* lub *rozpoznawanie słów kluczowych*.

Te słowa wybudzające są wykrywane na urządzeniu, a nie w chmurze. Te inteligentne urządzenia mają małe modele AI działające na urządzeniu, które nasłuchują słowa wybudzającego. Po jego wykryciu rozpoczynają strumieniowe przesyłanie dźwięku do chmury w celu rozpoznania. Modele te są bardzo wyspecjalizowane i nasłuchują wyłącznie słowa wybudzającego.

> 💁 Niektóre firmy technologiczne zwiększają prywatność swoich urządzeń, wykonując część konwersji mowy na tekst na samym urządzeniu. Firma Apple ogłosiła, że w ramach aktualizacji systemów iOS i macOS z 2021 roku umożliwi konwersję mowy na tekst na urządzeniu i obsługę wielu żądań bez konieczności korzystania z chmury. Jest to możliwe dzięki wydajnym procesorom w ich urządzeniach, które mogą uruchamiać modele ML.

✅ Jakie są Twoim zdaniem konsekwencje przechowywania dźwięku wysyłanego do chmury dla prywatności i etyki? Czy taki dźwięk powinien być przechowywany, a jeśli tak, to w jaki sposób? Czy Twoim zdaniem wykorzystywanie nagrań przez organy ścigania to dobry kompromis w zamian za utratę prywatności?

Wykrywanie słowa wybudzającego zwykle wykorzystuje technikę znaną jako TinyML, która polega na konwertowaniu modeli ML tak, aby mogły działać na mikrokontrolerach. Modele te są niewielkie i zużywają bardzo mało energii.

Aby uniknąć złożoności związanej z trenowaniem i używaniem modelu wykrywania słowa wybudzającego, inteligentny minutnik budowany w tej lekcji będzie używał przycisku do włączania rozpoznawania mowy.

> 💁 Jeśli chcesz spróbować utworzyć model wykrywania słowa wybudzającego działający na Wio Terminal lub Raspberry Pi, zapoznaj się z tym [samouczkiem Edge Impulse dotyczącym reagowania na głos](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Jeśli chcesz zrobić to na komputerze, możesz skorzystać z [przewodnika Szybki start dotyczącego niestandardowych słów kluczowych w dokumentacji Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Konwertowanie mowy na tekst

![Logo usług mowy](../../../../../translated_images/pl/azure-speech-logo.a1f08c4befb0159f.webp)

Podobnie jak w przypadku klasyfikacji obrazów w jednym z wcześniejszych projektów, istnieją gotowe usługi AI, które mogą przyjąć plik audio zawierający mowę i przekonwertować ją na tekst. Jedną z takich usług jest Speech Service, część Cognitive Services — gotowych usług AI, z których możesz korzystać w swoich aplikacjach.

### Zadanie — skonfiguruj zasób AI do rozpoznawania mowy

1. Utwórz grupę zasobów dla tego projektu o nazwie `smart-timer`

1. Użyj następującego polecenia, aby utworzyć bezpłatny zasób usługi rozpoznawania mowy:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zastąp `<location>` lokalizacją użytą podczas tworzenia grupy zasobów.

1. Aby uzyskać dostęp do zasobu usługi rozpoznawania mowy z poziomu kodu, potrzebny będzie klucz API. Uruchom następujące polecenie, aby go uzyskać:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Zapisz jeden z kluczy.

### Zadanie — konwertowanie mowy na tekst

Wykonaj odpowiedni przewodnik dotyczący konwertowania mowy na tekst na urządzeniu IoT:

* [Arduino — Wio Terminal](wio-terminal-speech-to-text.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-speech-to-text.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-speech-to-text.md)

---

## 🚀 Wyzwanie

Rozpoznawanie mowy istnieje od dawna i stale się rozwija. Zbadaj obecne możliwości i porównaj, jak zmieniały się na przestrzeni czasu, w tym jak dokładne są transkrypcje maszynowe w porównaniu z ludzkimi.

Jak Twoim zdaniem będzie wyglądać przyszłość rozpoznawania mowy?

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Powtórka i samodzielna nauka

* Przeczytaj o różnych typach mikrofonów i ich działaniu w artykule na stronie [Jaka jest różnica między mikrofonami dynamicznymi a pojemnościowymi w serwisie Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Przeczytaj więcej o usłudze rozpoznawania mowy Cognitive Services w [dokumentacji usługi rozpoznawania mowy w Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Przeczytaj o wykrywaniu słów kluczowych w [dokumentacji rozpoznawania słów kluczowych w Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Zadanie

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->