# Vodič za rješavanje problema s Raspberry Pi uređajima

Ovaj vodič nudi rješenja za uobičajene probleme pri pokretanju IoT projekata na uređajima Raspberry Pi.  
Namijenjen je početnicima koji prate nastavni program IoT-For-Beginners, ali je koristan i za općeniti razvoj za Pi.

---

## 1. Pogreške pri instalaciji i ovisnostima

### ❗ `ModuleNotFoundError: No module named 'xyz'`
To se događa kada potrebni Python moduli nisu instalirani.

**Rješenje:**
```bash
pip3 install <module_name>
```

### ❗ Nedovoljna dopuštenja pri pokretanju skripti
Često je uzrok pristup GPIO-u, I2C-u ili hardveru sustava bez povišenih ovlasti.

**Brzo rješenje:**
```bash
sudo python3 script.py
```

**Preporučeno rješenje (izbjegava korištenje `sudo` svaki put):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI ne radi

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
   
   → **Omogućite I2C** / **Omogućite SPI**
2. Provjerite pojavljuje li se I2C uređaj:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Problemi s videom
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
| Uređaj se ne prikazuje na mreži    | Provjerite IP adresu pomoću: `hostname -I`                 |
| Spor Wi-Fi / nestabilna veza | Odaberite pojas od 2,4 GHz, ažurirajte OS                |
| Nije moguće pristupiti Pi uređaju bez zaslona i tipkovnice     | Dodajte `ssh` datoteku na particiju za pokretanje              |

---

## 5. Problemi s performansama

### ❗ Raspberry Pi radi sporo / usporen

Zatvorite aplikacije koje se ne koriste

Smanjite broj pozadinskih usluga

Koristite Lite OS ako vam nije potrebno grafičko sučelje

Provjerite je li napajanje dovoljno snažno (5 V/3 A ili više)

* **Provjerite CPU / opterećenje memorije:** 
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