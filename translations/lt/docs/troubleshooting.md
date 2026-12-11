# Raspberry Pi trikčių šalinimo vadovas

Šiame vadove pateikiami dažniausių problemų, kylančių vykdant IoT projektus Raspberry Pi įrenginiuose, sprendimai.  
Jis skirtas pradedantiesiems, kurie mokosi pagal IoT-For-Beginners mokymo programą, tačiau pravers ir kuriant įvairias programas Pi įrenginiams.

---

## 1. Diegimo ir priklausomybių klaidos

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Taip nutinka, kai neįdiegti reikalingi Python moduliai.

**Sprendimas:**
```bash
pip3 install <module_name>
```

### ❗ Permission denied vykdant scenarijus
Dažnai taip nutinka bandant pasiekti GPIO, I2C arba sistemos aparatinę įrangą be padidintų teisių.

**Greitas sprendimas:**
```bash
sudo python3 script.py
```

**Rekomenduojamas sprendimas (leidžia išvengti `sudo` kiekvieną kartą):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI neveikia

### ❗ `RuntimeError: No access to GPIO`

Pridėkite naudotoją prie GPIO grupės:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI įrenginiai neaptinkami

1. Įjunkite sąsajas:
   ```bash
   sudo raspi-config
   ```
   → **Sąsajos parinktys**
   
   → **Įjungti I2C** / **Įjungti SPI**
2. Patikrinkite, ar rodomas I2C įrenginys:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Vaizdo problemos
❗ Kamera neaptinkama arba nepavyksta jos paleisti

1. Įjunkite kameros sąsają:
   ```bash
   sudo raspi-config
   ```
   → **Sąsajos parinktys** → **Kamera** → **Įjungti**
2. Iš naujo paleiskite sistemą:
   ```bash
   sudo reboot
   ```
3. Patikrinkite, ar kamera matoma:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Ryšio problemos

| Problema                          | Sprendimas                                           |
| -------------------------------- | --------------------------------------------- |
| Atsisakoma SSH ryšio           | `sudo raspi-config → Interface Options → SSH` |
| Įrenginys nerodomas tinkle    | Patikrinkite IP naudodami: `hostname -I`                 |
| Lėtas Wi-Fi / nestabilus ryšys | Rinkitės 2,4 GHz dažnių juostą, atnaujinkite OS                |
| Nepavyksta pasiekti Pi be monitoriaus ir klaviatūros     | Pridėkite `ssh` failą į įkrovos skaidinį              |

---

## 5. Našumo problemos

### ❗ Raspberry Pi veikia lėtai / stringa

Uždarykite nenaudojamas programas

Sumažinkite foninių tarnybų skaičių

Jei nereikia darbalaukio, naudokite Lite OS

Įsitikinkite, kad maitinimo šaltinis pakankamai galingas (5 V/3 A ar daugiau)

* **Procesoriaus / atminties apkrova:** 
  ```bash
  top
  htop
  ```
* **Saugyklos problemos:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->