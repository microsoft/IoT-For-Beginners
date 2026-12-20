# 自動植物澆水

![本課程的速寫筆記概覽](../../../../../translated_images/zh-MO/lesson-7.30b5f577d3cb8e03.webp)

> 速寫筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片以查看較大版本。

本課程是以下課程系列的一部分 [IoT for Beginners Project 2 - Digital Agriculture 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![由 IoT 驅動的自動植物澆水](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## 簡介

在上一課中，你學會了如何監察土壤濕度。在本課中，你將學習如何建構自動澆水系統的核心元件，讓系統根據土壤濕度作出反應。你亦會學習時間控制——感測器可能需要一段時間才會對變化作出反應，而致動器亦可能需要一段時間才會改變感測器所測量的屬性。

本課將涵蓋：

* [使用低功耗 IoT 裝置控制高功率設備](#control-high-power-devices-from-a-low-power-iot-device)
* [控制繼電器](#control-a-relay)
* [透過 MQTT 控制植物](#control-a-relay)
* [感測器與致動器的時間控制](#sensor-and-actuator-timing)
* [在植物控制伺服器中加入時間控制](#add-timing-to-your-plant-control-server)

## 使用低功耗 IoT 裝置控制高功率設備

IoT 裝置使用低電壓。這對感測器和 LED 等低功率致動器已經足夠，但電壓太低，無法控制較大型的硬件，例如灌溉用水泵。即使是用於室內盆栽的小型水泵，所需電流也超出 IoT 開發套件所能提供的範圍，會令電路板燒毀。

> 🎓 以安培 (A)為單位的電流，是流經電路的電量。電壓提供推動力，而電流則表示推動的電量。你可以在 [維基百科的電流頁面](https://wikipedia.org/wiki/Electric_current).

解決方法是讓水泵連接至外部電源，並使用致動器啟動水泵，方式就像開燈一樣。用手指撥動開關只需耗用少量電力 (也就是你身體中的能量) ，便可讓手指撥動開關，將燈連接至以 110V 運作的市電/240V。

![電燈開關可開啟電燈電源](../../../../../translated_images/zh-MO/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [市電](https://wikipedia.org/wiki/Mains_electricity) 在世界上許多地方，指透過國家基礎設施輸送至住宅和商業場所的電力。

✅ IoT 裝置通常可提供 3.3V 或 5V，電流低於 1 安培 (1A) 的電流。相比之下，市電的電壓通常為 230V (北美為 120V，日本為 100V)，並可為耗電量達 30A 的裝置供電。

有多種致動器可以做到這一點，包括可連接至現有開關、模擬手指撥動開關的機械裝置。當中最常見的是繼電器。

### 繼電器

繼電器是一種機電開關，可將電訊號轉換為機械運動，從而啟動開關。繼電器的核心是電磁鐵。

> 🎓 [電磁鐵](https://wikipedia.org/wiki/Electromagnet) 是讓電流通過線圈而產生的磁鐵。通電時，線圈會被磁化；斷電時，線圈便會失去磁性。

![通電時，電磁鐵會產生磁場，啟動輸出電路的開關](../../../../../translated_images/zh-MO/relay-on.4db16a0fd6b66926.webp)

在繼電器中，控制電路會為電磁鐵供電。電磁鐵通電時會拉動槓桿，令開關移動、接通一對接點，從而完成輸出電路。

![斷電時，電磁鐵不會產生磁場，輸出電路的開關便會關閉](../../../../../translated_images/zh-MO/relay-off.c34a178a2960fecd.webp)

控制電路斷電時，電磁鐵會關閉，槓桿隨之鬆開，接點亦會斷開，從而關閉輸出電路。繼電器是數碼致動器——高電位訊號會令繼電器啟動，低電位訊號則會令其關閉。

輸出電路可用來為其他硬件供電，例如灌溉系統。IoT 裝置可啟動繼電器，接通為灌溉系統供電的輸出電路，為植物澆水。之後，IoT 裝置可關閉繼電器，切斷灌溉系統的電源，停止供水。

![繼電器啟動後，水泵隨之啟動，將水送往植物](../../../../../images/strawberry-pump.gif)

在上方影片中，繼電器已啟動。繼電器上的 LED 會亮起，表示繼電器已啟動 (部分繼電器電路板會使用 LED 顯示繼電器的開關狀態)，而電力會輸送至水泵，令水泵啟動並將水泵入植物。

> 💁 繼電器亦可用來在兩個輸出電路之間切換，而非只控制單一電路的開關。槓桿移動時，會將開關從接通一個輸出電路切換至接通另一個輸出電路，兩個電路通常共用電源或接地連接。

✅ 做些資料搜集：繼電器有多種類型，例如通電時控制電路會令繼電器啟動或關閉，亦有多個輸出電路的類型。了解一下這些不同類型。

槓桿移動時，通常會接觸到電磁鐵，並發出清晰的「咔嗒」聲。

> 💁 繼電器可以採用一種接線方式，讓接通連線後反而會切斷繼電器的電源，令繼電器關閉；隨後又會向繼電器供電，令其重新啟動，如此反覆。這會令繼電器以極快速度發出「咔嗒」聲，形成嗡嗡聲。部分早期電動門鈴使用的蜂鳴器就是以這種方式運作。

### 繼電器的電源

電磁鐵啟動並拉動槓桿所需的電力不多，可使用 IoT 開發套件的 3.3V 或 5V 輸出進行控制。輸出電路可承載大得多的功率，視乎繼電器而定，甚至可承載市電電壓或工業用途所需的更高功率。這樣一來，IoT 開發套件便可控制灌溉系統，範圍由單株植物使用的小型水泵，以至整個商業農場使用的大型工業系統。

![標示出控制電路、輸出電路和繼電器的 Grove 繼電器](../../../../../translated_images/zh-MO/grove-relay-labelled.293e068f5c3c2a19.webp)

上圖展示的是 Grove 繼電器。控制電路連接至 IoT 裝置，並以 3.3V 或 5V 控制繼電器的開關。輸出電路有兩個接線端，任一端都可接電源或接地。輸出電路可承受最高 250V、10A，足以應付多種市電供電裝置。你亦可取得可承受更高功率的繼電器。

![透過繼電器接線的水泵](../../../../../translated_images/zh-MO/pump-wired-to-relay.66c5cfc0d8918990.webp)

上圖中，水泵透過繼電器獲得供電。一條紅線將 USB 電源供應器的 +5V 接線端連接至繼電器輸出電路的一個接線端，另一條紅線則將輸出電路的另一個接線端連接至水泵。一條黑線將水泵連接至 USB 電源供應器的接地端。繼電器啟動時，電路便會接通，向水泵輸送 5V 電力，令水泵啟動。

## 控制繼電器

你可以透過 IoT 開發套件控制繼電器。

### 任務——控制繼電器

按照相關指南，使用 IoT 裝置控制繼電器：

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [單板電腦 - Raspberry Pi](pi-relay.md)
* [單板電腦 - 虛擬裝置](virtual-device-relay.md)

## 透過 MQTT 控制植物

目前，你的繼電器是由 IoT 裝置直接根據單次土壤濕度讀數控制。在商業灌溉系統中，控制邏輯會集中管理，讓系統能根據多個感測器的資料決定何時澆水，亦可在同一位置更改所有設定。你可以透過 MQTT 控制繼電器，模擬這種情況。

### 任務——透過 MQTT 控制繼電器

1. 加入相關的 MQTT 程式庫/pip 套件和程式碼至你的 `soil-moisture-sensor` 專案，以連接至 MQTT。將用戶端 ID 命名為 `soilmoisturesensor_client` 並在前面加上你的 ID。

    > ⚠️ 如有需要，可參閱 [Project 1、Lesson 4 中有關連接至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. 加入相關裝置程式碼，使用土壤濕度設定傳送遙測資料。遙測訊息中的屬性命名為 `soil_moisture`.

    > ⚠️ 如有需要，可參閱 [Project 1、Lesson 4 中有關向 MQTT 傳送遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. 建立一些本機伺服器程式碼，以訂閱遙測資料並傳送控制繼電器的命令，並將它放在名為 `soil-moisture-sensor-server`的資料夾中。將命令訊息中的屬性命名為 `relay_on`，並將用戶端 ID 設為 `soilmoisturesensor_server` 並在前面加上你的 ID。請沿用你在 Project 1、Lesson 4 中編寫的伺服器程式碼結構，因為本課稍後會在此程式碼上繼續新增內容。

    > ⚠️ 如有需要，可參閱 [有關向 MQTT 傳送遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) 以及 [透過 MQTT 傳送命令](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) 的指示，詳見 Project 1、Lesson 4。

1. 加入相關裝置程式碼，使用收到的命令控制繼電器，並使用訊息中的 `relay_on` 屬性。當 `relay_on` 高於 450 時傳送 true，否則傳送 false，與你先前為 IoT 裝置加入的邏輯相同。 `soil_moisture` （此處的條件）

    > ⚠️ 如有需要，可參閱 [Project 1、Lesson 4 中有關回應 MQTT 命令的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 你可以在以下資料夾找到這段程式碼： [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) 。

確保程式碼正在你的裝置和本機伺服器上執行，然後測試程式：你可以更改虛擬感測器傳送的數值，或加水、將感測器從土壤中取出，以改變土壤濕度。

## 感測器與致動器的時間控制

在 Lesson 3 中，你製作了夜燈——當光線感測器偵測到光線不足時，LED 便會立即亮起。光線感測器會即時偵測光線變化，而裝置亦能迅速作出反應，唯一的限制是 `loop` 函數或 `while True:` 迴圈中的延遲時間。作為 IoT 開發者，你不能總是依賴如此快速的反饋迴路。

### 土壤濕度的時間控制

如果你在上一課使用實體感測器測量土壤濕度，就會留意到為植物澆水後，土壤濕度讀數要過幾秒才會下降。這並非感測器反應慢，而是因為水需要時間滲透土壤。

> 💁 如果你在感測器太近的位置澆水，可能會看到讀數迅速下降，然後又回升——這是因為感測器附近的水分正向其餘土壤擴散，令感測器周圍的土壤濕度下降。

![土壤濕度讀數為 658，澆水期間讀數不變；水分滲透土壤後，讀數才降至 320](../../../../../translated_images/zh-MO/soil-moisture-travel.a0e31af222cf1438.webp)

上圖顯示土壤濕度讀數為 658。為植物澆水後，讀數不會立即改變，因為水分尚未到達感測器。澆水甚至可能已經結束，水分才到達感測器，令數值下降以反映新的濕度。

如果你要編寫程式碼，根據土壤濕度透過繼電器控制灌溉系統，就需要考慮這段延遲時間，並在 IoT 裝置中加入更完善的時間控制。

✅ 花點時間想想可以如何做到。

### 控制感測器與致動器的時間

假設你受託為一個農場建造灌溉系統。根據土壤類型，研究發現種植作物的理想土壤濕度，對應的模擬電壓讀數為 400-450。

你可以像製作夜燈一樣為裝置編程——只要感測器讀數高於 450，就啟動繼電器以開啟水泵。問題是，水從水泵流出，經過土壤到達感測器需要時間。感測器偵測到讀數達 450 時會停止供水，但已泵出的水仍會繼續滲入土壤，令讀數持續下降。結果會浪費水，並有損害植物根部的風險。

✅ 請記住——水分過多和水分不足一樣，都會對植物造成不良影響，亦會浪費珍貴資源。

較好的做法是明白致動器啟動後，感應器讀取的屬性需要一段時間才會改變。這表示感應器不但應等待一段時間才再次測量數值，致動器也需要在進行下一次感應器測量前關閉一段時間。

每次應讓繼電器開啟多久？最好寧可謹慎一些，只讓繼電器短暫開啟，然後等待水分滲透，再重新檢查濕度。畢竟，你隨時可以再次開啟它來加水，但無法從土壤中抽走水分。

> 💁 這類時間控制方式會因你正在構建的 IoT 裝置、你測量的屬性，以及所使用的感應器和致動器而有很大差異。

![一株草莓透過水泵連接水源，水泵連接到繼電器。繼電器和植物上的土壤濕度感應器均連接到 Raspberry Pi](../../../../../translated_images/zh-MO/strawberry-with-pump.b410fc72ac6aabad.webp)

例如，我有一株草莓，配備土壤濕度感應器和由繼電器控制的水泵。我觀察到，加水後，土壤濕度讀數需要約 20 秒才會穩定。這表示我需要關閉繼電器並等待 20 秒，才檢查濕度。我寧可水分不足，也不要水分過多——我隨時可以再次啟動水泵，但無法從植物中抽走水分。

![步驟 1，進行測量。步驟 2，加水。步驟 3，等待水分滲透土壤。步驟 4，再次進行測量](../../../../../translated_images/zh-MO/soil-moisture-delay.865f3fae206db01d.webp)

這表示最理想的流程應該是一個類似以下的澆水週期：

* 開啟水泵 5 秒
* 等待 20 秒
* 檢查土壤濕度
* 如果濕度仍高於所需水平，重複以上步驟

對水泵而言，5 秒可能太長，尤其是濕度只稍微高於所需水平時。要知道應採用甚麼時間設定，最好先嘗試，再根據感應器數據調整，並持續形成回饋循環。這甚至可以採用更精細的時間設定，例如土壤濕度每高於所需水平 100，就啟動水泵 1 秒，而不是固定啟動 5 秒。

✅ 做些研究：還有其他時間方面的考量嗎？土壤濕度過低時，任何時間都可以為植物澆水嗎？還是一天中有些時間適合或不適合為植物澆水？

> 💁 控制戶外種植的自動澆水系統時，也可以考慮天氣預報。如果預計會下雨，可以暫停澆水，直至雨停。屆時土壤可能已經夠濕，無需澆水；這比在下雨前澆水浪費水資源有效得多。

## 為植物控制伺服器加入時間控制

可以修改伺服器程式碼，加入澆水週期的時間控制，並等待土壤濕度改變。控制繼電器時間的伺服器邏輯如下：

1. 收到遙測訊息
1. 檢查土壤濕度
1. 如果濕度合適，則不作任何操作。如果讀數過高 (即土壤濕度過低) 則：
    1. 傳送命令以開啟繼電器
    1. 等待 5 秒
    1. 傳送命令以關閉繼電器
    1. 等待 20 秒，讓土壤濕度穩定

從收到遙測訊息到準備好再次處理土壤濕度數值，整個澆水週期約需 25 秒。我們每 10 秒傳送一次土壤濕度數值，因此伺服器等待土壤濕度穩定時，可能會收到另一則訊息，進而啟動另一個澆水週期。

有兩種方法可以處理這個問題：

* 修改 IoT 裝置程式碼，讓它每分鐘才傳送一次遙測資料，這樣便可在傳送下一則訊息前完成澆水週期
* 在澆水週期期間取消訂閱遙測資料

對大型農場而言，第一個方法未必是好選擇。例如，農民可能希望在澆水期間記錄土壤濕度，以便日後分析，了解農場不同區域的水流情況，從而更有針對性地澆水。第二個方法更好——程式碼只是在無法使用遙測資料時忽略它，但其他可能訂閱該資料的服務仍可取得遙測資料。

> 💁 IoT 資料並非只由一部裝置傳送至一項服務；相反，許多裝置都可以向訊息代理程式傳送資料，而許多服務都可以監聽訊息代理程式上的資料。例如，一項服務可以監聽土壤濕度資料，並將其儲存在資料庫中以供日後分析。另一項服務也可以監聽相同的遙測資料，以控制灌溉系統。

### 任務 - 為植物控制伺服器加入時間控制

更新伺服器程式碼，讓繼電器運行 5 秒，然後等待 20 秒。

1. 在 VS Code 中開啟 `soil-moisture-sensor-server` 資料夾（如尚未開啟）。確保虛擬環境已啟用。

1. 開啟 `app.py` 檔案

1. 將以下程式碼加到 `app.py` 檔案中，放在現有匯入指令之後：

    ```python
    import threading
    ```

    這個陳述式會從 Python 程式庫匯入 `threading` ；threading 讓 Python 在等待期間仍可執行其他程式碼。

1. 在處理伺服器程式碼收到的遙測訊息的 `handle_telemetry` 函式之前，加入以下程式碼：

    ```python
    water_time = 5
    wait_time = 20
    ```

    這會定義繼電器運行的時間長度 (`water_time`)，以及之後等待多久才檢查土壤濕度 (`wait_time`).

1. 在這段程式碼下方加入以下內容：

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    這段程式碼會定義一個名為 `send_relay_command` 的函式，透過 MQTT 傳送命令以控制繼電器。遙測資料會以字典形式建立，然後轉換成 JSON 字串。傳入 `state` 的值會決定繼電器應開啟還是關閉。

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

    這會定義一個根據所需時間控制繼電器的函式。它首先會取消訂閱遙測資料，避免在澆水期間處理土壤濕度訊息。接着，它會傳送命令以開啟繼電器。然後等待 `water_time` 後，再傳送命令以關閉繼電器。最後，它會等待土壤濕度穩定 `wait_time` 秒，然後重新訂閱遙測資料。

1. 將 `handle_telemetry` 函式修改如下：

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    這段程式碼會檢查土壤濕度。如果數值大於 450，表示土壤需要澆水，因此會呼叫 `control_relay` 函式。此函式會在獨立執行緒中於背景執行。

1. 確保 IoT 裝置正在運行，然後執行這段程式碼。改變土壤濕度，並觀察繼電器的反應——它應會開啟 5 秒，然後至少保持關閉 20 秒；只有在土壤濕度不足時才會再次開啟。

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    在模擬灌溉系統中測試這項功能的一個好方法是使用乾燥的土壤，然後在繼電器開啟時手動倒水，並在繼電器關閉時停止倒水。

> 💁 你可以在 [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) 資料夾中找到這段程式碼。

> 💁 如果你想使用水泵構建真正的灌溉系統，可以使用 [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) 以及 [USB 端子電源供應器](https://www.adafruit.com/product/3628)。確保水泵的電源輸入或輸出是經由繼電器連接。

---

## 🚀 挑戰

你能想到其他 IoT 或電氣裝置，也有類似問題，需要等一段時間，致動器的影響才會反映在感應器上嗎？你的家中或學校應該有幾個這類裝置。

* 它們測量甚麼屬性？
* 使用致動器後，該屬性需要多久才會改變？
* 該屬性可以改變至超出所需數值嗎？
* 如有需要，如何讓它回復至所需數值？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## 複習及自學

* 在電話交換機上的歷史用途等方面，進一步了解繼電器，請參閱 [維基百科的繼電器頁面](https://wikipedia.org/wiki/Relay).

## 作業

[構建更有效率的澆水週期](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->