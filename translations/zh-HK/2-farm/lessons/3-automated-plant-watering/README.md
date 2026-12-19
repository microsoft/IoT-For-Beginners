# 自動灌溉植物

![本課程的速寫筆記概覽](../../../../../translated_images/zh-HK/lesson-7.30b5f577d3cb8e03.webp)

> 速寫筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

本課程是以下系列的一部分 [IoT 初學者專題 2－數碼農業](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![由 IoT 驅動的自動灌溉植物](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## 簡介

在上一課中，你學會了如何監測土壤濕度。在本課中，你將學習如何建構自動灌溉系統的核心元件，讓系統能根據土壤濕度作出反應。你亦會了解時間因素——感應器可能需要一段時間才會對變化作出反應，而致動器也可能需要時間才能改變感應器正在測量的特性。

本課將涵蓋：

* [透過低功耗 IoT 裝置控制高功率設備](#control-high-power-devices-from-a-low-power-iot-device)
* [控制繼電器](#control-a-relay)
* [透過 MQTT 控制植物灌溉](#control-a-relay)
* [感應器和致動器的時間因素](#sensor-and-actuator-timing)
* [為植物控制伺服器加入時間控制](#add-timing-to-your-plant-control-server)

## 透過低功耗 IoT 裝置控制高功率設備

IoT 裝置使用低電壓。這足以驅動感應器和 LED 等低功耗致動器，但不足以控制較大型的硬件，例如灌溉用的水泵。即使是用於室內盆栽的小型水泵，所需電流也遠超 IoT 開發套件所能提供，並會燒毀電路板。

> 🎓 以安培（Amps） (A)為單位的電流，是指流經電路的電量。電壓提供推動力，電流則表示推動了多少電量。你可以在維基百科的 [電流頁面](https://wikipedia.org/wiki/Electric_current).

解決方法是將水泵接駁至外置電源，並使用致動器開啟水泵，就像開燈一樣。只需很少的能量 (，例如用身體的能量) 用手指撥動開關，就能令燈接通以 110v 運作的市電/240v。

![電燈開關可開啟電燈電源](../../../../../translated_images/zh-HK/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [市電](https://wikipedia.org/wiki/Mains_electricity) 是指世界許多地方透過國家基礎設施輸送到住宅和商業場所的電力。

✅ IoT 裝置通常可提供 3.3V 或 5V 電壓，電流則低於 1 安培 (1A) 。相比之下，市電通常為 230V (北美為 120V，日本為 100V)，並可為耗電量達 30A 的裝置供電。

有多種致動器可做到這一點，包括可安裝在現有開關上的機械裝置，以模仿手指開關的動作。最常見的是繼電器。

### 繼電器

繼電器是一種機電開關，可將電訊號轉換成機械動作，從而啟動開關。繼電器的核心是電磁鐵。

> 🎓 [電磁鐵](https://wikipedia.org/wiki/Electromagnet) 是由電流流經線圈而產生的磁鐵。通電時，線圈會產生磁性；斷電時，線圈便會失去磁性。

![電磁鐵通電時會產生磁場，從而啟動輸出電路的開關](../../../../../translated_images/zh-HK/relay-on.4db16a0fd6b66926.webp)

在繼電器中，控制電路會為電磁鐵供電。電磁鐵通電時會拉動槓桿，令開關移動，閉合一對觸點並接通輸出電路。

![電磁鐵斷電時不會產生磁場，輸出電路的開關便會關閉](../../../../../translated_images/zh-HK/relay-off.c34a178a2960fecd.webp)

控制電路關閉時，電磁鐵會斷電，槓桿隨之鬆開，觸點也會分開，從而關閉輸出電路。繼電器是數碼致動器——向繼電器輸入高訊號會令它啟動，輸入低訊號則會令它關閉。

輸出電路可用來為其他硬件供電，例如灌溉系統。IoT 裝置可以啟動繼電器，接通為灌溉系統供電的輸出電路，為植物灌水。之後，IoT 裝置可以關閉繼電器，切斷灌溉系統的電源，停止供水。

![繼電器啟動後，水泵隨之啟動並將水送到植物](../../../../../images/strawberry-pump.gif)

上方影片中，繼電器已啟動。繼電器上的 LED 會亮起，表示它已啟動 (部分繼電器電路板會用 LED 指示繼電器是否已啟動)，並將電力輸送至水泵，令水泵啟動並將水泵入植物。

> 💁 繼電器亦可用來在兩個輸出電路之間切換，而不只是開啟或關閉其中一個電路。槓桿移動時，會帶動開關從接通一個輸出電路，轉為接通另一個輸出電路；這兩個電路通常共用電源或接地連接。

✅ 做一些資料搜集：繼電器有多種類型，差異包括控制電路在通電時會令繼電器啟動還是關閉，以及是否有多個輸出電路。了解一下這些不同類型。

槓桿移動時，通常會聽到它與電磁鐵接觸時發出的清晰「咔嗒」聲。

> 💁 繼電器可以這樣接線：接通時反而會切斷繼電器本身的電源，令繼電器關閉；這又會令電力重新供應至繼電器，使它再次啟動，如此循環。這會令繼電器極快速地發出「咔嗒」聲，形成嗡嗡聲。部分早期電動門鈴使用的蜂鳴器就是這樣運作。

### 繼電器的供電

電磁鐵只需很少電力便能啟動並拉動槓桿，因此可使用 IoT 開發套件的 3.3V 或 5V 輸出控制。輸出電路則可承載大得多的電力，視乎繼電器而定，包括市電電壓，甚至工業用途所需的更高功率。這樣一來，IoT 開發套件便可控制灌溉系統，範圍由供單株植物使用的小型水泵，到供整個商業農場使用的大型工業系統。

![Grove 繼電器及其控制電路、輸出電路和繼電器標示](../../../../../translated_images/zh-HK/grove-relay-labelled.293e068f5c3c2a19.webp)

上圖顯示的是 Grove 繼電器。控制電路接駁至 IoT 裝置，並以 3.3V 或 5V 開啟或關閉繼電器。輸出電路有兩個端子，任何一個都可以接電源或地線。輸出電路可承受高達 250V、10A 的電力，足以應付各類市電裝置。你亦可以找到能承受更高功率的繼電器。

![透過繼電器接線的水泵](../../../../../translated_images/zh-HK/pump-wired-to-relay.66c5cfc0d8918990.webp)

上圖中，電力透過繼電器供應至水泵。一條紅線將 USB 電源的 +5V 端子接駁至繼電器輸出電路的一個端子，另一條紅線則將輸出電路的另一個端子接駁至水泵。一條黑線將水泵接駁至 USB 電源的地線。繼電器啟動時，電路便會接通，將 5V 電力輸送至水泵，令水泵啟動。

## 控制繼電器

你可以透過 IoT 開發套件控制繼電器。

### 任務－控制繼電器

按照相關指南，使用 IoT 裝置控制繼電器：

* [Arduino－Wio Terminal](wio-terminal-relay.md)
* [單板電腦－Raspberry Pi](pi-relay.md)
* [單板電腦－虛擬裝置](virtual-device-relay.md)

## 透過 MQTT 控制植物灌溉

到目前為止，你的繼電器是由 IoT 裝置直接根據單次土壤濕度讀數控制。在商業灌溉系統中，控制邏輯會集中處理，讓系統能根據多個感應器的數據決定是否灌溉，亦可在同一個地方更改所有設定。你可以透過 MQTT 控制繼電器，以模擬這種情況。

### 任務－透過 MQTT 控制繼電器

1. 加入相關的 MQTT 程式庫/pip 套件和程式碼至你的 `soil-moisture-sensor` 專案，以連線至 MQTT。將用戶端 ID 命名為 `soilmoisturesensor_client` 並在前面加上你的 ID。

    > ⚠️ 如有需要，你可以參考 [專題 1 第 4 課中有關連線至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. 加入相關裝置程式碼，使用土壤濕度設定傳送遙測資料。為遙測訊息中的屬性命名為 `soil_moisture`.

    > ⚠️ 如有需要，你可以參考 [專題 1 第 4 課中有關將遙測資料傳送至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. 建立一些本機伺服器程式碼，以訂閱遙測資料並傳送控制繼電器的命令，並將其放在名為 `soil-moisture-sensor-server`的資料夾中。將命令訊息中的屬性命名為 `relay_on`，並將用戶端 ID 設定為 `soilmoisturesensor_server` 並在前面加上你的 ID。請沿用你在專題 1 第 4 課編寫的伺服器程式碼結構，因為本課稍後會繼續擴充這段程式碼。

    > ⚠️ 如有需要，你可以參考 [專題 1 第 4 課中有關將遙測資料傳送至 MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) 及 [透過 MQTT 傳送命令](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) 的指示。

1. 加入相關裝置程式碼，根據收到訊息中的 `relay_on` 屬性控制繼電器。當 `relay_on` 的值 `soil_moisture` 大於 450 時傳送 true，否則傳送 false；這與你稍早為 IoT 裝置加入的邏輯相同。

    > ⚠️ 如有需要，你可以參考 [專題 1 第 4 課中有關回應 MQTT 命令的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 你可以在 [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) 資料夾中找到這段程式碼。

確保程式碼正在你的裝置和本機伺服器上執行，然後測試一下：你可以更改虛擬感應器傳送的數值，或透過加水或將感應器從土壤中拔出來，改變土壤濕度。

## 感應器和致動器的時間因素

回到第 3 課，你製作了一盞夜燈——光線感應器偵測到光線不足時，LED 就會立即亮起。光線感應器能即時偵測光線變化，而裝置亦能迅速作出反應，唯一限制是 `loop` 函式或 `while True:` 迴圈中的延遲時間。作為 IoT 開發人員，你不能總是依賴這種快速的回饋循環。

### 土壤濕度的時間因素

如果你在上一課使用實體感應器測量土壤濕度，應該會留意到為植物澆水後，土壤濕度讀數需要幾秒才會下降。這並非因為感應器反應慢，而是因為水需要時間滲透土壤。

> 💁 如果你在感應器附近澆水，可能會看到讀數快速下降，然後再回升——這是因為感應器附近的水分擴散到土壤其他部分，令感應器附近的土壤濕度下降。

![土壤濕度讀數 658 在澆水期間沒有變化，直到水滲透土壤後才降至 320](../../../../../translated_images/zh-HK/soil-moisture-travel.a0e31af222cf1438.webp)

上圖中的土壤濕度讀數為 658。植物已澆水，但讀數不會立即改變，因為水還未到達感應器。甚至可能已完成澆水，水才到達感應器，令數值下降以反映新的濕度水平。

如果你要編寫程式碼，根據土壤濕度水平透過繼電器控制灌溉系統，就需要考慮這段延遲，並在 IoT 裝置中加入更周全的時間控制。

✅ 花點時間思考一下可以如何做到。

### 控制感應器和致動器的時間因素

假設你接到任務，要為農場建造灌溉系統。根據土壤類型，已知適合種植植物的理想土壤濕度，對應的模擬電壓讀數為 400-450。

你可以像製作夜燈那樣編寫裝置程式：只要感應器讀數高於 450，就啟動繼電器以開啟水泵。問題是，水由水泵流經土壤到達感應器需要時間。感應器偵測到讀數達 450 時會停止供水，但由於泵出的水仍在滲透土壤，讀數會繼續下降。結果不但浪費水，亦有損害植物根部的風險。

✅ 請記住——水分過多對植物的傷害可以跟水分不足一樣嚴重，而且會浪費珍貴資源。

較好的做法是明白，致動器啟動後，感應器讀取的屬性需要一段時間才會改變。這表示感應器不但應該等一會兒才再次測量數值，致動器亦需要在下一次感應器測量前關閉一段時間。

每次應該讓繼電器開啟多久？最好採取謹慎做法，只讓繼電器短暫開啟，然後等待水分滲透，再重新檢查濕度。畢竟，你隨時可以再次開啟它來增加水分，但無法從土壤中移除水分。

> 💁 這類時間控制方式會因你正在建造的 IoT 裝置、所測量的屬性，以及所用的感應器和致動器而有很大分別。

![一株透過水泵連接水源的士多啤梨植物，水泵連接至繼電器。繼電器和植物中的土壤濕度感應器都連接至 Raspberry Pi](../../../../../translated_images/zh-HK/strawberry-with-pump.b410fc72ac6aabad.webp)

例如，我有一株裝有土壤濕度感應器的士多啤梨植物，並使用繼電器控制水泵。我觀察到，加水後，土壤濕度讀數大約需要 20 秒才會穩定。這表示我需要關閉繼電器，並等待 20 秒才檢查濕度。我寧願水分不足，也不想水分過多——我可以再次開啟水泵，但無法從植物中抽走水分。

![步驟 1：測量數值。步驟 2：加水。步驟 3：等待水分滲透土壤。步驟 4：再次測量](../../../../../translated_images/zh-HK/soil-moisture-delay.865f3fae206db01d.webp)

因此，最佳做法是進行類似以下的灌溉循環：

* 開啟水泵 5 秒
* 等待 20 秒
* 檢查土壤濕度
* 如果濕度仍高於所需水平，重複以上步驟

對水泵來說，5 秒可能太長，尤其是濕度只略高於所需水平時。要知道應採用甚麼時間設定，最好的方法是先試試，再根據感應器數據調整，並持續收集回饋。這甚至可以令時間設定更精細，例如土壤濕度每高於所需水平 100，就開啟水泵 1 秒，而不是固定開啟 5 秒。

✅ 做一些研究：還有其他時間方面的考慮因素嗎？只要土壤濕度過低，就可以在任何時間為植物澆水嗎？還是一天之中有些時間適合或不適合為植物澆水？

> 💁 控制戶外種植的自動灌溉系統時，也可以考慮天氣預報。如果預計會下雨，可以暫停澆水，直到雨停為止。屆時土壤可能已經足夠濕潤，無須澆水；這樣比在下雨前澆水浪費水源有效得多。

## 為植物控制伺服器加入時間控制

你可以修改伺服器程式碼，為灌溉循環加入時間控制，並等待土壤濕度改變。控制繼電器時間的伺服器邏輯如下：

1. 收到遙測訊息
1. 檢查土壤濕度
1. 如果濕度合適，便不作任何操作。如果讀數過高 (即土壤濕度過低) 便：
    1. 傳送指令以開啟繼電器
    1. 等待 5 秒
    1. 傳送指令以關閉繼電器
    1. 等待 20 秒，讓土壤濕度穩定

灌溉循環從收到遙測訊息到再次準備好處理土壤濕度讀數，整個過程約需 25 秒。我們每 10 秒就會傳送一次土壤濕度讀數，因此伺服器等待土壤濕度穩定時，可能會收到另一則訊息，從而再次啟動灌溉循環。

有兩種方法可以處理這個問題：

* 修改 IoT 裝置程式碼，讓它每分鐘才傳送一次遙測資料，這樣灌溉循環就會在傳送下一則訊息前完成
* 在灌溉循環期間取消訂閱遙測資料

第一種方法未必適合大型農場。農夫可能希望在澆水期間記錄土壤濕度，以便日後分析，例如了解農場不同區域的水流情況，從而更有針對性地澆水。第二種方法較好——程式碼只是在無法使用遙測資料時忽略它，但其他可能已訂閱該資料的服務仍然可以接收。

> 💁 IoT 數據並非只由一部裝置傳送至一項服務，而是多部裝置可以將數據傳送至訊息代理程式，而多項服務可以從訊息代理程式接收數據。例如，一項服務可以接收土壤濕度數據，並將其儲存在資料庫中，以便日後分析。另一項服務亦可以接收相同的遙測資料來控制灌溉系統。

### 任務——為植物控制伺服器加入時間控制

更新伺服器程式碼，讓繼電器運作 5 秒，然後等待 20 秒。

1. 開啟 `soil-moisture-sensor-server` 資料夾（如果尚未在 VS Code 中開啟）。請確保已啟用虛擬環境。

1. 開啟 `app.py` 檔案

1. 在 `app.py` 檔案中現有的匯入程式碼下方加入以下程式碼：

    ```python
    import threading
    ```

    這個陳述式會從 Python 程式庫匯入 `threading` ；threading 可讓 Python 在等待期間執行其他程式碼。

1. 在處理伺服器程式碼所接收遙測訊息的 `handle_telemetry` 函式之前，加入以下程式碼：

    ```python
    water_time = 5
    wait_time = 20
    ```

    這會定義繼電器運作的時間 (`water_time`)，以及之後等待多久才檢查土壤濕度 (`wait_time`).

1. 在這段程式碼下方加入以下內容：

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    這段程式碼會定義一個名為 `send_relay_command` 的函式，透過 MQTT 傳送指令以控制繼電器。遙測資料會建立為字典，再轉換成 JSON 字串。傳入 `state` 的值會決定繼電器應該開啟還是關閉。

1. 在 `send_relay_code` 函式之後，加入以下程式碼：

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    這會定義一個函式，根據所需的時間設定來控制繼電器。函式會先取消訂閱遙測資料，避免在灌溉期間處理土壤濕度訊息。接着，它會傳送指令以開啟繼電器。然後等待 `water_time` 之後，才傳送指令關閉繼電器。最後，等待土壤濕度穩定 `wait_time` 秒。然後重新訂閱遙測資料。

1. 將 `handle_telemetry` 函式改為以下內容：

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    這段程式碼會檢查土壤濕度。如果數值高於 450，便代表需要為土壤澆水，因此會呼叫 `control_relay` 函式。此函式會在另一個執行緒中於背景執行。

1. 確保 IoT 裝置正在運作，然後執行此程式碼。改變土壤濕度並觀察繼電器的反應——它應該會開啟 5 秒，然後至少保持關閉 20 秒；只有在土壤濕度不足時才會再次開啟。

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    在模擬灌溉系統中測試的好方法是使用乾燥的土壤，然後在繼電器開啟時手動倒水，並在繼電器關閉時停止倒水。

> 💁 你可以在 [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) 資料夾中找到這段程式碼。

> 💁 如果你想使用水泵建造真正的灌溉系統，可以使用 [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) 及 [USB 端子電源供應器](https://www.adafruit.com/product/3628)。請確保水泵的電源輸入或輸出是透過繼電器連接。

---

## 🚀 挑戰

你能想到其他 IoT 裝置或電氣裝置有類似問題嗎？也就是致動器的作用需要一段時間才會傳達至感應器。你家中或學校裡可能就有幾個例子。

* 它們會測量甚麼屬性？
* 使用致動器後，該屬性需要多久才會改變？
* 該屬性改變至超出所需數值可以嗎？
* 如有需要，如何讓它回復至所需數值？

## 課堂後測驗

[課堂後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## 複習及自學

* 進一步了解繼電器，包括它們在電話交換機中的歷史用途，請參閱 [維基百科的繼電器頁面](https://wikipedia.org/wiki/Relay).

## 作業

[建造更有效率的灌溉循環](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->