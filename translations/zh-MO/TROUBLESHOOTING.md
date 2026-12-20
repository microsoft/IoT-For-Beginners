# 疑難排解指南

本指南可協助您解決使用 IoT for Beginners 課程時遇到的常見問題。問題按類別整理，方便瀏覽。

## 目錄

- [安裝問題](#installation-issues)
  - [Python 安裝](#python-installation)
  - [VS Code 和擴充功能](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove 程式庫](#grove-libraries)
- [硬件問題](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [虛擬裝置 (CounterFit)](#virtual-device-counterfit)
- [連線問題](#connectivity-issues)
  - [WiFi 連線](#wifi-connection)
  - [雲端服務](#cloud-services)
  - [MQTT](#mqtt)
- [感應器和致動器問題](#sensor-and-actuator-issues)
  - [Grove 感應器](#grove-sensors)
  - [相機](#camera)
  - [麥克風和揚聲器](#microphone-and-speaker)
- [開發環境問題](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python 虛擬環境](#python-virtual-environments)
  - [相依性](#dependencies)
- [效能問題](#performance-issues)
- [常見錯誤訊息](#common-error-messages)
- [取得協助](#getting-help)

---

## 安裝問題

### Python 安裝

#### 問題：Python 版本太舊
**錯誤:** `Python 3.6 or higher is required`

**解決方法:**
1. 下載最新的 Python 3，請前往 [python.org](https://www.python.org/downloads/)
2. 在 Windows 安裝期間，勾選「Add Python to PATH」
3. 驗證安裝：
   ```bash
   python3 --version
   ```

#### 問題：多個 Python 版本造成衝突
**症狀:** 執行了錯誤的 Python 版本，套件安裝在錯誤的位置

**解決方法:**
- **Windows:** 使用 `py -3` 而非 `python` 以明確呼叫 Python 3
- **macOS/Linux:** 使用 `python3` 而非 `python`
- 請務必為專案建立並使用虛擬環境

#### 問題：找不到 pip 指令
**錯誤:** `'pip' is not recognized as an internal or external command`

**解決方法:**
1. 試用 `pip3` 而非 `pip`
2. 或使用 `python -m pip` 或 `python3 -m pip`
3. 確保已將 Python 加入 PATH (重新安裝 Python，並勾選該選項)

### VS Code 和擴充功能

#### 問題：Pylance 擴充功能無法運作
**症狀:** 沒有 Python IntelliSense、程式碼完成或型別檢查功能

**解決方法:**
1. 開啟 VS Code 命令選擇區 (`Ctrl+Shift+P` 或 `Cmd+Shift+P`)
2. 執行「Python: Select Interpreter」
3. 選擇正確的 Python 解譯器 (若有使用虛擬環境，請選擇該環境)
4. 重新載入 VS Code 視窗

#### 問題：VS Code 未偵測到虛擬環境
**症狀:** 選取了錯誤的 Python 解譯器

**解決方法:**
1. 確保已在終端機啟用虛擬環境
2. 開啟命令選擇區並執行「Python: Select Interpreter」
3. 選擇來自 `.venv` 資料夾的解譯器
4. 查看狀態列 (左下角) 顯示的 Python 版本是否正確

### PlatformIO (Wio Terminal)

#### 問題：PlatformIO 安裝失敗
**錯誤:** 安裝 PlatformIO 時出現各種錯誤

**解決方法:**
1. 確保 VS Code 已更新至最新版本
2. 先安裝 C/C++ 擴充功能
3. 安裝 PlatformIO 後重新啟動 VS Code
4. 檢查您的網絡連線 (PlatformIO 會下載大型檔案)

#### 問題：PlatformIO 未偵測到開發板
**症狀:** 無法將程式碼上載至 Wio Terminal

**解決方法:**
1. 試用另一條 USB 線 (有些線只支援充電)
2. 檢查裝置管理員 (Windows) 或 `ls /dev/tty*` (macOS/Linux)
3. 安裝或更新 USB 驅動程式
4. 試用另一個 USB 連接埠
5. 快速撥動 Wio Terminal 上的電源開關兩次，進入引導程式模式

#### 問題：PlatformIO 中出現編譯錯誤
**錯誤:** `fatal error: Arduino.h: No such file or directory`

**解決方法:**
1. 刪除 `.pio` 專案中的資料夾
2. 在命令選擇區執行「PlatformIO: Rebuild」
3. 確保 `platformio.ini` 具有正確的開發板設定：
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove 程式庫

#### 問題：在 Raspberry Pi 上匯入 Grove 程式庫失敗
**錯誤:** `ModuleNotFoundError: No module named 'grove'`

**解決方法:**
1. 重新安裝 Grove 程式庫：
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. 若使用虛擬環境，您可能需要全域安裝程式庫，或複製程式庫
3. 驗證是否已啟用 I2C： `sudo raspi-config nonint do_i2c 0`

#### 問題：未偵測到 Grove 感應器
**錯誤:** `IOError: [Errno 121] Remote I/O error`

**解決方法:**
1. 檢查實體連線 (確保 Grove 線已完全插入)
2. 確認感應器已連接至正確的連接埠 (模擬、數碼、I2C、UART)
3. 執行 `i2cdetect -y 1` 查看裝置是否出現在 I2C 匯流排上
4. 試用另一條 Grove 線
5. 確保 Grove Base Hat 已妥善安裝在 Raspberry Pi GPIO 針腳上

---

## 硬件問題

### Raspberry Pi

#### 問題：Raspberry Pi 無法啟動
**症狀:** 沒有畫面、LED 沒有亮起，或出現彩虹畫面

**解決方法:**
1. **檢查電源供應器:** Pi 4 請使用官方 5V 3A USB-C 電源供應器
2. **SD 卡問題:** 
   - 重新格式化 SD 卡並重新安裝 Raspberry Pi OS
   - 試用另一張 SD 卡 (使用建議的品牌)
   - 確保 SD 卡已妥善插入
3. **檢查 HDMI 連線:** 在 Pi 4 上試用兩個 HDMI 連接埠；使用最靠近電源的 HDMI 連接埠

#### 問題：無法透過 SSH 連線至 Raspberry Pi
**症狀:** 連線遭拒或逾時

**解決方法:**
1. 啟用 SSH：
   - 使用 Raspberry Pi Imager 寫入 SD 卡時，請在進階選項中設定 SSH
   - 或建立名為 `ssh` (且沒有副檔名的空白檔案) 並放在 boot 分割區
2. 尋找 Pi 的 IP 位址：
   - 查看路由器上已連線的裝置
   - 使用 `ping raspberrypi.local` (（如果 mDNS 可正常運作）)
   - 使用網絡掃描工具，例如 `nmap` 或 Angry IP Scanner
3. 檢查網絡：
   - 確保 Pi 與您的電腦位於同一網絡
   - 試用乙太網路連線，而非 WiFi
4. 確認使用者名稱/和密碼 (預設值：使用者名稱 `pi`，密碼 `raspberry`)

#### 問題：未識別到 Grove Base Hat
**症狀:** 感應器無法運作，出現 I2C 錯誤

**解決方法:**
1. 確保 Base Hat 已妥善安裝在所有 GPIO 針腳上
2. 檢查 Pi 或 Base Hat 上是否有彎曲的針腳
3. 啟用 I2C 介面：
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. 驗證 I2C 是否正常運作： `i2cdetect -y 1`

#### 問題：Raspberry Pi 運作緩慢
**症狀:** 介面操作遲緩、反應緩慢

**解決方法:**
1. 檢查 SD 卡速度 (使用 Class 10 或更高等級的 SD 卡，或透過 USB 使用 SSD)
2. 釋放磁碟空間： `df -h` 檢查並刪除不必要的檔案
3. 減少 `raspi-config` 中的 GPU 記憶體（如果沒有使用相機）/或大量使用顯示功能
4. 關閉不必要的應用程式
5. 如果使用 Pi 3 或更舊型號，可考慮升級至配備更多 RAM 的 Pi 4

### Wio Terminal

#### 問題：Wio Terminal 螢幕一直空白
**症狀:** 上載程式碼後沒有畫面輸出

**解決方法:**
1. 檢查程式碼是否已初始化顯示器 (TFT_eSPI 程式庫)
2. 從 [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. 更新 Wio Terminal 韌體
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. 嘗試從 PlatformIO 上載範例程式，以測試硬件

#### 問題：Wio Terminal 的 WiFi 無法運作
**症狀:** 無法連線至 WiFi，出現網絡錯誤

**解決方法:**
1. **更新 WiFi 韌體:** 按照 [Wio Terminal WiFi 韌體更新指南](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **檢查 WiFi 登入資料:** 確保 SSID 和密碼正確
3. **WiFi 頻段:** Wio Terminal 只支援 2.4GHz WiFi (不支援 5GHz)
4. **訊號強度:** 移近路由器
5. **路由器設定:** 某些企業級/WPA-Enterprise 網絡可能無法使用

#### 問題：電腦未識別到 Wio Terminal
**症狀:** 未偵測到 USB 裝置

**解決方法:**
1. **試用另一條 USB 線:** 使用可傳輸資料的線，而非只支援充電的線
2. **進入引導程式模式:** 快速向下撥動電源開關兩次
   - 藍色 LED 應會閃爍，裝置會在裝置管理員中顯示為「Arduino」
3. **安裝驅動程式 (Windows):**
   - 下載並安裝 [Seeed USB 驅動程式](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **試用另一個 USB 連接埠:** 避免使用 USB 集線器，直接連接
5. **更新系統 USB 驅動程式**

#### 問題：Wio Terminal 上的感應器無法運作
**症狀:** Grove 感應器沒有讀取到資料

**解決方法:**
1. 檢查 Grove 線的連接
2. 確認您使用了正確的 Grove 連接埠 (左側或右側)
3. 加入感應器所需的正確程式庫
4. 檢查感應器的電源需求
5. 使用程式庫中的範例程式測試感應器

### 虛擬裝置 (CounterFit)

#### 問題：CounterFit 應用程式無法啟動
**錯誤:** 啟動 CounterFit 時出現各種 Python 錯誤

**解決方法:**
1. 確保已啟用虛擬環境
2. 安裝/重新安裝 CounterFit：
   ```bash
   pip install CounterFit
   ```
3. 檢查連接埠 5000 是否已被使用：
   - Windows： `netstat -ano | findstr :5000`
   - macOS/Linux： `lsof -i :5000`
4. 終止正在使用連接埠 5000 的程序，或改用其他連接埠：
   ```bash
   counterfit --port 5001
   ```

#### 問題：程式碼無法連線至 CounterFit
**錯誤:** 連線遭拒或逾時

**解決方法:**
1. 確認 CounterFit 正在運作：在瀏覽器中開啟 `http://127.0.0.1:5000`
2. 檢查程式碼中的連線 URL 是否與 CounterFit 位址相符
3. 確保防火牆沒有封鎖連線
4. 嘗試重新啟動 CounterFit 應用程式和程式碼

#### 問題：CounterFit 中沒有顯示感應器
**症狀:** 已建立的感應器沒有顯示在 CounterFit 介面中

**解決方法:**
1. 執行程式碼前，先在 CounterFit 介面中建立感應器
2. 重新整理瀏覽器頁面
3. 檢查感應器類型是否符合程式碼的預期
4. 清除瀏覽器快取

---

## 連線問題

### WiFi 連線

#### 問題：裝置無法連線至 WiFi
**症狀:** 連線逾時、驗證失敗

**解決方法:**
1. **檢查 SSID 和密碼:** 確認登入資料正確
2. **WiFi 頻段:** 大部分 IoT 裝置只支援 2.4GHz (不支援 5GHz)
3. **路由器設定:**
   - 如果已啟用 AP 隔離，請將其停用
   - 使用 WPA2-PSK 安全性 (避免使用 WPA3、WEP 或開放式網絡)
   - 確保已啟用 DHCP
4. **隱藏網絡:** 如果 SSID 已隱藏，您可能需要明確設定
5. **訊號強度:** 將裝置移近路由器
6. **干擾:** 其他裝置、微波爐或牆壁都可能造成干擾

#### 問題：WiFi 連線經常中斷
**症狀:** 連線時斷時續

**解決方法:**
1. 檢查路由器是否穩定，並考慮重新啟動
2. 更新裝置韌體
3. 使用靜態 IP，而非 DHCP
4. 縮短與路由器的距離，或加裝 WiFi 訊號延伸器
5. 檢查是否受到其他裝置干擾
6. 確認電源供應充足 (Raspberry Pi 尤其需要留意)

### 雲端服務

#### 問題：無法連線至 Azure IoT Hub
**錯誤:** 驗證失敗、連線遭拒

**解決方法:**
1. **驗證登入資料:**
   - 檢查連線字串是否正確
   - 確保連線字串中沒有多餘空格或換行
2. **檢查裝置註冊狀態:** 裝置必須已在 IoT Hub 註冊
3. **防火牆/Proxy:** 確保允許輸出 MQTT (連接埠 8883) 或 HTTPS (連接埠 443) 連線
4. **IoT Hub 區域:** 確保 IoT Hub 正在運作，且並非因位於不同區域而造成延遲
5. **配額限制:** 檢查是否已超出免費方案的限制
6. **測試連線:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### 問題：Azure Functions 未觸發
**症狀:** 已傳送訊息，但函式沒有執行

**解決方法:**
1. 檢查 Function App 是否正在運作 (並非已停止狀態)
2. 確認 Function App 設定中的連線字串
3. 在 Azure 入口網站中檢查函式記錄
4. 確保已正確設定 Event Hub 相容端點
5. 確認訊息格式符合函式的預期
6. 檢查 Function App 服務方案 (取用型與專用型)

### MQTT

#### 問題：MQTT 連線失敗
**錯誤:** 連線被拒，驗證失敗

**解決方法:**
1. **訊息代理程式位址:** 確認訊息代理程式 URL/IP 正確
2. **連接埠:** 檢查連接埠號碼 (未加密使用 1883，TLS 使用 8883)
3. **驗證:** 確認使用者名稱/如有需要，亦確認密碼
4. **TLS/SSL:** 確保憑證有效且受信任
5. **防火牆:** 檢查連接埠是否被封鎖
6. **使用 MQTT 用戶端測試:** 使用 MQTT Explorer 或 mosquitto_pub/sub 進行測試

#### 問題：未收到 MQTT 訊息
**症狀:** 已發佈訊息，但訂閱者未收到

**解決方法:**
1. **主題名稱:** 確認訂閱者主題與發佈者主題完全一致
2. **QoS 等級:** 嘗試使用 QoS 1 或 2，而非 0
3. **萬用字元:** 檢查主題萬用字元是否正確使用 (`+` 表示單層， `#` 表示多層)
4. **保留訊息:** 發佈者可設定 retain 旗標，以保留最後一則訊息
5. **連線時間:** 確保訂閱者在訊息發佈前已連線

---

## 感應器及致動器問題

### Grove 感應器

#### 問題：感應器傳回不正確的數值
**症狀:** 讀數為 0、-1 或不合理的數值

**解決方法:**
1. **檢查連接:** 確保感應器已正確連接
2. **正確的連接埠:** 確認感應器連接至正確類型的連接埠：
   - 模擬感應器 → 模擬連接埠 (A0、A2、A4)
   - 數碼感應器 → 數碼連接埠 (D5、D16、D18 等)
   - I2C 感應器 → I2C 連接埠
3. **校準:** 部分感應器需要校準 (土壤濕度、光線)
4. **重新通電:** 拔除並重新連接感應器
5. **感應器資料表:** 查看感應器規格及要求

#### 問題：電容式土壤濕度感應器一直讀取為潮濕
**症狀:** 即使土壤乾燥，感應器仍讀取到高濕度

**解決方法:**
1. **需要校準:** 土壤感應器需要校準：
   - 讀取空氣中的數值 (乾燥基準值)
   - 讀取水中的數值 (潮濕基準值)
   - 將讀數映射至這些數值之間
2. **檢查感應器塗層:** 塗層受損可能令濕度感應器效能下降
3. **放置位置:** 確保感應器完全插入土壤

#### 問題：溫度/濕度感應器讀數不正確
**症狀:** DHT11/DHT22 顯示錯誤的溫度或濕度

**解決方法:**
1. **感應器放置位置:** 避免陽光直射、熱源或氣流
2. **預熱時間:** 通電後讓感應器等待 2 秒再讀取
3. **讀取頻率:** DHT 感應器需要在兩次讀取之間留有時間 (至少 2 秒)
4. **檢查是否有冷凝:** 冷凝可能影響讀數
5. **感應器品質:** DHT11 的準確度低於 DHT22

### 相機

#### 問題：Raspberry Pi 未偵測到相機
**錯誤:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**解決方法:**
1. **啟用相機介面:**
   ```bash
   sudo raspi-config
   ```
   前往 Interface Options → Camera → Enable
2. **檢查排線:** 確保相機排線已正確插入
   - 在 Pi Zero 上，藍色一面朝向 USB 連接埠
   - 在 Pi 4 上，藍色一面背向 USB 連接埠
3. **更新韌體:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **測試相機:**
   ```bash
   raspistill -o test.jpg
   ```

#### 問題：相機影像品質欠佳
**症狀:** 影像模糊、昏暗或曝光過度

**解決方法:**
1. **對焦:** 移除鏡頭上的保護膜；如可調整，請調整焦距
2. **照明:** 確保光線充足
3. **相機設定:** 在程式碼中調整曝光、ISO、白平衡
4. **穩定性:** 保持相機穩定，必要時使用三腳架
5. **解像度:** 不要超過相機的最高解像度

### 咪高峰及喇叭

#### 問題：沒有音訊輸入/輸出
**症狀:** 咪高峰沒有錄音，喇叭沒有播放聲音

**解決方法:**
1. **檢查連接:** 確認音訊裝置已正確連接
2. **測試硬件:**
   - 喇叭： `speaker-test -t wav -c 2`
   - 咪高峰： `arecord -l` 以列出裝置， `arecord test.wav` 以錄音
3. **音量設定:** 檢查並調整音量：
   ```bash
   alsamixer
   ```
4. **選擇音訊裝置:** 在程式碼中指定正確的音訊裝置
5. **驅動程式問題:** 更新 ALSA 或重新安裝音訊驅動程式

#### 問題：ReSpeaker 擴充板無法運作
**症狀:** 未偵測到音訊裝置

**解決方法:**
1. **安裝驅動程式:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **檢查安裝:** `arecord -l` 應會列出 ReSpeaker
3. **更新韌體:** 部分 Pi OS 版本需要更新驅動程式
4. **檢查安裝是否穩固:** 確保擴充板已正確連接至 GPIO 針腳

---

## 開發環境問題

### VS Code

#### 問題：終端機未能自動啟用虛擬環境
**症狀:** 終端機開啟，但 venv 未有啟用

**解決方法:**
1. **設定 Python 解譯器:** 命令選擇區 → 「Python: Select Interpreter」→ 選擇 venv
2. **重新啟動 VS Code** 選擇解譯器後
3. **檢查設定:** 在 `settings.json`中加入：
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### 問題：程式碼未能在裝置上執行
**症狀:** 程式碼已執行，但裝置沒有任何反應

**解決方法:**
1. <strong>確認程式碼已儲存</strong> (檢查檔案分頁上的圓點)
2. **檢查正在執行哪個 Python:** `which python` 或 `where python`
3. **對於 Wio Terminal:** 確保程式碼已透過 PlatformIO 上載 (按一下上載按鈕)
4. **對於 Raspberry Pi:** 透過 SSH 連線至 Pi，並在該處執行程式碼
5. <strong>檢查輸出視窗</strong> 查看是否有錯誤

#### 問題：IntelliSense 沒有顯示程式庫函式
**症狀:** 匯入的模組沒有自動完成提示

**解決方法:**
1. 確保程式庫已安裝在目前環境中
2. 重新載入 VS Code 視窗
3. 確認 Python 解譯器正確
4. 如有提供，請安裝型別存根： `pip install types-<library-name>`

### Python 虛擬環境

#### 問題：無法建立虛擬環境
**錯誤:** `The virtual environment was not created successfully`

**解決方法:**
1. **安裝 venv 模組:**
   - Ubuntu/Debian： `sudo apt install python3-venv`
   - macOS：應已隨 Python 一併提供
   - Windows：重新安裝 Python，並選取所有元件
2. **檢查 Python 安裝:** 確認 Python 已正確安裝
3. **使用完整路徑:** 嘗試使用 `python3 -m venv .venv` 並明確呼叫 python3

#### 問題：套件安裝在錯誤的位置
**症狀:** 安裝套件後出現匯入錯誤

**解決方法:**
1. **確認 venv 已啟用:** 命令提示字元應顯示 `(.venv)`
2. **檢查 pip 的位置:** `which pip` 應指向 `.venv/bin/pip`
3. **在 venv 中重新安裝:** 啟用 venv，然後 `pip install <package>`
4. **不要將 sudo 與 pip 一起使用** 在虛擬環境中

#### 問題：虛擬環境無法移植
**症狀:** 移動虛擬環境或在其他電腦上使用後，便無法運作

**解決方法:**
1. **不要移動 venv:** 在新位置刪除並重新建立
2. **使用 requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **重新建立 venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### 相依項目

#### 問題：套件安裝失敗
**錯誤:** 安裝期間出現各種 pip 錯誤

**解決方法:**
1. **更新 pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **安裝建置工具:**
   - Ubuntu/Debian： `sudo apt install build-essential python3-dev`
   - macOS： `xcode-select --install`
   - Windows：安裝 Visual Studio Build Tools
3. <strong>檢查互聯網連線</strong>
4. **嘗試使用其他套件索引:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **安裝指定版本:** `pip install <package>==<version>`

#### 問題：相依項目衝突
**錯誤:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**解決方法:**
1. <strong>使用全新的虛擬環境</strong> 為每個專案建立一個
2. **更新套件:** `pip install --upgrade <package>`
3. **檢查 requirements:** 使用 `pip check` 找出衝突
4. **安裝相容版本:** 在 requirements.txt 中指定版本範圍

---

## 效能問題

### 問題：程式碼執行緩慢
**症狀:** 延遲、逾時、沒有回應

**解決方法:**
1. **降低感應器讀取頻率:** 不要過於頻繁地讀取感應器
2. **最佳化迴圈:** 避免忙碌等待，改用 sleep() 或延遲
3. **記憶體問題:**
   - 關閉不必要的應用程式
   - 釋放儲存空間
   - 使用以下工具監察： `top` 或 `htop` 在 Pi 上監察
4. **SD 卡速度:** 為 Raspberry Pi 使用速度更快的 SD 卡或 SSD
5. **網絡延遲:** 對網絡呼叫使用非同步操作

### 問題：記憶體不足錯誤
**錯誤:** `MemoryError` 或系統凍結

**解決方法:**
1. **對於 Raspberry Pi:**
   - 關閉不必要的應用程式
   - 增加交換空間
   - 使用較輕量的作業系統 (Lite 版本)
   - 升級 RAM (Pi 4 提供 2、/4/4 或 8GB 選項)
2. **對於 Wio Terminal:**
   - 縮小緩衝區大小
   - 使用較小的影像
   - 最佳化字串用法
   - 檢查是否有記憶體洩漏 (未釋放的記憶體)

### 問題：資料遺失或損毀
**症狀:** 訊息遺失、檔案損毀

**解決方法:**
1. **SD 卡問題:**
   - 使用優質 SD 卡 (避免廉價/仿冒品)
   - 定期備份
   - 正常關機 (不要直接拔除電源)
2. **緩衝區溢位:** 在程式碼中增加緩衝區大小
3. **網絡可靠性:** 加入重試邏輯及錯誤處理
4. **服務品質:** 重要訊息使用 MQTT QoS 1 或 2

---

## 常見錯誤訊息

### `ModuleNotFoundError: No module named 'X'`
**原因:** 未安裝套件或未啟用虛擬環境

**解決方法:**
```bash
pip install X
```
請先確保虛擬環境已啟用。

### `Permission denied` 在 Linux 上/macOS
**原因:** 需要提升權限或檔案權限有問題

**解決方法:**
- 系統操作：使用 `sudo`
- pip：切勿在 venv 中使用 sudo，請先啟用 venv
- 序列埠：將使用者加入 dialout 群組： `sudo usermod -a -G dialout $USER`，然後登出/再登入

### `OSError: [Errno 98] Address already in use`
**原因:** 連接埠已被另一個程序使用

**解決方法:**
1. 尋找正在使用該連接埠的程序： `lsof -i :<port>` 或 `netstat -ano | findstr :<port>`
2. 終止該程序，或在程式碼中使用其他連接埠

### `SSL: CERTIFICATE_VERIFY_FAILED`
**原因:** SSL 憑證驗證失敗

**解決方法:**
1. 更新憑證： `pip install --upgrade certifi`
2. 確認系統時間正確： `date`
3. 僅供開發用途 (並非用於正式環境)：在程式碼中停用驗證

### `IndentationError: unexpected indent`
**原因:** Python 縮排問題 (混用定位字元/與空格)

**解決方法:**
1. 使用一致的縮排方式 (Python 標準為 4 個空格)
2. 設定編輯器使用空格而非定位字元
3. VS Code：設定 `"editor.insertSpaces": true` 以及 `"editor.tabSize": 4`

### `UnicodeDecodeError` 或 `UnicodeEncodeError`
**原因:** 字元編碼問題

**解決方法:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## 取得協助

如果你已嘗試這些疑難排解步驟，但問題仍未解決：

### 1. 查看現有資源
- **說明文件:** 查閱 [README](README.md) 及課程指示
- **硬件指南:** 查看 [hardware.md](hardware.md) 了解硬件專屬資訊
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) 了解 Grove 元件

### 2. 搜尋類似問題
- **GitHub 問題:** 搜尋 [現有問題](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** 搜尋錯誤訊息
- **裝置論壇:** 查看 Raspberry Pi 論壇或 Arduino 論壇

### 3. 建立 GitHub 問題
如果找不到解決方法：
1. 前往 [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. 按一下「New Issue」
3. 提供以下資料：
   - 清楚描述問題
   - 重現問題的步驟
   - 錯誤訊息 (完整文字)
   - 硬件/及軟件版本
   - 你已嘗試過的處理方法
   - 如有相關，請附上螢幕截圖

### 4. 加入社群
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. 提供良好的錯誤報告
良好的錯誤報告應包括：
- **環境:** 作業系統、Python 版本、使用的硬件
- **重現問題的步驟:** 導致問題的確切步驟
- **預期行為:** 應該發生的情況
- **實際行為:** 實際發生的情況
- **錯誤訊息:** 完整錯誤文字，而非螢幕截圖
- **程式碼:** 可重現問題的最精簡程式碼範例

---

## 預防提示

### 一般最佳做法
1. **保留備份:** 定期備份正常運作的 SD 卡/程式碼
2. **記錄變更:** 在註解中記下哪些方法有效
3. **版本控制:** 使用 git 追蹤程式碼變更
4. **逐步測試:** 合併前先測試小幅變更
5. **閱讀錯誤訊息:** 錯誤訊息通常會明確指出問題所在
6. **定期更新:** 讓軟件/及韌體保持最新
7. **使用優質元件:** 避免使用廉價電線/電源供應器
8. **保持供電穩定:** 使用合適的電源供應器 (尤其是 Pi)

### 開發流程
1. **從簡單開始:** 先從可正常運作的範例程式碼開始
2. **每次只作一項變更:** 這樣更容易找出哪項變更造成問題
3. **經常測試:** 及早發現問題
4. **保持整潔:** 有條理地整理檔案和程式碼
5. **為程式碼加入註解:** 未來的你會感激這樣做

---

*本疑難排解指南由社群維護。如果你找到這裡未有列出的問題解決方法，請考慮 [作出貢獻](CONTRIBUTING.md) 以幫助他人!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->