# Probleemoplossingsgids voor Raspberry Pi

Deze gids biedt oplossingen voor veelvoorkomende problemen bij het uitvoeren van IoT-projecten op Raspberry Pi-apparaten.  
De gids is bedoeld voor beginners die het IoT-For-Beginners-curriculum volgen, maar is ook nuttig voor algemene ontwikkeling met de Pi.

---

## 1. Installatie- en afhankelijkheidsfouten

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dit gebeurt wanneer vereiste Python-modules niet zijn geïnstalleerd.

**Oplossing:**
```bash
pip3 install <module_name>
```

### ❗ Toegang geweigerd bij het uitvoeren van scripts
Dit wordt vaak veroorzaakt door toegang tot GPIO, I2C of systeemhardware zonder verhoogde rechten.

**Snelle oplossing:**
```bash
sudo python3 script.py
```

**Aanbevolen oplossing (voorkomt dat u `sudo` elke keer hoeft te gebruiken):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI werkt niet

### ❗ `RuntimeError: No access to GPIO`

Voeg de gebruiker toe aan de GPIO-groep:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

I2C / SPI-apparaten worden niet gedetecteerd

1. Interfaces inschakelen:
   ```bash
   sudo raspi-config
   ```
   → **Interfaceopties**
   
   → **I2C inschakelen** / **SPI inschakelen**
2. Controleer of het I2C-apparaat wordt weergegeven:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Camera / Videoproblemen
❗ Camera wordt niet gedetecteerd of start niet

1. Camera-interface inschakelen:
   ```bash
   sudo raspi-config
   ```
   → **Interfaceopties** → **Camera** → **Inschakelen**
2. Start het systeem opnieuw op:
   ```bash
   sudo reboot
   ```
3. Controleer of de camera zichtbaar is:
   ```bash
   vcgencmd get_camera
   ```

4. Wifi / SSH / Verbindingsproblemen

| Probleem                          | Oplossing                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-verbinding geweigerd           | `sudo raspi-config → Interface Options → SSH` |
| Apparaat wordt niet weergegeven op het netwerk    | Controleer het IP-adres met: `hostname -I`                 |
| Trage wifi / instabiele verbinding | Geef de voorkeur aan de 2,4GHz-band en werk het besturingssysteem bij                |
| Geen toegang tot de Pi zonder monitor of toetsenbord     | Voeg `ssh` bestand toe aan de opstartpartitie              |

---

## 5. Prestatieproblemen

### ❗ Raspberry Pi werkt traag / haperend

Sluit ongebruikte toepassingen

Verminder achtergrondservices

Gebruik Lite OS als u geen desktop nodig hebt

Zorg voor voldoende stroomvoorziening (5 V/3 A of hoger)

* **Controleer de CPU- / en geheugengebruik:** 
  ```bash
  top
  htop
  ```
* **Opslagproblemen:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->