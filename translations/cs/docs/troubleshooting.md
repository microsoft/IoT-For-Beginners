# Průvodce řešením problémů s Raspberry Pi

Tento průvodce nabízí řešení běžných problémů, se kterými se můžete setkat při provozování projektů IoT na zařízeních Raspberry Pi.  
Je určen začátečníkům, kteří postupují podle kurikula IoT-For-Beginners, ale hodí se také pro obecný vývoj na Raspberry Pi.

---

## 1. Chyby při instalaci a závislostech

### ❗ `ModuleNotFoundError: No module named 'xyz'`
K tomu dochází, když nejsou nainstalované potřebné moduly Pythonu.

**Řešení:**
```bash
pip3 install <module_name>
```

### ❗ Při spouštění skriptů se zobrazí „Přístup odepřen“
Často je to způsobeno přístupem ke GPIO, I2C nebo systémovému hardwaru bez zvýšených oprávnění.

**Rychlé řešení:**
```bash
sudo python3 script.py
```

**Doporučené řešení ((vyhnete se použití `sudo` pokaždé)):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI nefunguje

### ❗ `RuntimeError: No access to GPIO`

Přidejte uživatele do skupiny GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Zařízení SPI nebyla rozpoznána

1. Povolte rozhraní:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti rozhraní**
   
   → **Povolit I2C** / **Povolit SPI**
2. Zkontrolujte, zda se zařízení I2C zobrazuje:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / Problémy s videem
❗ Kamera nebyla rozpoznána nebo se nespustí

1. Povolte rozhraní kamery:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti rozhraní** → **Kamera** → **Povolit**
2. Restartujte systém:
   ```bash
   sudo reboot
   ```
3. Zkontrolujte, zda je kamera viditelná:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problémy s připojením

| Problém                          | Řešení                                           |
| -------------------------------- | --------------------------------------------- |
| Připojení SSH odmítnuto           | `sudo raspi-config → Interface Options → SSH` |
| Zařízení se v síti nezobrazuje    | Zkontrolujte IP adresu pomocí: `hostname -I`                 |
| Pomalé Wi-Fi / nestabilní připojení | Upřednostněte pásmo 2,4 GHz, aktualizujte operační systém                |
| Nelze přistupovat k Raspberry Pi bez monitoru a klávesnice     | Přidejte `ssh` soubor do spouštěcího oddílu              |

---

## 5. Problémy s výkonem

### ❗ Raspberry Pi běží pomalu / se zpožděním

Zavřete nepoužívané aplikace

Omezte služby běžící na pozadí

Pokud nepotřebujete grafické prostředí, použijte Lite OS

Zajistěte dostatečné napájení (5V/3A nebo více)

* **Zkontrolujte vytížení procesoru / a paměti:** 
  ```bash
  top
  htop
  ```
* **problémy s úložištěm:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->