# Przechwytywanie obrazu — wirtualny sprzęt IoT

W tej części lekcji dodasz czujnik kamery do wirtualnego urządzenia IoT i odczytasz z niego obrazy.

## Sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanej kamery, która wysyła obrazy z plików lub z kamery internetowej.

### Dodawanie kamery do CounterFit

Aby użyć wirtualnej kamery, musisz dodać ją do aplikacji CounterFit

#### Zadanie — dodaj kamerę do CounterFit

Dodaj kamerę do aplikacji CounterFit.

1. Utwórz na komputerze nową aplikację Python w folderze o nazwie `fruit-quality-detector` zawierającą jeden plik o nazwie `app.py` oraz środowisko wirtualne Python, a następnie dodaj pakiety pip CounterFit.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia i konfigurowania projektu Python CounterFit z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Zainstaluj dodatkowy pakiet Pip, aby dodać warstwę zgodności CounterFit, która może komunikować się z czujnikami kamery, symulując niektóre funkcje pakietu [pakietu Pip Picamera](https://pypi.org/project/picamera/). Upewnij się, że instalujesz go z terminala, w którym aktywowano środowisko wirtualne.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz kamerę:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń listę *Typ czujnika* i wybierz *Kamera*.

    1. Ustaw *Nazwę* na `Picamera`

    1. Kliknij przycisk **Dodaj** aby utworzyć kamerę

    ![Ustawienia kamery](../../../../../translated_images/pl/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera zostanie utworzona i pojawi się na liście czujników.

    ![Utworzona kamera](../../../../../translated_images/pl/counterfit-camera.001ec52194c8ee5d.webp)

## Programowanie kamery

Możesz teraz zaprogramować wirtualne urządzenie IoT, aby korzystało z wirtualnej kamery.

### Zadanie — zaprogramuj kamerę

Zaprogramuj urządzenie.

1. Upewnij się, że aplikacja `fruit-quality-detector` jest otwarta w VS Code

1. Otwórz plik `app.py` plik

1. Dodaj poniższy kod na początku pliku `app.py` aby połączyć aplikację z CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodaj poniższy kod do pliku `app.py` plik:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Ten kod importuje potrzebne biblioteki, w tym klasę `PiCamera` z biblioteki counterfit_shims_picamera .

1. Dodaj poniższy kod, aby zainicjować kamerę:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Ten kod tworzy obiekt PiCamera i ustawia rozdzielczość na 640x480. Chociaż obsługiwane są wyższe rozdzielczości, klasyfikator obrazów działa na znacznie mniejszych obrazach (227x227) dlatego nie ma potrzeby przechwytywania i wysyłania większych obrazów.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Dodaj poniższy kod, aby przechwycić obraz jako dane binarne:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ten kod tworzy obiekt `BytesIO` do przechowywania danych binarnych. Obraz jest odczytywany z kamery jako plik JPEG i zapisywany w tym obiekcie. Obiekt ten ma wskaźnik pozycji określający bieżące miejsce w danych, dzięki czemu w razie potrzeby można dopisać więcej danych na końcu. Dlatego wiersz `image.seek(0)` przesuwa tę pozycję z powrotem na początek, aby później można było odczytać wszystkie dane.

1. Poniżej dodaj kod zapisujący obraz do pliku:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ten kod otwiera plik o nazwie `image.jpg` do zapisu, a następnie odczytuje wszystkie dane z obiektu `BytesIO` i zapisuje je w pliku.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Skonfiguruj obraz, który kamera w CounterFit będzie przechwytywać. Możesz ustawić *Źródło* na *Plik*, i przesłać plik obrazu albo ustawić *Źródło* na *Kamera internetowa*, — wtedy obrazy będą przechwytywane z kamery internetowej. Po wybraniu obrazu lub kamery internetowej kliknij przycisk **Ustaw** .

    ![CounterFit z plikiem ustawionym jako źródło obrazu oraz z kamerą internetową pokazującą w podglądzie osobę trzymającą banana](../../../../../translated_images/pl/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Obraz zostanie przechwycony i zapisany jako `image.jpg` w bieżącym folderze. Plik będzie widoczny w eksploratorze VS Code. Wybierz go, aby wyświetlić obraz. W razie potrzeby zmień wiersz `camera.rotation = 0` i zrób kolejne zdjęcie.

> 💁 Ten kod znajdziesz w folderze [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Program kamery działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->