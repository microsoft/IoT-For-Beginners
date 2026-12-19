# 設定計時器 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會呼叫無伺服器程式碼來理解語音，並根據結果在虛擬 IoT 裝置或 Raspberry Pi 上設定計時器。

## 設定計時器

語音轉文字呼叫傳回的文字，需要傳送至無伺服器程式碼，並透過 LUIS 處理，以取得計時器的秒數。這個秒數可用來設定計時器。

可以使用 Python `threading.Timer` 類別設定計時器。此類別會接收延遲時間和函數，延遲時間過後便會執行該函數。

### 工作 - 將文字傳送至無伺服器函數

1. 在 VS Code 中開啟 `smart-timer` 專案；如果你使用虛擬 IoT 裝置，請確保終端機已載入虛擬環境。

1. 在 `process_text` 函數上方，宣告一個名為 `get_timer_time` 的函數，用來呼叫你建立的 REST 端點：

    ```python
    def get_timer_time(text):
    ```

1. 在此函數中加入以下程式碼，以定義要呼叫的 URL：

    ```python
    url = '<URL>'
    ```

    將 `<URL>` 替換為你在上一課建立的 REST 端點 URL，可以是電腦上的端點，也可以是雲端中的端點。

1. 加入以下程式碼，將文字設為以 JSON 格式傳遞至呼叫的屬性：

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. 在這之下，從回應承載中取得 `seconds` ；如果呼叫失敗，則傳回 0：

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    成功的 HTTP 呼叫會傳回 200 範圍內的狀態碼；如果文字已處理並識別為「設定計時器」意圖，你的無伺服器程式碼便會傳回 200。

### 工作 - 在線程背景中設定計時器

1. 在檔案頂部加入以下 import 陳述式，以匯入 threading Python 程式庫：

    ```python
    import threading
    ```

1. 在 `process_text` 函數上方，加入一個用來說出回應的函數。目前它只會將內容寫到主控台，但在本課程稍後的部分，它會說出文字。

    ```python
    def say(text):
        print(text)
    ```

1. 在這之下加入一個函數，讓計時器完成時呼叫，以作出提示：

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

    此函數會接收計時器的分鐘和秒數，並組成一句表示計時器已完成的句子。它會檢查分鐘和秒數，只在時間單位有數值時才加入該單位。例如，如果分鐘數是 0，訊息便只會包含秒數。然後會將這句話傳送至 `say` 函數。

1. 在這之下，加入以下 `create_timer` 函數以建立計時器：

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    此函數會接收命令中傳入的計時器總秒數，並將其轉換為分鐘和秒數。然後，它會使用總秒數建立並啟動計時器物件，並傳入 `announce_timer` 函數，以及包含分鐘和秒數的清單。計時器到期時，會呼叫 `announce_timer` 函數，並將清單中的內容作為參數傳入，因此清單中的第一個項目會作為 `minutes` 參數傳入，第二個項目則作為 `seconds` 參數傳入。

1. 在 `create_timer` 函數的結尾，加入一些程式碼，組成一則要向使用者說出的訊息，提示計時器正在開始：

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    同樣地，這只會包含有數值的時間單位。然後會將這句話傳送至 `say` 函數。

1. 在 `process_text` 函數的結尾加入以下內容，從文字中取得計時器時間，然後建立計時器：

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    只有在秒數大於 0 時，才會建立計時器。

1. 執行應用程式，並確保函數應用程式也正在執行。設定幾個計時器，輸出會顯示計時器已設定，並在計時器到期時顯示提示：

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 你可以在 [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) 或 [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的計時器程式成功運作！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->