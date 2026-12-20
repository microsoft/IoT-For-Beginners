# Przechwytywanie obrazu — Raspberry Pi

W tej części lekcji dodasz czujnik kamery do Raspberry Pi i odczytasz z niego obrazy.

## Sprzęt

Do Raspberry Pi potrzebna jest kamera.

Kamera, której użyjesz, to [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Ta kamera została zaprojektowana do współpracy z Raspberry Pi i jest podłączana za pomocą dedykowanego złącza na płytce Pi.

> 💁 Ta kamera korzysta z [Camera Serial Interface — protokołu organizacji Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), znanego jako MIPI-CSI. Jest to dedykowany protokół do przesyłania obrazów

## Podłączanie kamery

Kamerę można podłączyć do Raspberry Pi za pomocą taśmy.

### Zadanie — podłącz kamerę

![Kamera Raspberry Pi](../../../../../translated_images/pl/pi-camera-module.4278753c31bd6e75.webp)

1. Wyłącz Pi.

1. Podłącz do kamery dołączoną taśmę. W tym celu delikatnie pociągnij czarny plastikowy zatrzask w uchwycie, aby wysunął się nieco, a następnie wsuń taśmę do gniazda niebieską stroną odwróconą od obiektywu, tak aby metalowe styki były skierowane w stronę obiektywu. Gdy taśma znajdzie się do końca w gnieździe, wciśnij czarny plastikowy zatrzask z powrotem na miejsce.

    Animację pokazującą, jak otworzyć zatrzask i włożyć taśmę, można znaleźć w dokumentacji [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Taśma włożona do modułu kamery](../../../../../translated_images/pl/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Zdejmij Grove Base Hat z Pi.

1. Przeprowadź taśmę przez otwór na kamerę w Grove Base Hat. Upewnij się, że niebieska strona taśmy jest skierowana w stronę portów analogowych oznaczonych **A0**, **A1** itd.

    ![Taśma przeprowadzona przez Grove Base Hat](../../../../../translated_images/pl/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Wsuń taśmę do gniazda kamery na Pi. Ponownie podnieś czarny plastikowy zatrzask, włóż taśmę, a następnie wciśnij zatrzask z powrotem. Niebieska strona taśmy powinna być skierowana w stronę portów USB i Ethernet.

    ![Taśma podłączona do gniazda kamery na Pi](../../../../../translated_images/pl/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Załóż ponownie Grove Base Hat

## Programowanie kamery

Teraz można zaprogramować Raspberry Pi do obsługi kamery za pomocą biblioteki [PiCamera](https://pypi.org/project/picamera/) Python.

### Zadanie — włącz tryb starszej wersji kamery

Niestety, wraz z wydaniem Raspberry Pi OS Bullseye zmieniło się oprogramowanie kamery dołączone do systemu operacyjnego, przez co PiCamera domyślnie już nie działa. Trwają prace nad zamiennikiem o nazwie PiCamera2, ale nie jest on jeszcze gotowy do użycia.

Na razie możesz ustawić Pi w trybie starszej wersji kamery, aby umożliwić działanie PiCamera. Złącze kamery jest również domyślnie wyłączone, ale włączenie starszego oprogramowania kamery automatycznie aktywuje to złącze.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Uruchom VS Code bezpośrednio na Pi albo połącz się z nim za pomocą rozszerzenia Remote SSH.

1. Wykonaj w terminalu następujące polecenia:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Spowoduje to przełączenie ustawienia włączającego starsze oprogramowanie kamery, a następnie ponowne uruchomienie Pi, aby zmiana zaczęła obowiązywać.

1. Poczekaj, aż Pi uruchomi się ponownie, a następnie uruchom ponownie VS Code.

### Zadanie — zaprogramuj kamerę

Zaprogramuj urządzenie.

1. W terminalu utwórz nowy folder w `pi` katalogu domowym użytkownika o nazwie `fruit-quality-detector`. Utwórz w tym folderze plik o nazwie `app.py`.

1. Otwórz ten folder w VS Code

1. Do obsługi kamery możesz użyć biblioteki PiCamera dla języka Python. Zainstaluj pakiet Pip za pomocą następującego polecenia:

    ```sh
    pip3 install picamera
    ```

1. Dodaj poniższy kod do pliku `app.py` :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Ten kod importuje potrzebne biblioteki, w tym bibliotekę `PiCamera` .

1. Dodaj poniższy kod, aby zainicjować kamerę:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Ten kod tworzy obiekt PiCamera i ustawia rozdzielczość na 640x480. Chociaż obsługiwane są wyższe rozdzielczości (do 3280x2464), klasyfikator obrazów działa na znacznie mniejszych obrazach (227x227) więc nie ma potrzeby przechwytywania i przesyłania większych obrazów.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/pl/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Uruchomienie kamery trwa kilka sekund, stąd `time.sleep(2)`

1. Dodaj poniższy kod, aby przechwycić obraz jako dane binarne:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Ten kod tworzy obiekt `BytesIO` do przechowywania danych binarnych. Obraz jest odczytywany z kamery jako plik JPEG i zapisywany w tym obiekcie. Obiekt ten ma wskaźnik pozycji, który określa bieżące miejsce w danych, dzięki czemu w razie potrzeby można dopisać kolejne dane na końcu. Dlatego wiersz `image.seek(0)` przesuwa tę pozycję z powrotem na początek, aby można było później odczytać wszystkie dane.

1. Poniżej dodaj kod zapisujący obraz do pliku:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Ten kod otwiera plik o nazwie `image.jpg` do zapisu, a następnie odczytuje wszystkie dane z obiektu `BytesIO` i zapisuje je w pliku.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Skieruj kamerę na jakiś obiekt i uruchom ten kod.

1. Obraz zostanie przechwycony i zapisany jako `image.jpg` w bieżącym folderze. Zobaczysz ten plik w eksploratorze VS Code. Wybierz plik, aby wyświetlić obraz. Jeśli trzeba go obrócić, odpowiednio zmień wiersz `camera.rotation = 0` i zrób kolejne zdjęcie.

> 💁 Ten kod znajdziesz w folderze [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Program kamery działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->