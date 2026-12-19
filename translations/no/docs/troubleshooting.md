# Feilsøkingsveiledning for Raspberry Pi

Denne veiledningen inneholder løsninger på vanlige problemer som oppstår når du kjører IoT-prosjekter på Raspberry Pi-enheter.  
Den er laget for nybegynnere som følger IoT-For-Beginners-pensumet, men er også nyttig for generell utvikling på Pi.

---

## 1. Installasjons- og avhengighetsfeil

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dette skjer når nødvendige Python-moduler ikke er installert.

**Løsning:**
```bash
pip3 install <module_name>
```

### ❗ Tillatelse nektet ved kjøring av skript
Skyldes ofte at du bruker GPIO, I2C eller systemmaskinvare uten utvidede rettigheter.

**Rask løsning:**
```bash
sudo python3 script.py
```

**Anbefalt løsning (unngår å bruke `sudo` hver gang):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI fungerer ikke

### ❗ `RuntimeError: No access to GPIO`

Legg til brukeren i GPIO-gruppen:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI-enheter blir ikke oppdaget

1. Aktiver grensesnittene:
   ```bash
   sudo raspi-config
   ```
   → **Alternativer for grensesnitt**
   
   → **Aktiver I2C** / **Aktiver SPI**
2. Kontroller om I2C-enheten vises:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Videoproblemer
❗ Kameraet blir ikke oppdaget eller starter ikke

1. Aktiver kameragrensesnittet:
   ```bash
   sudo raspi-config
   ```
   → **Alternativer for grensesnitt** → **Kamera** → **Aktiver**
2. Start systemet på nytt:
   ```bash
   sudo reboot
   ```
3. Kontroller om kameraet vises:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Tilkoblingsproblemer

| Problem                          | Løsning                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-tilkobling avvist           | `sudo raspi-config → Interface Options → SSH` |
| Enheten vises ikke på nettverket    | Finn IP-adressen med: `hostname -I`                 |
| Treg Wi-Fi / ustabil tilkobling | Foretrekk 2,4 GHz-båndet, oppdater operativsystemet                |
| Får ikke tilgang til Pi uten skjerm og tastatur     | Legg til `ssh` filen i oppstartspartisjonen              |

---

## 5. Ytelsesproblemer

### ❗ Raspberry Pi kjører sakte / treg

Lukk programmer du ikke bruker

Reduser bakgrunnstjenester

Bruk Lite OS hvis du ikke trenger et skrivebordsmiljø

Sørg for tilstrekkelig strømforsyning (5 V/3 A eller mer)

* **Kontroller CPU- / og minnebelastningen:** 
  ```bash
  top
  htop
  ```
* **Lagringsproblemer:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->