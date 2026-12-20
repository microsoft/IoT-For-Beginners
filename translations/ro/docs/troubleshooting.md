# Ghid de depanare pentru Raspberry Pi

Acest ghid oferă soluții pentru problemele frecvente întâlnite la rularea proiectelor IoT pe dispozitive Raspberry Pi.  
Este conceput pentru începătorii care urmează programa IoT-For-Beginners, dar este util și pentru dezvoltarea generală pe Pi.

---

## 1. Erori de instalare și de dependențe

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Acest lucru se întâmplă când modulele Python necesare nu sunt instalate.

**Remediere:**
```bash
pip3 install <module_name>
```

### ❗ Permisiune refuzată la rularea scripturilor
Este cauzată adesea de accesarea GPIO, I2C sau a componentelor hardware ale sistemului fără privilegii ridicate.

**Soluție rapidă:**
```bash
sudo python3 script.py
```

**Soluție recomandată (evită utilizarea `sudo` de fiecare dată):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI nu funcționează

### ❗ `RuntimeError: No access to GPIO`

Adăugați utilizatorul la grupul GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Dispozitivele I2C / SPI nu sunt detectate

1. Activați interfețele:
   ```bash
   sudo raspi-config
   ```
   → **Opțiuni pentru interfețe**
   
   → **Activați I2C** / **Activați SPI**
2. Verificați dacă apare dispozitivul I2C:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Cameră / Probleme video
❗ Camera nu este detectată sau nu pornește

1. Activați interfața camerei:
   ```bash
   sudo raspi-config
   ```
   → **Opțiuni pentru interfețe** → **Cameră** → **Activare**
2. Reporniți sistemul:
   ```bash
   sudo reboot
   ```
3. Verificați dacă este vizibilă camera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Probleme de conectivitate

| Problemă                          | Remediere                                           |
| -------------------------------- | --------------------------------------------- |
| Conexiune SSH refuzată           | `sudo raspi-config → Interface Options → SSH` |
| Dispozitivul nu apare în rețea    | Verificați adresa IP folosind: `hostname -I`                 |
| Wi-Fi lent / conexiune instabilă | Preferați banda de 2,4 GHz, actualizați sistemul de operare                |
| Nu se poate accesa Pi fără monitor     | Adăugați `ssh` fișierul în partiția de boot              |

---

## 5. Probleme de performanță

### ❗ Raspberry Pi funcționează lent / cu întârzieri

Închideți aplicațiile neutilizate

Reduceți serviciile care rulează în fundal

Folosiți sistemul de operare Lite dacă nu aveți nevoie de un mediu desktop

Asigurați-vă că sursa de alimentare este suficientă (5 V/3 A sau mai mult)

* **Verificați utilizarea procesorului / și a memoriei:** 
  ```bash
  top
  htop
  ```
* **Probleme de stocare:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->