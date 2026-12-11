# Vodič za otklanjanje poteškoća s Raspberry Pi uređajima

Ovaj vodič nudi rješenja za uobičajene probleme pri pokretanju IoT projekata na uređajima Raspberry Pi.  
Namijenjen je početnicima koji prate nastavni program IoT-For-Beginners, ali koristan je i za općeniti razvoj na Pi uređajima.

---

## 1. Pogreške pri instalaciji i ovisnostima

### ❗ `ModuleNotFoundError: No module named 'xyz'`
To se događa kada potrebni Python moduli nisu instalirani.

**Rješenje:**
```bash
pip3 install <module_name>
```

### ❗ Odbijen pristup pri pokretanju skripti
Često je uzrok pristup GPIO-u, I2C-u ili hardveru sustava bez povišenih ovlasti.

**Brzo rješenje:**
```bash
sudo python3 script.py
```

**Preporučeno rješenje (izbjegava upotrebu `sudo` svaki put):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ne rade

### ❗ `RuntimeError: No access to GPIO`

Dodajte korisnika u grupu GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI uređaji nisu prepoznati

1. Omogućite sučelja:
   ```bash
   sudo raspi-config
   ```
   → **Mogućnosti sučelja**
   
   → **Omogući I2C** / **Omogući SPI**
2. Provjerite pojavljuje li se I2C uređaj:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Problemi s kamerom / i videom
❗ Kamera nije prepoznata ili se ne pokreće

1. Omogućite sučelje kamere:
   ```bash
   sudo raspi-config
   ```
   → **Mogućnosti sučelja** → **Kamera** → **Omogući**
2. Ponovno pokrenite sustav:
   ```bash
   sudo reboot
   ```
3. Provjerite je li kamera vidljiva:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problemi s povezivanjem

| Problem                          | Rješenje                                           |
| -------------------------------- | --------------------------------------------- |
| SSH veza je odbijena           | `sudo raspi-config → Interface Options → SSH` |
| Uređaj se ne prikazuje na mreži    | Provjerite IP pomoću naredbe: `hostname -I`                 |
| Spor Wi-Fi / nestabilna veza | Dajte prednost frekvencijskom pojasu od 2,4 GHz i ažurirajte OS                |
| Nije moguće pristupiti Pi uređaju bez zaslona i tipkovnice     | Dodajte `ssh` datoteku na particiju za pokretanje              |

---

## 5. Problemi s performansama

### ❗ Raspberry Pi radi sporo / usporeno

Zatvorite aplikacije koje ne koristite

Smanjite broj pozadinskih servisa

Koristite Lite OS ako vam nije potrebno grafičko sučelje

Osigurajte dostatno napajanje (5 V/3 A ili više)

* **Provjerite CPU / i opterećenje memorije:** 
  ```bash
  top
  htop
  ```
* **Problemi s pohranom:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->