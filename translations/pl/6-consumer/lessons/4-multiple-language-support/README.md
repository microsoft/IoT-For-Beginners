# Obsługa wielu języków

![Graficzne podsumowanie tej lekcji](../../../../../translated_images/pl/lesson-24.4246968ed058510a.webp)

> Sketchnote autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby zobaczyć go w większej wersji.

Ten film przedstawia usługi mowy Azure, omawiając zamianę mowy na tekst i tekstu na mowę z poprzednich lekcji, a także tłumaczenie mowy — temat tej lekcji:

[![Rozpoznawanie mowy za pomocą kilku linijek kodu w Pythonie podczas Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Wprowadzenie

W ciągu ostatnich 3 lekcji poznano zamianę mowy na tekst, rozumienie języka oraz zamianę tekstu na mowę — wszystko z wykorzystaniem AI. Innym obszarem komunikacji międzyludzkiej, w którym może pomóc AI, jest tłumaczenie języków, czyli przekład z jednego języka na inny, na przykład z angielskiego na francuski.

W tej lekcji dowiesz się, jak używać AI do tłumaczenia tekstu, dzięki czemu inteligentny minutnik będzie mógł komunikować się z użytkownikami w wielu językach.

W tej lekcji omówimy:

* [Tłumaczenie tekstu](#translate-text)
* [Usługi tłumaczeniowe](#translation-services)
* [Tworzenie zasobu Translator](#create-a-translator-resource)
* [Obsługa wielu języków w aplikacjach za pomocą tłumaczeń](#support-multiple-languages-in-applications-with-translations)
* [Tłumaczenie tekstu za pomocą usługi AI](#translate-text-using-an-ai-service)

> 🗑 To ostatnia lekcja w tym projekcie, więc po jej ukończeniu i wykonaniu zadania pamiętaj o usunięciu usług w chmurze. Będą potrzebne do wykonania zadania, dlatego najpierw je ukończ.
>
> W razie potrzeby skorzystaj z [przewodnika dotyczącego czyszczenia projektu](../../../clean-up.md) , aby dowiedzieć się, jak to zrobić.

## Tłumaczenie tekstu

Tłumaczenie tekstu jest problemem informatycznym badanym od ponad 70 lat. Dopiero teraz, dzięki postępom w dziedzinie AI i mocy obliczeniowej, jesteśmy blisko rozwiązania go na poziomie niemal dorównującym tłumaczom.

> 💁 Początki tej dziedziny sięgają jeszcze wcześniejszych czasów, a jej prekursorem był [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), arabski kryptograf z IX wieku, który opracował techniki tłumaczenia języków

### Tłumaczenie maszynowe

Tłumaczenie tekstu rozpoczęło się od technologii znanej jako tłumaczenie maszynowe (MT), która umożliwia tłumaczenie między różnymi parami językowymi. MT działa poprzez zastępowanie słów w jednym języku ich odpowiednikami w innym, a także stosowanie technik pozwalających wybrać właściwe tłumaczenie fraz lub fragmentów zdań, gdy proste tłumaczenie słowo w słowo nie ma sensu.

> 🎓 Tłumaczenia obsługujące przekład między jednym językiem a drugim są określane jako *pary językowe*. Różne narzędzia obsługują różne pary językowe, a ich zestaw może być niepełny. Na przykład tłumacz może obsługiwać parę angielski–hiszpański i hiszpański–włoski, ale nie angielski–włoski.

Na przykład tłumaczenie wyrażenia „Hello world” z angielskiego na francuski może polegać na zastąpieniu słowa „Hello” przez „Bonjour”, a „world” przez „le monde”, co daje poprawne tłumaczenie „Bonjour le monde”.

Zastępowanie słów nie działa, gdy różne języki wyrażają to samo na różne sposoby. Na przykład angielskie zdanie „My name is Jim” tłumaczy się na francuski jako „Je m'appelle Jim” — dosłownie „Nazywam siebie Jim”. „Je” oznacza po francusku „ja”, „moi” to „mnie”, ale łączy się z czasownikiem, ponieważ zaczyna się on od samogłoski, i przyjmuje postać „m'”. „Appelle” oznacza „nazywać”, a „Jim” nie jest tłumaczone, ponieważ to imię, a nie słowo, które można przetłumaczyć. Problemem staje się też szyk wyrazów — proste zastąpienie słów w zdaniu „Je m'appelle Jim” dałoby „Ja siebie nazywam Jim”, z innym szykiem niż w angielskim.

> 💁 Niektóre słowa nigdy nie są tłumaczone — mam na imię Jim niezależnie od języka, w którym ktoś mnie przedstawia. Przy tłumaczeniu na języki używające innych alfabetów lub innych liter do zapisywania tych samych dźwięków słowa można *transliterować*, czyli dobierać litery lub znaki, które oddają odpowiednie brzmienie danego słowa.

Idiomy również stanowią problem w tłumaczeniu. Są to wyrażenia o powszechnie rozumianym znaczeniu, które różni się od dosłownej interpretacji użytych słów. Na przykład angielski idiom „I've got ants in my pants” nie oznacza dosłownie, że ktoś ma mrówki w ubraniu, lecz że jest niespokojny. Tłumacząc go na niemiecki, można wprawić słuchacza w zakłopotanie, ponieważ niemiecka wersja oznacza „Mam trzmiele w tyłku”.

> 💁 Różnice regionalne wprowadzają dodatkowe komplikacje. W idiomie „ants in your pants” słowo „pants” w amerykańskim angielskim oznacza spodnie, a w brytyjskim angielskim — bieliznę.

✅ Jeśli znasz kilka języków, pomyśl o wyrażeniach, których nie da się przetłumaczyć dosłownie

Systemy tłumaczenia maszynowego opierają się na dużych bazach reguł opisujących sposób tłumaczenia określonych fraz i idiomów oraz na metodach statystycznych, które wybierają właściwe tłumaczenia spośród możliwych opcji. Metody te wykorzystują ogromne bazy tekstów przetłumaczonych przez ludzi na wiele języków, aby wybrać najbardziej prawdopodobne tłumaczenie. Ta technika nosi nazwę *statystycznego tłumaczenia maszynowego*. Niektóre z tych systemów korzystają z pośrednich reprezentacji języka, dzięki czemu można przetłumaczyć jeden język na język pośredni, a następnie z języka pośredniego na inny. W ten sposób, dodając kolejne języki, trzeba tworzyć tłumaczenia do języka pośredniego i z niego, zamiast tłumaczyć każdy język na wszystkie pozostałe.

### Tłumaczenie neuronowe

Tłumaczenie neuronowe wykorzystuje możliwości AI do tłumaczenia, zazwyczaj całych zdań za pomocą jednego modelu. Modele te są trenowane na ogromnych zbiorach danych przetłumaczonych przez ludzi, takich jak strony internetowe, książki i dokumenty Organizacji Narodów Zjednoczonych.

Modele tłumaczenia neuronowego są zwykle mniejsze od modeli tłumaczenia maszynowego, ponieważ nie potrzebują ogromnych baz fraz i idiomów. Nowoczesne usługi AI do tłumaczenia często łączą wiele technik, w tym statystyczne tłumaczenie maszynowe i tłumaczenie neuronowe

Nie istnieje tłumaczenie 1:1 dla żadnej pary językowej. Różne modele tłumaczeniowe dają nieco inne wyniki w zależności od danych użytych do ich trenowania. Tłumaczenia nie zawsze są symetryczne — jeśli przetłumaczysz zdanie z jednego języka na inny, a następnie z powrotem na pierwszy, wynik może się nieco różnić od oryginału.

✅ Wypróbuj różne tłumacze internetowe, takie jak [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), albo aplikację Apple Translate. Porównaj wersje tłumaczeń kilku zdań. Spróbuj też przetłumaczyć tekst w jednym narzędziu, a następnie przetłumaczyć go z powrotem w innym.

## Usługi tłumaczeniowe

Istnieje wiele usług AI, których można używać w aplikacjach do tłumaczenia mowy i tekstu.

### Usługa mowy Cognitive Services

![Logo usługi mowy](../../../../../translated_images/pl/azure-speech-logo.a1f08c4befb0159f.webp)

Używana w ostatnich kilku lekcjach usługa mowy oferuje funkcje tłumaczenia przy rozpoznawaniu mowy. Rozpoznając mowę, możesz zażądać nie tylko tekstu wypowiedzi w tym samym języku, ale także w innych językach.

> 💁 Ta funkcja jest dostępna tylko w pakiecie SDK usługi mowy; interfejs REST API nie ma wbudowanych funkcji tłumaczenia.

### Usługa Translator z Cognitive Services

![Logo usługi Translator](../../../../../translated_images/pl/azure-translator-logo.c6ed3a4a433edfd2.webp)

Usługa Translator to dedykowana usługa tłumaczeniowa, która może tłumaczyć tekst z jednego języka na jeden lub więcej języków docelowych. Oprócz tłumaczenia obsługuje wiele dodatkowych funkcji, w tym maskowanie wulgaryzmów. Umożliwia też określenie konkretnego tłumaczenia danego słowa lub zdania, aby obsługiwać terminy, których nie chcesz tłumaczyć, lub ustalić ich konkretne, powszechnie przyjęte tłumaczenie.

Na przykład tłumacząc zdanie „I have a Raspberry Pi” na inny język, taki jak francuski, należy zachować nazwę „Raspberry Pi” bez zmian, ponieważ odnosi się ona do komputera jednopłytkowego. Wynikiem powinno być „J’ai un Raspberry Pi”, a nie „J’ai une pi aux framboises”.

## Tworzenie zasobu Translator

W tej lekcji potrzebny będzie zasób Translator. Do tłumaczenia tekstu użyjesz interfejsu REST API.

### Zadanie — utwórz zasób Translator

1. W terminalu lub wierszu polecenia uruchom następujące polecenie, aby utworzyć zasób Translator w `smart-timer` grupie zasobów.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamień `<location>` na lokalizację użytą podczas tworzenia grupy zasobów.

1. Pobierz klucz usługi Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Skopiuj jeden z kluczy.

## Obsługa wielu języków w aplikacjach za pomocą tłumaczeń

W idealnym świecie cała aplikacja powinna obsługiwać jak najwięcej języków — od nasłuchiwania mowy, przez rozumienie języka, po odpowiadanie za pomocą mowy. Wymaga to dużo pracy, dlatego usługi tłumaczeniowe mogą skrócić czas potrzebny na dostarczenie aplikacji.

![Architektura inteligentnego minutnika tłumaczącego z japońskiego na angielski, przetwarzającego dane po angielsku, a następnie tłumaczącego odpowiedź z powrotem na japoński](../../../../../translated_images/pl/translated-smart-timer.08ac20057fdc5c37.webp)

Wyobraź sobie, że tworzysz inteligentny minutnik, który działa w całości po angielsku: rozumie mówiony angielski i zamienia go na tekst, analizuje język po angielsku, tworzy odpowiedzi po angielsku i odpowiada za pomocą mowy w tym języku. Aby dodać obsługę japońskiego, możesz rozpocząć od tłumaczenia mówionego japońskiego na angielski tekst, pozostawić główną część aplikacji bez zmian, a następnie przetłumaczyć tekst odpowiedzi na japoński przed jego wypowiedzeniem. Pozwoli to szybko dodać obsługę japońskiego, a później rozszerzyć ją na pełną obsługę języka japońskiego w całej aplikacji.

> 💁 Wadą polegania na tłumaczeniu maszynowym jest to, że w różnych językach i kulturach te same rzeczy wyraża się na różne sposoby, więc tłumaczenie może nie oddawać oczekiwanego wyrażenia.

Tłumaczenie maszynowe otwiera również nowe możliwości tworzenia aplikacji i urządzeń, które tłumaczą treści tworzone przez użytkowników w chwili ich powstawania. W fantastyce naukowej często pojawiają się „uniwersalne tłumacze” — urządzenia, które tłumaczą języki obcych na (zazwyczaj) amerykański angielski. Jeśli pominąć element obcych, takie urządzenia to już bardziej fakt naukowy niż fantastyka naukowa. Istnieją już aplikacje i urządzenia zapewniające tłumaczenie mowy i tekstu pisanego w czasie rzeczywistym, wykorzystujące połączenie usług rozpoznawania mowy i tłumaczenia.

Jednym z przykładów jest [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) — aplikacja mobilna zaprezentowana na tym filmie:

[![Działanie funkcji Microsoft Translator na żywo](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kliknij powyższy obraz, aby obejrzeć film

Wyobraź sobie, że masz takie urządzenie, zwłaszcza podczas podróży lub kontaktu z osobami, których języka nie znasz. Automatyczne urządzenia tłumaczące na lotniskach lub w szpitalach znacznie poprawiłyby dostępność tych miejsc.

✅ Zrób małe rozeznanie: czy są dostępne komercyjnie urządzenia IoT do tłumaczenia? A co z funkcjami tłumaczenia wbudowanymi w inteligentne urządzenia?

> 👽 Chociaż nie istnieją prawdziwe uniwersalne tłumacze umożliwiające rozmowę z obcymi, [Microsoft Translator obsługuje język klingoński](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Tłumaczenie tekstu za pomocą usługi AI

Możesz użyć usługi AI, aby dodać funkcję tłumaczenia do inteligentnego minutnika.

### Zadanie — tłumaczenie tekstu za pomocą usługi AI

Skorzystaj z odpowiedniego przewodnika, aby dodać tłumaczenie tekstu na urządzeniu IoT:

* [Arduino — Wio Terminal](wio-terminal-translate-speech.md)
* [Komputer jednopłytkowy — Raspberry Pi](pi-translate-speech.md)
* [Komputer jednopłytkowy — urządzenie wirtualne](virtual-device-translate-speech.md)

---

## 🚀 Wyzwanie

Jak tłumaczenie maszynowe może przynieść korzyści innym aplikacjom IoT, nie tylko inteligentnym urządzeniom? Pomyśl o różnych sposobach, w jakie tłumaczenia mogą pomóc — nie tylko w przypadku mowy, ale również tekstu.

## Quiz po lekcji

[Quiz po lekcji](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Powtórka i samodzielna nauka

* Dowiedz się więcej o tłumaczeniu maszynowym na stronie [Tłumaczenie maszynowe w Wikipedii](https://wikipedia.org/wiki/Machine_translation)
* Dowiedz się więcej o neuronowym tłumaczeniu maszynowym na stronie [Neuronowe tłumaczenie maszynowe w Wikipedii](https://wikipedia.org/wiki/Neural_machine_translation)
* Sprawdź listę języków obsługiwanych przez usługi mowy Microsoft na stronie [Obsługa języków i głosów w dokumentacji usługi mowy w Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Zbuduj uniwersalny tłumacz](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->