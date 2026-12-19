# Przewodnik rozwiązywania problemów

Ten przewodnik pomoże Ci rozwiązać typowe problemy występujące podczas pracy z programem nauczania IoT dla początkujących. Problemy uporządkowano według kategorii, aby ułatwić nawigację.

## Spis treści

- [Problemy z instalacją](#installation-issues)
  - [Instalacja Pythona](#python-installation)
  - [VS Code i rozszerzenia](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Biblioteki Grove](#grove-libraries)
- [Problemy sprzętowe](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Urządzenie wirtualne (CounterFit)](#virtual-device-counterfit)
- [Problemy z łącznością](#connectivity-issues)
  - [Połączenie Wi-Fi](#wifi-connection)
  - [Usługi w chmurze](#cloud-services)
  - [MQTT](#mqtt)
- [Problemy z czujnikami i elementami wykonawczymi](#sensor-and-actuator-issues)
  - [Czujniki Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon i głośnik](#microphone-and-speaker)
- [Problemy ze środowiskiem programistycznym](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Wirtualne środowiska Pythona](#python-virtual-environments)
  - [Zależności](#dependencies)
- [Problemy z wydajnością](#performance-issues)
- [Typowe komunikaty o błędach](#common-error-messages)
- [Uzyskiwanie pomocy](#getting-help)

---

## Problemy z instalacją

### Instalacja Pythona

#### Problem: wersja Pythona jest zbyt stara
**Błąd:** `Python 3.6 or higher is required`

**Rozwiązanie:**
1. Pobierz najnowszą wersję Pythona 3 ze strony [python.org](https://www.python.org/downloads/)
2. Podczas instalacji w systemie Windows zaznacz opcję „Add Python to PATH”
3. Sprawdź instalację:
   ```bash
   python3 --version
   ```

#### Problem: wiele wersji Pythona powoduje konflikty
**Objawy:** Uruchamiana jest niewłaściwa wersja Pythona, a pakiety są instalowane w niewłaściwej lokalizacji

**Rozwiązanie:**
- **Windows:** Użyj `py -3` zamiast `python` aby jawnie wywołać Pythona 3
- **macOS/Linux:** Użyj `python3` zamiast `python`
- Zawsze twórz i używaj w projektach środowisk wirtualnych

#### Problem: nie znaleziono polecenia pip
**Błąd:** `'pip' is not recognized as an internal or external command`

**Rozwiązanie:**
1. Spróbuj użyć `pip3` zamiast `pip`
2. Możesz też użyć `python -m pip` lub `python3 -m pip`
3. Upewnij się, że Python został dodany do PATH (zainstaluj ponownie Pythona i zaznacz tę opcję)

### VS Code i rozszerzenia

#### Problem: rozszerzenie Pylance nie działa
**Objawy:** Brak funkcji IntelliSense dla Pythona, uzupełniania kodu lub sprawdzania typów

**Rozwiązanie:**
1. Otwórz paletę poleceń VS Code (`Ctrl+Shift+P` lub `Cmd+Shift+P`)
2. Uruchom polecenie „Python: Select Interpreter”
3. Wybierz właściwy interpreter Pythona (środowisko wirtualne, jeśli jest używane)
4. Załaduj ponownie okno VS Code

#### Problem: VS Code nie wykrywa środowiska wirtualnego
**Objawy:** Wybrano niewłaściwy interpreter Pythona

**Rozwiązanie:**
1. Upewnij się, że środowisko wirtualne zostało aktywowane w terminalu
2. Otwórz paletę poleceń i uruchom polecenie „Python: Select Interpreter”
3. Wybierz interpreter z folderu `.venv` folderu
4. Sprawdź pasek stanu (w lewym dolnym rogu) wyświetla prawidłową wersję Pythona

### PlatformIO (Wio Terminal)

#### Problem: instalacja PlatformIO kończy się niepowodzeniem
**Błąd:** Różne błędy podczas instalacji PlatformIO

**Rozwiązanie:**
1. Upewnij się, że VS Code jest aktualne
2. Zainstaluj rozszerzenie C/C++ najpierw
3. Po zainstalowaniu PlatformIO uruchom ponownie VS Code
4. Sprawdź połączenie internetowe (PlatformIO pobiera duże pliki)

#### Problem: PlatformIO nie wykrywa płytki
**Objawy:** Nie można przesłać kodu do Wio Terminal

**Rozwiązanie:**
1. Spróbuj użyć innego kabla USB (niektóre kable służą wyłącznie do ładowania)
2. Sprawdź Menedżera urządzeń (Windows) lub `ls /dev/tty*` (macOS/Linux)
3. Zainstaluj lub zaktualizuj sterowniki USB
4. Spróbuj użyć innego portu USB
5. Przesuń szybko dwukrotnie przełącznik zasilania Wio Terminal, aby włączyć tryb bootloadera

#### Problem: błędy kompilacji w PlatformIO
**Błąd:** `fatal error: Arduino.h: No such file or directory`

**Rozwiązanie:**
1. Usuń folder `.pio` w projekcie
2. Uruchom polecenie „PlatformIO: Rebuild” z palety poleceń
3. Upewnij się, że `platformio.ini` zawiera prawidłową konfigurację płytki:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Biblioteki Grove

#### Problem: nie można zaimportować biblioteki Grove na Raspberry Pi
**Błąd:** `ModuleNotFoundError: No module named 'grove'`

**Rozwiązanie:**
1. Zainstaluj ponownie biblioteki Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Jeśli używasz środowiska wirtualnego, może być konieczna instalacja globalna lub skopiowanie bibliotek
3. Sprawdź, czy funkcja I2C jest włączona: `sudo raspi-config nonint do_i2c 0`

#### Problem: nie wykryto czujnika Grove
**Błąd:** `IOError: [Errno 121] Remote I/O error`

**Rozwiązanie:**
1. Sprawdź fizyczne połączenia (upewnij się, że kabel Grove jest wsunięty do końca)
2. Sprawdź, czy czujnik jest podłączony do właściwego portu (analogowego, cyfrowego, I2C lub UART)
3. Uruchom `i2cdetect -y 1` aby sprawdzić, czy urządzenie pojawia się na magistrali I2C
4. Spróbuj użyć innego kabla Grove
5. Upewnij się, że Grove Base Hat jest prawidłowo osadzony na pinach GPIO Raspberry Pi

---

## Problemy sprzętowe

### Raspberry Pi

#### Problem: Raspberry Pi nie uruchamia się
**Objawy:** Brak obrazu, brak aktywności diod LED lub ekran z tęczowym wzorem

**Rozwiązanie:**
1. **Sprawdź zasilacz:** Użyj oficjalnego zasilacza USB-C 5 V 3 A do Pi 4
2. **Problemy z kartą SD:** 
   - Sformatuj kartę SD i ponownie zainstaluj Raspberry Pi OS
   - Spróbuj użyć innej karty SD (korzystaj z zalecanych marek)
   - Upewnij się, że karta SD jest prawidłowo włożona
3. **Sprawdź połączenie HDMI:** Wypróbuj oba porty HDMI w Pi 4; użyj portu HDMI położonego najbliżej zasilania

#### Problem: nie można połączyć się z Raspberry Pi przez SSH
**Objawy:** Odmowa połączenia lub przekroczenie limitu czasu

**Rozwiązanie:**
1. Włącz SSH:
   - Podczas zapisywania obrazu na karcie SD za pomocą Raspberry Pi Imager skonfiguruj SSH w opcjach zaawansowanych
   - Możesz też utworzyć pusty plik o nazwie `ssh` (bez rozszerzenia) na partycji rozruchowej
2. Znajdź adres IP Pi:
   - Sprawdź urządzenia podłączone do routera
   - Użyj `ping raspberrypi.local` (jeśli mDNS działa)
   - Użyj narzędzi do skanowania sieci, takich jak `nmap` lub Angry IP Scanner
3. Sprawdź sieć:
   - Upewnij się, że Pi znajduje się w tej samej sieci co komputer
   - Spróbuj połączenia Ethernet zamiast Wi-Fi
4. Sprawdź nazwę użytkownika/hasło (domyślnie: nazwa użytkownika `pi`, hasło `raspberry`)

#### Problem: nie rozpoznano Grove Base Hat
**Objawy:** Czujniki nie działają, błędy I2C

**Rozwiązanie:**
1. Upewnij się, że Base Hat jest prawidłowo osadzony na wszystkich pinach GPIO
2. Sprawdź, czy piny Pi lub Base Hat nie są wygięte
3. Włącz interfejs I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Sprawdź, czy I2C działa: `i2cdetect -y 1`

#### Problem: Raspberry Pi działa wolno
**Objawy:** Powolny interfejs użytkownika, wolna reakcja

**Rozwiązanie:**
1. Sprawdź szybkość karty SD (użyj karty klasy 10 lub szybszej albo dysku SSD podłączanego przez USB)
2. Zwolnij miejsce na dysku: `df -h` aby sprawdzić, usuń niepotrzebne pliki
3. Zmniejsz pamięć GPU w `raspi-config` jeśli nie używasz kamery/intensywnie korzystającej z wyświetlacza
4. Zamknij niepotrzebne aplikacje
5. Jeśli używasz Pi 3 lub starszego modelu, rozważ wymianę na Pi 4 z większą ilością pamięci RAM

### Wio Terminal

#### Problem: ekran Wio Terminal pozostaje pusty
**Objawy:** Brak obrazu po przesłaniu kodu

**Rozwiązanie:**
1. Sprawdź, czy kod inicjuje wyświetlacz (TFT_eSPI bibliotekę)
2. Zaktualizuj oprogramowanie układowe Wio Terminal ze strony [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Dodaj kod inicjujący wyświetlacz:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Spróbuj przesłać przykładowy szkic z PlatformIO, aby przetestować sprzęt

#### Problem: Wi-Fi nie działa w Wio Terminal
**Objawy:** Nie można połączyć się z Wi-Fi, błędy sieci

**Rozwiązanie:**
1. **Zaktualizuj oprogramowanie układowe Wi-Fi:** Postępuj zgodnie z [przewodnikiem aktualizacji oprogramowania układowego Wi-Fi w Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Sprawdź dane logowania do Wi-Fi:** Upewnij się, że SSID i hasło są prawidłowe
3. **Pasmo Wi-Fi:** Wio Terminal obsługuje tylko Wi-Fi 2,4 GHz (a nie 5 GHz)
4. **Siła sygnału:** Podejdź bliżej routera
5. **Ustawienia routera:** Niektóre sieci korporacyjne/WPA-Enterprise mogą nie działać

#### Problem: komputer nie rozpoznaje Wio Terminal
**Objawy:** Nie wykryto urządzenia USB

**Rozwiązanie:**
1. **Spróbuj użyć innego kabla USB:** Użyj kabla do przesyłania danych, a nie kabla służącego wyłącznie do ładowania
2. **Włącz tryb bootloadera:** Przesuń szybko dwukrotnie przełącznik zasilania w dół
   - Niebieska dioda LED powinna pulsować, a urządzenie powinno pojawić się jako „Arduino” w Menedżerze urządzeń
3. **Zainstaluj sterowniki (Windows):**
   - Pobierz i zainstaluj [sterownik USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Spróbuj użyć innego portu USB:** Unikaj koncentratorów USB, podłącz urządzenie bezpośrednio
5. **Zaktualizuj sterowniki USB systemu**

#### Problem: czujniki nie działają w Wio Terminal
**Objawy:** Czujniki Grove nie odczytują danych

**Rozwiązanie:**
1. Sprawdź połączenia kabli Grove
2. Upewnij się, że używasz właściwego portu Grove (lewego lub prawego)
3. Dołącz właściwe biblioteki czujnika
4. Sprawdź wymagania czujnika dotyczące zasilania
5. Przetestuj czujnik przykładowym kodem z biblioteki

### Urządzenie wirtualne (CounterFit)

#### Problem: aplikacja CounterFit nie uruchamia się
**Błąd:** Różne błędy Pythona podczas uruchamiania CounterFit

**Rozwiązanie:**
1. Upewnij się, że środowisko wirtualne jest aktywne
2. Zainstaluj/ponownie zainstaluj CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Sprawdź, czy port 5000 nie jest już używany:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Zakończ proces używający portu 5000 lub użyj innego portu:
   ```bash
   counterfit --port 5001
   ```

#### Problem: nie można połączyć się z CounterFit z poziomu kodu
**Błąd:** Odmowa połączenia lub przekroczenie limitu czasu

**Rozwiązanie:**
1. Sprawdź, czy CounterFit działa: otwórz w przeglądarce adres `http://127.0.0.1:5000`
2. Sprawdź, czy adres URL połączenia w kodzie odpowiada adresowi CounterFit
3. Upewnij się, że zapora sieciowa nie blokuje połączenia
4. Spróbuj ponownie uruchomić aplikację CounterFit i swój kod

#### Problem: czujniki nie pojawiają się w CounterFit
**Objawy:** Utworzone czujniki nie są widoczne w interfejsie CounterFit

**Rozwiązanie:**
1. Utwórz czujniki w interfejsie CounterFit przed uruchomieniem kodu
2. Odśwież stronę przeglądarki
3. Sprawdź, czy typ czujnika odpowiada temu, którego oczekuje kod
4. Wyczyść pamięć podręczną przeglądarki

---

## Problemy z łącznością

### Połączenie Wi-Fi

#### Problem: urządzenie nie może połączyć się z Wi-Fi
**Objawy:** Przekroczenie limitu czasu połączenia, nieudane uwierzytelnianie

**Rozwiązanie:**
1. **Sprawdź SSID i hasło:** Upewnij się, że dane logowania są prawidłowe
2. **Pasmo Wi-Fi:** Większość urządzeń IoT obsługuje tylko Wi-Fi 2,4 GHz (a nie 5 GHz)
3. **Ustawienia routera:**
   - Wyłącz izolację punktów dostępowych, jeśli jest włączona
   - Użyj zabezpieczeń WPA2-PSK (unikaj WPA3, WEP i sieci otwartych)
   - Upewnij się, że DHCP jest włączone
4. **Ukryte sieci:** Jeśli SSID jest ukryte, może być konieczne jego jawne skonfigurowanie
5. **Siła sygnału:** Przenieś urządzenie bliżej routera
6. **Zakłócenia:** Inne urządzenia, kuchenki mikrofalowe lub ściany mogą powodować zakłócenia

#### Problem: połączenie Wi-Fi często się rozłącza
**Objawy:** Przerywana łączność

**Rozwiązanie:**
1. Sprawdź stabilność routera i rozważ jego ponowne uruchomienie
2. Zaktualizuj oprogramowanie układowe urządzenia
3. Użyj statycznego adresu IP zamiast DHCP
4. Zmniejsz odległość od routera lub dodaj wzmacniacz sygnału Wi-Fi
5. Sprawdź, czy inne urządzenia nie powodują zakłóceń
6. Upewnij się, że zasilacz ma odpowiednią moc (zwłaszcza w przypadku Raspberry Pi)

### Usługi w chmurze

#### Problem: nie można połączyć się z Azure IoT Hub
**Błąd:** Nieudane uwierzytelnianie, odmowa połączenia

**Rozwiązanie:**
1. **Sprawdź dane logowania:**
   - Sprawdź, czy parametry połączenia są prawidłowe
   - Upewnij się, że parametry połączenia nie zawierają dodatkowych spacji ani znaków nowej linii
2. **Sprawdź rejestrację urządzenia:** Urządzenie musi być zarejestrowane w IoT Hub
3. **Zapora sieciowa/serwer proxy:** Upewnij się, że wychodzące połączenia MQTT na (porcie 8883) lub HTTPS na (porcie 443) są dozwolone
4. **Region IoT Hub:** Upewnij się, że IoT Hub działa i nie znajduje się w innym regionie, co mogłoby powodować opóźnienia
5. **Limity przydziału:** Sprawdź, czy nie zostały przekroczone limity bezpłatnego planu
6. **Testowanie połączenia:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions nie są uruchamiane
**Objawy:** Wysłano wiadomości, ale funkcja się nie uruchamia

**Rozwiązanie:**
1. Sprawdź, czy aplikacja Function App działa (i nie jest zatrzymana)
2. Sprawdź parametry połączenia w ustawieniach Function App
3. Sprawdź dzienniki funkcji w Azure Portal
4. Upewnij się, że punkt końcowy zgodny z Event Hub jest prawidłowo skonfigurowany
5. Sprawdź, czy format wiadomości odpowiada oczekiwaniom funkcji
6. Sprawdź plan usługi Function App (konsumpcyjny czy dedykowany)

### MQTT

#### Problem: nie można nawiązać połączenia MQTT
**Błąd:** Odmowa połączenia, uwierzytelnianie nie powiodło się

**Rozwiązanie:**
1. **Adres brokera:** Sprawdź, czy adres URL brokera/i adres IP są poprawne
2. **Port:** Sprawdź numer portu (1883 dla połączenia nieszyfrowanego, 8883 dla TLS)
3. **Uwierzytelnianie:** Sprawdź nazwę użytkownika/i hasło, jeśli jest wymagane
4. **TLS/SSL:** Upewnij się, że certyfikaty są prawidłowe i zaufane
5. **Zapora sieciowa:** Sprawdź, czy port nie jest zablokowany
6. **Przetestuj za pomocą klienta MQTT:** Użyj MQTT Explorer lub mosquitto_pub/sub do testowania

#### Problem: nie otrzymano wiadomości MQTT
**Objawy:** Wiadomości są publikowane, ale subskrybenci ich nie otrzymują

**Rozwiązanie:**
1. **Nazwy tematów:** Sprawdź, czy temat subskrybenta dokładnie odpowiada tematowi wydawcy
2. **Poziom QoS:** Spróbuj użyć QoS 1 lub 2 zamiast 0
3. **Symbole wieloznaczne:** Sprawdź, czy symbole wieloznaczne w tematach są używane prawidłowo (`+` dla pojedynczego poziomu, `#` dla wielu poziomów)
4. **Wiadomości zachowane:** Wydawca może ustawić flagę retain, aby zachować ostatnią wiadomość
5. **Czas nawiązania połączenia:** Upewnij się, że subskrybent łączy się przed opublikowaniem wiadomości

---

## Problemy z czujnikami i elementami wykonawczymi

### Czujniki Grove

#### Problem: czujnik zwraca nieprawidłowe wartości
**Objawy:** Odczyty wynoszą 0, -1 lub są bezsensowne

**Rozwiązanie:**
1. **Sprawdź połączenia:** Upewnij się, że czujnik jest prawidłowo podłączony
2. **Właściwy port:** Sprawdź, czy czujnik jest podłączony do właściwego typu portu:
   - Czujniki analogowe → porty analogowe (A0, A2, A4)
   - Czujniki cyfrowe → porty cyfrowe (D5, D16, D18 itd.)
   - Czujniki I2C → porty I2C
3. **Kalibracja:** Niektóre czujniki wymagają kalibracji (wilgotność gleby, światło)
4. **Odłącz i podłącz ponownie zasilanie:** Odłącz czujnik i podłącz go ponownie
5. **Dokumentacja czujnika:** Sprawdź specyfikację i wymagania czujnika

#### Problem: pojemnościowy czujnik wilgotności gleby stale wskazuje mokrą glebę
**Objawy:** Czujnik wskazuje wysoką wilgotność, nawet gdy gleba jest sucha

**Rozwiązanie:**
1. **Wymagana kalibracja:** Czujniki gleby wymagają kalibracji:
   - Odczytaj wartość na powietrzu (wartość bazowa dla suchej gleby)
   - Odczytaj wartość w wodzie (wartość bazowa dla mokrej gleby)
   - Przypisz odczyty do zakresu między tymi wartościami
2. **Sprawdź powłokę czujnika:** Czujniki wilgotności mogą ulec uszkodzeniu, jeśli powłoka zostanie naruszona
3. **Umiejscowienie:** Upewnij się, że czujnik jest całkowicie umieszczony w glebie

#### Problem: czujnik temperatury/i wilgotności
**Objawy:** DHT11/DHT22 pokazuje nieprawidłową temperaturę lub wilgotność

**Rozwiązanie:**
1. **Umiejscowienie czujnika:** Unikaj bezpośredniego światła słonecznego, źródeł ciepła i przepływu powietrza
2. **Czas nagrzewania:** Odczekaj 2 sekundy po włączeniu zasilania, zanim odczytasz dane z czujnika
3. **Częstotliwość odczytu:** Czujniki DHT wymagają przerwy między odczytami (co najmniej 2 sekundy)
4. **Sprawdź, czy nie doszło do kondensacji:** Może ona wpływać na odczyty
5. **Jakość czujnika:** DHT11 jest mniej dokładny niż DHT22

### Kamera

#### Problem: kamera nie jest wykrywana na Raspberry Pi
**Błąd:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Rozwiązanie:**
1. **Włącz interfejs kamery:**
   ```bash
   sudo raspi-config
   ```
   Przejdź do Interface Options → Camera → Enable
2. **Sprawdź taśmę połączeniową:** Upewnij się, że przewód kamery jest prawidłowo podłączony
   - Niebieska strona jest skierowana w stronę portów USB w Pi Zero
   - Niebieska strona jest skierowana na zewnątrz, z dala od portów USB w Pi 4
3. **Zaktualizuj oprogramowanie układowe:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Przetestuj kamerę:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: niska jakość zdjęć z kamery
**Objawy:** Rozmazane, ciemne lub prześwietlone zdjęcia

**Rozwiązanie:**
1. **Ostrość:** Usuń folię ochronną z obiektywu i ustaw ostrość, jeśli można ją regulować
2. **Oświetlenie:** Zapewnij odpowiednie oświetlenie
3. **Ustawienia kamery:** Dostosuj ekspozycję, ISO i balans bieli w kodzie
4. **Stabilność:** Utrzymuj kamerę w stabilnej pozycji; w razie potrzeby użyj statywu
5. **Rozdzielczość:** Nie przekraczaj maksymalnej rozdzielczości kamery

### Mikrofon i głośnik

#### Problem: brak wejścia audio/lub wyjścia audio
**Objawy:** Mikrofon nie nagrywa, a głośnik nie odtwarza dźwięku

**Rozwiązanie:**
1. **Sprawdź połączenia:** Sprawdź, czy urządzenia audio są prawidłowo podłączone
2. **Przetestuj sprzęt:**
   - Głośnik: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` aby wyświetlić listę, `arecord test.wav` aby nagrać
3. **Ustawienia głośności:** Sprawdź i dostosuj głośność:
   ```bash
   alsamixer
   ```
4. **Wybierz urządzenie audio:** Określ właściwe urządzenie audio w kodzie
5. **Problemy ze sterownikami:** Zaktualizuj ALSA lub ponownie zainstaluj sterowniki audio

#### Problem: nakładka ReSpeaker nie działa
**Objawy:** Urządzenie audio nie jest wykrywane

**Rozwiązanie:**
1. **Zainstaluj sterowniki:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Sprawdź instalację:** `arecord -l` powinno wyświetlić ReSpeaker
3. **Zaktualizuj oprogramowanie układowe:** Niektóre wersje Pi OS wymagają aktualizacji sterowników
4. **Sprawdź osadzenie:** Upewnij się, że nakładka jest prawidłowo podłączona do pinów GPIO

---

## Problemy ze środowiskiem programistycznym

### VS Code

#### Problem: terminal nie aktywuje automatycznie środowiska wirtualnego
**Objawy:** Terminal się otwiera, ale środowisko venv nie jest aktywowane

**Rozwiązanie:**
1. **Ustaw interpreter języka Python:** Paleta poleceń → „Python: Select Interpreter” → wybierz venv
2. **Uruchom ponownie VS Code** po wybraniu interpretera
3. **Sprawdź ustawienia:** W `settings.json`dodaj:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: kod nie działa na urządzeniu
**Objawy:** Kod działa, ale na urządzeniu nic się nie dzieje

**Rozwiązanie:**
1. **Sprawdź, czy kod został zapisany** (sprawdź kropkę na karcie pliku)
2. **Sprawdź, która wersja Pythona jest uruchomiona:** `which python` lub `where python`
3. **W przypadku Wio Terminal:** Upewnij się, że kod został przesłany za pomocą PlatformIO (kliknij przycisk przesyłania)
4. **W przypadku Raspberry Pi:** Połącz się z Pi przez SSH i uruchom tam kod
5. **Sprawdź okno wyjściowe** pod kątem błędów

#### Problem: IntelliSense nie wyświetla funkcji biblioteki
**Objawy:** Brak autouzupełniania dla zaimportowanych modułów

**Rozwiązanie:**
1. Upewnij się, że biblioteka jest zainstalowana w bieżącym środowisku
2. Ponownie załaduj okno VS Code
3. Sprawdź, czy wybrano właściwy interpreter języka Python
4. Zainstaluj pliki stubów typów, jeśli są dostępne: `pip install types-<library-name>`

### Środowiska wirtualne języka Python

#### Problem: nie można utworzyć środowiska wirtualnego
**Błąd:** `The virtual environment was not created successfully`

**Rozwiązanie:**
1. **Zainstaluj moduł venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: powinien być dołączony do Pythona
   - Windows: ponownie zainstaluj Pythona ze wszystkimi składnikami
2. **Sprawdź instalację Pythona:** Upewnij się, że Python jest prawidłowo zainstalowany
3. **Użyj pełnej ścieżki:** Spróbuj użyć `python3 -m venv .venv` z jawnym wywołaniem python3

#### Problem: pakiety zostały zainstalowane w niewłaściwej lokalizacji
**Objawy:** Błąd importu po zainstalowaniu pakietu

**Rozwiązanie:**
1. **Sprawdź, czy środowisko venv jest aktywowane:** W wierszu polecenia powinna być widoczna `(.venv)`
2. **Sprawdź lokalizację pip:** `which pip` powinno wskazywać na `.venv/bin/pip`
3. **Zainstaluj ponownie w venv:** Aktywuj venv, a następnie `pip install <package>`
4. **Nie używaj sudo z pip** w środowisku wirtualnym

#### Problem: środowisko wirtualne nie jest przenośne
**Objawy:** Venv nie działa po przeniesieniu ani na innym komputerze

**Rozwiązanie:**
1. **Nie przenoś środowisk venv:** Usuń i utwórz ponownie w nowej lokalizacji
2. **Użyj requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Utwórz ponownie środowisko venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Zależności

#### Problem: instalacja pakietu nie powiodła się
**Błąd:** Różne błędy pip podczas instalacji

**Rozwiązanie:**
1. **Zaktualizuj pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Zainstaluj narzędzia do kompilacji:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: zainstaluj Visual Studio Build Tools
3. **Sprawdź połączenie internetowe**
4. **Spróbuj użyć innego indeksu pakietów:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Zainstaluj konkretną wersję:** `pip install <package>==<version>`

#### Problem: konflikty zależności
**Błąd:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Rozwiązanie:**
1. **Użyj nowego środowiska wirtualnego** dla każdego projektu
2. **Zaktualizuj pakiety:** `pip install --upgrade <package>`
3. **Sprawdź wymagania:** Użyj `pip check` aby znaleźć konflikty
4. **Zainstaluj zgodne wersje:** Określ zakresy wersji w pliku requirements.txt

---

## Problemy z wydajnością

### Problem: kod działa wolno
**Objawy:** Opóźnienia, przekroczenia limitu czasu, brak reakcji

**Rozwiązanie:**
1. **Zmniejsz częstotliwość odczytów z czujników:** Nie odczytuj danych z czujników zbyt często
2. **Optymalizuj pętle:** Unikaj aktywnego oczekiwania, używaj funkcji sleep() lub opóźnień
3. **Problemy z pamięcią:**
   - Zamknij niepotrzebne aplikacje
   - Zwolnij miejsce w pamięci masowej
   - Monitoruj za pomocą `top` lub `htop` na Pi
4. **Szybkość karty SD:** Użyj szybszej karty SD lub dysku SSD w Raspberry Pi
5. **Opóźnienia sieciowe:** Używaj operacji asynchronicznych w wywołaniach sieciowych

### Problem: błędy braku pamięci
**Błąd:** `MemoryError` lub zawieszanie się systemu

**Rozwiązanie:**
1. **W przypadku Raspberry Pi:**
   - Zamknij niepotrzebne aplikacje
   - Zwiększ przestrzeń wymiany
   - Użyj lżejszego systemu operacyjnego (wersji Lite)
   - Zwiększ ilość pamięci RAM (Pi 4 jest dostępny z 2,/4/4 lub 8 GB pamięci)
2. **W przypadku Wio Terminal:**
   - Zmniejsz rozmiary buforów
   - Używaj mniejszych obrazów
   - Zoptymalizuj użycie ciągów znaków
   - Sprawdź, czy nie ma wycieków pamięci (niezwolnionej pamięci)

### Problem: utrata lub uszkodzenie danych
**Objawy:** Brakujące wiadomości, uszkodzone pliki

**Rozwiązanie:**
1. **Problemy z kartą SD:**
   - Używaj wysokiej jakości kart SD (unikaj tanich/podróbek)
   - Regularnie twórz kopie zapasowe
   - Prawidłowe zamykanie systemu (nie odłączaj zasilania)
2. **Przepełnienie bufora:** Zwiększ rozmiary buforów w kodzie
3. **Niezawodność sieci:** Zaimplementuj ponawianie prób i obsługę błędów
4. **Jakość usług:** W przypadku ważnych wiadomości używaj MQTT QoS 1 lub 2

---

## Typowe komunikaty o błędach

### `ModuleNotFoundError: No module named 'X'`
**Przyczyna:** Pakiet nie jest zainstalowany lub środowisko wirtualne nie jest aktywowane

**Rozwiązanie:**
```bash
pip install X
```
Najpierw upewnij się, że środowisko wirtualne jest aktywowane.

### `Permission denied` w systemie Linux/macOS
**Przyczyna:** Wymagane są podwyższone uprawnienia lub występuje problem z uprawnieniami do pliku

**Rozwiązanie:**
- W przypadku operacji systemowych: użyj `sudo`
- W przypadku pip: NIE używaj sudo z venv; najpierw aktywuj venv
- W przypadku portu szeregowego: dodaj użytkownika do grupy dialout: `sudo usermod -a -G dialout $USER`, a następnie wyloguj się/i zaloguj ponownie

### `OSError: [Errno 98] Address already in use`
**Przyczyna:** Port jest już używany przez inny proces

**Rozwiązanie:**
1. Znajdź proces używający portu: `lsof -i :<port>` lub `netstat -ano | findstr :<port>`
2. Zakończ proces lub użyj innego portu w kodzie

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Przyczyna:** Nie można zweryfikować certyfikatu SSL

**Rozwiązanie:**
1. Zaktualizuj certyfikaty: `pip install --upgrade certifi`
2. Sprawdź, czy godzina systemowa jest prawidłowa: `date`
3. Tylko na potrzeby programowania (nie w środowisku produkcyjnym): wyłącz weryfikację w kodzie

### `IndentationError: unexpected indent`
**Przyczyna:** Problemy z wcięciami w Pythonie (mieszanie tabulatorów/i spacji)

**Rozwiązanie:**
1. Stosuj jednakowe wcięcia (4 spacje to standard w Pythonie)
2. Skonfiguruj edytor tak, aby używał spacji zamiast tabulatorów
3. VS Code: ustaw `"editor.insertSpaces": true` i `"editor.tabSize": 4`

### `UnicodeDecodeError` lub `UnicodeEncodeError`
**Przyczyna:** Problemy z kodowaniem znaków

**Rozwiązanie:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Uzyskiwanie pomocy

Jeśli te kroki rozwiązywania problemów nie pomogły i nadal występują trudności:

### 1. Sprawdź dostępne zasoby
- **Dokumentacja:** Zapoznaj się z [README](README.md) i instrukcjami do lekcji
- **Przewodniki sprzętowe:** Sprawdź plik [hardware.md](hardware.md) zawierający informacje dotyczące konkretnego sprzętu
- **Wiki Seeed Studio:** [Wiki Seeed Studio](https://wiki.seeedstudio.com/) dotyczące komponentów Grove

### 2. Wyszukaj podobne problemy
- **Zgłoszenia w serwisie GitHub:** Wyszukaj [istniejące zgłoszenia](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Wyszukaj komunikaty o błędach
- **Fora poświęcone urządzeniom:** Sprawdź fora Raspberry Pi lub Arduino

### 3. Utwórz zgłoszenie w serwisie GitHub
Jeśli nie możesz znaleźć rozwiązania:
1. Przejdź do [zgłoszeń w serwisie GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Kliknij „New Issue”
3. Podaj:
   - Jasny opis problemu
   - Kroki pozwalające odtworzyć problem
   - Komunikaty o błędach (pełny tekst)
   - Wersje sprzętu/i oprogramowania
   - Co zostało już wypróbowane
   - Zrzuty ekranu, jeśli są przydatne

### 4. Dołącz do społeczności
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Przygotuj dobre zgłoszenie błędu
Dobre zgłoszenie błędu zawiera:
- **Środowisko:** System operacyjny, wersja Pythona, używany sprzęt
- **Kroki pozwalające odtworzyć problem:** Dokładne kroki powodujące problem
- **Oczekiwane działanie:** Co powinno się wydarzyć
- **Rzeczywiste działanie:** Co faktycznie się dzieje
- **Komunikaty o błędach:** Pełny tekst błędu, nie zrzuty ekranu
- **Kod:** Minimalny przykład kodu odtwarzający problem

---

## Wskazówki dotyczące zapobiegania problemom

### Ogólne dobre praktyki
1. **Twórz kopie zapasowe:** Regularne kopie zapasowe kart SD z działającym/kodem
2. **Dokumentuj zmiany:** Zapisuj w komentarzach, co działa
3. **Kontrola wersji:** Używaj git do śledzenia zmian w kodzie
4. **Testuj stopniowo:** Testuj małe zmiany przed ich połączeniem
5. **Czytaj komunikaty o błędach:** Często dokładnie wskazują, co jest nie tak
6. **Regularnie aktualizuj:** oprogramowanie/oprogramowanie układowe
7. **Używaj wysokiej jakości komponentów:** Unikaj tanich kabli/i zasilaczy
8. **Stabilne zasilanie:** Używaj odpowiedniego zasilacza (zwłaszcza do Pi)

### Proces tworzenia
1. **Zacznij od prostych rozwiązań:** Zacznij od działającego przykładowego kodu
2. **Jedna zmiana naraz:** Łatwiej znaleźć przyczynę problemu
3. **Testuj często:** Wykrywaj problemy wcześnie
4. **Zachowaj porządek:** Organizuj pliki i kod w logiczny sposób
5. **Komentuj kod:** Docenisz to w przyszłości

---

*Ten przewodnik rozwiązywania problemów jest utrzymywany przez społeczność. Jeśli znajdziesz rozwiązanie problemu, którego tu nie wymieniono, rozważ [wniesienie wkładu](CONTRIBUTING.md) aby pomóc innym!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->