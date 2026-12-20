# Ustawianie minutnika — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji wywołasz swój kod bezserwerowy, aby zrozumieć wypowiedź, a następnie na podstawie wyników ustawisz minutnik na wirtualnym urządzeniu IoT lub Raspberry Pi.

## Ustawianie minutnika

Tekst zwrócony przez wywołanie zamiany mowy na tekst należy wysłać do kodu bezserwerowego, aby został przetworzony przez LUIS, który zwróci liczbę sekund dla minutnika. Tej liczby sekund można użyć do ustawienia minutnika.

Minutniki można ustawiać za pomocą klasy Python `threading.Timer` . Ta klasa przyjmuje czas opóźnienia i funkcję, a po upływie tego czasu funkcja zostaje wykonana.

### Zadanie — wysłanie tekstu do funkcji bezserwerowej

1. Otwórz projekt `smart-timer` w VS Code i upewnij się, że środowisko wirtualne jest aktywne w terminalu, jeśli korzystasz z wirtualnego urządzenia IoT.

1. Nad funkcją `process_text` zadeklaruj funkcję o nazwie `get_timer_time` która wywoła utworzony przez Ciebie punkt końcowy REST:

    ```python
    def get_timer_time(text):
    ```

1. Dodaj do tej funkcji poniższy kod, aby określić adres URL, który ma zostać wywołany:

    ```python
    url = '<URL>'
    ```

    Zastąp `<URL>` adresem URL punktu końcowego REST utworzonego w poprzedniej lekcji — na komputerze lub w chmurze.

1. Dodaj poniższy kod, aby ustawić tekst jako właściwość przekazywaną w wywołaniu w formacie JSON:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Poniżej pobierz `seconds` z ładunku odpowiedzi, zwracając 0, jeśli wywołanie się nie powiedzie:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Pomyślne wywołania HTTP zwracają kod stanu z zakresu 200, a Twój kod bezserwerowy zwraca 200, jeśli tekst został przetworzony i rozpoznany jako intencja ustawienia minutnika.

### Zadanie — ustawianie minutnika w wątku działającym w tle

1. Dodaj na początku pliku poniższą instrukcję importu, aby zaimportować bibliotekę wątków Python:

    ```python
    import threading
    ```

1. Nad funkcją `process_text` dodaj funkcję, która wypowie odpowiedź. Na razie będzie ona tylko wyświetlać tekst w konsoli, ale w dalszej części tej lekcji tekst zostanie wypowiedziany.

    ```python
    def say(text):
        print(text)
    ```

1. Poniżej dodaj funkcję, która będzie wywoływana przez minutnik, aby ogłosić jego koniec:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Ta funkcja przyjmuje liczbę minut i sekund minutnika oraz tworzy zdanie informujące o jego końcu. Sprawdza liczbę minut i sekund i uwzględnia każdą jednostkę czasu tylko wtedy, gdy jej wartość jest większa od zera. Na przykład, jeśli liczba minut wynosi 0, w komunikacie zostaną uwzględnione tylko sekundy. Następnie zdanie jest przekazywane do funkcji `say` .

1. Poniżej dodaj następującą funkcję `create_timer` do utworzenia minutnika:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Ta funkcja przyjmuje łączną liczbę sekund minutnika przekazaną w poleceniu i przelicza ją na minuty i sekundy. Następnie tworzy i uruchamia obiekt minutnika, używając łącznej liczby sekund oraz przekazując funkcję `announce_timer` i listę zawierającą minuty i sekundy. Po upływie czasu minutnik wywoła funkcję `announce_timer` i przekaże zawartość tej listy jako parametry — pierwszy element listy zostanie przekazany jako parametr `minutes` , a drugi jako parametr `seconds` .

1. Na końcu funkcji `create_timer` dodaj kod, który utworzy komunikat wypowiadany użytkownikowi, informujący o rozpoczęciu odliczania:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Ponownie uwzględniana jest tylko jednostka czasu, której wartość jest większa od zera. Następnie zdanie jest przekazywane do funkcji `say` .

1. Dodaj poniższy kod na końcu funkcji `process_text` , aby pobrać z tekstu czas minutnika, a następnie go utworzyć:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Minutnik jest tworzony tylko wtedy, gdy liczba sekund jest większa od 0.

1. Uruchom aplikację i upewnij się, że aplikacja funkcji również działa. Ustaw kilka minutników — dane wyjściowe pokażą ich ustawianie, a następnie moment upływu czasu:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Ten kod znajdziesz w folderze [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) lub [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Program minutnika działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->