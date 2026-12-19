# Klasyfikowanie obrazu za pomocą klasyfikatora obrazów działającego na IoT Edge — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji użyjesz klasyfikatora obrazów działającego na urządzeniu IoT Edge.

## Używanie klasyfikatora IoT Edge

Urządzenie IoT można przekierować tak, aby korzystało z klasyfikatora obrazów IoT Edge. Adres URL klasyfikatora obrazów to `http://<IP address or name>/image`, zastępując `<IP address or name>` adresem IP lub nazwą hosta komputera, na którym działa IoT Edge.

Biblioteka Pythona dla Custom Vision działa tylko z modelami hostowanymi w chmurze, a nie z modelami hostowanymi na IoT Edge. Oznacza to, że do wywołania klasyfikatora trzeba użyć interfejsu API REST.

### Zadanie — używanie klasyfikatora IoT Edge

1. Otwórz `fruit-quality-detector` projekt w VS Code, jeśli nie jest jeszcze otwarty. Jeśli używasz wirtualnego urządzenia IoT, upewnij się, że środowisko wirtualne jest aktywne.

1. Otwórz `app.py` plik i usuń instrukcje importu z `azure.cognitiveservices.vision.customvision.prediction` oraz `msrest.authentication`.

1. Dodaj następujący import na początku pliku:

    ```python
    import requests
    ```

1. Usuń cały kod znajdujący się po zapisaniu obrazu do pliku, od `image_file.write(image.read())` do końca pliku.

1. Dodaj następujący kod na końcu pliku:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Zastąp `<URL>` adresem URL swojego klasyfikatora.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Uruchom kod, kierując kamerę na owoce, odpowiedni zestaw obrazów lub owoce widoczne na kamerze internetowej, jeśli używasz wirtualnego sprzętu IoT. Wyniki zobaczysz w konsoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ten kod znajdziesz w folderze [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) lub [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) folderze.

😀 Program klasyfikujący jakość owoców działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->