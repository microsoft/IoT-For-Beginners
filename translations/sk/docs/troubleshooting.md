# Sprievodca riešením problémov s Raspberry Pi

Táto príručka ponúka riešenia bežných problémov, ktoré sa vyskytujú pri spúšťaní projektov IoT na zariadeniach Raspberry Pi.  
Je určená začiatočníkom, ktorí postupujú podľa učebných materiálov IoT-For-Beginners, no hodí sa aj na všeobecný vývoj pre Pi.

---

## 1. Chyby pri inštalácii a závislostiach

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Stáva sa to vtedy, keď nie sú nainštalované potrebné moduly Pythonu.

**Riešenie:**
```bash
pip3 install <module_name>
```

### ❗ Pri spúšťaní skriptov sa zobrazí hlásenie „Permission denied“
Často je to spôsobené prístupom ku GPIO, I2C alebo systémovému hardvéru bez oprávnení správcu.

**Rýchle riešenie:**
```bash
sudo python3 script.py
```

**Odporúčané riešenie (nevyžaduje používanie `sudo` zakaždým):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI nefunguje

### ❗ `RuntimeError: No access to GPIO`

Pridajte používateľa do skupiny GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Zariadenia I2C / SPI sa nenašli

1. Povoľte rozhrania:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti rozhrania**
   
   → **Povoliť I2C** / **Povoliť SPI**
2. Skontrolujte, či sa zariadenie I2C zobrazuje:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Kamera / problémy s videom
❗ Kamera sa nenašla alebo sa nedá spustiť

1. Povoľte rozhranie kamery:
   ```bash
   sudo raspi-config
   ```
   → **Možnosti rozhrania** → **Kamera** → **Povoliť**
2. Reštartujte systém:
   ```bash
   sudo reboot
   ```
3. Skontrolujte, či je kamera viditeľná:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Problémy s pripojením

| Problém                          | Riešenie                                           |
| -------------------------------- | --------------------------------------------- |
| Pripojenie SSH bolo odmietnuté           | `sudo raspi-config → Interface Options → SSH` |
| Zariadenie sa nezobrazuje v sieti    | Zistite IP adresu pomocou: `hostname -I`                 |
| Pomalé Wi-Fi / nestabilné pripojenie | Uprednostnite pásmo 2,4 GHz, aktualizujte OS                |
| Nedá sa pristupovať k Pi bez monitora a klávesnice     | Pridajte `ssh` súbor do zavádzacej oblasti              |

---

## 5. Problémy s výkonom

### ❗ Raspberry Pi beží pomaly / zasekáva sa

Zatvorte nepoužívané aplikácie

Obmedzte služby na pozadí

Ak nepotrebujete grafické prostredie, použite Lite OS

Zaistite dostatočný zdroj napájania (5 V/3 A alebo viac)

* **Skontrolujte vyťaženie procesora / využitie pamäte:** 
  ```bash
  top
  htop
  ```
* **problémy s úložiskom:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->