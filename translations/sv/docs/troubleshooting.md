# Felsökningsguide för Raspberry Pi

Den här guiden innehåller lösningar på vanliga problem som kan uppstå när du kör IoT-projekt på Raspberry Pi-enheter.  
Den är utformad för nybörjare som följer kursplanen IoT-For-Beginners, men är också användbar för allmän utveckling på Pi.

---

## 1. Installations- och beroendefel

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Det här inträffar när nödvändiga Python-moduler inte är installerade.

**Åtgärd:**
```bash
pip3 install <module_name>
```

### ❗ Åtkomst nekas när skript körs
Orsakas ofta av att du använder GPIO, I2C eller maskinvara på systemnivå utan förhöjda behörigheter.

**Snabb lösning:**
```bash
sudo python3 script.py
```

**Rekommenderad lösning (undviker att använda `sudo` varje gång):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI fungerar inte

### ❗ `RuntimeError: No access to GPIO`

Lägg till användaren i GPIO-gruppen:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C- / SPI-enheter identifieras inte

1. Aktivera gränssnitten:
   ```bash
   sudo raspi-config
   ```
   → **Gränssnittsalternativ**
   
   → **Aktivera I2C** / **Aktivera SPI**
2. Kontrollera om I2C-enheten visas:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera- / videoproblem
❗ Kameran identifieras inte eller startar inte

1. Aktivera kameragränssnittet:
   ```bash
   sudo raspi-config
   ```
   → **Gränssnittsalternativ** → **Kamera** → **Aktivera**
2. Starta om systemet:
   ```bash
   sudo reboot
   ```
3. Kontrollera om kameran visas:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi- / SSH- / anslutningsproblem

| Problem                          | Åtgärd                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-anslutningen nekas           | `sudo raspi-config → Interface Options → SSH` |
| Enheten visas inte i nätverket    | Kontrollera IP-adressen med: `hostname -I`                 |
| Långsamt Wi-Fi / instabil anslutning | Föredra 2,4 GHz-bandet, uppdatera operativsystemet                |
| Kan inte komma åt Pi utan bildskärm     | Lägg till `ssh` filen i startpartitionen              |

---

## 5. Prestandaproblem

### ❗ Raspberry Pi kör långsamt / trög

Stäng program som inte används

Minska antalet tjänster som körs i bakgrunden

Använd Lite OS om du inte behöver ett skrivbord

Se till att strömförsörjningen är tillräcklig (5 V/3 A eller mer)

* **Kontrollera CPU- / och minnesbelastningen:** 
  ```bash
  top
  htop
  ```
* **lagringsproblem:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->