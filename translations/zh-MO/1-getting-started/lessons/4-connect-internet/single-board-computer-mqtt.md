# 透過互聯網控制夜燈 - 虛擬 IoT 硬件和 Raspberry Pi

IoT 裝置需要編寫程式，以便與 *test.mosquitto.org* 使用 MQTT 傳送包含光線感應器讀數的遙測值，並接收控制 LED 的指令。

在本部分課程中，您將把 Raspberry Pi 或虛擬 IoT 裝置連接至 MQTT 代理伺服器。

## 安裝 MQTT 用戶端套件

要與 MQTT 代理伺服器通訊，您需要在 Raspberry Pi 上，或在使用虛擬裝置時於虛擬環境中，安裝 MQTT 程式庫 pip 套件。

### 任務

安裝 pip 套件

1. 在 VS Code 中開啟夜燈專案。

1. 如果您使用虛擬 IoT 裝置，請確保終端機正在執行虛擬環境。如果您使用 Raspberry Pi，則不會使用虛擬環境。

1. 執行以下指令以安裝 MQTT pip 套件：

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## 編寫裝置程式碼

裝置已準備好編寫程式碼。

### 任務

編寫裝置程式碼。

1. 在 `app.py` 檔案頂部新增以下匯入陳述式：

    ```python
    import paho.mqtt.client as mqtt
    ```

    此 `paho.mqtt.client` 程式庫可讓您的應用程式透過 MQTT 通訊。

1. 在光線感應器和 LED 的定義之後新增以下程式碼：

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    將 `<ID>` 替換為一個唯一 ID，該 ID 將用作此裝置用戶端的名稱，其後亦會用於此裝置發佈和訂閱的主題。 *test.mosquitto.org* 代理伺服器是公開的，許多人都會使用，包括其他正在完成本作業的學生。使用唯一的 MQTT 用戶端名稱和主題名稱，可確保您的程式碼不會與其他人的程式碼衝突。稍後在本作業中編寫伺服器程式碼時，您亦會需要此 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. 在這段新程式碼下方新增以下程式碼，以建立 MQTT 用戶端物件並連接至 MQTT 代理伺服器：

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    此程式碼使用 Paho 第 2 版回呼 API 建立用戶端物件，並將 `client_id` 設為您的唯一用戶端名稱。程式碼會連接至公開的 MQTT 代理伺服器，並啟動一個在背景執行緒中執行的處理迴圈，監聽任何已訂閱主題的訊息。Paho 2 需要 Python 3.7 或更新版本；請使用目前仍受支援的 Python 版本。

1. 按照您執行本作業上一部分程式碼的方式執行此程式碼。如果您使用虛擬 IoT 裝置，請確保 CounterFit 應用程式正在執行，並已在正確的接腳上建立光線感應器和 LED。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 您可在 [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) 資料夾中，或在 [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) 資料夾中找到此程式碼。

😀 您已成功將裝置連接至 MQTT 代理伺服器。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->