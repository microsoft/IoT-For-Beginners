# Fejlfindingsvejledning til Raspberry Pi

Denne vejledning giver løsninger på almindelige problemer, der opstår, når IoT-projekter køres på Raspberry Pi-enheder.  
Den er beregnet til begyndere, der følger pensum for IoT-For-Beginners, men er også nyttig til generel udvikling på Pi.

---

## 1. Installations- og afhængighedsfejl

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dette sker, når de nødvendige Python-moduler ikke er installeret.

**Løsning:**
```bash
pip3 install <module_name>
```

### ❗ Tilladelse nægtet ved kørsel af scripts
Skyldes ofte adgang til GPIO, I2C eller systemhardware uden forhøjede rettigheder.

**Hurtig løsning:**
```bash
sudo python3 script.py
```

**Anbefalet løsning (undgår at bruge `sudo` hver gang):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI virker ikke

### ❗ `RuntimeError: No access to GPIO`

Føj brugeren til GPIO-gruppen:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI-enheder registreres ikke

1. Aktivér grænseflader:
   ```bash
   sudo raspi-config
   ```
   → **Grænsefladeindstillinger**
   
   → **Aktivér I2C** / **Aktivér SPI**
2. Kontrollér, om I2C-enheden vises:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Videoproblemer
❗ Kameraet registreres ikke eller starter ikke

1. Aktivér kameragrænsefladen:
   ```bash
   sudo raspi-config
   ```
   → **Grænsefladeindstillinger** → **Kamera** → **Aktivér**
2. Genstart systemet:
   ```bash
   sudo reboot
   ```
3. Kontrollér, om kameraet er synligt:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Forbindelsesproblemer

| Problem                          | Løsning                                           |
| -------------------------------- | --------------------------------------------- |
| SSH-forbindelse afvist           | `sudo raspi-config → Interface Options → SSH` |
| Enheden vises ikke på netværket    | Kontrollér IP-adressen med: `hostname -I`                 |
| Langsomt Wi-Fi / ustabil forbindelse | Foretræk 2,4 GHz-båndet, og opdatér operativsystemet                |
| Kan ikke få adgang til Pi uden skærm og tastatur     | Tilføj `ssh` fil til boot-partitionen              |

---

## 5. Problemer med ydeevnen

### ❗ Raspberry Pi kører langsomt / træg

Luk programmer, der ikke bruges

Reducer antallet af baggrundstjenester

Brug Lite OS, hvis du ikke har brug for et skrivebordsmiljø

Sørg for tilstrækkelig strømforsyning (5 V/3 A eller bedre)

* **Kontrollér CPU- / og hukommelsesbelastningen:** 
  ```bash
  top
  htop
  ```
* **Problemer med lagerplads:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->