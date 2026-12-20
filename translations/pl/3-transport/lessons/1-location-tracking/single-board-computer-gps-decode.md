# Dekodowanie danych GPS — wirtualny sprzęt IoT i Raspberry Pi

W tej części lekcji zdekodujesz komunikaty NMEA odczytane z czujnika GPS przez Raspberry Pi lub wirtualne urządzenie IoT oraz wyodrębnisz szerokość i długość geograficzną.

## Dekodowanie danych GPS

Po odczytaniu surowych danych NMEA z portu szeregowego można je zdekodować za pomocą biblioteki NMEA typu open source.

### Zadanie — dekodowanie danych GPS

Zaprogramuj urządzenie tak, aby dekodowało dane GPS.

1. Otwórz `gps-sensor` projekt, jeśli nie jest już otwarty

1. Zainstaluj `pynmea2` pakiet Pip. Zawiera on kod do dekodowania komunikatów NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Dodaj poniższy kod do instrukcji importu w `app.py` pliku, aby zaimportować `pynmea2` moduł:

    ```python
    import pynmea2
    ```

1. Zastąp zawartość pliku `print_gps_data` funkcji następującym kodem:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Ten kod użyje biblioteki `pynmea2` do parsowania wiersza odczytanego z portu szeregowego UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Uruchom kod. Jeśli korzystasz z wirtualnego urządzenia IoT, upewnij się, że aplikacja CounterFit jest uruchomiona i że dane GPS są wysyłane.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Ten kod znajdziesz w folderze [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) lub w folderze [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) zawartym w folderze.

😀 Program czujnika GPS z dekodowaniem danych działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->