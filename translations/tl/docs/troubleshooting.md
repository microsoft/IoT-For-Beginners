# Gabay sa Pag-troubleshoot ng Raspberry Pi

Nagbibigay ang gabay na ito ng mga solusyon sa mga karaniwang isyung nararanasan habang nagpapatakbo ng mga proyektong IoT sa mga Raspberry Pi device.  
Dinisenyo ito para sa mga baguhang sumusunod sa kurikulum ng IoT-For-Beginners, ngunit kapaki-pakinabang din ito para sa pangkalahatang pag-develop sa Pi.

---

## 1. Mga Error sa Pag-install at Dependency

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Nangyayari ito kapag hindi naka-install ang mga kinakailangang Python module.

**Ayos:**
```bash
pip3 install <module_name>
```

### ❗ Tinanggihan ang pahintulot kapag nagpapatakbo ng mga script
Madalas itong sanhi ng pag-access sa GPIO, I2C o hardware ng system nang walang mga pribilehiyong pang-administrator.

**Mabilisang ayos:**
```bash
sudo python3 script.py
```

**Inirerekomendang ayos (iniiwasang gumamit ng `sudo` sa bawat pagkakataon):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. Hindi Gumagana ang GPIO / I2C / o SPI

### ❗ `RuntimeError: No access to GPIO`

Idagdag ang user sa pangkat na GPIO:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ Hindi natutukoy ang mga I2C / at SPI device

1. Paganahin ang mga interface:
   ```bash
   sudo raspi-config
   ```
   → **Mga Opsyon sa Interface**
   
   → **Paganahin ang I2C** / **Paganahin ang SPI**
2. Tingnan kung lumilitaw ang I2C device:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Mga Isyu sa Camera / at Video
❗ Hindi natutukoy o hindi nagsisimula ang camera

1. Paganahin ang interface ng camera:
   ```bash
   sudo raspi-config
   ```
   → **Mga Opsyon sa Interface** → **Camera** → **Paganahin**
2. I-reboot ang system:
   ```bash
   sudo reboot
   ```
3. Tingnan kung nakikita ang camera:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / at Mga Problema sa Koneksyon

| Problema                          | Ayos                                           |
| -------------------------------- | --------------------------------------------- |
| Tinanggihan ang koneksyon sa SSH           | `sudo raspi-config → Interface Options → SSH` |
| Hindi lumilitaw ang device sa network    | Tingnan ang IP gamit ang: `hostname -I`                 |
| Mabagal na Wi-Fi / hindi matatag na koneksyon | Mas piliin ang 2.4 GHz band at i-update ang OS                |
| Hindi ma-access ang Pi nang walang monitor     | Idagdag ang `ssh` file sa boot partition              |

---

## 5. Mga Isyu sa Pagganap

### ❗ Mabagal tumakbo ang Raspberry Pi / at mabagal tumugon

Isara ang mga application na hindi ginagamit

Bawasan ang mga serbisyong tumatakbo sa background

Gumamit ng Lite OS kung hindi kailangan ng desktop

Tiyaking sapat ang suplay ng kuryente (5V/3A o mas mataas)

* **Tingnan ang paggamit ng CPU / at memorya:** 
  ```bash
  top
  htop
  ```
* **Mga isyu sa storage:**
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