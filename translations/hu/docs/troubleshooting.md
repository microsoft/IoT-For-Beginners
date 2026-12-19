# Raspberry Pi hibaelhárítási útmutató

Ez az útmutató megoldásokat kínál a Raspberry Pi-eszközökön futó IoT-projektek során felmerülő gyakori problémákra.  
Kezdőknek készült, akik az IoT-For-Beginners tananyagot követik, de általános Pi-fejlesztéshez is hasznos.

---

## 1. Telepítési és függőségi hibák

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Akkor fordul elő, ha a szükséges Python-modulok nincsenek telepítve.

**Javítás:**
```bash
pip3 install <module_name>
```

### ❗ Hozzáférés megtagadva szkriptek futtatásakor
Gyakran a GPIO-hoz, I2C-hez vagy rendszerhardverhez való hozzáférés okozza emelt jogosultság nélkül.

**Gyors megoldás:**
```bash
sudo python3 script.py
```

**Javasolt megoldás (ne kelljen a `sudo` parancsot minden alkalommal használni):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / Az SPI nem működik

### ❗ `RuntimeError: No access to GPIO`

Adja hozzá a felhasználót a GPIO-csoporthoz:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Az SPI-eszközök nem észlelhetők

1. Engedélyezze az interfészeket:
   ```bash
   sudo raspi-config
   ```
   → **Interfészbeállítások**
   
   → **I2C engedélyezése** / **SPI engedélyezése**
2. Ellenőrizze, hogy megjelenik-e az I2C-eszköz:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Videóproblémák
❗ A kamera nem észlelhető vagy nem indul el

1. Kamera interfész engedélyezése:
   ```bash
   sudo raspi-config
   ```
   → **Interfészbeállítások** → **Kamera** → **Engedélyezés**
2. Indítsa újra a rendszert:
   ```bash
   sudo reboot
   ```
3. Ellenőrizze, hogy látható-e a kamera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Kapcsolódási problémák

| Probléma                          | Javítás                                           |
| -------------------------------- | --------------------------------------------- |
| Az SSH-kapcsolatot elutasították           | `sudo raspi-config → Interface Options → SSH` |
| Az eszköz nem jelenik meg a hálózaton    | Ellenőrizze az IP-címet ezzel: `hostname -I`                 |
| Lassú Wi-Fi / instabil kapcsolat | Részesítse előnyben a 2,4 GHz-es sávot, és frissítse az operációs rendszert                |
| A Pi nem érhető el kijelző nélkül     | Adja hozzá a `ssh` fájlt a rendszerindító partícióhoz              |

---

## 5. Teljesítményproblémák

### ❗ A Raspberry Pi lassan fut / akadozik

Zárja be a nem használt alkalmazásokat

Csökkentse a háttérszolgáltatások számát

Használjon Lite OS-t, ha nincs szükség asztali felületre

Gondoskodjon a megfelelő tápegységről (5 V/3 A vagy nagyobb)

* **CPU-terhelést / Memóriaterhelést:** 
  ```bash
  top
  htop
  ```
* **Tárolási problémák:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->