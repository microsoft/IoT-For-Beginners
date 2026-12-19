# 疑難排解指南

本指南協助您解決使用 IoT for Beginners 課程時常見的問題。問題依類別整理，方便瀏覽。

## 目錄

- [安裝問題](#installation-issues)
  - [Python 安裝](#python-installation)
  - [VS Code 與擴充功能](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove 程式庫](#grove-libraries)
- [硬體問題](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [虛擬裝置 (CounterFit)](#virtual-device-counterfit)
- [連線問題](#connectivity-issues)
  - [WiFi 連線](#wifi-connection)
  - [雲端服務](#cloud-services)
  - [MQTT](#mqtt)
- [感測器與致動器問題](#sensor-and-actuator-issues)
  - [Grove 感測器](#grove-sensors)
  - [攝影機](#camera)
  - [麥克風與喇叭](#microphone-and-speaker)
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
3. 確認安裝：
   ```bash
   python3 --version
   ```

#### 問題：多個 Python 版本造成衝突
**症狀:** 執行了錯誤的 Python 版本，套件安裝到錯誤的位置

**解決方法:**
- **Windows:** 使用 `py -3` 而不是 `python` 以明確呼叫 Python 3
- **macOS/Linux:** 使用 `python3` 而不是 `python`
- 請一律為專案建立並使用虛擬環境

#### 問題：找不到 pip 指令
**錯誤:** `'pip' is not recognized as an internal or external command`

**解決方法:**
1. 試試 `pip3` 而不是 `pip`
2. 或者使用 `python -m pip` 或 `python3 -m pip`
3. 確認 Python 已新增至 PATH (重新安裝 Python 並勾選該選項)

### VS Code 與擴充功能

#### 問題：Pylance 擴充功能無法運作
**症狀:** 沒有 Python IntelliSense、程式碼補全或型別檢查功能

**解決方法:**
1. 開啟 VS Code 命令選擇區 (`Ctrl+Shift+P` 或 `Cmd+Shift+P`)
2. 執行「Python: Select Interpreter」
3. 選擇正確的 Python 解譯器 (如果有使用虛擬環境)
4. 重新載入 VS Code 視窗

#### 問題：VS Code 未偵測到虛擬環境
**症狀:** 選取了錯誤的 Python 解譯器

**解決方法:**
1. 確認您已在終端機中啟用虛擬環境
2. 開啟命令選擇區並執行「Python: Select Interpreter」
3. 選取來自 `.venv` 資料夾的解譯器
4. 查看狀態列 (左下角) 顯示的 Python 版本是否正確

### PlatformIO (Wio Terminal)

#### 問題：PlatformIO 安裝失敗
**錯誤:** 安裝 PlatformIO 時出現各種錯誤

**解決方法:**
1. 確認 VS Code 為最新版本
2. 先安裝 C/和 C++ 擴充功能
3. 安裝 PlatformIO 後重新啟動 VS Code
4. 檢查網際網路連線 (PlatformIO 會下載大型檔案)

#### 問題：PlatformIO 未偵測到開發板
**症狀:** 無法將程式碼上傳至 Wio Terminal

**解決方法:**
1. 試用其他 USB 傳輸線 (有些傳輸線僅供充電)
2. 檢查裝置管理員 (Windows) 或 `ls /dev/tty*` (macOS/Linux)
3. 安裝或更新 USB 驅動程式
4. 試用其他 USB 連接埠
5. 快速滑動 Wio Terminal 的電源開關兩次，進入 bootloader 模式

#### 問題：PlatformIO 中出現編譯錯誤
**錯誤:** `fatal error: Arduino.h: No such file or directory`

**解決方法:**
1. 刪除專案中的 `.pio` 資料夾
2. 從命令選擇區執行「PlatformIO: Rebuild」
3. 確認 `platformio.ini` 具有正確的開發板設定：
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove 程式庫

#### 問題：Raspberry Pi 上的 Grove 程式庫匯入失敗
**錯誤:** `ModuleNotFoundError: No module named 'grove'`

**解決方法:**
1. 重新安裝 Grove 程式庫：
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. 如果使用虛擬環境，您可能需要全域安裝或複製程式庫
3. 確認已啟用 I2C： `sudo raspi-config nonint do_i2c 0`

#### 問題：未偵測到 Grove 感測器
**錯誤:** `IOError: [Errno 121] Remote I/O error`

**解決方法:**
1. 檢查實體連線 (確認 Grove 傳輸線已完全插入)
2. 確認感測器已連接至正確的連接埠 (類比、數位、I2C、UART)
3. 執行 `i2cdetect -y 1` 確認裝置是否出現在 I2C 匯流排上
4. 試用其他 Grove 傳輸線
5. 確認 Grove Base Hat 已妥善插入 Raspberry Pi GPIO 接腳

---

## 硬體問題

### Raspberry Pi

#### 問題：Raspberry Pi 無法開機
**症狀:** 沒有畫面、LED 沒有動作，或出現彩虹畫面

**解決方法:**
1. **檢查電源供應器:** Pi 4 請使用官方的 5V 3A USB-C 電源供應器
2. **SD 卡問題:** 
   - 重新格式化 SD 卡並重新安裝 Raspberry Pi OS
   - 試用其他 SD 卡 (使用建議的品牌)
   - 確認 SD 卡已正確插入
3. **檢查 HDMI 連線:** 試用 Pi 4 上的兩個 HDMI 連接埠，並使用最靠近電源的 HDMI 連接埠

#### 問題：無法透過 SSH 連線至 Raspberry Pi
**症狀:** 連線遭拒或逾時

**解決方法:**
1. 啟用 SSH：
   - 使用 Raspberry Pi Imager 寫入 SD 卡時，請在進階選項中設定 SSH
   - 或者建立名為 `ssh` (且沒有副檔名的空白檔案) 並放在 boot 分割區
2. 尋找 Pi 的 IP 位址：
   - 檢查路由器上已連線的裝置
   - 使用 `ping raspberrypi.local` (（如果 mDNS 運作正常）)
   - 使用網路掃描工具，例如 `nmap` 或 Angry IP Scanner
3. 檢查網路：
   - 確認 Pi 與電腦位於同一個網路
   - 嘗試使用乙太網路連線，而不是 WiFi
4. 確認使用者名稱/與密碼 (預設值：使用者名稱 `pi`，密碼 `raspberry`)

#### 問題：未辨識出 Grove Base Hat
**症狀:** 感測器無法運作、發生 I2C 錯誤

**解決方法:**
1. 確認 Base Hat 已妥善插入所有 GPIO 接腳
2. 檢查 Pi 或 Base Hat 上是否有彎曲的接腳
3. 啟用 I2C 介面：
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. 確認 I2C 正常運作： `i2cdetect -y 1`

#### 問題：Raspberry Pi 執行速度緩慢
**症狀:** 使用者介面延遲、回應緩慢

**解決方法:**
1. 檢查 SD 卡速度 (使用 Class 10 或更高等級的 SD 卡，或透過 USB 連接 SSD)
2. 釋放磁碟空間： `df -h` 執行檢查並刪除不必要的檔案
3. 減少 `raspi-config` 中的 GPU 記憶體（如果未使用攝影機）/進行大量顯示作業
4. 關閉不必要的應用程式
5. 如果使用 Pi 3 或更舊的機型，請考慮升級至 RAM 較大的 Pi 4

### Wio Terminal

#### 問題：Wio Terminal 螢幕維持空白
**症狀:** 上傳程式碼後沒有畫面輸出

**解決方法:**
1. 檢查程式碼是否初始化顯示器 (TFT_eSPI 程式庫)
2. 從以下位置更新 Wio Terminal 韌體： [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. 新增顯示器初始化程式碼：
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. 嘗試從 PlatformIO 上傳範例草圖以測試硬體

#### 問題：Wio Terminal 的 WiFi 無法運作
**症狀:** 無法連線至 WiFi、發生網路錯誤

**解決方法:**
1. **更新 WiFi 韌體:** 依照以下指南操作： [Wio Terminal WiFi 韌體更新指南](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **檢查 WiFi 認證資訊:** 確認 SSID 和密碼正確
3. **WiFi 頻段:** Wio Terminal 僅支援 2.4GHz WiFi (不支援 5GHz)
4. **訊號強度:** 移近路由器
5. **路由器設定:** 某些企業網路/可能不支援 WPA-Enterprise 網路

#### 問題：電腦未辨識出 Wio Terminal
**症狀:** 未偵測到 USB 裝置

**解決方法:**
1. **試用其他 USB 傳輸線:** 使用可傳輸資料的傳輸線，而非僅供充電的傳輸線
2. **進入 bootloader 模式:** 快速向下滑動電源開關兩次
   - 藍色 LED 應會閃爍，且裝置會在裝置管理員中顯示為「Arduino」
3. **安裝驅動程式 (Windows):**
   - 下載並安裝 [Seeed USB 驅動程式](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **試用其他 USB 連接埠:** 避免使用 USB 集線器，直接連接
5. **更新系統 USB 驅動程式**

#### 問題：Wio Terminal 上的感測器無法運作
**症狀:** Grove 感測器未讀取到資料

**解決方法:**
1. 檢查 Grove 傳輸線的連線
2. 確認使用了正確的 Grove 連接埠 (左側或右側)
3. 納入感測器所需的正確程式庫
4. 檢查感測器的電源需求
5. 使用程式庫中的範例程式碼測試感測器

### 虛擬裝置 (CounterFit)

#### 問題：CounterFit 應用程式無法啟動
**錯誤:** 啟動 CounterFit 時出現各種 Python 錯誤

**解決方法:**
1. 確認虛擬環境已啟用
2. 安裝/重新安裝 CounterFit：
   ```bash
   pip install CounterFit
   ```
3. 確認連接埠 5000 尚未被使用：
   - Windows： `netstat -ano | findstr :5000`
   - macOS/Linux： `lsof -i :5000`
4. 終止使用連接埠 5000 的程序，或改用其他連接埠：
   ```bash
   counterfit --port 5001
   ```

#### 問題：程式碼無法連線至 CounterFit
**錯誤:** 連線遭拒或逾時

**解決方法:**
1. 確認 CounterFit 正在執行：在瀏覽器中開啟 `http://127.0.0.1:5000`
2. 檢查程式碼中的連線 URL 是否符合 CounterFit 位址
3. 確認防火牆未封鎖連線
4. 嘗試重新啟動 CounterFit 應用程式和程式碼

#### 問題：CounterFit 中未顯示感測器
**症狀:** 建立的感測器沒有顯示在 CounterFit 使用者介面中

**解決方法:**
1. 執行程式碼前，先在 CounterFit 使用者介面中建立感測器
2. 重新整理瀏覽器頁面
3. 確認感測器類型符合程式碼的預期
4. 清除瀏覽器快取

---

## 連線問題

### WiFi 連線

#### 問題：裝置無法連線至 WiFi
**症狀:** 連線逾時、驗證失敗

**解決方法:**
1. **檢查 SSID 和密碼:** 確認認證資訊正確
2. **WiFi 頻段:** 大多數 IoT 裝置僅支援 2.4GHz (不支援 5GHz)
3. **路由器設定:**
   - 如果已啟用 AP 隔離，請將其停用
   - 使用 WPA2-PSK 安全性 (避免使用 WPA3、WEP 或開放式網路)
   - 確認已啟用 DHCP
4. **隱藏網路:** 如果 SSID 為隱藏，您可能需要明確設定 SSID
5. **訊號強度:** 將裝置移近路由器
6. **干擾:** 其他裝置、微波爐或牆壁都可能造成干擾

#### 問題：WiFi 連線頻繁中斷
**症狀:** 連線時斷時續

**解決方法:**
1. 檢查路由器是否穩定，並考慮重新啟動
2. 更新裝置韌體
3. 使用靜態 IP，而不是 DHCP
4. 縮短與路由器的距離，或加裝 WiFi 訊號延伸器
5. 檢查是否受到其他裝置干擾
6. 確認電源供應充足 (Raspberry Pi 尤其需要注意)

### 雲端服務

#### 問題：無法連線至 Azure IoT Hub
**錯誤:** 驗證失敗、連線遭拒

**解決方法:**
1. **確認認證資訊:**
   - 檢查連線字串是否正確
   - 確認連線字串中沒有多餘的空格或換行
2. **檢查裝置註冊狀態:** 裝置必須已在 IoT Hub 中註冊
3. **防火牆/Proxy:** 確認允許對外連線至 MQTT (連接埠 8883) 或 HTTPS (連接埠 443) 連線
4. **IoT Hub 區域:** 確認 IoT Hub 正在執行，且位於不同區域不會造成延遲
5. **配額限制:** 檢查是否超出免費方案的限制
6. **測試連線:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### 問題：Azure Functions 未觸發
**症狀:** 訊息已傳送，但函式未執行

**解決方法:**
1. 確認 Function App 正在執行 (並未停止)
2. 確認 Function App 設定中的連線字串
3. 檢查 Azure 入口網站中的函式記錄
4. 確認 Event Hub 相容端點設定正確
5. 確認訊息格式符合函式的預期
6. 檢查 Function App 服務方案 (取用量或專用方案)

### MQTT

#### 問題：MQTT 連線失敗
**錯誤:** 連線遭拒、驗證失敗

**解決方法:**
1. **Broker 位址:** 確認 Broker URL/IP 位址正確
2. **連接埠:** 檢查連接埠號碼 (未加密時使用 1883，TLS 時使用 8883)
3. **驗證:** 確認使用者名稱/必要時確認密碼
4. **TLS/SSL:** 確保憑證有效且受信任
5. **防火牆:** 檢查連接埠是否遭到封鎖
6. **使用 MQTT 用戶端測試:** 使用 MQTT Explorer 或 mosquitto_pub/sub 進行測試

#### 問題：未收到 MQTT 訊息
**症狀:** 已發布訊息，但訂閱者未收到

**解決方法:**
1. **主題名稱:** 確認訂閱者主題與發布者主題完全一致
2. **QoS 等級:** 嘗試使用 QoS 1 或 2，而非 0
3. **萬用字元:** 確認主題萬用字元使用正確 (`+` 代表單一層級， `#` 代表多層級)
4. **保留訊息:** 發布者可設定 retain 旗標以保留最新訊息
5. **連線時機:** 確保訂閱者在訊息發布前連線

---

## 感測器與致動器問題

### Grove 感測器

#### 問題：感測器傳回不正確的值
**症狀:** 讀數為 0、-1 或毫無意義的值

**解決方法:**
1. **檢查連線:** 確保感測器已正確連接
2. **正確的連接埠:** 確認感測器連接到正確類型的連接埠：
   - 類比感測器 → 類比連接埠 (A0、A2、A4)
   - 數位感測器 → 數位連接埠 (D5、D16、D18 等)
   - I2C 感測器 → I2C 連接埠
3. **校正:** 有些感測器需要校正 (土壤濕度、光線)
4. **重新通電:** 拔下並重新連接感測器
5. **感測器資料表:** 查看感測器規格與需求

#### 問題：電容式土壤濕度感測器的讀數一直顯示潮濕
**症狀:** 即使土壤乾燥，感測器仍顯示高濕度

**解決方法:**
1. **需要校正:** 土壤感測器需要校正：
   - 讀取感測器在空氣中的數值 (乾燥基準值)
   - 讀取感測器在水中的數值 (潮濕基準值)
   - 將讀數映射到這些數值之間
2. **檢查感測器塗層:** 若塗層受損，濕度感測器可能會劣化
3. **放置位置:** 確保感測器完全插入土壤中

#### 問題：溫度/濕度感測器讀數不正確
**症狀:** DHT11/DHT22 顯示錯誤的溫度或濕度

**解決方法:**
1. **感測器放置位置:** 避免陽光直射、熱源或氣流
2. **暖機時間:** 開機後等待 2 秒再讀取感測器
3. **讀取頻率:** DHT 感測器兩次讀取之間需要間隔 (至少 2 秒)
4. **檢查是否有冷凝:** 可能影響讀數
5. **感測器品質:** DHT11 的準確度低於 DHT22

### 攝影機

#### 問題：Raspberry Pi 未偵測到攝影機
**錯誤:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**解決方法:**
1. **啟用攝影機介面:**
   ```bash
   sudo raspi-config
   ```
   前往 Interface Options → Camera → Enable
2. **檢查排線:** 確認攝影機排線已正確插入
   - 在 Pi Zero 上，藍色面朝向 USB 連接埠
   - 在 Pi 4 上，藍色面背向 USB 連接埠
3. **更新韌體:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **測試攝影機:**
   ```bash
   raspistill -o test.jpg
   ```

#### 問題：攝影機影像品質不佳
**症狀:** 影像模糊、昏暗或褪色

**解決方法:**
1. **對焦:** 移除鏡頭上的保護膜；若可調整，請調整焦距
2. **照明:** 確保光線充足
3. **攝影機設定:** 在程式碼中調整曝光、ISO、白平衡
4. **穩定性:** 固定攝影機，必要時使用三腳架
5. **解析度:** 不要超過攝影機的最高解析度

### 麥克風與喇叭

#### 問題：沒有音訊輸入/輸出
**症狀:** 麥克風未錄音，喇叭未播放聲音

**解決方法:**
1. **檢查連線:** 確認音訊裝置已正確連接
2. **測試硬體:**
   - 喇叭： `speaker-test -t wav -c 2`
   - 麥克風： `arecord -l` 列出裝置， `arecord test.wav` 進行錄音
3. **音量設定:** 檢查並調整音量：
   ```bash
   alsamixer
   ```
4. **選取音訊裝置:** 在程式碼中指定正確的音訊裝置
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
2. **檢查安裝狀態:** `arecord -l` 應該會列出 ReSpeaker
3. **更新韌體:** 部分 Pi OS 版本需要更新驅動程式
4. **檢查安裝是否穩固:** 確保擴充板已正確連接至 GPIO 接腳

---

## 開發環境問題

### VS Code

#### 問題：終端機未自動啟用虛擬環境
**症狀:** 終端機開啟，但 venv 未啟用

**解決方法:**
1. **設定 Python 解譯器:** 命令選擇區 → "Python: Select Interpreter" → 選擇 venv
2. **重新啟動 VS Code** 選取解譯器後
3. **檢查設定:** 在 `settings.json`中新增：
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### 問題：程式碼未在裝置上執行
**症狀:** 程式碼有執行，但裝置上沒有任何反應

**解決方法:**
1. <strong>確認程式碼已儲存</strong> (檢查檔案索引標籤上的圓點)
2. **檢查目前使用的 Python:** `which python` 或 `where python`
3. **針對 Wio Terminal:** 確保已透過 PlatformIO 上傳程式碼 (點選上傳按鈕)
4. **針對 Raspberry Pi:** 透過 SSH 連線至 Pi，並在該裝置上執行程式碼
5. <strong>檢查輸出視窗</strong> 查看錯誤

#### 問題：IntelliSense 未顯示程式庫函式
**症狀:** 匯入的模組沒有自動完成提示

**解決方法:**
1. 確保程式庫已安裝在目前的環境中
2. 重新載入 VS Code 視窗
3. 確認 Python 解譯器正確
4. 若有提供，請安裝型別 Stub： `pip install types-<library-name>`

### Python 虛擬環境

#### 問題：無法建立虛擬環境
**錯誤:** `The virtual environment was not created successfully`

**解決方法:**
1. **安裝 venv 模組:**
   - Ubuntu/Debian： `sudo apt install python3-venv`
   - macOS：應已隨 Python 一併安裝
   - Windows：重新安裝 Python，並選取所有元件
2. **檢查 Python 安裝狀態:** 確認 Python 已正確安裝
3. **使用完整路徑:** 嘗試使用 `python3 -m venv .venv` 明確呼叫 python3

#### 問題：套件安裝在錯誤的位置
**症狀:** 安裝套件後發生匯入錯誤

**解決方法:**
1. **確認 venv 已啟用:** 命令提示字元應顯示 `(.venv)`
2. **檢查 pip 的位置:** `which pip` 應該指向 `.venv/bin/pip`
3. **在 venv 中重新安裝:** 啟用 venv，然後 `pip install <package>`
4. **使用 pip 時不要搭配 sudo** 在虛擬環境中

#### 問題：虛擬環境無法移植
**症狀:** 移動虛擬環境或在其他電腦上使用後，環境無法運作

**解決方法:**
1. **不要移動虛擬環境:** 在新位置刪除並重新建立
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

### 相依性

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
3. <strong>檢查網際網路連線</strong>
4. **嘗試其他套件索引:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **安裝特定版本:** `pip install <package>==<version>`

#### 問題：相依性衝突
**錯誤:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**解決方法:**
1. <strong>使用全新的虛擬環境</strong> 每個專案各自使用一個
2. **更新套件:** `pip install --upgrade <package>`
3. **檢查需求:** 使用 `pip check` 找出衝突
4. **安裝相容的版本:** 在 requirements.txt 中指定版本範圍

---

## 效能問題

### 問題：程式碼執行緩慢
**症狀:** 延遲、逾時、無回應

**解決方法:**
1. **降低感測器讀取頻率:** 不要過於頻繁地讀取感測器
2. **最佳化迴圈:** 避免忙碌等待，改用 sleep() 或延遲
3. **記憶體問題:**
   - 關閉不必要的應用程式
   - 釋出儲存空間
   - 使用以下工具監控： `top` 或 `htop` 在 Pi 上
4. **SD 卡速度:** Raspberry Pi 使用速度更快的 SD 卡或 SSD
5. **網路延遲:** 網路呼叫使用非同步作業

### 問題：記憶體不足錯誤
**錯誤:** `MemoryError` 或系統凍結

**解決方法:**
1. **針對 Raspberry Pi:**
   - 關閉不必要的應用程式
   - 增加交換空間
   - 使用較精簡的作業系統 (Lite 版本)
   - 升級 RAM (Pi 4 提供 2、/4/8GB 等選項)
2. **針對 Wio Terminal:**
   - 縮小緩衝區大小
   - 使用較小的圖片
   - 最佳化字串使用方式
   - 檢查是否有記憶體洩漏 (未釋放的記憶體)

### 問題：資料遺失或損毀
**症狀:** 訊息遺失、檔案損毀

**解決方法:**
1. **SD 卡問題:**
   - 使用品質良好的 SD 卡 (避免便宜的/仿冒品)
   - 定期備份
   - 正確關機 (不要直接拔除電源)
2. **緩衝區溢位:** 在程式碼中增加緩衝區大小
3. **網路可靠性:** 實作重試邏輯與錯誤處理
4. **服務品質:** 重要訊息使用 MQTT QoS 1 或 2

---

## 常見錯誤訊息

### `ModuleNotFoundError: No module named 'X'`
**原因:** 尚未安裝套件，或尚未啟用虛擬環境

**解決方法:**
```bash
pip install X
```
請先確認虛擬環境已啟用。

### `Permission denied` 在 Linux 上/macOS
**原因:** 需要提升權限，或是檔案權限問題

**解決方法:**
- 系統作業請使用 `sudo`
- pip 請勿搭配 venv 使用 sudo；請先啟用 venv
- 序列埠：將使用者加入 dialout 群組： `sudo usermod -a -G dialout $USER`，然後登出/並重新登入

### `OSError: [Errno 98] Address already in use`
**原因:** 連接埠已由另一個程序使用

**解決方法:**
1. 找出正在使用連接埠的程序： `lsof -i :<port>` 或 `netstat -ano | findstr :<port>`
2. 終止該程序，或在程式碼中使用其他連接埠

### `SSL: CERTIFICATE_VERIFY_FAILED`
**原因:** SSL 憑證驗證失敗

**解決方法:**
1. 更新憑證： `pip install --upgrade certifi`
2. 確認系統時間正確： `date`
3. 僅供開發使用 (非正式環境)：在程式碼中停用驗證

### `IndentationError: unexpected indent`
**原因:** Python 縮排問題 (混用定位字元/與空格)

**解決方法:**
1. 使用一致的縮排方式 (Python 標準為 4 個空格)
2. 將編輯器設定為使用空格而非定位字元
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

如果您已嘗試這些疑難排解步驟，但問題仍未解決：

### 1. 查看現有資源
- **文件:** 參閱 [README](README.md) 及課程說明
- **硬體指南:** 查看 [hardware.md](hardware.md) 瞭解硬體相關資訊
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) 瞭解 Grove 元件

### 2. 搜尋類似問題
- **GitHub Issues:** 搜尋 [現有問題](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** 搜尋錯誤訊息
- **裝置論壇:** 查看 Raspberry Pi 論壇或 Arduino 論壇

### 3. 建立 GitHub 問題
如果找不到解決方法：
1. 前往 [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. 點選「New Issue」
3. 提供：
   - 清楚描述問題
   - 重現步驟
   - 錯誤訊息 (完整文字)
   - 硬體/軟體版本
   - 您已嘗試過的方法
   - 相關的螢幕截圖

### 4. 加入社群
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. 提供優良的錯誤報告
優良的錯誤報告應包含：
- **環境:** 作業系統、Python 版本、使用的硬體
- **重現步驟:** 導致問題的確切步驟
- **預期行為:** 應該發生的情況
- **實際行為:** 實際發生的情況
- **錯誤訊息:** 完整的錯誤文字，而非螢幕截圖
- **程式碼:** 可重現問題的最精簡程式碼範例

---

## 預防提示

### 一般最佳實務
1. **保留備份:** 定期備份可正常運作的 SD 卡/程式碼
2. **記錄變更:** 在註解中記下哪些做法有效
3. **版本控制:** 使用 git 追蹤程式碼變更
4. **逐步測試:** 合併變更前先測試小幅修改
5. **閱讀錯誤訊息:** 錯誤訊息通常會明確指出問題所在
6. **定期更新:** 讓軟體/韌體保持最新
7. **使用優質元件:** 避免使用廉價的電纜/電源供應器
8. **穩定供電:** 使用適合的電源供應器 (尤其是 Raspberry Pi)

### 開發工作流程
1. **從簡單開始:** 從可正常運作的範例程式碼開始
2. **一次只做一項變更:** 更容易找出是哪個變更造成問題
3. **經常測試:** 及早發現問題
4. **保持整潔:** 有條理地整理檔案與程式碼
5. **為程式碼加上註解:** 未來的你會感謝自己

---

*本疑難排解指南由社群維護。如果您找到此處未列出的問題解決方法，請考慮 [貢獻內容](CONTRIBUTING.md) 以協助他人!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->