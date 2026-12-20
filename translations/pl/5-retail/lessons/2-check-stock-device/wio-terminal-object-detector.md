# Wywołaj detektor obiektów z urządzenia IoT — Wio Terminal

Po opublikowaniu detektora obiektów można używać go z urządzenia IoT.

## Skopiuj projekt klasyfikatora obrazów

Większość kodu detektora zapasów jest taka sama jak w klasyfikatorze obrazów utworzonym w poprzedniej lekcji.

### Zadanie — skopiuj projekt klasyfikatora obrazów

1. Podłącz ArduCam do Wio Terminal, wykonując kroki opisane w [lekcji 2 projektu produkcyjnego](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Możesz też zamocować kamerę w jednym miejscu, na przykład zawieszając kabel na pudełku lub puszce albo mocując kamerę do pudełka taśmą dwustronną.

1. Utwórz zupełnie nowy projekt Wio Terminal za pomocą PlatformIO. Nazwij ten projekt `stock-counter`.

1. Odtwórz kroki z [lekcji 2 projektu produkcyjnego](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) aby przechwytywać obrazy z kamery.

1. Odtwórz kroki z [lekcji 2 projektu produkcyjnego](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) aby wywołać klasyfikator obrazów. Większość tego kodu zostanie ponownie wykorzystana do wykrywania obiektów.

## Zmień kod klasyfikatora w kod detektora obrazów

Kod używany do klasyfikowania obrazów jest bardzo podobny do kodu służącego do wykrywania obiektów. Główna różnica dotyczy adresu URL wywołania uzyskanego z Custom Vision oraz wyników wywołania.

### Zadanie — zmień kod klasyfikatora w kod detektora obrazów

1. Dodaj następującą dyrektywę include na początku `main.cpp` pliku:

    ```cpp
    #include <vector>
    ```

1. Zmień nazwę `classifyImage` funkcji na `detectStock`, zarówno nazwę funkcji, jak i wywołanie w `buttonPressed` funkcji.

1. Powyżej funkcji `detectStock` zadeklaruj próg, który odfiltruje wykrycia o niskim prawdopodobieństwie:

    ```cpp
    const float threshold = 0.3f;
    ```

    W przeciwieństwie do klasyfikatora obrazów, który zwraca tylko jeden wynik dla każdego tagu, detektor obiektów zwraca wiele wyników, dlatego należy odfiltrować te o niskim prawdopodobieństwie.

1. Powyżej funkcji `detectStock` zadeklaruj funkcję do przetwarzania predykcji:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Ta funkcja przyjmuje listę predykcji i wyświetla je w monitorze portu szeregowego.

1. W funkcji `detectStock` zastąp zawartość pętli `for` iterującej po predykcjach następującym kodem:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Ta pętla przechodzi przez predykcje i porównuje prawdopodobieństwo z progiem. Wszystkie predykcje o prawdopodobieństwie wyższym niż próg są dodawane do `list` i przekazywane do funkcji `processPredictions` .

1. Wgraj i uruchom kod. Skieruj kamerę na obiekty na półce i naciśnij przycisk C. Wynik zobaczysz w monitorze portu szeregowego:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Może być konieczne dostosowanie `threshold` do odpowiedniej wartości dla Twoich obrazów.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ten kod znajdziesz w folderze [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Program liczący zapasy działa prawidłowo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->