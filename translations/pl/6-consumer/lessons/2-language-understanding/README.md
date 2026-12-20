# Zrozumienie języka

![Przegląd lekcji w formie sketchnotki](../../../../../translated_images/pl/lesson-22.6148ea28500d9e00.webp)

> Sketchnotka autorstwa [Nitya Narasimhan](https://github.com/nitya). Kliknij obraz, aby wyświetlić go w większym rozmiarze.

## Quiz przed lekcją

[Quiz przed lekcją](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Wprowadzenie

Na poprzedniej lekcji zamieniliśmy mowę na tekst. Aby wykorzystać to do zaprogramowania inteligentnego minutnika, kod musi rozumieć wypowiedziane słowa. Można założyć, że użytkownik wypowie ustaloną frazę, na przykład „Ustaw minutnik na 3 minuty”, a następnie przeanalizować ją, aby ustalić czas działania minutnika. Nie jest to jednak zbyt przyjazne dla użytkownika. Gdyby użytkownik powiedział „Ustaw minutnik na 3 minuty”, ty lub ja zrozumielibyśmy, co ma na myśli, ale kod już nie — oczekiwałby konkretnej, ustalonej frazy.

Właśnie w tym miejscu przydaje się rozumienie języka: modele AI interpretują tekst i zwracają potrzebne informacje. Na przykład potrafią zrozumieć, że zarówno „Ustaw minutnik na 3 minuty”, jak i „Ustaw minutnik na 3 minuty” oznaczają, że trzeba ustawić minutnik na 3 minuty.

Na tej lekcji poznasz modele rozumienia języka, dowiesz się, jak je tworzyć i trenować oraz jak korzystać z nich w kodzie.

Na tej lekcji omówimy:

* [Rozumienie języka](#language-understanding)
* [Tworzenie modelu rozumienia języka](#create-a-language-understanding-model)
* [Intencje i encje](#intents-and-entities)
* [Korzystanie z modelu rozumienia języka](#use-the-language-understanding-model)

## Rozumienie języka

Ludzie posługują się językiem, aby komunikować się od setek tysięcy lat. Porozumiewamy się za pomocą słów, dźwięków lub gestów i rozumiemy wypowiedzi — zarówno znaczenie słów, dźwięków czy gestów, jak i ich kontekst. Rozpoznajemy szczerość i sarkazm, dzięki czemu te same słowa mogą mieć różne znaczenie w zależności od tonu głosu.

✅ Pomyśl o kilku niedawnych rozmowach. Które ich fragmenty byłyby trudne do zrozumienia dla komputera ze względu na potrzebę uwzględnienia kontekstu?

Rozumienie języka, nazywane również rozumieniem języka naturalnego, jest częścią dziedziny sztucznej inteligencji zwanej przetwarzaniem języka naturalnego (lub NLP), i obejmuje rozumienie tekstu, czyli próbę zrozumienia szczegółów zawartych w słowach lub zdaniach. Jeśli korzystasz z asystenta głosowego, takiego jak Alexa lub Siri, używasz usług rozumienia języka. To działające w tle usługi AI, które przekształcają polecenie „Alexa, odtwórz najnowszy album Taylor Swift” w tańce mojej córki w salonie przy jej ulubionych piosenkach.

> 💁 Komputery, mimo wszystkich swoich osiągnięć, wciąż mają przed sobą długą drogę, zanim naprawdę zrozumieją tekst. Mówiąc o rozumieniu języka przez komputery, nie mamy na myśli niczego, co choćby zbliżałoby się do zaawansowania ludzkiej komunikacji. Chodzi nam o pobranie pewnych słów i wyodrębnienie z nich najważniejszych informacji.

My, ludzie, rozumiemy język, nie zastanawiając się nad tym. Gdybym poprosił inną osobę o „odtworzenie najnowszego albumu Taylor Swift”, od razu wiedziałaby, co mam na myśli. Dla komputera jest to trudniejsze. Musiałby przeanalizować słowa, przekształcone z mowy na tekst, i ustalić następujące informacje:

* Należy odtworzyć muzykę
* Muzyka jest autorstwa Taylor Swift
* Chodzi o cały album składający się z wielu utworów w określonej kolejności
* Taylor Swift ma wiele albumów, więc trzeba je uporządkować chronologicznie i wybrać ten, który ukazał się najpóźniej

✅ Pomyśl o innych zdaniach, których używasz, składając prośby, na przykład zamawiając kawę lub prosząc członka rodziny, aby coś ci podał. Spróbuj podzielić je na informacje, które komputer musiałby wyodrębnić, aby zrozumieć zdanie.

Modele rozumienia języka to modele AI trenowane w celu wyodrębniania określonych informacji z języka, a następnie dostosowywane do konkretnych zadań za pomocą uczenia transferowego — tak samo jak model Custom Vision został wytrenowany na niewielkim zbiorze obrazów. Możesz pobrać model i wytrenować go na tekście, który ma rozumieć.

## Tworzenie modelu rozumienia języka

![Logo LUIS](../../../../../translated_images/pl/luis-logo.5cb4f3e88c020ee6.webp)

Modele rozumienia języka można tworzyć za pomocą LUIS — usługi firmy Microsoft do rozumienia języka, należącej do Cognitive Services.

### Zadanie — utworzenie zasobu do tworzenia

Aby korzystać z LUIS, musisz utworzyć zasób do tworzenia.

1. Użyj następującego polecenia, aby utworzyć zasób do tworzenia w `smart-timer` grupie zasobów:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zastąp `<location>` lokalizacją użytą podczas tworzenia grupy zasobów.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > wybierz inny region.

    This will create a free-tier LUIS authoring resource.

### Zadanie — utworzenie aplikacji do rozumienia języka

1. Otwórz portal LUIS pod adresem [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) w przeglądarce i zaloguj się na to samo konto, którego używasz w Azure.

1. Postępuj zgodnie z instrukcjami wyświetlanymi w oknie dialogowym, aby wybrać subskrypcję platformy Azure, a następnie wybierz `smart-timer-luis-authoring` utworzony przed chwilą zasób.

1. Z listy *Aplikacje konwersacyjne* wybierz pozycję **Nowa aplikacja** , aby utworzyć nową aplikację. Nadaj jej nazwę `smart-timer`, a dla *języka* wybierz swój język.

    > 💁 Znajduje się tu pole dotyczące zasobu przewidywania. Możesz utworzyć drugi zasób przeznaczony do przewidywania, ale bezpłatny zasób do tworzenia umożliwia 1000 przewidywań miesięcznie, co powinno wystarczyć na potrzeby programowania, więc możesz pozostawić to pole puste.

1. Przeczytaj przewodnik wyświetlony po utworzeniu aplikacji, aby zrozumieć, jakie kroki należy wykonać, by wytrenować model rozumienia języka. Po zakończeniu zamknij przewodnik.

## Intencje i encje

Rozumienie języka opiera się na *intencjach* i *encjach*. Intencje określają zamiar stojący za słowami, na przykład odtworzenie muzyki, ustawienie minutnika lub zamówienie jedzenia. Encje to elementy, których dotyczy intencja, takie jak album, czas działania minutnika lub rodzaj jedzenia. Każde zdanie interpretowane przez model powinno mieć co najmniej jedną intencję i opcjonalnie jedną lub więcej encji.

Oto kilka przykładów:

| Zdanie                                            | Intencja           | Encje                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Odtwórz najnowszy album Taylor Swift”             | *odtworzenie muzyki*     | *najnowszy album Taylor Swift*         |
| „Ustaw minutnik na 3 minuty”                              | *ustawienie minutnika*    | *3 minuty*                                |
| „Anuluj mój minutnik”                                   | *anulowanie minutnika* | Brak                                       |
| „Zamów 3 duże pizze z ananasem i sałatkę cezar” | *zamówienie jedzenia*     | *3 duże pizze z ananasem*, *sałatka cezar* |

✅ W przypadku zdań, o których była mowa wcześniej, jakie byłyby intencje i ewentualne encje?

Aby wytrenować LUIS, najpierw zdefiniuj encje. Mogą to być ustalone listy terminów lub terminy rozpoznawane na podstawie tekstu. Możesz na przykład podać ustaloną listę potraw z menu wraz z wariantami (lub synonimami) każdego słowa, na przykład *bakłażan* i *oberżyna* jako warianty słowa *oberżyna*. LUIS udostępnia również gotowe encje, których można używać, takie jak liczby i lokalizacje.

Do ustawiania minutnika można użyć jednej encji opartej na gotowych encjach liczbowych, która określa czas, oraz drugiej encji określającej jednostki, takie jak minuty i sekundy. Każda jednostka może mieć wiele wariantów, uwzględniających formy liczby pojedynczej i mnogiej — na przykład „minuta” i „minuty”.

Po zdefiniowaniu encji tworzysz intencje. Model uczy się ich na podstawie dostarczonych przykładowych zdań, (nazywanych wypowiedziami). Na przykład dla intencji *ustawianie minutnika* możesz podać następujące zdania:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Następnie wskazujesz LUIS, które części tych zdań odpowiadają encjom:

![Zdanie „ustaw minutnik na 1 minutę i 12 sekund” podzielone na encje](../../../../../translated_images/pl/sentence-as-intent-entities.301401696f992259.webp)

Zdanie `set a timer for 1 minute and 12 seconds` ma intencję `set timer`. Zawiera też 2 encje, z których każda ma 2 wartości:

|            | czas | jednostka   |
| ---------- | ---: | ------ |
| 1 minuta   | 1    | minuta |
| 12 sekund | 12   | sekunda |

Aby wytrenować dobry model, potrzebujesz wielu różnorodnych zdań przykładowych, które uwzględniają różne sposoby proszenia o to samo.

> 💁 Podobnie jak w przypadku każdego modelu AI, im więcej danych użyjesz do trenowania i im będą one dokładniejsze, tym lepszy będzie model.

✅ Pomyśl o różnych sposobach poproszenia o to samo, które człowiek byłby w stanie zrozumieć.

### Zadanie — dodawanie encji do modeli rozumienia języka

W przypadku minutnika potrzebujesz dodać 2 encje — jedną określającą jednostkę czasu, (minuty lub sekundy), a drugą określającą liczbę minut lub sekund.

Instrukcje dotyczące korzystania z portalu LUIS znajdziesz w dokumentacji [Szybki start: tworzenie aplikacji w portalu LUIS w dokumentacji Microsoft Learn](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. W portalu LUIS wybierz kartę *Encje* i dodaj gotową encję *liczba* za pomocą przycisku **Dodaj gotową encję** , a następnie wybierz *liczba* z listy.

1. Utwórz nową encję określającą jednostkę czasu za pomocą przycisku **Utwórz** . Nazwij encję `time unit` i ustaw jej typ na *Lista*. Dodaj wartości `minute` i `second` do listy *Wartości znormalizowane* , a formy liczby pojedynczej i mnogiej dodaj do listy *synonimów* . Po dodaniu każdego synonimu naciśnij `return` , aby dodać go do listy.

    | Wartość znormalizowana | Synonimy        |
    | ---------------- | --------------- |
    | minuta           | minuta, minuty |
    | sekunda           | sekunda, sekundy |

### Zadanie — dodawanie intencji do modeli rozumienia języka

1. Na karcie *Intencje* wybierz przycisk **Utwórz** , aby utworzyć nową intencję. Nazwij ją `set timer`.

1. W przykładach wpisz różne sposoby ustawiania minutnika, używając minut, sekund oraz połączeń minut i sekund. Przykłady mogą wyglądać następująco:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Mieszaj liczebniki zapisane słownie i cyframi, aby model nauczył się obsługiwać obie formy.

1. Podczas wpisywania kolejnych przykładów LUIS zacznie wykrywać encje i podkreślać oraz oznaczać znalezione elementy.

    ![Przykłady z liczbami i jednostkami czasu podkreślonymi przez LUIS](../../../../../translated_images/pl/luis-intent-examples.25716580b2d2723c.webp)

### Zadanie — trenowanie i testowanie modelu

1. Po skonfigurowaniu encji i intencji możesz wytrenować model za pomocą przycisku **Trenuj** znajdującego się w górnym menu. Wybierz ten przycisk, a model powinien zostać wytrenowany w ciągu kilku sekund. Podczas trenowania przycisk będzie wyszarzony, a po zakończeniu ponownie stanie się aktywny.

1. Wybierz przycisk **Testuj** w górnym menu, aby przetestować model rozumienia języka. Wpisz tekst, na przykład `set a timer for 5 minutes and 4 seconds` , i naciśnij Enter. Zdanie pojawi się w polu pod polem tekstowym, w którym je wpisano, a poniżej będzie widoczna *intencja o najwyższym wyniku*, czyli intencja wykryta z największym prawdopodobieństwem. Powinna to być `set timer`. Po nazwie intencji wyświetlana jest wartość prawdopodobieństwa, że wykryto ją prawidłowo.

1. Wybierz opcję **Sprawdź** , aby zobaczyć szczegółowe wyniki. Zobaczysz intencję z najwyższym wynikiem i jej prawdopodobieństwo wyrażone w procentach, a także listy wykrytych encji.

1. Po zakończeniu testowania zamknij panel *Testuj* .

### Zadanie — publikowanie modelu

Aby korzystać z tego modelu w kodzie, musisz go opublikować. Podczas publikowania w LUIS możesz wybrać środowisko testowe lub produkcyjne, przeznaczone do pełnego wdrożenia. W tej lekcji wystarczy środowisko testowe.

1. W portalu LUIS wybierz przycisk **Publikuj** w górnym menu.

1. Upewnij się, że wybrano *środowisko testowe* , a następnie wybierz **Gotowe**. . Gdy aplikacja zostanie opublikowana, zobaczysz powiadomienie.

1. Możesz to przetestować za pomocą curl. Aby zbudować polecenie curl, potrzebujesz trzech wartości — punktu końcowego, identyfikatora aplikacji (App ID) i klucza API. Można je znaleźć na karcie **ZARZĄDZAJ** , którą można wybrać w górnym menu.

    1. W sekcji *Ustawienia* skopiuj identyfikator App ID

    1. W sekcji *Zasoby platformy Azure* wybierz *Zasób do tworzenia*, i skopiuj *Klucz podstawowy* oraz *Adres URL punktu końcowego*

1. Uruchom następujące polecenie curl w wierszu polecenia lub terminalu:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Zastąp `<endpoint url>` adresem URL punktu końcowego z sekcji *Zasoby platformy Azure* . W

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Wynikiem tego wywołania będzie dokument JSON zawierający szczegółowe informacje o zapytaniu, głównej intencji oraz listę encji podzielonych według typu.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Powyższy kod JSON pochodzi z zapytania z użyciem `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Użyj modelu rozumienia języka

Po opublikowaniu modelu LUIS można wywoływać go z poziomu kodu. W poprzednich lekcjach używano usługi IoT Hub do obsługi komunikacji z usługami w chmurze, wysyłania telemetrii i nasłuchiwania poleceń. Jest to bardzo asynchroniczne — po wysłaniu telemetrii kod nie czeka na odpowiedź, a jeśli usługa w chmurze przestanie działać, nie będzie o tym wiadomo.

W przypadku inteligentnego minutnika chcemy otrzymać odpowiedź od razu, aby móc poinformować użytkownika, że minutnik został ustawiony, lub ostrzec go, że usługi w chmurze są niedostępne. W tym celu nasze urządzenie IoT będzie bezpośrednio wywoływać punkt końcowy sieci Web, zamiast korzystać z IoT Hub.

Zamiast wywoływać LUIS z urządzenia IoT, możesz użyć kodu bezserwerowego z innym typem wyzwalacza — wyzwalaczem HTTP. Dzięki temu aplikacja funkcji może nasłuchiwać żądań REST i na nie odpowiadać. Ta funkcja będzie punktem końcowym REST, który może wywołać urządzenie.

> 💁 Chociaż możesz wywoływać LUIS bezpośrednio z urządzenia IoT, lepiej skorzystać na przykład z kodu bezserwerowego. Dzięki temu, gdy zechcesz zmienić aplikację LUIS, którą wywołujesz — na przykład po wytrenowaniu lepszego modelu lub modelu w innym języku — wystarczy zaktualizować kod w chmurze, zamiast ponownie wdrażać kod na potencjalnie tysiącach lub milionach urządzeń IoT.

### Zadanie — utwórz aplikację funkcji bezserwerowych

1. Utwórz aplikację Azure Functions o nazwie `smart-timer-trigger`, a następnie otwórz ją w VS Code

1. Dodaj do tej aplikacji wyzwalacz HTTP o nazwie `speech-trigger` za pomocą następującego polecenia uruchomionego w terminalu VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Spowoduje to utworzenie wyzwalacza HTTP o nazwie `text-to-timer`.

1. Przetestuj wyzwalacz HTTP, uruchamiając aplikację funkcji. Po jej uruchomieniu w wynikach zobaczysz wymieniony punkt końcowy:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Przetestuj go, otwierając [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL w przeglądarce.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Zadanie — użyj modelu rozumienia języka

1. SDK LUIS jest dostępny jako pakiet Pip. Dodaj następujący wiersz do pliku `requirements.txt` aby dodać zależność od tego pakietu:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Upewnij się, że w terminalu VS Code jest aktywne środowisko wirtualne, a następnie uruchom następujące polecenie, aby zainstalować pakiety Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Jeśli wystąpią błędy, może być konieczne zaktualizowanie pip za pomocą następującego polecenia:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dodaj nowe wpisy do pliku `local.settings.json` z kluczem API LUIS, adresem URL punktu końcowego i identyfikatorem aplikacji z karty **MANAGE** w portalu LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Zastąp `<endpoint url>` adresem URL punktu końcowego z sekcji *Azure Resources* na karcie **MANAGE** . Będzie to `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Dodaj następujące instrukcje importu do pliku `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Importuje to niektóre biblioteki systemowe, a także biblioteki umożliwiające komunikację z LUIS.

1. Usuń zawartość metody `main` i dodaj następujący kod:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Spowoduje to wczytanie wartości dodanych do pliku `local.settings.json` dla aplikacji LUIS, utworzenie obiektu poświadczeń z kluczem API, a następnie obiektu klienta LUIS do komunikacji z aplikacją LUIS.

1. Ten wyzwalacz HTTP będzie wywoływany z tekstem do zrozumienia przekazanym w formacie JSON, we właściwości o nazwie `text`. Poniższy kod pobiera wartość z treści żądania HTTP i zapisuje ją w konsoli. Dodaj ten kod do funkcji `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Żądania prognozy wysyła się do LUIS, przekazując żądanie prognozy — dokument JSON zawierający tekst, dla którego należy wygenerować prognozę. Utwórz je za pomocą następującego kodu:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Następnie można wysłać to żądanie do LUIS, używając środowiska testowego, do którego opublikowano aplikację:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Odpowiedź prognozy zawiera główną intencję — intencję z najwyższym wynikiem prognozy — oraz encje. Jeśli główną intencją jest `set timer`, można odczytać encje, aby uzyskać czas potrzebny dla minutnika:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Encje `number` będą tablicą liczb. Na przykład, jeśli powiesz *"Ustaw minutnik na cztery minuty i 17 sekund."*, to `number` tablica będzie zawierać 2 liczby całkowite — 4 i 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Ten kod definiuje również zmienną przechowującą całkowity czas minutnika w sekundach. Jej wartość zostanie uzupełniona na podstawie wartości z encji.

1. Encje nie są ze sobą powiązane, ale możemy przyjąć pewne założenia. Będą występować w kolejności, w jakiej zostały wypowiedziane, więc pozycję w tablicy można wykorzystać do ustalenia, która liczba odpowiada której jednostce czasu. Na przykład:

    * *"Ustaw minutnik na 30 sekund"* — będzie zawierać jedną liczbę, `30`, oraz jedną jednostkę czasu, `second` więc jedyna liczba będzie odpowiadać jedynej jednostce czasu.
    * *"Ustaw minutnik na 2 minuty i 30 sekund"* — będą to dwie liczby: `2` i `30`, oraz dwie jednostki czasu: `minute` i `second` więc pierwsza liczba będzie odpowiadać pierwszej jednostce czasu (2 minuty), a druga liczba — drugiej jednostce czasu (30 sekund).

    Poniższy kod pobiera liczbę elementów w encjach liczbowych i używa jej do pobrania pierwszego elementu z każdej tablicy, a następnie drugiego i tak dalej. Dodaj go wewnątrz bloku `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Dla *"Ustaw minutnik na cztery minuty i 17 sekund."*, pętla wykona się dwa razy, zwracając następujące wartości:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Wewnątrz tej pętli użyj liczby i jednostki czasu, aby obliczyć całkowity czas minutnika, dodając 60 sekund za każdą minutę oraz odpowiednią liczbę sekund.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Poza tą pętlą przechodzącą przez encje zapisz całkowity czas minutnika:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Liczbę sekund należy zwrócić z funkcji jako odpowiedź HTTP. Na końcu bloku `if` dodaj następujący kod:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Ten kod tworzy ładunek zawierający całkowitą liczbę sekund dla minutnika, konwertuje go na ciąg JSON i zwraca jako wynik HTTP z kodem stanu 200, co oznacza, że wywołanie zakończyło się powodzeniem.

1. Na koniec, poza blokiem `if` , obsłuż sytuację, w której intencja nie została rozpoznana, zwracając kod błędu:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 to kod stanu oznaczający *nie znaleziono*.

1. Uruchom aplikację funkcji i przetestuj ją za pomocą curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Zastąp `<text>` tekstem żądania, na przykład `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Wywołanie curl zwróci następujący wynik:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Liczba sekund dla minutnika znajduje się w wartości `"seconds"` .

> 💁 Ten kod znajdziesz w folderze [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Zadanie — udostępnij funkcję urządzeniu IoT

1. Aby urządzenie IoT mogło wywołać punkt końcowy REST, musi znać jego URL. Wcześniej użyto `localhost`, czyli skrótu umożliwiającego dostęp do punktów końcowych REST na komputerze lokalnym. Aby umożliwić urządzeniu IoT dostęp do niego, musisz opublikować funkcję w chmurze albo uzyskać swój adres IP, aby uzyskać dostęp lokalny.

    > ⚠️ Jeśli używasz urządzenia Wio Terminal, łatwiej jest uruchomić aplikację funkcji lokalnie, ponieważ zależność od bibliotek uniemożliwia wdrożenie aplikacji funkcji w taki sam sposób jak wcześniej. Uruchom aplikację funkcji lokalnie i uzyskaj do niej dostęp za pomocą adresu IP swojego komputera. Jeśli chcesz wdrożyć ją w chmurze, w późniejszej lekcji znajdziesz informacje, jak to zrobić.

    * Opublikuj aplikację Functions — postępuj zgodnie z instrukcjami z wcześniejszych lekcji, aby opublikować aplikację funkcji w chmurze. Po opublikowaniu jej URL będzie mieć postać `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, gdzie `<APP_NAME>` będzie nazwą aplikacji funkcji. Pamiętaj również o opublikowaniu ustawień lokalnych.

      Wyzwalacze HTTP są domyślnie zabezpieczone kluczem aplikacji funkcji. Aby uzyskać ten klucz, uruchom następujące polecenie:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Skopiuj wartość wpisu `default` z sekcji `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Ten klucz należy dodać do URL jako parametr zapytania, więc końcowy URL będzie mieć postać `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, gdzie `<APP_NAME>` będzie nazwą aplikacji funkcji, a  `<FUNCTION_KEY>` będzie domyślnym kluczem funkcji.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Przetestuj punkt końcowy, uzyskując do niego dostęp za pomocą curl.

---

## 🚀 Wyzwanie

Istnieje wiele sposobów, aby poprosić o to samo, na przykład ustawiając timer. Pomyśl o różnych sposobach, by to zrobić, i wykorzystaj je jako przykłady w swojej aplikacji LUIS. Przetestuj je, aby sprawdzić, jak dobrze Twój model radzi sobie z różnymi sposobami proszenia o ustawienie timera.

## Quiz po wykładzie

[Quiz po wykładzie](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Powtórka i samodzielna nauka

* Dowiedz się więcej o LUIS i jego możliwościach na stronie [Language Understanding (LUIS) z dokumentacją w Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Dowiedz się więcej o rozumieniu języka na stronie [poświęconej rozumieniu języka naturalnego w Wikipedii](https://wikipedia.org/wiki/Natural-language_understanding)
* Dowiedz się więcej o wyzwalaczach HTTP w dokumentacji [wyzwalacza HTTP usługi Azure Functions w Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Zadanie

[Anuluj timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->