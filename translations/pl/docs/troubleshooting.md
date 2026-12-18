# Przewodnik rozwiązywania problemów z Raspberry Pi

Ten przewodnik zawiera rozwiązania typowych problemów napotykanych podczas uruchamiania projektów IoT na urządzeniach Raspberry Pi.  
Jest przeznaczony dla początkujących realizujących program nauczania IoT-For-Beginners, ale przyda się również podczas ogólnego tworzenia oprogramowania na Pi.

---

## 1. Błędy instalacji i zależności

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dzieje się tak, gdy wymagane moduły Pythona nie są zainstalowane.

**Rozwiązanie:**
```bash
pip3 install <module_name>
```

### ❗ Odmowa dostępu podczas uruchamiania skryptów
Często jest to spowodowane próbą dostępu do GPIO, I2C lub sprzętu systemowego bez podwyższonych uprawnień.

**Szybkie rozwiązanie:**
```bash
sudo python3 script.py
```

**Zalecane rozwiązanie (pozwala uniknąć używania `sudo` za każdym razem):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI nie działa

### ❗ `RuntimeError: No access to GPIO`

Dodaj użytkownika do grupy GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Urządzenia I2C / SPI nie są wykrywane

1. Włącz interfejsy:
   ```bash
   sudo raspi-config
   ```
   → **Opcje interfejsu**
   
   → **Włącz I2C** / **Włącz SPI**
2. Sprawdź, czy urządzenie I2C jest widoczne:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Problemy z wideo
❗ Kamera nie jest wykrywana lub nie uruchamia się

1. Włącz interfejs kamery:
   ```bash
   sudo raspi-config
   ```
   → **Opcje interfejsu** → **Kamera** → **Włącz**
2. Uruchom ponownie system:
   ```bash
   sudo reboot
   ```
3. Sprawdź, czy kamera jest widoczna:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemy z łącznością

| Problem                          | Rozwiązanie                                           |
| -------------------------------- | --------------------------------------------- |
| Odmowa połączenia SSH           | `sudo raspi-config → Interface Options → SSH` |
| Urządzenie nie jest widoczne w sieci    | Sprawdź adres IP za pomocą: `hostname -I`                 |
| Wolne Wi-Fi / niestabilne połączenie | Preferuj pasmo 2,4 GHz, zaktualizuj system operacyjny                |
| Brak dostępu do Pi bez monitora i klawiatury     | Dodaj plik `ssh` do partycji rozruchowej              |

---

## 5. Problemy z wydajnością

### ❗ Raspberry Pi działa wolno / z opóźnieniami

Zamknij nieużywane aplikacje

Ogranicz usługi działające w tle

Użyj systemu Lite OS, jeśli nie potrzebujesz środowiska graficznego

Upewnij się, że zasilacz zapewnia wystarczającą moc (5 V/3 A lub więcej)

* **Sprawdź obciążenie procesora / pamięci:** 
  ```bash
  top
  htop
  ```
* **Problemy z pamięcią masową:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->