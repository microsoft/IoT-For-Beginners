# Raspberry Pi Troubleshooting Guide

This guide provides solutions to common issues encountered while running IoT projects on Raspberry Pi devices.  
It is designed for beginners following the IoT-For-Beginners curriculum, but is also useful for general Pi development.

---

## 1. Installation & Dependency Errors

### ❗ `ModuleNotFoundError: No module named 'xyz'`
This happens when required Python modules are not installed.

**Fix:**
```bash
pip3 install <module_name>
```

### ❗ Permission denied when running scripts
Often caused by accessing GPIO, I2C or system hardware without elevated privileges.

**Quick fix:**
```bash
sudo python3 script.py
```

**Recommended fix (avoids using `sudo` every time):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI Not Working

### ❗ `RuntimeError: No access to GPIO`

Add user to GPIO group:
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / SPI devices not detected

1. Enable interfaces:
   ```bash
   sudo raspi-config
   ```
   → **Interface Options**
   
   → **Enable I2C** / **Enable SPI**
2. Check if the I2C device appears:
   ```bash
   i2cdetect -y 1
   ```

---

## 3. Camera / Video Issues
❗ Camera not detected or fails to start

1. Enable camera interface:
   ```bash
   sudo raspi-config
   ```
   → **Interface Options** → **Camera** → **Enable**
2. Reboot the system:
   ```bash
   sudo reboot
   ```
3. Check if the camera is visible:
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / Connectivity Problems

| Problem                          | Fix                                           |
| -------------------------------- | --------------------------------------------- |
| SSH connection refused           | `sudo raspi-config → Interface Options → SSH` |
| Device not showing on network    | Check IP using: `hostname -I`                 |
| Slow Wi-Fi / unstable connection | Prefer 2.4 GHz band, update OS                |
| Unable to access Pi headless     | Add `ssh` file to boot partition              |

---

## 5. Performance Issues

### ❗ Raspberry Pi running slow / laggy

Close unused applications

Reduce background services

Use Lite OS if no desktop needed

Ensure sufficient power supply (5V/3A or better)

* **Check CPU / Memory load:** 
  ```bash
  top
  htop
  ```
* **Storage issues:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
This document has been translated using AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). While we strive for accuracy, please be aware that automated translations may contain errors or inaccuracies. The original document in its native language should be considered the authoritative source. For critical information, professional human translation is recommended. We are not liable for any misunderstandings or misinterpretations arising from the use of this translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->