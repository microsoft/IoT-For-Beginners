# 在裝置程式碼中使用 X.509 憑證 — 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，您會使用 X.509 憑證，將虛擬 IoT 裝置或 Raspberry Pi 連接至 IoT Hub。

## 將裝置連接至 IoT Hub

下一步是使用 X.509 憑證將裝置連接至 IoT Hub。

### 工作 — 連接至 IoT Hub

1. 將金鑰和憑證檔案複製到存放 IoT 裝置程式碼的資料夾。如果您透過 VS Code Remote SSH 使用 Raspberry Pi，並在 PC 或 Mac 上建立了金鑰，可以將檔案拖放到 VS Code 的檔案總管中進行複製。

1. 開啟 `app.py` 檔案

1. 要使用 X.509 憑證進行連接，您需要 IoT Hub 的主機名稱及 X.509 憑證。首先，在建立裝置用戶端之前加入以下程式碼，建立一個包含主機名稱的變數：

    ```python
    host_name = "<host_name>"
    ```

    將 `<host_name>` 替換為 IoT Hub 的主機名稱。您可以在 `HostName` 一節中取得此名稱，該節位於 `connection_string`。這會是 IoT Hub 的名稱，結尾為 `.azure-devices.net`

1. 在此下方，宣告一個包含裝置 ID 的變數：

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. 您需要一個 `X509` 類別的執行個體，其中包含 X.509 檔案。請將 `X509` 加入從 `azure.iot.device` 模組匯入的類別清單中：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. 使用您的憑證和金鑰檔案建立一個 `X509` 類別執行個體，方法是在 `host_name` 宣告下方加入此程式碼：

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    這會使用先前建立的 `X509` 和 `soil-moisture-sensor-x509-cert.pem` 檔案來建立 `soil-moisture-sensor-x509-key.pem` 類別。

1. 將建立 `device_client` 的程式碼行（該行使用連接字串）替換為以下程式碼：

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    這樣會使用 X.509 憑證進行連接，而非使用連接字串。
    
1. 刪除包含 `connection_string` 變數的程式碼行。

1. 執行程式碼。監察傳送至 IoT Hub 的訊息，並像之前一樣傳送直接方法要求。您會看到裝置正在連接並傳送土壤濕度讀數，同時亦會接收直接方法要求。

> 您可以在 [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) 或 [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) 資料夾中找到此程式碼。

😀 您的土壤濕度感應器程式已使用 X.509 憑證連接至 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->