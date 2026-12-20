# 理解語言

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-22.6148ea28500d9e00.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點選圖片可查看較大的版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## 簡介

在上一課中，你將語音轉換成了文字。若要用程式編寫智慧計時器，就需要讓程式理解說話的內容。你可以假設使用者會說固定的句子，例如「設定 3 分鐘的計時器」，再解析這句話來取得計時器的時間長度，但這樣對使用者來說並不方便。如果使用者說「設定一個 3 分鐘的計時器」，你或我都能理解他們的意思，但程式無法理解，因為它會預期使用者說出固定的句子。

這時就需要語言理解，利用 AI 模型解讀文字並傳回所需的詳細資訊。例如，無論說的是「設定 3 分鐘的計時器」或「設定一個 3 分鐘的計時器」，都能理解需要設定一個 3 分鐘的計時器。

在本課程中，你將了解語言理解模型，以及如何建立、訓練模型，並在程式碼中使用模型。

本課程將涵蓋：

* [語言理解](#language-understanding)
* [建立語言理解模型](#create-a-language-understanding-model)
* [意圖與實體](#intents-and-entities)
* [使用語言理解模型](#use-the-language-understanding-model)

## 語言理解

人類使用語言溝通已經有數十萬年了。我們透過文字、聲音或動作溝通，並理解所說的內容，包括文字、聲音或動作的意思及其脈絡。我們能理解真誠與諷刺，因此同樣的字詞會因說話的語氣而有不同的意思。

✅ 想想你最近進行過的一些對話。對電腦而言，有多少對話內容會因為需要脈絡而難以理解？

語言理解，也稱為自然語言理解，是人工智慧領域「自然語言處理」的一部分 (或簡稱 NLP)，其涉及閱讀理解，嘗試了解字詞或句子的細節。如果你使用過 Alexa 或 Siri 等語音助理，就曾使用過語言理解服務。這些幕後的 AI 服務會將「Alexa，播放 Taylor Swift 最新的專輯」轉換成我女兒在客廳裡隨著她最喜歡的歌曲翩翩起舞。

> 💁 儘管電腦已有許多進步，要真正理解文字仍有很長的路要走。當我們提到電腦的語言理解時，指的並不是接近人類溝通那麼進階的能力，而是從一些字詞中擷取關鍵詳細資訊。

身為人類，我們無須特別思考就能理解語言。如果我請另一個人「播放 Taylor Swift 最新的專輯」，對方自然就會知道我的意思。對電腦來說，這就比較困難。它必須處理從語音轉換而來的文字，並找出以下資訊：

* 需要播放音樂
* 音樂是由 Taylor Swift 演唱
* 指定的音樂是一張包含多首曲目的完整專輯，且曲目有順序
* Taylor Swift 有許多張專輯，因此需要依發行時間排序，並選出最新發行的專輯

✅ 想想你提出要求時說過的其他句子，例如點咖啡，或請家人遞東西給你。試著將句子拆解成電腦需要擷取的資訊，才能理解句子的意思。

語言理解模型是經過訓練、能從語言中擷取特定詳細資訊的 AI 模型，接著會以遷移式學習針對特定工作進行訓練，就像你使用少量圖片訓練 Custom Vision 模型一樣。你可以取得一個模型，再用你想讓它理解的文字訓練它。

## 建立語言理解模型

![LUIS 標誌](../../../../../translated_images/zh-TW/luis-logo.5cb4f3e88c020ee6.webp)

你可以使用 LUIS 建立語言理解模型。LUIS 是 Microsoft 的語言理解服務，屬於 Cognitive Services 的一部分。

### 工作：建立撰寫資源

若要使用 LUIS，你需要建立撰寫資源。

1. 使用下列命令，在你的 `smart-timer` 資源群組中建立撰寫資源：

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為你建立資源群組時使用的位置。

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > 請選擇其他區域。

    This will create a free-tier LUIS authoring resource.

### 工作：建立語言理解應用程式

1. 在瀏覽器中前往 LUIS 入口網站 [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ，並使用你一直用來登入 Azure 的相同帳戶登入。

1. 依照對話方塊中的指示選取 Azure 訂用帳戶，然後選取你剛建立的 `smart-timer-luis-authoring` 資源。

1. 從 <em>對話應用程式</em> 清單中，選取 <strong>新增應用程式</strong> 按鈕以建立新的應用程式。為新應用程式命名 `smart-timer`，並將 <em>文化特性</em> 設為你的語言。

    > 💁 預測資源欄位可以留白。你可以另外建立一個資源專供預測使用，不過免費的撰寫資源每月允許進行 1,000 次預測，應足以用於開發，因此可以不填寫此欄位。

1. 建立應用程式後，請閱讀顯示的指南，以了解訓練語言理解模型所需的步驟。閱讀完畢後，關閉指南。

## 意圖與實體

語言理解以 <em>意圖</em> 和 <em>實體</em>. 為基礎。意圖是字詞所表達的目的，例如播放音樂、設定計時器或訂購食物。實體則是意圖所指涉的內容，例如專輯、計時器的時間長度或食物種類。模型解讀的每個句子都應至少有一個意圖，也可以有一個或多個實體。

以下是一些範例：

| 句子                                            | 意圖           | 實體                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| 「播放 Taylor Swift 最新的專輯」             | <em>播放音樂</em>     | *Taylor Swift 最新的專輯*         |
| 「設定 3 分鐘的計時器」                              | <em>設定計時器</em>    | *3 分鐘*                                |
| 「取消我的計時器」                                   | <em>取消計時器</em> | 無                                       |
| 「訂購 3 個大尺寸鳳梨披薩和一份凱薩沙拉」 | <em>訂購食物</em>     | *3 個大尺寸鳳梨披薩*, <em>凱薩沙拉</em> |

✅ 想想你先前提到的句子，其中的意圖是什麼？有哪些實體？

若要訓練 LUIS，首先要設定實體。這些實體可以是固定的詞彙清單，也可以從文字中學習。例如，你可以提供菜單上販售的固定食物清單，並列出每個詞的不同寫法 (或同義詞) ，例如 *egg plant* 和 *aubergine* 都是 *aubergine*. 的不同寫法。LUIS 也有可供使用的預先建置實體，例如數字和位置。

若要設定計時器，你可以使用預先建置的數字實體來代表時間，並建立另一個實體代表單位，例如分鐘和秒。每個單位都可以有多種寫法，以涵蓋單數和複數形式，例如 minute 和 minutes。

定義實體後，就可以建立意圖。模型會根據你提供的範例句子學習這些意圖 (這些句子稱為話語)。例如，對於 <em>設定計時器</em> 意圖，你可以提供以下句子：

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

接著告訴 LUIS，這些句子的哪些部分對應到實體：

![將「設定 1 分 12 秒的計時器」這個句子拆解成實體](../../../../../translated_images/zh-TW/sentence-as-intent-entities.301401696f992259.webp)

這個句子 `set a timer for 1 minute and 12 seconds` 的意圖是 `set timer`。其中也有 2 個實體，各包含 2 個值：

|            | 時間 | 單位   |
| ---------- | ---: | ------ |
| 1 分鐘   | 1    | 分鐘 |
| 12 秒 | 12   | 秒 |

若要訓練出良好的模型，你需要提供各種不同的範例句子，涵蓋人們要求同一件事的多種說法。

> 💁 和任何 AI 模型一樣，用來訓練的資料越多、越準確，模型的表現就越好。

✅ 想想你可能會如何用不同的方式提出同一個要求，並期待人類能理解。

### 工作：在語言理解模型中新增實體

對於計時器，你需要新增 2 個實體：一個代表時間單位 (分鐘或秒)，另一個代表分鐘或秒的數量。

你可以在 [Microsoft 文件上的快速入門：在 LUIS 入口網站中建置應用程式文件](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUIS 入口網站中，選取 <em>實體</em> 索引標籤，然後透過選取 <em>數字</em> 預先建置實體旁的 <strong>新增預先建置實體</strong> 按鈕，再從清單中選取 <em>數字</em> ，以新增此實體。

1. 使用 <strong>建立</strong> 按鈕建立時間單位的新實體。將實體命名為 `time unit` ，並將類型設為 <em>清單</em>. 將 `minute` 和 `second` 新增至 <em>標準化值</em> 清單，並將單數和複數形式新增至 <em>同義詞</em> 清單。每新增一個同義詞後，按下 `return` 即可將它新增至清單。

    | 標準化值 | 同義詞        |
    | ---------------- | --------------- |
    | 分鐘           | minute、minutes |
    | 秒           | second、seconds |

### 工作：在語言理解模型中新增意圖

1. 從 <em>意圖</em> 索引標籤中，選取 <strong>建立</strong> 按鈕以建立新的意圖。將此意圖命名為 `set timer`.

1. 在範例中，輸入不同的計時器設定方式，使用分鐘、秒，或同時使用分鐘和秒。範例可以是：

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

    混用文字和數字表示的數值，讓模型學會處理這兩種形式。

1. 輸入每個範例時，LUIS 會開始偵測實體，並將找到的實體加上底線及標籤。

    ![LUIS 將數字和時間單位加上底線的範例](../../../../../translated_images/zh-TW/luis-intent-examples.25716580b2d2723c.webp)

### 工作：訓練及測試模型

1. 設定好實體和意圖後，你可以使用頂端功能表中的 <strong>訓練</strong> 按鈕訓練模型。選取此按鈕後，模型應會在幾秒內完成訓練。訓練期間按鈕會呈現灰色，完成後則會重新啟用。

1. 選取頂端功能表中的 <strong>測試</strong> 按鈕以測試語言理解模型。輸入例如 `set a timer for 5 minutes and 4 seconds` 的文字，然後按下 Enter。句子會顯示在你輸入文字的文字方塊下方，再往下則會顯示 <em>最高分意圖</em>, ，也就是偵測到的機率最高的意圖。這應該是 `set timer`。意圖名稱後面會顯示偵測結果正確的機率。

1. 選取 <strong>檢查</strong> 選項以查看結果明細。你會看到得分最高的意圖及其機率百分比，以及偵測到的實體清單。

1. 測試完成後，關閉 <em>測試</em> 窗格。

### 工作：發佈模型

若要在程式碼中使用此模型，你需要先發佈模型。從 LUIS 發佈時，可以發佈至用於測試的預備環境，或用於正式發行的正式環境。本課程使用預備環境即可。

1. 在 LUIS 入口網站中，選取頂端功能表中的 <strong>發佈</strong> 按鈕。

1. 確認已選取 <em>預備位置</em> ，然後選取 <strong>完成</strong>. 應用程式發佈後，你會看到通知。

1. 你可以使用 curl 進行測試。若要組建 curl 命令，需要三個值：端點、應用程式識別碼 (App ID) 和 API 金鑰。你可以在頂端功能表中選取 <strong>管理</strong> 索引標籤來取得這些值。

    1. 在 <em>設定</em> 區段中，複製 App ID

    1. 在 *Azure 資源* 區段中，選取 <em>撰寫資源</em>, 並複製 <em>主要金鑰</em> 和 *端點 URL*

1. 在命令提示字元或終端機中執行下列 curl 命令：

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

1. 此呼叫的輸出會是一份 JSON 文件，詳細列出查詢內容、最上層意圖，以及依類型分類的實體清單。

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

    上述 JSON 是透過查詢 `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## 使用語言理解模型

發佈後，即可從程式碼呼叫 LUIS 模型。在先前的課程中，您曾使用 IoT Hub 處理與雲端服務的通訊、傳送遙測資料並接收命令。這種方式非常非同步：傳送遙測資料後，程式碼不會等待回應；如果雲端服務停機，您也不會知道。

智慧計時器需要立即取得回應，才能告知使用者計時器已設定，或提醒他們雲端服務無法使用。為此，IoT 裝置會直接呼叫 Web 端點，而不是依賴 IoT Hub。

不必從 IoT 裝置呼叫 LUIS，也可以使用具有不同觸發程序類型的無伺服器程式碼，也就是 HTTP 觸發程序。如此一來，您的函式應用程式便能接聽 REST 要求並回應。此函式會是一個裝置可呼叫的 REST 端點。

> 💁 雖然您可以直接從 IoT 裝置呼叫 LUIS，但最好使用無伺服器程式碼之類的方式。這樣一來，當您想變更呼叫的 LUIS 應用程式時，例如訓練更好的模型，或訓練不同語言的模型，只需更新雲端程式碼，不必重新部署程式碼到可能數千或數百萬台 IoT 裝置。

### 工作 - 建立無伺服器函式應用程式

1. 建立名為 `smart-timer-trigger`的 Azure Functions 應用程式，並在 VS Code 中開啟

1. 將名為 `speech-trigger` 的 HTTP 觸發程序新增至此應用程式，方法是在 VS Code 終端機中執行以下命令：

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    這會建立名為 `text-to-timer`.

1. 執行函式應用程式來測試 HTTP 觸發程序。執行時，您會在輸出中看到列出的端點：

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    請載入 [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL，在瀏覽器中測試。

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### 工作 - 使用語言理解模型

1. LUIS 的 SDK 可透過 Pip 套件取得。將以下這一行新增至 `requirements.txt` 檔案，以新增此套件的相依性：

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. 確認 VS Code 終端機已啟用虛擬環境，然後執行以下命令來安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 如果發生錯誤，您可能需要使用以下命令升級 pip：
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 將新項目新增至 `local.settings.json` 檔案，填入 LUIS API 金鑰、端點 URL 和應用程式識別碼，這些資訊可在 LUIS 入口網站的 <strong>管理</strong> 索引標籤中找到：

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    將 `<endpoint url>` 替換為 *Azure 資源* 區段中的 <strong>管理</strong> 索引標籤的端點 URL。此值會是 `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. 將以下匯入項目新增至 `__init__.py` 檔案：

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    這會匯入一些系統程式庫，以及與 LUIS 互動所需的程式庫。

1. 刪除 `main` 方法的內容，並新增以下程式碼：

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    這會載入您為 LUIS 應用程式新增至 `local.settings.json` 檔案的值，使用 API 金鑰建立認證物件，接著建立 LUIS 用戶端物件，以便與 LUIS 應用程式互動。

1. 呼叫此 HTTP 觸發程序時，會以 JSON 傳入要理解的文字，文字位於名為 `text`的屬性中。以下程式碼會從 HTTP 要求本文擷取值，並將其記錄到主控台。將此程式碼新增至 `main` 函式：

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. 向 LUIS 要求預測時，需傳送預測要求，也就是包含待預測文字的 JSON 文件。使用以下程式碼建立此要求：

    ```python
    prediction_request = { 'query' : text }
    ```

1. 接著可將此要求傳送至 LUIS，並使用應用程式發佈到的預備位置：

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. 預測回應包含最上層意圖（預測分數最高的意圖）以及實體。如果最上層意圖是 `set timer`，即可讀取實體以取得計時器所需的時間：

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    此 `number` 實體會是一個數字陣列。例如，如果您說 *"設定一個四分鐘十七秒的計時器."*, ，那麼 `number` 陣列會包含 2 個整數：4 和 17。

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

    此程式碼也會定義計時器的總秒數計數值。此值會由實體中的數值填入。

1. 實體彼此並未連結，但我們可以對它們做一些假設。它們會依照說話順序排列，因此可以利用陣列中的位置判斷各數字對應哪個時間單位。例如：

    * *"設定一個 30 秒的計時器"* - 這會有一個數字， `30`，以及一個時間單位， `second` 因此這個數字會對應這個時間單位。
    * *"設定一個 2 分 30 秒的計時器"* - 這會有兩個數字， `2` 和 `30`，以及兩個時間單位， `minute` 和 `second` ，因此第一個數字會對應第一個時間單位 (2 分鐘)，第二個數字則會對應第二個時間單位 (30 秒).

    以下程式碼會取得數字實體中的項目數量，並用它從每個陣列擷取第一個項目，接著依序擷取第二個項目等。將此程式碼新增至 `if` 區塊內。

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    以 *"設定一個四分鐘十七秒的計時器."*, 為例，此迴圈會執行兩次，產生以下數值：

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. 在此迴圈中，使用數字和時間單位計算計時器的總時間：每分鐘加上 60 秒，並加上秒數。

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. 在此實體迴圈之外，記錄計時器的總時間：

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. 必須將秒數作為 HTTP 回應從函式傳回。在 `if` 區塊結尾新增以下內容：

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    此程式碼會建立包含計時器總秒數的承載資料，將其轉換為 JSON 字串，並以狀態碼 200 的 HTTP 結果傳回，表示呼叫成功。

1. 最後，在 `if` 區塊之外，處理意圖無法辨識的情況，並傳回錯誤碼：

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 是 <em>找不到</em>.

1. 執行函式應用程式，並使用 curl 測試。

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    將 `<text>` 替換為要求文字，例如 `set a 2 minutes 27 second timer`.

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

    curl 呼叫會傳回以下內容：

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    計時器的秒數位於 `"seconds"` 值中。

> 💁 您可以在 [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) 資料夾中找到此程式碼。

### 工作 - 讓 IoT 裝置可以使用您的函式

1. IoT 裝置若要呼叫您的 REST 端點，就必須知道 URL。稍早存取端點時，您使用了 `localhost`，這是存取本機電腦 REST 端點的捷徑。若要讓 IoT 裝置能夠存取，您必須將函式發佈至雲端，或取得 IP 位址以便在本機存取。

    > ⚠️ 如果您使用 Wio Terminal，在本機執行函式應用程式會比較容易，因為它依賴一些程式庫，導致您無法像先前那樣部署函式應用程式。請在本機執行函式應用程式，並透過您電腦的 IP 位址存取。如果您確實想部署至雲端，稍後的課程會提供相關做法。

    * 發佈 Functions 應用程式 - 遵循先前課程中的指示，將 Functions 應用程式發佈至雲端。發佈後，URL 會是 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`，其中 `<APP_NAME>` 是您的函式應用程式名稱。也請務必發佈本機設定。

      使用 HTTP 觸發程序時，預設會以函式應用程式金鑰保護。若要取得此金鑰，請執行以下命令：

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      複製 `default` 區段中的 `functionKeys` 項目值。

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      必須將此金鑰新增為 URL 的查詢參數，因此最後的 URL 會是 `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`，其中 `<APP_NAME>` 是您的函式應用程式名稱，而  `<FUNCTION_KEY>` 是您的預設函式金鑰。

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. 使用 curl 存取端點來進行測試。

---

## 🚀 挑戰

有許多方法可以提出相同的要求，例如設定計時器。請想出不同的方法，並在 LUIS 應用程式中以這些方法為例進行測試，看看您的模型如何處理多種設定計時器的要求。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## 複習與自學

* 深入了解 LUIS 及其功能，請參閱 [語言理解 (LUIS) Microsoft Docs 上的文件頁面](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* 在維基百科的 [自然語言理解頁面](https://wikipedia.org/wiki/Natural-language_understanding)
* 如需進一步了解 HTTP 觸發程序，請參閱 [Microsoft Docs 上的 Azure Functions HTTP 觸發程序文件](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## 作業

[取消計時器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->