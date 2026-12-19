# Odczyt danych GPS — Raspberry Pi

W tej części lekcji dodasz do Raspberry Pi czujnik GPS i odczytasz z niego wartości.

## Sprzęt

Raspberry Pi potrzebuje czujnika GPS.

Użyjesz czujnika [Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Można go połączyć z kilkoma systemami GPS, aby szybko i dokładnie określić pozycję. Czujnik składa się z 2 części — podstawowej elektroniki oraz zewnętrznej anteny połączonej cienkim przewodem, która odbiera fale radiowe z satelitów.

To czujnik UART, który przesyła dane GPS przez UART.

## Podłącz czujnik GPS

Czujnik GPS Grove można podłączyć do Raspberry Pi.

### Zadanie — podłącz czujnik GPS

Podłącz czujnik GPS.

![Czujnik GPS Grove](../../../../../translated_images/pl/grove-gps-sensor.247943bf69b03f0d.webp)

1. Włóż jeden koniec przewodu Grove do gniazda czujnika GPS. Można go włożyć tylko w jednym kierunku.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do gniazda UART oznaczonego **UART** na nakładce Grove Base podłączonej do Pi. To gniazdo znajduje się w środkowym rzędzie, po stronie bliższej gniazdu karty SD, na drugim końcu niż porty USB i gniazdo Ethernet.

    ![Czujnik GPS Grove podłączony do gniazda UART](../../../../../translated_images/pl/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Umieść czujnik GPS tak, aby dołączona antena miała widok na niebo — najlepiej przy otwartym oknie lub na zewnątrz. Łatwiej uzyskać wyraźny sygnał, gdy nic nie zasłania anteny.

## Zaprogramuj czujnik GPS

Możesz teraz zaprogramować Raspberry Pi, aby korzystało z podłączonego czujnika GPS.

### Zadanie — zaprogramuj czujnik GPS

Zaprogramuj urządzenie.

1. Włącz Pi i poczekaj, aż się uruchomi

1. Czujnik GPS ma 2 diody LED — niebieska miga podczas przesyłania danych, a zielona miga co sekundę podczas odbierania danych z satelitów. Upewnij się, że po włączeniu Pi miga niebieska dioda. Po kilku minutach zacznie migać zielona dioda — jeśli tak się nie stanie, może być konieczne przestawienie anteny.

1. Uruchom VS Code bezpośrednio na Pi albo połącz się za pomocą rozszerzenia Remote SSH.

    > ⚠️ W razie potrzeby zajrzyj do [instrukcji konfiguracji i uruchamiania VS Code z lekcji 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. W nowszych wersjach Raspberry Pi obsługujących Bluetooth występuje konflikt między portem szeregowym używanym przez Bluetooth a portem używanym przez gniazdo Grove UART. Aby go rozwiązać, wykonaj następujące czynności:

    1. W terminalu VS Code edytuj plik `/boot/config.txt` za pomocą `nano`, wbudowanego edytora tekstu działającego w terminalu. Użyj następującego polecenia:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Tego pliku nie można edytować w VS Code, ponieważ musisz użyć `sudo` uprawnień, czyli podwyższonych uprawnień. VS Code nie działa z tymi uprawnieniami.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Możesz wklejać tekst za pomocą standardowych skrótów klawiaturowych na swoim urządzeniu (`Ctrl+v` w systemie Windows, Linux lub Raspberry Pi OS, `Cmd+v` w systemie macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ten plik zawiera szereg par klucz/wartość oddzielonych spacjami. Usuń wszystkie pary klucz/wartość dla klucza `console`. Prawdopodobnie będą wyglądać mniej więcej tak:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Do tych wpisów możesz przejść za pomocą klawiszy strzałek, a następnie usunąć je, używając standardowych `del` lub `backspace` klawiszy.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Nowa wersja będzie wyglądać tak:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Wykonaj powyższe czynności, aby zapisać ten plik i zamknąć nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. W terminalu utwórz nowy folder w katalogu `pi` domowym użytkownika o nazwie `gps-sensor`. Utwórz w tym folderze plik o nazwie `app.py`.

1. Otwórz ten folder w VS Code

1. Moduł GPS wysyła dane UART przez port szeregowy. Zainstaluj pakiet `pyserial` Pip, aby komunikować się z portem szeregowym z poziomu kodu Python:

    ```sh
    pip3 install pyserial
    ```

1. Dodaj poniższy kod do pliku `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Ten kod importuje moduł `serial` z pakietu `pyserial` Pip. Następnie łączy się z portem szeregowym `/dev/ttyAMA0` — to adres portu szeregowego używanego przez gniazdo UART nakładki Grove Pi Base Hat. Następnie usuwa wszystkie istniejące dane z tego połączenia szeregowego.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Uruchom ten kod. Zobaczysz surowe dane wyjściowe z czujnika GPS, podobne do poniższych:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Jeśli podczas zatrzymywania i ponownego uruchamiania kodu wystąpi jeden z poniższych błędów, dodaj blok `try - except` do pętli while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Ten kod znajdziesz w folderze [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Program obsługujący czujnik GPS działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->