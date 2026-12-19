# Klasyfikowanie obrazu — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji wyślesz obraz zarejestrowany przez kamerę do usługi Custom Vision w celu jego sklasyfikowania.

## Wysyłanie obrazów do Custom Vision

Usługa Custom Vision udostępnia pakiet Python SDK, którego możesz użyć do klasyfikowania obrazów.

### Zadanie — wysyłanie obrazów do Custom Vision

1. Otwórz `fruit-quality-detector` folder w VS Code. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że środowisko wirtualne jest uruchomione w terminalu.

1. Pakiet Python SDK do wysyłania obrazów do Custom Vision jest dostępny jako pakiet Pip. Zainstaluj go za pomocą następującego polecenia:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Dodaj następujące instrukcje importu na początku pliku `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Powoduje to zaimportowanie kilku modułów z bibliotek Custom Vision: jednego do uwierzytelniania za pomocą klucza predykcji i drugiego udostępniającego klasę klienta predykcji, która może wywoływać usługę Custom Vision.

1. Dodaj następujący kod na końcu pliku:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Zastąp `<prediction_url>` adresem URL skopiowanym z okna dialogowego *Adres URL predykcji* . Zastąp `<prediction key>` kluczem predykcji skopiowanym z tego samego okna dialogowego.

1. Adres URL predykcji udostępniony w oknie dialogowym *Adres URL predykcji* jest przeznaczony do bezpośredniego wywoływania punktu końcowego REST. Pakiet Python SDK używa poszczególnych części adresu URL w różnych miejscach. Dodaj następujący kod, aby podzielić ten adres URL na potrzebne części:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Dzieli to adres URL, wyodrębniając punkt końcowy z `https://<location>.api.cognitive.microsoft.com`, identyfikator projektu i nazwę opublikowanej iteracji.

1. Utwórz obiekt predyktora, który wykona predykcję, za pomocą następującego kodu:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Obiekty `prediction_credentials` opakowują klucz predykcji. Następnie są używane do utworzenia obiektu klienta predykcji wskazującego punkt końcowy.

1. Wyślij obraz do Custom Vision za pomocą następującego kodu:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Cofa to obraz na początek, a następnie wysyła go do klienta predykcji.

1. Na koniec wyświetl wyniki za pomocą następującego kodu:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Spowoduje to przejście przez wszystkie zwrócone predykcje i wyświetlenie ich w terminalu. Zwrócone prawdopodobieństwa są liczbami zmiennoprzecinkowymi z zakresu 0–1, gdzie 0 oznacza 0% szans na dopasowanie do tagu, a 1 oznacza 100% szans.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Uruchom kod, kierując kamerę na owoce, odpowiedni zestaw obrazów lub owoce widoczne na kamerze internetowej, jeśli używasz wirtualnego sprzętu IoT. Wynik zobaczysz w konsoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Zobaczysz zarejestrowany obraz oraz te wartości na karcie **Predykcje** w Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Ten kod znajdziesz w folderze [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) lub [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Program klasyfikujący jakość owoców działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->