# Raspberry Pi 疑難排解指南

本指南提供在 Raspberry Pi 裝置上執行 IoT 專案時常見問題的解決方法。  
本指南為跟隨 IoT-For-Beginners 課程的初學者而設，同時亦適用於一般 Raspberry Pi 開發。

---

## 1. 安裝及相依性錯誤

### ❗ `ModuleNotFoundError: No module named 'xyz'`
這種情況會在未安裝所需的 Python 模組時發生。

**解決方法:**
```bash
pip3 install <module_name>
```

### ❗ 執行指令碼時出現權限遭拒
通常是因為在沒有提升權限的情況下存取 GPIO、I2C 或系統硬件。

**快速修正方法:**
```bash
sudo python3 script.py
```

**建議的修正方法 (避免使用 `sudo` 每次):**
```bash
sudo usermod -aG gpio,i2c,spi \$USER
sudo reboot
```

---

## 2. GPIO / I2C / SPI 無法運作

### ❗ `RuntimeError: No access to GPIO`

將使用者加入 GPIO 群組：
```bash
sudo usermod -aG gpio \$USER
sudo reboot
```

❗ I2C / 未偵測到 SPI 裝置

1. 啟用介面：
   ```bash
   sudo raspi-config
   ```
   → <strong>介面選項</strong>
   
   → **啟用 I2C** / **啟用 SPI**
2. 檢查是否顯示 I2C 裝置：
   ```bash
   i2cdetect -y 1
   ```

---

## 3. 相機 / 影片問題
❗ 未偵測到相機或無法啟動

1. 啟用相機介面：
   ```bash
   sudo raspi-config
   ```
   → <strong>介面選項</strong> → <strong>相機</strong> → <strong>啟用</strong>
2. 重新啟動系統：
   ```bash
   sudo reboot
   ```
3. 檢查是否能看到相機：
   ```bash
   vcgencmd get_camera
   ```

4. Wi-Fi / SSH / 連線問題

| 問題                          | 解決方法                                           |
| -------------------------------- | --------------------------------------------- |
| SSH 連線遭拒           | `sudo raspi-config → Interface Options → SSH` |
| 網絡上找不到裝置    | 使用以下指令檢查 IP： `hostname -I`                 |
| Wi-Fi 速度慢 / 連線不穩定 | 優先使用 2.4 GHz 頻段，並更新作業系統                |
| 無法以無頭模式存取 Raspberry Pi     | 加入 `ssh` 檔案至開機分割區              |

---

## 5. 效能問題

### ❗ Raspberry Pi 執行緩慢 / 反應遲緩

關閉未使用的應用程式

減少背景服務

如不需要桌面環境，請使用 Lite 作業系統

確保電源供應充足 (5V/3A 或以上)

* **檢查 CPU / 記憶體使用量:** 
  ```bash
  top
  htop
  ```
* **儲存空間問題:**
  ```bash
  sudo apt autoremove
  sudo apt clean
  df -h
  ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->