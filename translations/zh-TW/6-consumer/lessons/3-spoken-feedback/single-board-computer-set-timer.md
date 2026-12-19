# 設定計時器 - 虛擬 IoT 硬體與 Raspberry Pi

在本課程中，您將呼叫無伺服器程式碼來理解語音，並根據結果在虛擬 IoT 裝置或 Raspberry Pi 上設定計時器。

## 設定計時器

語音轉文字呼叫傳回的文字需要傳送至您的無伺服器程式碼，由 LUIS 處理，並取得計時器的秒數。這個秒數可用來設定計時器。

可以使用 Python 的 `threading.Timer` 類別設定計時器。這個類別會接收延遲時間和函式，並在延遲時間過後執行該函式。

### 工作 - 將文字傳送至無伺服器函式

1. 在 VS Code 中開啟 `smart-timer` 專案；如果您使用的是虛擬 IoT 裝置，請確認終端機中已載入虛擬環境。

1. 在 `process_text` 函式上方，宣告一個名為 `get_timer_time` 的函式，以呼叫您建立的 REST 端點：

    ```python
    def get_timer_time(text):
    ```

1. 將下列程式碼新增至此函式，以定義要呼叫的 URL：

    ```python
    url = '<URL>'
    ```

    將 `<URL>` 替換為您在上一課中建立的 REST 端點 URL，可以是電腦上的端點，也可以是雲端中的端點。

1. 新增下列程式碼，將文字設定為以 JSON 傳遞至呼叫的屬性：

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. 在這段程式碼下方，從回應承載中取得 `seconds` ；如果呼叫失敗，則傳回 0：

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    成功的 HTTP 呼叫會傳回 200 範圍內的狀態碼；如果文字已處理，且辨識為設定計時器意圖，您的無伺服器程式碼就會傳回 200。

### 工作 - 在背景執行緒上設定計時器

1. 在檔案頂端新增下列 import 陳述式，以匯入 Python threading 程式庫：

    ```python
    import threading
    ```

1. 在 `process_text` 函式上方，新增一個用來說出回應的函式。目前這個函式只會將文字寫入主控台，但在本課程稍後會改為說出文字。

    ```python
    def say(text):
        print(text)
    ```

1. 在這段程式碼下方新增一個函式，由計時器呼叫，以播報計時器已完成：

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    此函式會接收計時器的分鐘數和秒數，並建立一句表示計時器已完成的句子。它會檢查分鐘數和秒數，並且只在時間單位有數值時才將其納入。例如，如果分鐘數為 0，訊息中就只會包含秒數。接著會將這個句子傳送至 `say` 函式。

1. 在這段程式碼下方，新增下列 `create_timer` 函式來建立計時器：

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    此函式會接收命令中傳入的計時器總秒數，並將其換算為分鐘和秒數。接著，它會使用總秒數建立並啟動計時器物件，並傳入 `announce_timer` 函式以及包含分鐘和秒數的清單。計時器到期時，會呼叫 `announce_timer` 函式，並將清單內容做為參數傳入，因此清單中的第一個項目會做為 `minutes` 參數傳入，第二個項目則做為 `seconds` 參數傳入。

1. 在 `create_timer` 函式的末尾，新增一些程式碼，建立一則要說給使用者聽的訊息，通知他們計時器正在啟動：

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    同樣地，這裡只會包含有數值的時間單位。接著會將這個句子傳送至 `say` 函式。

1. 在 `process_text` 函式的末尾新增下列程式碼，從文字中取得計時器的時間，然後建立計時器：

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    只有在秒數大於 0 時才會建立計時器。

1. 執行應用程式，並確認函式應用程式也正在執行。設定幾個計時器，輸出中會顯示計時器已設定，並在時間到時顯示通知：

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 您可以在以下位置找到這段程式碼： [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) 或 [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) 資料夾。

😀 您的計時器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->