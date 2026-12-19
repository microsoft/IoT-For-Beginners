# 設定計時器 - 虛擬 IoT 硬件與 Raspberry Pi

在本課程的這個部分，您會呼叫無伺服器程式碼以理解語音，並根據結果在虛擬 IoT 裝置或 Raspberry Pi 上設定計時器。

## 設定計時器

語音轉文字呼叫傳回的文字需要傳送至您的無伺服器程式碼，交由 LUIS 處理，以取得計時器的秒數。這個秒數可用來設定計時器。

計時器可使用 Python 的 `threading.Timer` 類別設定。此類別會接收延遲時間和函式，並在延遲時間過後執行該函式。

### 工作 — 將文字傳送至無伺服器函式

1. 開啟 `smart-timer` 專案，並在 VS Code 中使用虛擬 IoT 裝置時，確保終端機已載入虛擬環境。

1. 在 `process_text` 函式上方，宣告一個名為 `get_timer_time` 的函式，以呼叫您建立的 REST 端點：

    ```python
    def get_timer_time(text):
    ```

1. 在此函式中加入以下程式碼，以定義要呼叫的 URL：

    ```python
    url = '<URL>'
    ```

    將 `<URL>` 替換為您在上一課建置的 REST 端點 URL，該端點可以位於您的電腦或雲端。

1. 加入以下程式碼，將文字設定為以 JSON 傳遞至呼叫的屬性：

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. 在此下方，從回應承載中取得 `seconds` ，若呼叫失敗則傳回 0：

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    成功的 HTTP 呼叫會傳回 200 範圍內的狀態碼，而您的無伺服器程式碼會在文字已處理並識別為「設定計時器」意圖時傳回 200。

### 工作 — 在背景執行緒上設定計時器

1. 在檔案頂部加入以下 import 陳述式，以匯入 threading Python 程式庫：

    ```python
    import threading
    ```

1. 在 `process_text` 函式上方，加入一個用來讀出回應的函式。目前此函式只會寫入主控台，但在本課程稍後會讀出文字。

    ```python
    def say(text):
        print(text)
    ```

1. 在此下方加入一個函式，計時器完成時會呼叫它來作出提示：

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

    此函式會接收計時器的分鐘數和秒數，並組成一句提示計時器已完成的句子。它會檢查分鐘數和秒數，只有在時間單位有數值時才會將其加入。例如，如果分鐘數為 0，訊息中便只會包含秒數。然後，此句子會傳送至 `say` 函式。

1. 在此下方，加入以下 `create_timer` 函式以建立計時器：

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    此函式會接收指令中傳入的計時器總秒數，並將其轉換為分鐘和秒數。然後，它會使用總秒數建立並啟動計時器物件，並傳入 `announce_timer` 函式和包含分鐘數及秒數的清單。計時器時間一到，就會呼叫 `announce_timer` 函式，並將清單中的內容作為參數傳入：清單中的第一個項目會作為 `minutes` 參數，而第二個項目則會作為 `seconds` 參數。

1. 在 `create_timer` 函式的末尾，加入一些程式碼以組成一句要讀給使用者聽的訊息，提示計時器正在啟動：

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    同樣地，這只會包含有數值的時間單位。然後，此句子會傳送至 `say` 函式。

1. 在 `process_text` 函式的末尾加入以下程式碼，從文字中取得計時器的時間，然後建立計時器：

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    只有在秒數大於 0 時，才會建立計時器。

1. 執行應用程式，並確保函式應用程式也正在執行。設定一些計時器，輸出內容會顯示計時器已設定，並在計時結束時顯示提示：

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 您可以在 [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) 或 [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) 資料夾中找到此程式碼。

😀 您的計時器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->