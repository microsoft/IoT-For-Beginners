# 自動植物澆水

![本課程的圖解筆記總覽](../../../../../translated_images/zh-TW/lesson-7.30b5f577d3cb8e03.webp)

> 圖解筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可檢視較大的版本。

本課程是以下系列的一部分： [IoT 初學者專案 2－數位農業系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![由 IoT 驅動的自動植物澆水](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## 簡介

在上一課中，你學會了如何監測土壤濕度。在本課中，你將學習如何建置自動澆水系統的核心元件，讓系統能根據土壤濕度做出反應。你也會了解時間因素：感測器可能需要一段時間才能對變化做出反應，而致動器也可能需要時間才能改變感測器正在測量的特性。

本課將涵蓋：

* [使用低功率 IoT 裝置控制高功率裝置](#control-high-power-devices-from-a-low-power-iot-device)
* [控制繼電器](#control-a-relay)
* [透過 MQTT 控制植物](#control-a-relay)
* [感測器與致動器的時間因素](#sensor-and-actuator-timing)
* [在植物控制伺服器中加入時間控制](#add-timing-to-your-plant-control-server)

## 使用低功率 IoT 裝置控制高功率裝置

IoT 裝置使用低電壓。這足以供感測器和 LED 等低功率致動器使用，但電壓太低，無法控制較大型的硬體，例如灌溉用水泵。即使是用於室內盆栽的小型水泵，耗電量也超出 IoT 開發套件所能負荷的範圍，會燒毀電路板。

> 🎓 電流以安培為單位測量 (A)，代表流經電路的電量。電壓提供推力，而電流則代表推動的電量。你可以在維基百科的 [電流頁面](https://wikipedia.org/wiki/Electric_current).

解決方法是讓水泵連接外部電源，並使用致動器啟動水泵，就像你開燈一樣。只需要極少的電力 (也就是你身體提供的能量) ，就能讓手指撥動開關，進而讓燈具接上市電，電壓為 110V/至 240V。

![電燈開關可開啟燈具電源](../../../../../translated_images/zh-TW/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [市電](https://wikipedia.org/wiki/Mains_electricity) 是指世界許多地區透過國家基礎設施輸送到家庭和企業的電力。

✅ IoT 裝置通常可提供 3.3V 或 5V，電流則低於 1 安培 (1A) 的電流。相較之下，市電通常為 230V (（北美為 120V，日本為 100V）)，並可為耗電量達 30A 的裝置供電。

有多種致動器可以做到這一點，包括可安裝在現有開關上的機械裝置，能模仿手指撥動開關的動作。最常見的是繼電器。

### 繼電器

繼電器是一種機電式開關，可將電訊號轉換為機械動作來啟動開關。繼電器的核心是電磁鐵。

> 🎓 [電磁鐵](https://wikipedia.org/wiki/Electromagnet) 是讓電流流經線圈所產生的磁鐵。通電時，線圈會被磁化；斷電時，線圈便會失去磁性。

![通電時，電磁鐵會產生磁場，啟動輸出電路的開關](../../../../../translated_images/zh-TW/relay-on.4db16a0fd6b66926.webp)

在繼電器中，控制電路會為電磁鐵供電。電磁鐵通電後會拉動槓桿，使開關移動，接通一對觸點並完成輸出電路。

![斷電時，電磁鐵不會產生磁場，輸出電路的開關便會關閉](../../../../../translated_images/zh-TW/relay-off.c34a178a2960fecd.webp)

控制電路關閉時，電磁鐵會斷電，釋放槓桿並打開觸點，從而關閉輸出電路。繼電器是數位致動器：高訊號會讓繼電器啟動，低訊號則會讓它關閉。

輸出電路可用來為其他硬體供電，例如灌溉系統。IoT 裝置可以啟動繼電器，接通為灌溉系統供電的輸出電路，為植物澆水。之後，IoT 裝置可以關閉繼電器，切斷灌溉系統的電源，停止供水。

![繼電器啟動後帶動水泵，將水送給植物](../../../../../images/strawberry-pump.gif)

上方影片中，繼電器已啟動。繼電器上的 LED 會亮起，表示繼電器已啟動 (有些繼電器板會以 LED 指示繼電器是否啟動)，並將電力送往水泵，使其啟動並將水抽送給植物。

> 💁 繼電器也可用來在兩個輸出電路之間切換，而不是只開啟或關閉其中一個。槓桿移動時，會帶動開關，從接通一個輸出電路切換為接通另一個輸出電路；這兩個電路通常共用電源或接地。

✅ 自行研究：繼電器有多種類型，差異包括控制電路通電時會使繼電器啟動或關閉，以及是否有多個輸出電路。了解這些不同類型。

槓桿移動時，通常會聽到它與電磁鐵接觸時發出的清晰喀噠聲。

> 💁 繼電器也可以接線成在接通時實際切斷自身電源，使繼電器關閉；接著又會重新為繼電器供電，使其再次啟動，如此反覆。這會讓繼電器以極快的速度喀噠作響，發出嗡嗡聲。早期電動門鈴使用的某些蜂鳴器就是以這種方式運作。

### 繼電器的電力

電磁鐵只需要少量電力就能啟動並拉動槓桿，因此可使用 IoT 開發套件的 3.3V 或 5V 輸出進行控制。輸出電路則可承載大得多的電力，視繼電器而定，甚至能處理市電電壓或工業用途所需的更高功率。如此一來，IoT 開發套件就能控制灌溉系統，從單株植物使用的小型水泵，到整座商業農場使用的大型工業系統都能適用。

![標示出控制電路、輸出電路和繼電器的 Grove 繼電器](../../../../../translated_images/zh-TW/grove-relay-labelled.293e068f5c3c2a19.webp)

上圖顯示的是 Grove 繼電器。控制電路連接至 IoT 裝置，並使用 3.3V 或 5V 控制繼電器的開啟或關閉。輸出電路有兩個端子，其中任一端都可以接電源或接地。輸出電路最高可承受 250V、10A，足以應付各種市電供電裝置。你也可以取得能承受更高功率的繼電器。

![透過繼電器接線的水泵](../../../../../translated_images/zh-TW/pump-wired-to-relay.66c5cfc0d8918990.webp)

上圖中，水泵透過繼電器供電。一條紅線將 USB 電源供應器的 +5V 端子連接至繼電器輸出電路的一個端子，另一條紅線則將輸出電路的另一個端子連接至水泵。一條黑線將水泵連接至 USB 電源供應器的接地端。繼電器啟動時，電路便會接通，將 5V 電力送往水泵，使水泵啟動。

## 控制繼電器

你可以透過 IoT 開發套件控制繼電器。

### 任務－控制繼電器

按照適用的指南，使用 IoT 裝置控制繼電器：

* [Arduino－Wio Terminal](wio-terminal-relay.md)
* [單板電腦－Raspberry Pi](pi-relay.md)
* [單板電腦－虛擬裝置](virtual-device-relay.md)

## 透過 MQTT 控制植物

目前，你的繼電器是由 IoT 裝置直接根據單次土壤濕度讀數控制。在商業灌溉系統中，控制邏輯會集中管理，讓系統能根據多個感測器的資料決定是否澆水，也能在同一個地方變更所有設定。你可以透過 MQTT 控制繼電器來模擬這種情況。

### 任務－透過 MQTT 控制繼電器

1. 加入相關的 MQTT 程式庫/pip 套件和程式碼至你的 `soil-moisture-sensor` 專案以連線至 MQTT。將用戶端 ID 命名為 `soilmoisturesensor_client` 並在前面加上你的 ID。

    > ⚠️ 如有需要，請參考 [專案 1、第 4 課中連線至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. 加入適用的裝置程式碼，使用土壤濕度設定傳送遙測資料。將遙測訊息中的屬性命名為 `soil_moisture`.

    > ⚠️ 如有需要，請參考 [專案 1、第 4 課中將遙測資料傳送至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. 建立一些本機伺服器程式碼，以訂閱遙測資料並傳送控制繼電器的命令，並將程式碼放在名為 `soil-moisture-sensor-server`的資料夾中。將命令訊息中的屬性命名為 `relay_on`，並將用戶端 ID 設為 `soilmoisturesensor_server` 並在前面加上你的 ID。請沿用你在專案 1、第 4 課撰寫的伺服器程式碼結構，因為稍後本課會繼續擴充這段程式碼。

    > ⚠️ 如有需要，請參考 [將遙測資料傳送至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) 以及 [透過 MQTT 傳送命令的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) （位於專案 1、第 4 課）。

1. 加入適用的裝置程式碼，使用收到的命令控制繼電器，並使用訊息中的 `relay_on` 屬性。當 `relay_on` 的 `soil_moisture` 大於 450 時傳送 true，否則傳送 false，與你先前為 IoT 裝置加入的邏輯相同。

    > ⚠️ 如有需要，請參考 [專案 1、第 4 課中回應來自 MQTT 命令的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 你可以在 [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) 資料夾中找到這段程式碼。

確認裝置和本機伺服器上的程式碼都在執行，並透過改變土壤濕度進行測試。你可以變更虛擬感測器傳送的數值，也可以加水或將感測器從土壤中取出，改變土壤濕度。

## 感測器與致動器的時間因素

回到第 3 課，你製作了一盞夜燈：光感測器偵測到光線不足時，LED 就會立即亮起。光感測器能即時偵測光線變化，而裝置也能迅速回應，唯一的限制是 `loop` 函式或 `while True:` 迴圈中的延遲時間。身為 IoT 開發人員，你不能總是仰賴如此快速的回饋迴路。

### 土壤濕度的時間因素

如果你在上一課使用實體感測器測量土壤濕度，就會注意到澆水後，土壤濕度讀數要過幾秒才會下降。這並不是因為感測器反應遲緩，而是水滲透土壤需要時間。

> 💁 如果你在感測器附近澆水，可能會看到讀數快速下降，接著又回升；這是因為感測器附近的水分正在散布到其他土壤中，使感測器附近的土壤濕度降低。

![土壤濕度讀數 658 在澆水時不會改變；澆水後，水分滲入土壤，讀數才降至 320](../../../../../translated_images/zh-TW/soil-moisture-travel.a0e31af222cf1438.webp)

上圖中的土壤濕度讀數為 658。植物已澆水，但讀數不會立即改變，因為水還沒流到感測器。甚至可能在水流到感測器、數值下降以反映新的濕度之前，澆水就已經結束。

如果你要根據土壤濕度讀數，透過繼電器控制灌溉系統，就必須將這段延遲納入考量，並在 IoT 裝置中加入更完善的時間控制。

✅ 花點時間想想你會如何做到這一點。

### 控制感測器與致動器的時間因素

想像你受託為農場建置灌溉系統。根據土壤類型的研究結果，適合所種植植物的理想土壤濕度，對應的類比電壓讀數介於 400 至 450 之間。

你可以用和夜燈相同的方式為裝置編寫程式：只要感測器讀數高於 450，就啟動繼電器，進而啟動水泵。問題是，水從水泵流出、穿過土壤到達感測器需要一段時間。感測器偵測到讀數達 450 時會停止供水，但抽出的水仍會繼續滲入土壤，使讀數持續下降。結果不但浪費水，也有損傷根部的風險。

✅ 請記住，水分過多和水分過少一樣都可能對植物有害，也會浪費珍貴的資源。

更好的做法是了解致動器啟動後，到感測器讀取的屬性發生變化之間會有延遲。這表示感測器不只需要等待一段時間再重新測量數值，致動器也需要先關閉一段時間，才能進行下一次感測器測量。

繼電器每次應該開啟多久？最好採取保守做法，只讓繼電器短暫開啟，接著等待水分滲透，再重新檢查土壤濕度。畢竟，你隨時可以再次開啟繼電器來補充水分，但無法把水從土壤中移除。

> 💁 這類計時控制方式，會因你正在建置的 IoT 裝置、測量的屬性，以及所使用的感測器和致動器而有很大差異。

![草莓植株透過幫浦連接水源，幫浦連接至繼電器。繼電器和植株中的土壤濕度感測器都連接至 Raspberry Pi](../../../../../translated_images/zh-TW/strawberry-with-pump.b410fc72ac6aabad.webp)

例如，我有一株裝設土壤濕度感測器、並由繼電器控制幫浦的草莓植株。我觀察到，澆水後大約需要 20 秒，土壤濕度讀數才會穩定。這表示我需要先關閉繼電器，等待 20 秒後再檢查濕度。我寧可水分不足，也不要水分過多——我可以再次啟動幫浦，但無法把水從植株中取出。

![步驟 1：測量。步驟 2：加水。步驟 3：等待水分滲入土壤。步驟 4：再次測量](../../../../../translated_images/zh-TW/soil-moisture-delay.865f3fae206db01d.webp)

因此，最理想的流程會是類似以下的澆水週期：

* 開啟幫浦 5 秒
* 等待 20 秒
* 檢查土壤濕度
* 如果濕度仍高於所需值，就重複上述步驟

對幫浦來說，5 秒可能太久，尤其是濕度只略高於所需值時。要知道該使用什麼時間設定，最好的方法就是實際測試，取得感測器資料後再調整，並持續進行回饋調整。這甚至可以讓時間設定更精細，例如土壤濕度每高於所需值 100，就開啟幫浦 1 秒，而不是固定開啟 5 秒。

✅ 做些研究：還有其他需要考量的時間因素嗎？只要土壤濕度過低，任何時間都可以為植物澆水嗎？還是一天當中有些時間適合或不適合澆水？

> 💁 控制戶外種植的自動澆水系統時，也可以將天氣預報納入考量。如果預計會下雨，就可以暫停澆水，直到雨停為止。屆時土壤可能已經足夠濕潤，不需要再澆水；這比在下雨前澆水、浪費水資源有效率得多。

## 在植物控制伺服器中加入計時功能

可以修改伺服器程式碼，加入澆水週期的計時控制，並等待土壤濕度變化。控制繼電器計時的伺服器邏輯如下：

1. 收到遙測訊息
1. 檢查土壤濕度
1. 如果狀況正常，就不做任何事。如果讀數太高 (也就是土壤濕度太低) 則：
    1. 傳送開啟繼電器的命令
    1. 等待 5 秒
    1. 傳送關閉繼電器的命令
    1. 等待 20 秒，讓土壤濕度穩定

從收到遙測訊息到準備好再次處理土壤濕度資料，整個澆水週期約需 25 秒。我們每 10 秒傳送一次土壤濕度資料，因此伺服器等待土壤濕度穩定時仍會收到訊息，這可能會啟動另一個澆水週期。

有兩種方式可以解決這個問題：

* 修改 IoT 裝置程式碼，讓它每分鐘才傳送一次遙測資料。如此一來，下一則訊息傳送前就能完成澆水週期
* 在澆水週期進行期間取消訂閱遙測資料

對大型農場來說，第一種方式並非總是理想的解決方案。農夫可能想要記錄澆水期間的土壤濕度，以便日後分析；例如，了解農場不同區域的水流情況，進而更精準地安排澆水。第二種方式比較好——程式碼只是在無法使用遙測資料時忽略它，但其他可能訂閱這些資料的服務仍然可以取得遙測資料。

> 💁 IoT 資料並非只由一個裝置傳送給一個服務，而是許多裝置可以將資料傳送至訊息代理程式，也有許多服務可以接收來自訊息代理程式的資料。例如，一個服務可以接收土壤濕度資料並儲存在資料庫中，以供日後分析。另一個服務也可以接收相同的遙測資料來控制灌溉系統。

### 任務 - 在植物控制伺服器中加入計時功能

更新伺服器程式碼，讓繼電器運作 5 秒，然後等待 20 秒。

1. 開啟 `soil-moisture-sensor-server` 資料夾（如果尚未在 VS Code 中開啟）。確認虛擬環境已啟用。

1. 開啟 `app.py` 檔案

1. 將下列程式碼加入 `app.py` 檔案中，放在現有的匯入陳述式下方：

    ```python
    import threading
    ```

    這個陳述式會從 Python 程式庫匯入 `threading` ；threading 可讓 Python 在等待時執行其他程式碼。

1. 在伺服器程式碼中處理收到遙測訊息的 `handle_telemetry` 函式之前，加入下列程式碼：

    ```python
    water_time = 5
    wait_time = 20
    ```

    這會定義繼電器的運作時間 (`water_time`)，以及之後等待多久才檢查土壤濕度 (`wait_time`).

1. 在這段程式碼下方，加入下列內容：

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    這段程式碼會定義一個名為 `send_relay_command` 的函式，透過 MQTT 傳送命令來控制繼電器。遙測資料會建立為字典，然後轉換成 JSON 字串。傳入 `state` 的值會決定繼電器應該開啟還是關閉。

1. 在 `send_relay_code` 函式之後，加入下列程式碼：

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

    這段程式碼會定義一個函式，根據所需的時間設定控制繼電器。函式一開始會取消訂閱遙測資料，避免澆水期間處理土壤濕度訊息。接著傳送開啟繼電器的命令。然後等待 `water_time` ，再傳送關閉繼電器的命令。最後等待 `wait_time` 秒，讓土壤濕度穩定。接著重新訂閱遙測資料。

1. 將 `handle_telemetry` 函式修改如下：

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    這段程式碼會檢查土壤濕度。如果數值大於 450，表示土壤需要澆水，因此會呼叫 `control_relay` 函式。這個函式會在個別執行緒中於背景執行。

1. 確認 IoT 裝置正在執行，然後執行這段程式碼。改變土壤濕度並觀察繼電器的反應——它應該會開啟 5 秒，接著至少保持關閉 20 秒；只有在土壤濕度不足時才會再次開啟。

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

> 💁 如果你想使用幫浦建置真正的灌溉系統，可以使用 [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) 搭配 [USB 端子電源供應器](https://www.adafruit.com/product/3628)。請確認幫浦的電源是透過繼電器連接。

---

## 🚀 挑戰

你能想到其他具有類似問題的 IoT 或其他電氣裝置嗎？也就是致動器作用後，結果需要一段時間才會傳達至感測器。你家中或學校裡可能就有幾個這類裝置。

* 它們會測量哪些屬性？
* 使用致動器後，屬性需要多久才會改變？
* 屬性變化超過所需值可以嗎？
* 如果需要，該如何讓它恢復至所需值？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## 複習與自學

* 請在以下頁面閱讀更多關於繼電器的資訊，包括繼電器在電話交換機中的歷史用途： [Wikipedia 上的 relay 頁面](https://wikipedia.org/wiki/Relay).

## 作業

[建置效率更高的澆水週期](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->