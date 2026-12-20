# Ustawianie minutnika i przekazywanie informacji zwrotnej za pomocą mowy

![Przegląd tej lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-23.f38483e1d4df4828.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większym rozmiarze.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Wprowadzenie

Inteligentni asystenci nie są urządzeniami służącymi do komunikacji jednokierunkowej. Mówisz do nich, a one odpowiadają:

„Alexa, ustaw minutnik na 3 minuty”

„Dobrze, minutnik jest ustawiony na 3 minuty”

W dwóch poprzednich lekcjach dowiedziałeś się, jak zamienić mowę na tekst, a następnie wyodrębnić z tego tekstu polecenie ustawienia minutnika. W tej lekcji dowiesz się, jak ustawić minutnik na urządzeniu IoT, odpowiedzieć użytkownikowi głosowo, potwierdzając ustawienie minutnika, oraz powiadomić go, gdy czas minie.

W tej lekcji omówimy:

* [Syntezę mowy](#text-to-speech)
* [Ustawianie minutnika](#set-the-timer)
* [Zamianę tekstu na mowę](#convert-text-to-speech)

## Synteza mowy

Synteza mowy, jak sama nazwa wskazuje, polega na przekształcaniu tekstu w dźwięk zawierający wypowiadane słowa. Podstawowa zasada polega na rozłożeniu słów tekstu na składające się na nie dźwięki (znane jako fonemy), a następnie połączeniu nagrań tych dźwięków — wcześniej zarejestrowanych lub wygenerowanych przez modele AI.

![Trzy etapy typowego systemu syntezy mowy](../../../../../translated_images/pl/tts-overview.193843cf3f5ee09f.webp)

Systemy syntezy mowy zazwyczaj składają się z 3 etapów:

* Analiza tekstu
* Analiza językowa
* Generowanie przebiegu falowego

### Analiza tekstu

Analiza tekstu polega na przetworzeniu otrzymanego tekstu na słowa, które można wykorzystać do wygenerowania mowy. Na przykład w przypadku tekstu „Hello world” analiza tekstu nie jest potrzebna — te dwa słowa można zamienić na mowę. Jeśli jednak tekst zawiera „1234”, może być konieczne przekształcenie tej liczby na słowa „One thousand, two hundred thirty four” albo „One, two, three, four”, zależnie od kontekstu. W zdaniu „I have 1234 apples” liczba zostałaby zapisana jako „One thousand, two hundred thirty four”, natomiast w zdaniu „The child counted 1234” jako „One, two, three, four”.

Tworzone słowa zależą nie tylko od języka, ale też od jego odmiany regionalnej. Na przykład w amerykańskiej odmianie angielskiego liczbę 120 zapisuje się jako „One hundred twenty”, a w brytyjskiej jako „One hundred and twenty”, z użyciem słowa „and” po setkach.

✅ Inne przykłady wymagające analizy tekstu to „in” jako skrót od cala oraz „st” jako skrót od świętego lub ulicy. Czy potrafisz podać inne przykłady słów w swoim języku, których znaczenie bez kontekstu jest niejednoznaczne?

Po ustaleniu słów są one przekazywane do analizy językowej.

### Analiza językowa

Analiza językowa rozkłada słowa na fonemy. Fonemy zależą nie tylko od użytych liter, lecz także od pozostałych liter w wyrazie. Na przykład w angielskim dźwięk „a” w słowach „car” i „care” jest inny. W języku angielskim 26 liter alfabetu odpowiada 44 różnym fonemom, z których niektóre są reprezentowane przez różne litery, na przykład ten sam fonem występuje na początku słów „circle” i „serpent”.

✅ Zbierz informacje: Jakie fonemy występują w Twoim języku?

Po przekształceniu słów na fonemy trzeba dodać informacje potrzebne do określenia intonacji, czyli dostosowania tonu lub długości dźwięku do kontekstu. Na przykład w języku angielskim podniesienie wysokości głosu może zmienić zdanie w pytanie. Wyższy ton ostatniego słowa sugeruje, że jest to pytanie.

Na przykład zdanie „You have an apple” to stwierdzenie, że masz jabłko. Jeśli pod koniec zdania, przy słowie „apple”, ton głosu się podniesie, zdanie zmieni się w pytanie „You have an apple?”, czyli pytanie, czy masz jabłko. Analiza językowa musi uwzględnić znak zapytania na końcu, aby zdecydować o podniesieniu tonu.

Po wygenerowaniu fonemów można przekazać je do etapu generowania przebiegu falowego, który tworzy wyjściowy sygnał audio.

### Generowanie przebiegu falowego

Pierwsze elektroniczne systemy syntezy mowy wykorzystywały pojedyncze nagrania audio dla każdego fonemu, co prowadziło do powstawania bardzo monotonnych, brzmiących robotycznie głosów. Analiza językowa generowała fonemy, które następnie pobierano z bazy dźwięków i łączono, tworząc nagranie.

✅ Zbierz informacje: Znajdź nagrania dźwiękowe pochodzące z wczesnych systemów syntezy mowy. Porównaj je z nowoczesną syntezą mowy, taką jak ta stosowana w inteligentnych asystentach.

W nowocześniejszych metodach generowania przebiegu falowego wykorzystuje się modele uczenia maszynowego oparte na głębokim uczeniu (czyli bardzo duże sieci neuronowe działające podobnie do neuronów w mózgu) aby tworzyć bardziej naturalnie brzmiące głosy, których nie da się odróżnić od ludzkich.

> 💁 Niektóre z tych modeli uczenia maszynowego można ponownie trenować za pomocą uczenia transferowego, aby brzmiały jak prawdziwi ludzie. Oznacza to, że używanie głosu jako zabezpieczenia — co coraz częściej próbują robić banki — nie jest już dobrym pomysłem, ponieważ każdy, kto dysponuje kilkuminutowym nagraniem Twojego głosu, może się pod Ciebie podszyć.

Te duże modele uczenia maszynowego są trenowane tak, aby łączyć wszystkie trzy etapy w kompleksowe syntezatory mowy.

## Ustawianie minutnika

Aby ustawić minutnik, urządzenie IoT musi wywołać punkt końcowy REST utworzony przy użyciu kodu bezserwerowego, a następnie użyć zwróconej liczby sekund do ustawienia minutnika.

### Zadanie — wywołanie funkcji bezserwerowej w celu pobrania czasu minutnika

Postępuj zgodnie z odpowiednim przewodnikiem, aby wywołać punkt końcowy REST z urządzenia IoT i ustawić minutnik na wymagany czas:

* [Arduino — Wio Terminal](wio-terminal-set-timer.md)
* [Komputer jednopłytkowy — Raspberry Pi/Wirtualne urządzenie IoT](single-board-computer-set-timer.md)

## Zamiana tekstu na mowę

Ta sama usługa mowy, której użyto do zamiany mowy na tekst, może służyć do przekształcania tekstu z powrotem w mowę, którą można odtworzyć przez głośnik urządzenia IoT. Tekst do przekształcenia wysyła się do usługi mowy razem z wymaganym typem dźwięku (na przykład częstotliwością próbkowania), a w odpowiedzi otrzymuje się dane binarne zawierające dźwięk.

Wysyłając to żądanie, używasz *języka znaczników syntezy mowy* (SSML), czyli języka znaczników opartego na XML, przeznaczonego do zastosowań związanych z syntezą mowy. Określa on nie tylko tekst do przekształcenia, ale też jego język i używany głos. Można w nim również określić szybkość, głośność i wysokość tonu niektórych lub wszystkich słów w tekście.

Na przykład ten kod SSML definiuje żądanie przekształcenia tekstu „Your 3 minute 5 second time has been set” na mowę przy użyciu głosu w brytyjskiej odmianie angielskiego o nazwie `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Większość systemów syntezy mowy oferuje wiele głosów dla różnych języków, z odpowiednimi akcentami, na przykład głos z angielskim akcentem brytyjskim oraz głos z akcentem nowozelandzkim.

### Zadanie — zamiana tekstu na mowę

Wykonaj instrukcje z odpowiedniego przewodnika, aby użyć urządzenia IoT do zamiany tekstu na mowę:

* [Arduino — Wio Terminal](wio-terminal-text-to-speech.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-text-to-speech.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-text-to-speech.md)

---

## 🚀 Wyzwanie

SSML umożliwia modyfikowanie sposobu wypowiadania słów, na przykład podkreślanie wybranych słów, dodawanie pauz lub zmianę wysokości tonu. Wypróbuj niektóre z tych możliwości: wysyłaj z urządzenia IoT różne fragmenty SSML i porównuj wyniki. Więcej o SSML, w tym o zmianie sposobu wypowiadania słów, przeczytasz w [specyfikacji języka znaczników syntezy mowy (SSML) w wersji 1.1, opracowanej przez konsorcjum World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Powtórka i materiały do samodzielnej nauki

* Więcej o syntezie mowy przeczytasz na [stronie Wikipedii poświęconej syntezie mowy](https://wikipedia.org/wiki/Speech_synthesis)
* Więcej o tym, jak przestępcy wykorzystują syntezę mowy do kradzieży, przeczytasz w artykule [„Fałszywe głosy pomagają cyberprzestępcom kraść pieniądze” w BBC News](https://www.bbc.com/news/technology-48908736)
* Więcej o zagrożeniach, jakie syntetyczne wersje głosów stwarzają dla aktorów głosowych, dowiesz się z artykułu [„Ten pozew na TikToku pokazuje, jak sztuczna inteligencja szkodzi aktorom głosowym” w serwisie Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Zadanie

[Anulowanie minutnika](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->