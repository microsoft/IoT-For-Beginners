# Wywoływanie wykrywacza obiektów z urządzenia IoT — wirtualny sprzęt IoT i Raspberry Pi

Po opublikowaniu wykrywacza obiektów można używać go z urządzenia IoT.

## Kopiowanie projektu klasyfikatora obrazów

Większość kodu wykrywacza obiektów jest taka sama jak w utworzonym we wcześniejszej lekcji klasyfikatorze obrazów.

### Zadanie — skopiuj projekt klasyfikatora obrazów

1. Utwórz folder o nazwie `stock-counter` na komputerze, jeśli używasz wirtualnego urządzenia IoT, lub na Raspberry Pi. Jeśli używasz wirtualnego urządzenia IoT, pamiętaj o skonfigurowaniu środowiska wirtualnego.

1. Skonfiguruj sprzęt kamery.

    * Jeśli używasz Raspberry Pi, musisz podłączyć kamerę PiCamera. Możesz też zamocować kamerę w jednym miejscu, na przykład przewieszając kabel przez pudełko lub puszkę albo przyklejając kamerę do pudełka dwustronną taśmą.
    * Jeśli używasz wirtualnego urządzenia IoT, musisz zainstalować CounterFit i warstwę zgodności CounterFit PyCamera. Jeśli zamierzasz używać nieruchomych obrazów, przechwyć kilka obrazów, których wykrywacz obiektów jeszcze nie widział. Jeśli zamierzasz używać kamery internetowej, upewnij się, że jest ustawiona tak, aby widziała wykrywany zapas.

1. Powtórz kroki z [lekcji 2 projektu dotyczącego produkcji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) , aby przechwytywać obrazy z kamery.

1. Powtórz kroki z [lekcji 2 projektu dotyczącego produkcji](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) , aby wywołać klasyfikator obrazów. Większość tego kodu zostanie ponownie użyta do wykrywania obiektów.

## Zmiana kodu z klasyfikatora na wykrywacz obrazów

Kod używany do klasyfikowania obrazów jest bardzo podobny do kodu służącego do wykrywania obiektów. Główna różnica dotyczy metody wywoływanej w zestawie SDK Custom Vision oraz wyników tego wywołania.

### Zadanie — zmień kod z klasyfikatora na wykrywacz obrazów

1. Usuń trzy wiersze kodu, które klasyfikują obraz i przetwarzają przewidywania:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Usuń te trzy wiersze.

1. Dodaj poniższy kod, aby wykrywać obiekty na obrazie:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ten kod wywołuje `detect_image` metodę predyktora, aby uruchomić wykrywacz obiektów. Następnie zbiera wszystkie przewidywania o prawdopodobieństwie powyżej określonego progu i wyświetla je w konsoli.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Uruchom ten kod. Przechwyci on obraz, wyśle go do wykrywacza obiektów i wyświetli wykryte obiekty. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że w CounterFit ustawiono odpowiedni obraz lub wybrano naszą kamerę internetową. Jeśli używasz Raspberry Pi, skieruj kamerę na obiekty znajdujące się na półce.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Może być konieczne dostosowanie wartości `threshold` do odpowiedniej wartości dla używanych obrazów.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ten kod znajdziesz w folderze [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) lub [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Program zliczający zapasy działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->