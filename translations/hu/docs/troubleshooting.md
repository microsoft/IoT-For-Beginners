# Hibaelhárítási útmutató Raspberry Pihez

Ez az útmutató megoldásokat kínál a Raspberry Pi-eszközökön futó IoT-projektek során felmerülő gyakori problémákra.  
Az IoT-For-Beginners tananyagot követő kezdőknek készült, de általános Raspberry Pi-fejlesztéshez is hasznos.

---

## 1. Telepítési és függőségi hibák

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Ez akkor fordul elő, ha a szükséges Python-modulok nincsenek telepítve.

**Megoldás:**
```bash
pip3 install <module_name>
```

### ❗ Hozzáférés megtagadva a parancsfájlok futtatásakor
Ezt gyakran az okozza, hogy emelt jogosultság nélkül próbálsz hozzáférni a GPIO-hoz, az I2C-hez vagy a rendszer hardveréhez.

**Gyors megoldás:**
```bash
sudo python3 script.py
```

**Ajánlott megoldás (így elkerülhető a `sudo` minden alkalommal):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / Az SPI nem működik

### ❗ `RuntimeError: No access to GPIO`

Add hozzá a felhasználót a GPIO-csoporthoz:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Az SPI-eszközök nem észlelhetők

1. Engedélyezd az interfészeket:
   ```bash
   sudo raspi-config
   ```
   → **Interfészbeállítások**
   
   → **I2C engedélyezése** / **SPI engedélyezése**
2. Ellenőrizd, hogy megjelenik-e az I2C-eszköz:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Videóproblémák
❗ A kamera nem észlelhető, vagy nem indul el

1. Engedélyezd a kamera interfészét:
   ```bash
   sudo raspi-config
   ```
   → **Interfészbeállítások** → **Kamera** → **Engedélyezés**
2. Indítsd újra a rendszert:
   ```bash
   sudo reboot
   ```
3. Ellenőrizd, hogy látható-e a kamera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Kapcsolódási problémák

| Probléma                          | Megoldás                                           |
| -------------------------------- | --------------------------------------------- |
| Az SSH-kapcsolatot elutasítja a rendszer           | `sudo raspi-config → Interface Options → SSH` |
| Az eszköz nem jelenik meg a hálózaton    | Ellenőrizd az IP-címet ezzel: `hostname -I`                 |
| Lassú Wi-Fi / Instabil kapcsolat | Részesítsd előnyben a 2,4 GHz-es sávot, és frissítsd az operációs rendszert                |
| A Raspberry Pi nem érhető el kijelző nélkül     | Adj hozzá egy `ssh` fájlt a boot partícióhoz              |

---

## 5. Teljesítményproblémák

### ❗ A Raspberry Pi lassan működik / Akadozik

Zárd be a nem használt alkalmazásokat

Csökkentsd a háttérben futó szolgáltatások számát

Használd a Lite OS-t, ha nincs szükséged asztali környezetre

Gondoskodj megfelelő tápegységről (5 V-os/3 A-es vagy nagyobb)

* **CPU-terhelés / Memóriaterhelés:** 
  ```bash
  top
  htop
  ```
* **Tárolóproblémák:**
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