# Guide to solve Raspberry Pi wahala

Dis guide get solutions to common problems wey dey happen when you dey run IoT projects for Raspberry Pi devices.  
Dem design am for beginners wey dey follow the IoT-For-Beginners curriculum, but e useful for general Pi development too.

---

## 1. Installation & Dependency Errors

### ❗ `ModuleNotFoundError: No module named 'xyz'`
Dis one dey happen when dem never install the Python modules wey you need.

**How to fix am:**
```bash
pip3 install <module_name>
```

### ❗ Permission no dey when you run scripts
Most times, na because you dey access GPIO, I2C or system hardware without higher permissions.

**Quick fix:**
```bash
sudo python3 script.py
```

**Better fix (wey no need make you use `sudo` every time):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI no dey work

### ❗ `RuntimeError: No access to GPIO`

Add user to GPIO group:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI devices no dey show

1. Enable interfaces:
   ```bash
   sudo raspi-config
   ```
   → **Interface Options**
   
   → **Enable I2C** / **Enable SPI**
2. Check whether the I2C device dey show:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Camera / Video Problems
❗ Camera no dey show or e no dey start

1. Enable camera interface:
   ```bash
   sudo raspi-config
   ```
   → **Interface Options** → **Camera** → **Enable**
2. Restart the system:
   ```bash
   sudo reboot
   ```
3. Check whether camera dey show:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Connection Problems

| Problem                          | How to fix am                                           |
| -------------------------------- | --------------------------------------------- |
| SSH connection no gree           | `sudo raspi-config → Interface Options → SSH` |
| Device no dey show for network    | Check IP with: `hostname -I`                 |
| Wi-Fi dey slow / connection no stable | Use 2.4 GHz band; update OS                |
| No fit access Pi without monitor or keyboard     | Add `ssh` file to boot partition              |

---

## 5. Performance Problems

### ❗ Raspberry Pi dey run slow / e dey lag

Close apps wey you no dey use

Reduce background services

Use Lite OS if you no need desktop

Make sure say power supply strong enough (5V/3A or higher)

* **Check CPU / Memory usage:** 
  ```bash
  top
  htop
  ```
* **Storage problems:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->