# Vodič za odpravljanje težav z Raspberry Pi

Ta vodič ponuja rešitve za pogoste težave pri izvajanju projektov IoT na napravah Raspberry Pi.  
Namenjen je začetnikom, ki sledijo učnemu načrtu IoT-For-Beginners, uporaben pa je tudi za splošni razvoj za Pi.

---

## 1. Napake pri namestitvi in odvisnostih

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Do tega pride, ko zahtevani moduli Python niso nameščeni.

**Rešitev:**
```bash
pip3 install <module_name>
```

### ❗ Zavrnjen dostop pri izvajanju skript
Pogosto je vzrok dostopanje do GPIO, I2C ali sistemske strojne opreme brez povišanih dovoljenj.

**Hitra rešitev:**
```bash
sudo python3 script.py
```

**Priporočena rešitev (se izogne uporabi `sudo` vsakič):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ne deluje

### ❗ `RuntimeError: No access to GPIO`

Dodajte uporabnika v skupino GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Naprave I2C / naprave SPI niso zaznane

1. Omogočite vmesnike:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti vmesnika**
   
   → **Omogočite I2C** / **Omogočite SPI**
2. Preverite, ali se prikaže naprava I2C:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Težave z videom
❗ Kamera ni zaznana ali se ne zažene

1. Omogočite vmesnik kamere:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti vmesnika** → **Kamera** → **Omogoči**
2. Znova zaženite sistem:
   ```bash
   sudo reboot
   ```
3. Preverite, ali je kamera vidna:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Težave s povezljivostjo

| Težava                          | Rešitev                                           |
| -------------------------------- | --------------------------------------------- |
| Povezava SSH zavrnjena           | `sudo raspi-config → Interface Options → SSH` |
| Naprava ni prikazana v omrežju    | Preverite naslov IP z: `hostname -I`                 |
| Počasen Wi-Fi / nestabilna povezava | Dajte prednost pasu 2,4 GHz in posodobite OS                |
| Dostop do Pi brez monitorja ni mogoč     | Dodajte `ssh` datoteko v zagonsko particijo              |

---

## 5. Težave z zmogljivostjo

### ❗ Raspberry Pi deluje počasi / se zatika

Zaprite neuporabljene aplikacije

Zmanjšajte število storitev v ozadju

Uporabite Lite OS, če namizja ne potrebujete

Poskrbite za zadostno napajanje (5 V/3 A ali več)

* **Obremenitev procesorja / pomnilnika:** 
  ```bash
  top
  htop
  ```
* **Težave s shrambo:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->