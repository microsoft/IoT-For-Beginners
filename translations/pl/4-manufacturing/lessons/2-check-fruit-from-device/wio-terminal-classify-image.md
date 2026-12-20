# Klasyfikowanie obrazu — Wio Terminal

W tej części lekcji wyślesz obraz zarejestrowany przez kamerę do usługi Custom Vision, aby go sklasyfikować.

## Klasyfikowanie obrazu

Usługa Custom Vision udostępnia interfejs REST API, z którego można korzystać na urządzeniu Wio Terminal do klasyfikowania obrazów. Dostęp do tego interfejsu REST API odbywa się przez połączenie HTTPS — bezpieczne połączenie HTTP.

Podczas łączenia się z punktami końcowymi HTTPS kod klienta musi pobrać certyfikat klucza publicznego serwera, z którym nawiązuje połączenie, i użyć go do szyfrowania wysyłanych danych. Przeglądarka internetowa robi to automatycznie, ale mikrokontrolery nie. Trzeba ręcznie pobrać ten certyfikat i użyć go do utworzenia bezpiecznego połączenia z interfejsem REST API. Certyfikaty te się nie zmieniają, więc po uzyskaniu certyfikatu można go na stałe zapisać w aplikacji.

Certyfikaty te zawierają klucze publiczne i nie trzeba ich chronić. Można umieszczać je w kodzie źródłowym i udostępniać publicznie, na przykład w serwisie GitHub.

### Zadanie — konfiguracja klienta SSL

1. Otwórz projekt `fruit-quality-detector` aplikacji, jeśli nie jest jeszcze otwarty.

1. Otwórz plik `config.h` nagłówkowy i dodaj następujący kod:

    ```cpp
    const char *CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    To jest certyfikat *Microsoft Azure DigiCert Global Root G2* — jeden z certyfikatów używanych przez wiele usług Azure na całym świecie.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Dane wyjściowe będą zawierać certyfikat DigiCert Global Root G2.

1. Otwórz plik `main.cpp` i dodaj następującą dyrektywę include:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Poniżej dyrektyw include zadeklaruj obiekt klasy `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Ta klasa zawiera kod służący do komunikacji z punktami końcowymi usług internetowych przez HTTPS.

1. W metodzie `connectWiFi` ustaw WiFiClientSecure tak, aby korzystał z certyfikatu DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Zadanie — klasyfikowanie obrazu

1. Dodaj następujący wiersz do listy `lib_deps` w pliku `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Importuje to bibliotekę [ArduinoJson](https://arduinojson.org), bibliotekę JSON dla Arduino, która posłuży do dekodowania odpowiedzi JSON z interfejsu REST API.

1. W pliku `config.h`dodaj stałe zawierające adres URL predykcji i klucz z usługi Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Zastąp `<PREDICTION_URL>` adresem URL predykcji z Custom Vision. Zastąp `<PREDICTION_KEY>` kluczem predykcji.

1. W pliku `main.cpp`dodaj dyrektywę include dla biblioteki ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Dodaj następującą funkcję do pliku `main.cpp`, powyżej funkcji `buttonPressed` .

    ```cpp
    void classifyImage(byte *buffer, uint32_t length)
    {
        HTTPClient httpClient;
        httpClient.begin(client, PREDICTION_URL);
        httpClient.addHeader("Content-Type", "application/octet-stream");
        httpClient.addHeader("Prediction-Key", PREDICTION_KEY);
    
        int httpResponseCode = httpClient.POST(buffer, length);
    
        if (httpResponseCode == 200)
        {
            String result = httpClient.getString();
    
            DynamicJsonDocument doc(1024);
            deserializeJson(doc, result.c_str());
    
            JsonObject obj = doc.as<JsonObject>();
            JsonArray predictions = obj["predictions"].as<JsonArray>();
    
            for(JsonVariant prediction : predictions) 
            {
                String tag = prediction["tagName"].as<String>();
                float probability = prediction["probability"].as<float>();
    
                char buff[32];
                sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
                Serial.println(buff);
            }
        }
    
        httpClient.end();
    }
    ```

    Ten kod zaczyna się od zadeklarowania obiektu klasy `HTTPClient` — klasy zawierającej metody do komunikacji z interfejsami REST API. Następnie łączy klienta z adresem URL predykcji, używając obiektu `WiFiClientSecure` skonfigurowanego z publicznym kluczem Azure.

    Once connected, it sends headers - information about the upcoming request that will be made against the REST API. The `Content-Type` header indicates the API call will send raw binary data, the `Prediction-Key` header passes the Custom Vision prediction key.

    Next a POST request is made to the HTTP client, uploading a byte array. This will contain the JPEG image captured from the camera when this function is called.

    > 💁 POST request are meant for sending data, and getting a response. There are other request types such as GET requests that retrieve data. GET requests are used by your web browser to load web pages.

    The POST request returns a response status code. These are well-defined values, with 200 meaning **OK** - the POST request was successful.

    > 💁 You can see all the response status codes in the [List of HTTP status codes page on Wikipedia](https://wikipedia.org/wiki/List_of_HTTP_status_codes)

    If a 200 is returned, the result is read from the HTTP client. This is a text response from the REST API with the results of the prediction as a JSON document. The JSON is in the following format:

    ```jSON
    {
        "id":"45d614d3-7d6f-47e9-8fa2-04f237366a16",
        "project":"135607e5-efac-4855-8afb-c93af3380531",
        "iteration":"04f1c1fa-11ec-4e59-bb23-4c7aca353665",
        "created":"2021-06-10T17:58:58.959Z",
        "predictions":[
            {
                "probability":0.5582016,
                "tagId":"05a432ea-9718-4098-b14f-5f0688149d64",
                "tagName":"ripe"
            },
            {
                "probability":0.44179836,
                "tagId":"bb091037-16e5-418e-a9ea-31c6a2920f17",
                "tagName":"unripe"
            }
        ]
    }
    ```

    Najważniejszą częścią jest tablica `predictions` . Zawiera ona predykcje — po jednym wpisie dla każdej etykiety, z jej nazwą i prawdopodobieństwem. Zwrócone prawdopodobieństwa są liczbami zmiennoprzecinkowymi z zakresu od 0 do 1, gdzie 0 oznacza 0% szans na dopasowanie do etykiety, a 1 oznacza 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. W funkcji `buttonPressed` zastąp kod zapisujący dane na karcie SD wywołaniem `classifyImage`albo dodaj je po zapisaniu obrazu, ale **przed** usunięciem bufora:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Jeśli zastąpisz kod zapisujący dane na karcie SD, możesz uprościć kod, usuwając funkcje `setupSDCard` i `saveToSDCard` .

1. Wgraj kod i uruchom go. Skieruj kamerę na owoce i naciśnij przycisk C. Dane wyjściowe zobaczysz w monitorze portu szeregowego:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Obraz, który został zarejestrowany, oraz te wartości zobaczysz na karcie **Predictions** w Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Ten kod znajdziesz w folderze [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Program klasyfikujący jakość owoców działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->