# Odczyt danych GPS — wirtualny sprzęt IoT

W tej części lekcji dodasz czujnik GPS do wirtualnego urządzenia IoT i odczytasz z niego wartości.

## Wirtualny sprzęt

Wirtualne urządzenie IoT będzie korzystać z symulowanego czujnika GPS, dostępnego przez UART za pośrednictwem portu szeregowego.

Fizyczny czujnik GPS ma antenę odbierającą fale radiowe z satelitów GPS i przekształcającą sygnały GPS w dane GPS. Wirtualna wersja symuluje to, umożliwiając ustawienie szerokości i długości geograficznej, wysyłanie nieprzetworzonych zdań NMEA lub przesłanie pliku GPX z wieloma lokalizacjami, które mogą być zwracane kolejno.

> 🎓 Zdania NMEA zostaną omówione w dalszej części tej lekcji

### Dodawanie czujnika do CounterFit

Aby używać wirtualnego czujnika GPS, musisz dodać go do aplikacji CounterFit

#### Zadanie — dodaj czujnik do CounterFit

Dodaj czujnik GPS do aplikacji CounterFit.

1. Utwórz nową aplikację Python na komputerze w folderze o nazwie `gps-sensor` z pojedynczym plikiem o nazwie `app.py` i środowiskiem wirtualnym Pythona, a następnie dodaj pakiety pip CounterFit.

    > ⚠️ W razie potrzeby możesz skorzystać z [instrukcji tworzenia i konfigurowania projektu Python CounterFit z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Zainstaluj dodatkowy pakiet Pip, aby dodać warstwę pośredniczącą CounterFit, która może komunikować się z czujnikami opartymi na UART przez połączenie szeregowe. Upewnij się, że instalujesz go w terminalu z aktywnym środowiskiem wirtualnym.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Upewnij się, że aplikacja internetowa CounterFit jest uruchomiona

1. Utwórz czujnik GPS:

    1. W polu *Utwórz czujnik* w panelu *Czujniki* rozwiń listę *Typ czujnika* i wybierz *UART GPS*.

    1. Pozostaw *Port* ustawiony na */dev/ttyAMA0*

    1. Wybierz przycisk **Dodaj** aby utworzyć czujnik GPS na porcie `/dev/ttyAMA0`

    ![Ustawienia czujnika GPS](../../../../../translated_images/pl/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Czujnik GPS zostanie utworzony i pojawi się na liście czujników.

    ![Utworzony czujnik GPS](../../../../../translated_images/pl/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programowanie czujnika GPS

Można teraz zaprogramować wirtualne urządzenie IoT tak, aby korzystało z wirtualnego czujnika GPS.

### Zadanie — zaprogramuj czujnik GPS

Zaprogramuj aplikację czujnika GPS.

1. Upewnij się, że aplikacja `gps-sensor` jest otwarta w VS Code

1. Otwórz plik `app.py` plik

1. Dodaj poniższy kod na początku pliku `app.py` aby połączyć aplikację z CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Dodaj poniższy kod, aby zaimportować potrzebne biblioteki, w tym bibliotekę portu szeregowego CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ten kod importuje moduł `serial` z pakietu `counterfit_shims_serial` Pip. Następnie łączy się z portem `/dev/ttyAMA0` szeregowym — jest to adres portu szeregowego, którego wirtualny czujnik GPS używa jako portu UART.

1. Dodaj poniższy kod, aby odczytywać dane z portu szeregowego i wyświetlać wartości w konsoli:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Zdefiniowano funkcję o nazwie `print_gps_data` która wyświetla w konsoli przekazany jej wiersz.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Uruchom ten kod, używając innego terminala niż ten, w którym działa aplikacja CounterFit, aby aplikacja CounterFit pozostała uruchomiona.

1. W aplikacji CounterFit zmień wartość czujnika GPS. Możesz to zrobić na jeden z następujących sposobów:

    * Ustaw **Źródło** na `Lat/Lon`, a następnie ustaw konkretną szerokość i długość geograficzną oraz liczbę satelitów użytych do uzyskania pozycji GPS. Ta wartość zostanie wysłana tylko raz, więc zaznacz pole **Powtarzaj** aby dane były wysyłane ponownie co sekundę.

      ![Czujnik GPS z wybraną opcją szerokości i długości geograficznej](../../../../../translated_images/pl/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Ustaw **Źródło** na `NMEA` i dodaj zdania NMEA w polu tekstowym. Wszystkie te wartości zostaną wysłane, z opóźnieniem 1 sekundy przed każdym kolejnym zdaniem GGA (pozycji) możliwym do odczytania.

      ![Czujnik GPS z ustawionymi zdaniami NMEA](../../../../../translated_images/pl/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Możesz użyć narzędzia takiego jak [nmeagen.org](https://www.nmeagen.org) aby wygenerować te zdania, rysując trasę na mapie. Te wartości zostaną wysłane tylko raz, więc zaznacz pole **Powtarzaj** aby dane były wysyłane ponownie sekundę po wysłaniu wszystkich wartości.

    * Ustaw **Źródło** na Plik GPX i prześlij plik GPX zawierający lokalizacje na trasie. Pliki GPX można pobrać z wielu popularnych serwisów z mapami i trasami pieszymi, takich jak [AllTrails](https://www.alltrails.com/). Pliki te zawierają wiele lokalizacji GPS tworzących trasę, a czujnik GPS będzie zwracać każdą kolejną lokalizację w odstępach 1 sekundy.

      ![Czujnik GPS z ustawionym plikiem GPX](../../../../../translated_images/pl/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Te wartości zostaną wysłane tylko raz, więc zaznacz pole **Powtarzaj** aby dane były wysyłane ponownie sekundę po wysłaniu wszystkich wartości.

    Po skonfigurowaniu ustawień GPS wybierz przycisk **Ustaw** aby zapisać te wartości w czujniku.

1. Zobaczysz nieprzetworzone dane wyjściowe czujnika GPS, podobne do poniższych:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Ten kod znajdziesz w folderze [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program czujnika GPS działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->