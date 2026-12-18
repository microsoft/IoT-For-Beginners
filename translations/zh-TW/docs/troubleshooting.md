# Raspberry Pi 疑難排解指南

本指南提供在 Raspberry Pi 裝置上執行 IoT 專案時常見問題的解決方法。  
本指南是為學習 IoT-For-Beginners 課程的初學者設計，也適用於一般的 Pi 開發。

---

## 1. 安裝與相依性錯誤

### ❗ `ModuleNotFoundError: No module named 'xyz'`
這種情況會在必要的 Python 模組尚未安裝時發生。

**修正方法:**
```bash
pip3 install <module_name>
```

### ❗ 執行指令碼時遭拒絕存取
通常是因為未提升權限就存取 GPIO、I2C 或系統硬體所造成。

**快速修正方法:**
```bash
sudo python3 script.py
```

**建議的修正方法 (避免每次都使用 `sudo` 每次):**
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

| 問題                          | 修正方法                                           |
| -------------------------------- | --------------------------------------------- |
| SSH 連線遭拒           | `sudo raspi-config → Interface Options → SSH` |
| 網路上未顯示裝置    | 使用以下指令檢查 IP： `hostname -I`                 |
| Wi-Fi 速度緩慢 / 連線不穩定 | 優先使用 2.4 GHz 頻段，並更新作業系統                |
| 無法以無螢幕模式存取 Pi     | 加入 `ssh` 檔案至 boot 分割區              |

---

## 5. 效能問題

### ❗ Raspberry Pi 執行速度緩慢 / 反應遲鈍

關閉未使用的應用程式

減少背景服務

若不需要桌面環境，請使用 Lite OS

確保電源供應充足 (5V/3A 或更高)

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
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->