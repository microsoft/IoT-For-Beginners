# Gabay sa Pag-troubleshoot ng Raspberry Pi

Nagbibigay ang gabay na ito ng mga solusyon sa karaniwang problemang nararanasan habang nagpapatakbo ng mga proyektong IoT sa mga Raspberry Pi device.  
Idinisenyo ito para sa mga baguhan na sumusunod sa kurikulum ng IoT-For-Beginners, ngunit kapaki-pakinabang din ito para sa pangkalahatang pag-develop sa Pi.

---

## 1. Mga Error sa Pag-install at Dependency

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Nangyayari ito kapag hindi naka-install ang mga kinakailangang Python module.

**Solusyon:**
```bash
pip3 install <module_name>
```

### ❗ Permission denied kapag nagpapatakbo ng mga script
Kadalasang sanhi ito ng pag-access sa GPIO, I2C o hardware ng system nang walang mataas na pribilehiyo.

**Mabilis na solusyon:**
```bash
sudo python3 script.py
```

**Inirerekomendang solusyon (iniiwasan ang paggamit ng `sudo` sa bawat pagkakataon):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / Hindi Gumagana ang SPI

### ❗ `RuntimeError: No access to GPIO`

Idagdag ang user sa grupong GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / Hindi natutukoy ang mga SPI device

1. Paganahin ang mga interface:
   ```bash
   sudo raspi-config
   ```
   → **Mga Opsyon ng Interface**
   
   → **Paganahin ang I2C** / **Paganahin ang SPI**
2. Suriin kung lumilitaw ang I2C device:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Camera / Mga Isyu sa Video
❗ Hindi natutukoy ang camera o hindi ito nagsisimula

1. Paganahin ang interface ng camera:
   ```bash
   sudo raspi-config
   ```
   → **Mga Opsyon sa Interface** → **Camera** → **Paganahin**
2. I-reboot ang system:
   ```bash
   sudo reboot
   ```
3. Suriin kung nakikita ang camera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Mga Problema sa Koneksyon

| Problema                          | Solusyon                                           |
| -------------------------------- | --------------------------------------------- |
| Tinanggihan ang koneksyon sa SSH           | `sudo raspi-config → Interface Options → SSH` |
| Hindi lumalabas ang device sa network    | Suriin ang IP gamit ang: `hostname -I`                 |
| Mabagal na Wi-Fi / hindi matatag na koneksyon | Mas piliin ang 2.4 GHz band, i-update ang OS                |
| Hindi ma-access ang Pi nang headless     | Idagdag ang `ssh` file sa boot partition              |

---

## 5. Mga Isyu sa Performance

### ❗ Mabagal tumakbo ang Raspberry Pi / may lag

Isara ang mga hindi ginagamit na application

Bawasan ang mga serbisyo sa background

Gumamit ng Lite OS kung hindi kailangan ng desktop

Tiyaking sapat ang suplay ng kuryente (5V/3A o mas mataas)

* **Suriin ang paggamit ng CPU / paggamit ng memory:** 
  ```bash
  top
  htop
  ```
* **mga isyu sa storage:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->