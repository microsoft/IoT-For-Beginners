# 透過網際網路控制夜燈－虛擬 IoT 硬體與 Raspberry Pi

IoT 裝置需要編寫程式碼，才能使用 MQTT 與 *test.mosquitto.org* 通訊，傳送包含光線感測器讀數的遙測值，並接收控制 LED 的指令。

在本課程的這個部分中，你將把 Raspberry Pi 或虛擬 IoT 裝置連線至 MQTT broker。

## 安裝 MQTT 用戶端套件

若要與 MQTT broker 通訊，你需要在 Raspberry Pi 上，或在使用虛擬裝置時於虛擬環境中，安裝 MQTT 程式庫的 pip 套件。

### 任務

安裝 pip 套件

1. 在 VS Code 中開啟夜燈專案。

1. 如果你使用的是虛擬 IoT 裝置，請確保終端機正在執行虛擬環境。如果你使用的是 Raspberry Pi，則不會使用虛擬環境。

1. 執行以下指令以安裝 MQTT pip 套件：

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## 編寫裝置程式碼

裝置已準備好開始編寫程式碼。

### 任務

撰寫裝置程式碼。

1. 在 `app.py` 檔案的頂端加入以下匯入程式碼：

    ```python
    import paho.mqtt.client as mqtt
    ```

    此 `paho.mqtt.client` 程式庫可讓你的應用程式透過 MQTT 通訊。

1. 在光線感測器和 LED 的定義之後加入以下程式碼：

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    將 `<ID>` 替換為唯一 ID，做為此裝置用戶端的名稱，之後也會用於此裝置發布和訂閱的主題。 *test.mosquitto.org* broker 是公開的，許多人都會使用，包括其他正在完成這份作業的學生。使用唯一的 MQTT 用戶端名稱和主題名稱，可確保你的程式碼不會與其他人的程式碼衝突。在本作業稍後建立伺服器程式碼時，也會需要這個 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. 在這段新程式碼下方加入以下程式碼，以建立 MQTT 用戶端物件並連線至 MQTT broker：

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    此程式碼使用 Paho 的第 2 版 callback API 建立用戶端物件，並將 `client_id` 設為你的唯一用戶端名稱。它會連線至公開的 MQTT broker，並啟動一個在背景執行緒中運作的處理迴圈，監聽所有已訂閱主題上的訊息。Paho 2 需要 Python 3.7 或更新版本；請使用目前仍受支援的 Python 版本。

1. 請按照你執行作業前一部分程式碼的方式執行這段程式碼。如果你使用的是虛擬 IoT 裝置，請確保 CounterFit 應用程式正在執行，而且光線感測器和 LED 已建立在正確的接腳上。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 你可以在 [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) 資料夾或 [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) 資料夾中找到這段程式碼。

😀 你已成功將裝置連線至 MQTT broker。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->