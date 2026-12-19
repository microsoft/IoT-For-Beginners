# 在裝置程式碼中使用 X.509 憑證 - 虛擬 IoT 硬件和 Raspberry Pi

在本課程的這個部分，你會使用 X.509 憑證將虛擬 IoT 裝置或 Raspberry Pi 連接到 IoT Hub。

## 將裝置連接到 IoT Hub

下一步是使用 X.509 憑證將裝置連接到 IoT Hub。

### 工作 - 連接到 IoT Hub

1. 將金鑰和憑證檔案複製到包含 IoT 裝置程式碼的資料夾。如果你透過 VS Code Remote SSH 使用 Raspberry Pi，並在 PC 或 Mac 上建立金鑰，可以將檔案拖放到 VS Code 的檔案總管中進行複製。

1. 開啟 `app.py` 檔案

1. 若要使用 X.509 憑證連接，你需要 IoT Hub 的主機名稱和 X.509 憑證。首先，在建立裝置用戶端之前加入以下程式碼，建立一個包含主機名稱的變數：

    ```python
    host_name = "<host_name>"
    ```

    將 `<host_name>` 替換為 IoT Hub 的主機名稱。你可以在 `HostName` 一節的 `connection_string`中找到這項資料。它會是 IoT Hub 的名稱，並以 `.azure-devices.net`

1. 在這段程式碼下方，宣告一個包含裝置 ID 的變數：

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. 你需要一個 `X509` 類別的執行個體，其中包含 X.509 檔案。將 `X509` 加入從 `azure.iot.device` 模組匯入的類別清單：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. 建立一個 `X509` 類別執行個體，使用你的憑證和金鑰檔案；在 `host_name` 宣告下方加入以下程式碼：

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    這會建立 `X509` 類別，並使用 `soil-moisture-sensor-x509-cert.pem` 和 `soil-moisture-sensor-x509-key.pem` 這些較早前建立的檔案。

1. 將建立 `device_client` 的程式碼行（使用連接字串）替換為以下內容：

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    這會使用 X.509 憑證而非連接字串進行連接。
    
1. 刪除包含 `connection_string` 變數的程式碼行。

1. 執行你的程式碼。監察傳送到 IoT Hub 的訊息，並像之前一樣傳送直接方法要求。你會看到裝置連接並傳送土壤濕度讀數，同時接收直接方法要求。

> 💁 你可以在 [程式碼/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) 或 [程式碼/虛擬裝置](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) 資料夾中找到這段程式碼。

😀 你的土壤濕度感應器程式已使用 X.509 憑證連接到 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->