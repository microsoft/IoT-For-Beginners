# Klasyfikowanie obrazu za pomocą klasyfikatora obrazów działającego na IoT Edge — Wio Terminal

W tej części lekcji użyjesz klasyfikatora obrazów działającego na urządzeniu IoT Edge.

## Używanie klasyfikatora IoT Edge

Urządzenie IoT można skonfigurować tak, aby korzystało z klasyfikatora obrazów IoT Edge. Adres URL klasyfikatora obrazów to `http://<IP address or name>/image`, zastępując `<IP address or name>` adresem IP lub nazwą hosta komputera, na którym działa IoT Edge.

### Zadanie — używanie klasyfikatora IoT Edge

1. Otwórz `fruit-quality-detector` projekt aplikacji, jeśli nie jest jeszcze otwarty.

1. Klasyfikator obrazów działa jako interfejs REST API używający HTTP, a nie HTTPS, dlatego żądanie musi korzystać z klienta WiFi obsługującego wyłącznie żądania HTTP. Oznacza to, że certyfikat nie jest potrzebny. Usuń `CERTIFICATE` z pliku `config.h` .

1. Adres URL do przewidywania w pliku `config.h` należy zaktualizować, podając nowy adres URL. Możesz również usunąć `PREDICTION_KEY` ponieważ nie jest potrzebny.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Zastąp `<URL>` adresem URL swojego klasyfikatora.

1. W pliku `main.cpp`zmień dyrektywę include, aby zaimportować standardową wersję klienta HTTP zamiast klienta WiFi Secure:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Zmień deklarację `WiFiClient` na wersję HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Wybierz wiersz ustawiający certyfikat klienta WiFi. Usuń wiersz `client.setCACert(CERTIFICATE);` z funkcji `connectWiFi` .

1. W funkcji `classifyImage` usuń wiersz `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` ustawiający klucz przewidywania w nagłówku.

1. Prześlij i uruchom kod. Skieruj kamerę na owoce i naciśnij przycisk C. Wynik pojawi się w monitorze portu szeregowego:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ten kod znajdziesz w folderze [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Program klasyfikujący jakość owoców działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->