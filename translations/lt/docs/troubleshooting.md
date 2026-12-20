# Raspberry Pi trikčių šalinimo vadovas

Šiame vadove pateikiami dažnai pasitaikančių problemų, kylančių vykdant IoT projektus Raspberry Pi įrenginiuose, sprendimai.  
Jis skirtas pradedantiesiems, besimokantiems pagal IoT-For-Beginners mokymo programą, tačiau taip pat pravers ir kuriant įvairias programas Raspberry Pi įrenginiams.

---

## 1. Diegimo ir priklausomybių klaidos

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Taip nutinka, kai neįdiegti reikalingi Python moduliai.

**Sprendimas:**
```bash
pip3 install <module_name>
```

### ❗ Nepakanka teisių vykdyti scenarijus
Dažniausiai taip nutinka bandant pasiekti GPIO, I2C arba sistemos aparatinę įrangą neturint aukštesnio lygio teisių.

**Greitas sprendimas:**
```bash
sudo python3 script.py
```

**Rekomenduojamas sprendimas (nereikia naudoti `sudo` kiekvieną kartą):**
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
❗ Kamera neaptinkama arba nepasileidžia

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

4. „Wi-Fi“ / SSH / Ryšio problemos

| Problema                          | Sprendimas                                           |
| -------------------------------- | --------------------------------------------- |
| Nepavyksta užmegzti SSH ryšio           | `sudo raspi-config → Interface Options → SSH` |
| Įrenginys nerodomas tinkle    | Patikrinkite IP adresą naudodami: `hostname -I`                 |
| Lėtas „Wi-Fi“ / nestabilus ryšys | Pirmenybę teikite 2,4 GHz dažnių juostai, atnaujinkite OS                |
| Nepavyksta pasiekti Pi be monitoriaus     | Įtraukite `ssh` failą į įkrovos skaidinį              |

---

## 5. Našumo problemos

### ❗ Raspberry Pi veikia lėtai / stringa

Uždarykite nenaudojamas programas

Sumažinkite fone veikiančių paslaugų skaičių

Jei darbalaukio aplinkos nereikia, naudokite „Lite OS“

Įsitikinkite, kad maitinimo šaltinis yra pakankamai galingas (5 V/3 A arba daugiau)

* **Procesoriaus / ir atminties apkrova:** 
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