# 理解語言

![本課程的速寫筆記概覽](../../../../../translated_images/zh-MO/lesson-22.6148ea28500d9e00.webp)

> 速寫筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片可查看較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## 簡介

在上一課中，你將語音轉換成文字。要將這項功能用於編寫智能計時器程式碼，你的程式碼需要理解所說的內容。你可以假設使用者會說固定的短句，例如「設定一個 3 分鐘的計時器」，然後解析這句話以得知計時器應設定多久，但這樣對使用者來說並不方便。如果使用者說「設定一個 3 分鐘後響的計時器」，你我都會明白他們的意思，但程式碼卻不會；它會期待一個固定的短句。

這時便需要用到語言理解，透過 AI 模型解讀文字並傳回所需的詳細資料。例如，它能理解「設定一個 3 分鐘的計時器」和「設定一個 3 分鐘後響的計時器」兩種說法，並得知需要設定一個 3 分鐘的計時器。

在本課程中，你將了解語言理解模型，以及如何建立和訓練模型，並在程式碼中使用模型。

本課程將涵蓋：

* [語言理解](#language-understanding)
* [建立語言理解模型](#create-a-language-understanding-model)
* [意圖和實體](#intents-and-entities)
* [使用語言理解模型](#use-the-language-understanding-model)

## 語言理解

數十萬年來，人類一直透過語言溝通。我們以文字、聲音或動作進行溝通，並理解對方所說的內容；我們不但理解文字、聲音或動作的意思，也理解其背景。我們能理解真誠和諷刺，因此相同的字句會因語氣不同而有不同意思。

✅ 想想你最近進行過的一些對話。有多少內容會因為需要理解背景而令電腦難以明白？

語言理解又稱自然語言理解，是人工智能領域中自然語言處理 (（NLP）)的一部分，涉及閱讀理解，嘗試理解字詞或句子的詳細意思。如果你使用過 Alexa 或 Siri 等語音助理，就曾使用過語言理解服務。這些幕後的 AI 服務會將「Alexa，播放 Taylor Swift 最新的專輯」轉化成我的女兒在客廳裡隨着她最喜愛的歌曲跳舞。

> 💁 儘管電腦已有各種進步，但要真正理解文字，仍有很長的路要走。當我們談到電腦的語言理解時，並不是指接近人類溝通那樣高階的能力，而是指從一些字詞中提取關鍵資料。

作為人類，我們無需刻意思考便能理解語言。如果我請另一個人「播放 Taylor Swift 最新的專輯」，他們會自然地明白我的意思。對電腦來說，這就比較困難。它必須取得經語音轉文字後的字詞，並找出以下資料：

* 需要播放音樂
* 音樂來自歌手 Taylor Swift
* 指定的音樂是一張由多首曲目按次序組成的完整專輯
* Taylor Swift 有很多張專輯，因此需要按發行日期排序，並選出最新發行的一張

✅ 想想你提出要求時說過的其他句子，例如點咖啡，或請家人遞東西給你。試着將句子拆解成電腦需要提取的資料，以便理解句子的意思。

語言理解模型是經過訓練、能從語言中提取特定資料的 AI 模型，之後會透過遷移學習針對特定工作進行訓練，方式與你使用少量圖片訓練 Custom Vision 模型相同。你可以取得一個模型，再使用你希望它理解的文字來訓練它。

## 建立語言理解模型

![LUIS 標誌](../../../../../translated_images/zh-MO/luis-logo.5cb4f3e88c020ee6.webp)

你可以使用 LUIS 建立語言理解模型。LUIS 是 Microsoft 提供的語言理解服務，屬於 Cognitive Services 的一部分。

### 工作－建立編寫資源

要使用 LUIS，你需要建立編寫資源。

1. 使用以下命令，在你的 `smart-timer` 資源組中建立編寫資源：

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為建立 Resource Group 時所用的位置。

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > 請選擇另一個區域。

    This will create a free-tier LUIS authoring resource.

### 工作－建立語言理解應用程式

1. 在瀏覽器中開啟 LUIS 入口網站： [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) 然後使用你一直用來登入 Azure 的同一個帳戶登入。

1. 按照對話方塊中的指示選取 Azure 訂閱，然後選取你剛建立的 `smart-timer-luis-authoring` 資源。

1. 在 <em>對話應用程式</em> 清單中，選取 <strong>新增應用程式</strong> 按鈕以建立新的應用程式。為新應用程式命名 `smart-timer`，並將 <em>語言文化</em> 設定為你的語言。

    > 💁 頁面上有預測資源欄位。你可以另外建立一個資源專門用於預測，但免費的編寫資源每月允許進行 1,000 次預測，應足以應付開發需要，因此可以留空。

1. 建立應用程式後，請閱讀隨即顯示的指南，了解訓練語言理解模型所需的步驟。閱讀完畢後關閉指南。

## 意圖和實體

語言理解以 <em>意圖</em> 和 <em>實體</em>. 為基礎。意圖是字句所表達的目的，例如播放音樂、設定計時器或點餐。實體則是意圖所涉及的對象，例如專輯、計時器的時間長度或食物類型。模型解讀的每個句子都應至少包含一個意圖，也可以包含一個或多個實體。

以下是一些例子：

| 句子                                            | 意圖           | 實體                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| 「播放 Taylor Swift 最新的專輯」             | <em>播放音樂</em>     | *Taylor Swift 最新的專輯*         |
| 「設定一個 3 分鐘的計時器」                              | <em>設定計時器</em>    | *3 分鐘*                                |
| 「取消我的計時器」                                   | <em>取消計時器</em> | 無                                       |
| 「點 3 個大菠蘿薄餅和一份凱撒沙律」 | <em>點餐</em>     | *3 個大菠蘿薄餅*, <em>凱撒沙律</em> |

✅ 根據你之前想過的句子，該句子的意圖和任何實體是甚麼？

要訓練 LUIS，首先要設定實體。實體可以是固定的詞語清單，也可以從文字中學習。例如，你可以提供菜單上供應的食物固定清單，並為每個詞語提供不同寫法 (或同義詞) ，例如 *egg plant* 和 *aubergine* 是 *aubergine*. 的不同寫法。LUIS 也有可供使用的預建實體，例如數字和地點。

要設定計時器，你可以使用一個實體表示時間，並採用預建的數字實體；再使用另一個實體表示時間單位，例如分鐘和秒。每個單位都可以有多種寫法，以涵蓋單數和複數形式，例如 minute 和 minutes。

定義實體後，便可以建立意圖。模型會根據你提供的例句學習這些意圖，例句 (稱為話語)。例如，對於 <em>設定計時器</em> 意圖，你可以提供以下句子：

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

接着告訴 LUIS，這些句子的哪些部分對應哪些實體：

![將「設定一個 1 分 12 秒的計時器」這句話拆解成實體](../../../../../translated_images/zh-MO/sentence-as-intent-entities.301401696f992259.webp)

句子 `set a timer for 1 minute and 12 seconds` 的意圖是 `set timer`。它還包含 2 個實體，各有 2 個值：

|            | 時間 | 單位   |
| ---------- | ---: | ------ |
| 1 分鐘   | 1    | 分鐘 |
| 12 秒 | 12   | 秒 |

要訓練出優質模型，你需要提供一系列不同的例句，涵蓋人們可能提出相同要求的各種說法。

> 💁 與任何 AI 模型一樣，用來訓練的資料越多、越準確，模型的效果就越好。

✅ 想想你可能會如何用不同方式提出相同要求，並期望人類能夠明白。

### 工作－為語言理解模型新增實體

計時器需要新增 2 個實體：一個表示時間單位 (分鐘或秒)，另一個表示分鐘或秒的數量。

你可以在以下文件中找到使用 LUIS 入口網站的指示： [《快速入門：在 LUIS 入口網站中建立應用程式》（Microsoft Docs）](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. 在 LUIS 入口網站中，選取 <em>實體</em> 索引標籤，並新增 <em>數字</em> 預建實體：選取 <strong>新增預建實體</strong> 按鈕，然後選取 <em>數字</em> 。

1. 使用 <strong>建立</strong> 按鈕建立新的時間單位實體。將實體命名為 `time unit` ，並將類型設定為 <em>清單</em>. 在 `minute` 和 `second` 的 <em>標準化值</em> 清單中新增值，並在 <em>同義詞</em> 清單中新增單數和複數形式。每新增一個同義詞後，按下 `return` ，將它加入清單。

    | 標準化值 | 同義詞        |
    | ---------------- | --------------- |
    | 分鐘           | minute、minutes |
    | 秒           | second、seconds |

### 工作－為語言理解模型新增意圖

1. 在 <em>意圖</em> 索引標籤中，選取 <strong>建立</strong> 按鈕以建立新的意圖。將此意圖命名為 `set timer`.

1. 在例句中，輸入各種設定計時器的說法，涵蓋分鐘、秒，以及同時包含分鐘和秒的情況。例句可以是：

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    交替使用以文字和數字表示的數值，讓模型學會處理這兩種形式。

1. 輸入每個例句時，LUIS 會開始偵測實體，並在找到的實體下方加上底線和標籤。

    ![LUIS 在例句中標示了底線的數字和時間單位](../../../../../translated_images/zh-MO/luis-intent-examples.25716580b2d2723c.webp)

### 工作－訓練和測試模型

1. 設定好實體和意圖後，你可以使用頂部選單中的 <strong>訓練</strong> 按鈕訓練模型。選取此按鈕後，模型應會在數秒內完成訓練。訓練期間，按鈕會呈灰色；訓練完成後，按鈕便會重新啟用。

1. 選取頂部選單中的 <strong>測試</strong> 按鈕以測試語言理解模型。輸入例如 `set a timer for 5 minutes and 4 seconds` 的文字，然後按 Return。句子會顯示在你輸入文字的文字方塊下方，而其下方則會顯示 <em>頂級意圖</em>, ，亦即偵測到、機率最高的意圖。這應該是 `set timer`。意圖名稱後面會顯示偵測結果正確的機率。

1. 選取 <strong>檢查</strong> 選項以查看結果細節。你會看到得分最高的意圖及其機率百分比，以及偵測到的實體清單。

1. 測試完成後，關閉 <em>測試</em> 窗格。

### 工作－發佈模型

要在程式碼中使用此模型，你需要先發佈模型。從 LUIS 發佈時，可以發佈至用於測試的暫存環境，或發佈至用於正式推出的產品環境。本課程使用暫存環境即可。

1. 在 LUIS 入口網站中，選取頂部選單中的 <strong>發佈</strong> 按鈕。

1. 確認已選取 <em>暫存位置</em> ，然後選取 <strong>完成</strong>. 應用程式發佈後，你會看到通知。

1. 你可以使用 curl 進行測試。要建立 curl 命令，你需要三個值：端點、應用程式 ID (（App ID）) 和 API 金鑰。你可以在頂部選單中選取的 <strong>管理</strong> 索引標籤中找到這些資料。

    1. 在 <em>設定</em> 區段中，複製 App ID

    1. 在 *Azure 資源* 區段中，選取 <em>編寫資源</em>, ，然後複製 <em>主要金鑰</em> 和 *端點 URL*

1. 在命令提示字元或終端機中執行以下 curl 命令：

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    將 `<endpoint url>` 替換為 *Azure 資源* 區段中的端點 URL。

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. 此呼叫的輸出會是一份 JSON 文件，詳細列出查詢內容、最符合的意圖，以及按類型分類的實體清單。

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    上述 JSON 是透過查詢以下內容取得的 `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## 使用語言理解模型

發佈後，便可從程式碼呼叫 LUIS 模型。在之前的課程中，你使用 IoT Hub 與雲端服務通訊、傳送遙測資料及接收命令。這種方式非常非同步：傳送遙測資料後，程式碼不會等待回應；如果雲端服務停止運作，你也不會知道。

對於智能計時器，我們希望立即收到回應，這樣便可以告知使用者計時器已設定，或提醒他們雲端服務無法使用。為此，我們的 IoT 裝置會直接呼叫網絡端點，而不是依賴 IoT Hub。

你可以使用另一種觸發程序（HTTP 觸發程序）的無伺服器程式碼，而非從 IoT 裝置呼叫 LUIS。這樣函式應用程式便可以接收 REST 要求並作出回應。這個函式會是一個 REST 端點，裝置可以呼叫它。

> 💁 雖然你可以直接從 IoT 裝置呼叫 LUIS，但最好使用無伺服器程式碼之類的方式。這樣，當你想更改所呼叫的 LUIS 應用程式時，例如訓練出更好的模型，或以另一種語言訓練模型，只需更新雲端程式碼，無須重新部署程式碼到可能成千上萬甚至數百萬部 IoT 裝置。

### 任務 - 建立無伺服器函式應用程式

1. 建立名為 `smart-timer-trigger`的 Azure Functions 應用程式，並在 VS Code 中開啟

1. 在此應用程式中新增名為 `speech-trigger` 的 HTTP 觸發程序，請在 VS Code 終端機中執行以下命令：

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    這會建立名為 `text-to-timer`.

1. 的 HTTP 觸發程序。執行函式應用程式，以測試 HTTP 觸發程序。程式執行時，你會在輸出中看到列出的端點：

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    在瀏覽器中載入 [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL，以進行測試。

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### 任務 - 使用語言理解模型

1. LUIS 的 SDK 可透過 Pip 套件取得。請將以下一行加入 `requirements.txt` 檔案，以新增此套件的依賴項：

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. 確保 VS Code 終端機已啟用虛擬環境，然後執行以下命令以安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 如果遇到錯誤，你可能需要使用以下命令升級 pip：
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 在 `local.settings.json` 檔案中新增項目，填入 LUIS API Key、Endpoint URL 及 App ID，這些資料可在 LUIS 入口網站的 **MANAGE** 索引標籤中找到：

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    將 `<endpoint url>` 替換為 *Azure Resources* 部分中 **MANAGE** 索引標籤所列的 Endpoint URL。此值應為 `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. 將以下匯入項目加入 `__init__.py` 檔案：

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    這會匯入一些系統程式庫，以及用來與 LUIS 互動的程式庫。

1. 刪除 `main` 方法中的內容，並加入以下程式碼：

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    這會從 `local.settings.json` 檔案載入你為 LUIS 應用程式新增的值，使用 API key 建立認證物件，然後建立 LUIS 用戶端物件，以便與 LUIS 應用程式互動。

1. 呼叫此 HTTP 觸發程序時，會以 JSON 傳入要理解的文字，該文字會位於名為 `text`的屬性中。以下程式碼會從 HTTP 要求的本文中擷取此值，並將其記錄到主控台。請將此程式碼加入 `main` 函式：

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. 向 LUIS 傳送預測要求以取得預測結果；這是一份包含待預測文字的 JSON 文件。請使用以下程式碼建立此要求：

    ```python
    prediction_request = { 'query' : text }
    ```

1. 接著可以使用應用程式發佈到的預備環境，將此要求傳送至 LUIS：

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. 預測回應會包含最符合的意圖（即預測分數最高的意圖）以及實體。如果最符合的意圖是 `set timer`，便可以讀取實體，以取得計時器所需的時間：

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    這些 `number` 實體會是一組數字。例如，如果你說 *"設定一個 4 分鐘 17 秒的計時器."*, ，那麼 `number` 陣列會包含 2 個整數：4 和 17。

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    此程式碼亦會設定計時器的總秒數，並以實體中的值填入。

1. 這些實體並沒有連結，但我們可以作出一些假設。它們會依照說出的次序排列，因此可以使用陣列中的位置，判斷哪個數字對應哪個時間單位。例如：

    * *"設定一個 30 秒的計時器"* ——這會有一個數字， `30`以及一個時間單位， `second` 因此這個數字會對應這個時間單位。
    * *"設定一個 2 分鐘 30 秒的計時器"* ——這會有兩個數字， `2` 和 `30`，以及兩個時間單位， `minute` 和 `second` 因此第一個數字會對應第一個時間單位 (2 分鐘)，而第二個數字則會對應第二個時間單位 (30 秒).

    以下程式碼會取得數字實體中的項目數量，並用它擷取每個陣列中的第一個項目，然後依次擷取第二個項目等。請將此程式碼加入 `if` 區塊中。

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    以 *"設定一個 4 分鐘 17 秒的計時器."*, 為例，此迴圈會執行兩次，並取得以下值：

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. 在此迴圈中，使用數字和時間單位計算計時器的總時間：每分鐘加上 60 秒，而秒數則直接加上相應數值。

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. 在這個遍歷實體的迴圈之外，記錄計時器的總時間：

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. 函式需要將秒數作為 HTTP 回應傳回。在 `if` 區塊的結尾加入以下內容：

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    此程式碼會建立一個包含計時器總秒數的負載，將其轉換為 JSON 字串，並以狀態代碼 200 作為 HTTP 結果傳回，表示呼叫成功。

1. 最後，在 `if` 區塊之外，處理意圖未能識別的情況，並傳回錯誤代碼：

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 是表示 <em>找不到</em>.

1. 執行函式應用程式，並使用 curl 測試。

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    將 `<text>` 替換為你的要求文字，例如 `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    呼叫 curl 後會傳回以下內容：

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    計時器的秒數位於 `"seconds"` 值中。

> 💁 你可以在 [程式碼/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) 資料夾中找到此程式碼。

### 任務 - 讓 IoT 裝置可以使用你的函式

1. IoT 裝置若要呼叫你的 REST 端點，便需要知道其 URL。之前存取端點時，你使用了 `localhost`，這是存取本機 REST 端點的捷徑。若要讓 IoT 裝置存取端點，你需要將函式發佈至雲端，或取得 IP 位址以便在本機存取。

    > ⚠️ 如果你使用 Wio Terminal，在本機執行函式應用程式會較簡單，因為它依賴某些程式庫，令你無法像之前那樣部署函式應用程式。請在本機執行函式應用程式，並透過電腦的 IP 位址存取。如果你確實想部署至雲端，之後的課程會提供相關做法的資訊。

    * 發佈 Functions 應用程式 - 按照之前課程中的指示，將 Functions 應用程式發佈至雲端。發佈後，URL 會是 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`，其中 `<APP_NAME>` 會是你的 Functions 應用程式名稱。亦請確保發佈本機設定。

      HTTP 觸發程序預設會使用函式應用程式金鑰保護。若要取得此金鑰，請執行以下命令：

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      複製 `default` 項目的值，此項目位於 `functionKeys` 部分中。

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      你需要將此金鑰加入 URL 作為查詢參數，因此最終 URL 會是 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`，其中 `<APP_NAME>` 會是你的 Functions 應用程式名稱，而  `<FUNCTION_KEY>` 則會是你的預設函式金鑰。

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. 使用 curl 存取端點，以測試端點。

---

## 🚀 挑戰

有很多種方式可以提出相同要求，例如設定計時器。請想出不同的方式，並在 LUIS 應用程式中以這些方式作為範例。測試這些方式，看看您的模型能否妥善處理多種設定計時器的要求。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## 複習及自學

* 如欲進一步了解 LUIS 及其功能，請參閱 [語言理解 (LUIS) Microsoft 文件上的文件頁面](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* 如欲進一步了解語言理解，請參閱 [維基百科上的自然語言理解頁面](https://wikipedia.org/wiki/Natural-language_understanding)
* 如欲進一步了解 HTTP 觸發程序，請參閱 [Microsoft 文件上的 Azure Functions HTTP 觸發程序文件](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## 作業

[取消計時器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->