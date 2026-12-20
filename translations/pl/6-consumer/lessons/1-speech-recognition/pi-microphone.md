# Konfiguracja mikrofonu i głośników — Raspberry Pi

W tej części lekcji podłączysz mikrofon i głośniki do Raspberry Pi.

## Sprzęt

Raspberry Pi wymaga mikrofonu.

Pi nie ma wbudowanego mikrofonu, więc trzeba podłączyć mikrofon zewnętrzny. Można to zrobić na kilka sposobów:

* Mikrofon USB
* Zestaw słuchawkowy USB
* Zestaw głośnomówiący USB typu all-in-one
* Adapter audio USB i mikrofon z wtykiem 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Nie wszystkie mikrofony Bluetooth są obsługiwane przez Raspberry Pi, więc w przypadku mikrofonu lub zestawu słuchawkowego Bluetooth mogą wystąpić problemy ze sparowaniem urządzenia lub przechwytywaniem dźwięku.

Raspberry Pi są wyposażone w gniazdo słuchawkowe 3,5 mm. Możesz podłączyć do niego słuchawki, zestaw słuchawkowy lub głośnik. Głośniki można też podłączyć przez:

* dźwięk HDMI przez monitor lub telewizor
* Głośniki USB
* Zestaw słuchawkowy USB
* Zestaw głośnomówiący USB typu all-in-one
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) z podłączonym głośnikiem — do gniazda 3,5 mm lub portu JST

## Podłączanie i konfigurowanie mikrofonu oraz głośników

Mikrofon i głośniki trzeba podłączyć i skonfigurować.

### Zadanie — podłączanie i konfigurowanie mikrofonu

1. Podłącz mikrofon w odpowiedni sposób. Na przykład podłącz go do jednego z portów USB.

1. Jeśli używasz ReSpeaker 2-Mics Pi HAT, możesz zdjąć nakładkę Grove Base HAT, a następnie zamontować w jej miejscu ReSpeaker HAT.

    ![Raspberry Pi z nakładką ReSpeaker HAT](../../../../../translated_images/pl/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Przycisk Grove będzie potrzebny w dalszej części lekcji, ale jest wbudowany w tę nakładkę, więc Grove Base HAT nie jest potrzebna.

    Po zamontowaniu nakładki trzeba zainstalować sterowniki. Zobacz [instrukcje wprowadzające Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) zawierające instrukcje instalacji sterowników.

    > ⚠️ W instrukcjach użyto `git` do sklonowania repozytorium. Jeśli na Twoim Pi nie masz zainstalowanego `git` , możesz go zainstalować, uruchamiając następujące polecenie:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Uruchom w terminalu następujące polecenie, bezpośrednio na Pi lub połączonym przez VS Code za pomocą zdalnej sesji SSH, aby wyświetlić informacje o podłączonym mikrofonie:

    ```sh
    arecord -l
    ```

    Zobaczysz listę podłączonych mikrofonów. Będzie ona wyglądać mniej więcej tak:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Jeśli masz tylko jeden mikrofon, powinna być widoczna tylko jedna pozycja. Konfigurowanie mikrofonów w systemie Linux może być kłopotliwe, dlatego najłatwiej używać tylko jednego mikrofonu i odłączyć pozostałe.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Zadanie — podłączanie i konfigurowanie głośnika

1. Podłącz głośniki w odpowiedni sposób.

1. Uruchom w terminalu następujące polecenie, bezpośrednio na Pi lub połączonym przez VS Code za pomocą zdalnej sesji SSH, aby wyświetlić informacje o podłączonych głośnikach:

    ```sh
    aplay -l
    ```

    Zobaczysz listę podłączonych głośników. Będzie ona wyglądać mniej więcej tak:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Zawsze będzie widoczny wpis `card 0: Headphones` , ponieważ jest to wbudowane gniazdo słuchawkowe. Jeśli podłączysz dodatkowe głośniki, na przykład głośnik USB, również będzie on widoczny na liście.

1. Jeśli używasz dodatkowego głośnika, a nie głośnika ani słuchawek podłączonych do wbudowanego gniazda słuchawkowego, musisz ustawić go jako domyślny. W tym celu uruchom następujące polecenie:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Spowoduje to otwarcie pliku konfiguracyjnego w `nano`, edytorze tekstowym działającym w terminalu. Za pomocą klawiszy strzałek przewiń w dół, aż znajdziesz następujący wiersz:

    ```output
    defaults.pcm.card 0
    ```

    Zmień wartość z `0` na numer karty, której chcesz użyć z listy wyświetlonej po uruchomieniu `aplay -l`. Na przykład w powyższym wyniku znajduje się druga karta dźwiękowa o nazwie `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, oznaczona numerem 1. Aby jej użyć, zmieniłbym wiersz na:

    ```output
    defaults.pcm.card 1
    ```

    Ustaw tę wartość na odpowiedni numer karty. Za pomocą klawiszy strzałek przejdź do numeru, a następnie usuń go i wpisz nowy, tak jak podczas edycji zwykłego pliku tekstowego.

1. Zapisz zmiany i zamknij plik, naciskając `Ctrl+x`. Naciśnij `y` , aby zapisać plik, a następnie `return` , aby potwierdzić nazwę pliku.

### Zadanie — testowanie mikrofonu i głośnika

1. Uruchom następujące polecenie, aby nagrać 5 sekund dźwięku przez mikrofon:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Gdy polecenie będzie wykonywane, wydawaj dźwięki do mikrofonu, na przykład mów, śpiewaj, beatboksuj, graj na instrumencie lub zrób cokolwiek innego, co przyjdzie Ci do głowy.

1. Po 5 sekundach nagrywanie się zakończy. Uruchom następujące polecenie, aby odtworzyć nagranie:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Usłyszysz odtwarzany przez głośniki dźwięk. W razie potrzeby dostosuj głośność głośnika.

1. Jeśli chcesz zmienić głośność wbudowanego portu mikrofonu lub wzmocnienie mikrofonu, możesz użyć narzędzia `alsamixer` . Więcej informacji o tym narzędziu znajdziesz na stronie [stronie podręcznika systemowego Linux dla alsamixer](https://linux.die.net/man/1/alsamixer)

1. Jeśli podczas odtwarzania dźwięku wystąpią błędy, sprawdź, którą kartę ustawiono jako `defaults.pcm.card` w pliku `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->