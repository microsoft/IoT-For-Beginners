# 使用 IoT 預測植物生長

![本課程的速寫筆記概覽](../../../../../translated_images/zh-TW/lesson-5.42b234299279d263.webp)

> 速寫筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## 簡介

植物需要某些條件才能生長——水、二氧化碳、養分、光照和熱。在本課程中，你將學習如何透過測量氣溫，計算植物的生長和成熟速度。

本課程將涵蓋：

* [數位農業](#digital-agriculture)
* [為什麼溫度對耕作很重要？](#why-is-temperature-important-when-farming)
* [測量環境溫度](#measure-ambient-temperature)
* [生長積溫 (GDD)](#growing-degree-days)
* [使用溫度感測器資料計算 GDD](#calculate-gdd-using-temperature-sensor-data)

## 數位農業

數位農業正在改變我們的耕作方式，透過各種工具收集、儲存和分析農業資料。我們目前正處於世界經濟論壇所稱的「第四次工業革命」時期，而數位農業的興起則被稱為「第四次農業革命」，也就是「農業 4.0」。

> 🎓 數位農業一詞也涵蓋整個「農業價值鏈」，也就是從農場到餐桌的完整流程。這包括在農產品運送和加工期間追蹤其品質、倉儲和電子商務系統，甚至還包括拖拉機租賃 App!

這些改變讓農民能提高產量、減少肥料和農藥的使用，並更有效率地用水。雖然這些技術主要用於較富裕的國家，但感測器和其他裝置的價格正逐漸下降，因此在開發中國家也越來越容易取得。

數位農業促成的一些技術包括：

* 溫度測量——測量溫度讓農民得以預測植物的生長和成熟情況。
* 自動灌溉——測量土壤濕度，並在土壤過於乾燥時啟動灌溉系統，而不是按照固定時程澆水。定時澆水可能會導致作物在炎熱乾燥時期水分不足，或在下雨時水分過多。只在土壤需要時澆水，農民便能更有效地利用水資源。
* 害蟲防治——農民可以使用自動化機器人或無人機上的攝影機檢查害蟲，然後只在需要的地方施用農藥，減少農藥用量，並降低農藥流入當地水源的情況。

✅ 做一些研究。還有哪些技術可以提高農作物產量？

> 🎓 「精準農業」一詞用來描述以每塊田地，甚至田地中的特定區域為單位，觀察、測量並因應作物狀況。這包括測量水分、養分和害蟲狀況，並精準地採取相應措施，例如只為田地中的一小部分澆水。

## 為什麼溫度對耕作很重要？

學習植物時，大多數學生都會學到水、光、二氧化碳 (CO<sub>2</sub>) 和養分的重要性。植物也需要溫暖才能生長——這就是為什麼氣溫升高時植物會在春天開花，為什麼短暫的暖和天氣就能讓雪花蓮或水仙花提早萌芽，以及為什麼溫室和暖房非常適合促進植物生長。

> 🎓 暖房和溫室的作用相似，但有一個重要差異。暖房以人工方式加熱，讓農民能更精準地控制溫度；溫室則依靠陽光取暖，通常只能透過窗戶或其他開口排出熱氣。

植物有基礎溫度（最低溫度）、最適溫度和最高溫度，這些都以每日平均溫度為準。

* 基礎溫度——植物生長所需的最低每日平均溫度。
* 最適溫度——能讓植物生長最多的最佳每日平均溫度。
* 最高溫度——植物能承受的最高溫度。超過這個溫度時，植物會停止生長，以節省水分並維持存活。

> 💁 這些都是平均溫度，也就是將每日和夜間的溫度取平均值。植物在白天和夜間也需要不同的溫度，才能更有效率地進行光合作用，並在夜間節省能量。

每種植物的基礎溫度、最適溫度和最高溫度都不同。這就是為什麼有些植物在炎熱的國家生長茂盛，而有些則適合較寒冷的國家。

✅ 做一些研究。找找看你家花園、學校或附近公園裡的植物是否有基礎溫度資料。

![顯示生長速率隨溫度上升而增加，溫度過高時則下降的圖表](../../../../../translated_images/zh-TW/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

上圖顯示溫度與生長速率的範例關係圖。低於基礎溫度時，植物不會生長。生長速率會隨溫度上升，直到最適溫度，之後在達到峰值後逐漸下降。達到最高溫度時，生長便會停止。

這張圖的形狀會因植物種類而異。有些植物的生長速率在超過最適溫度後會急遽下降；有些植物的生長速率則會從基礎溫度到最適溫度緩慢增加。

> 💁 農民若想讓植物生長得最好，就需要知道這三種溫度，並了解所種植植物的圖表形狀。

如果農民能控制溫度，例如在商業暖房中，就能為植物設定最佳環境。舉例來說，種植番茄的商業暖房會將白天溫度設定在約 25°C，夜間約 20°C，以達到最快的生長速度。

> 🍅 將這些溫度與人工照明、肥料和受控的 CO<sub>2</sub> 濃度結合，商業種植者就能全年種植和收成。

## 測量環境溫度

溫度感測器可以搭配 IoT 裝置，用來測量環境溫度。

### 任務－測量溫度

依照適用的指南，使用你的 IoT 裝置監測溫度：

* [Arduino－Wio Terminal](wio-terminal-temp.md)
* [單板電腦－Raspberry Pi](pi-temp.md)
* [單板電腦－虛擬裝置](virtual-device-temp.md)

## 生長積溫

生長積溫 (也稱為生長度日) 是一種根據溫度測量植物生長情況的方法。假設植物有充足的水分、養分和 CO<sub>2</sub>，溫度便會決定生長速率。

生長積溫（GDD）是以攝氏度計算，取每日平均溫度超過植物基礎溫度的部分，逐日累計。每種植物都需要一定的 GDD 才能生長、開花或結成果實並成熟。每天累積的 GDD 越多，植物生長得越快。

> 🇺🇸 對美國人來說，生長積溫也可以用華氏度計算。5 個攝氏 GDD<sup>C</sup> (生長積溫) 相當於 9 個華氏 GDD<sup>F</sup> (生長積溫).

GDD 的完整公式有點複雜，但常用一個簡化公式來估算：

![GDD =（T max + T min）除以 2，再減去 T base](../../../../../translated_images/zh-TW/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** ——生長積溫的數值
* **T<sub>max</sub>** ——每日最高溫度，單位為攝氏度
* **T<sub>min</sub>** ——每日最低溫度，單位為攝氏度
* **T<sub>base</sub>** ——植物的基礎溫度，單位為攝氏度

> 💁 有些公式會處理 T<sub>max</sub> 高於 30°C 或 T<sub>min</sub> 低於 T<sub>base</sub>的情況，但目前先不討論這些變化。

### 範例－玉米/玉米 🌽

依品種而異，玉米 (又稱玉蜀黍) 成熟需要 800 到 2,700 GDD，基礎溫度為 10°C。

基礎溫度以上的第一天，測得以下溫度：

| 測量項目 | 溫度 °C |
| :---------- | :-----: |
| 最高溫度     | 16      |
| 最低溫度     | 12      |

將這些數值代入計算：

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

計算如下：

![GDD =（16 + 12）除以 2，再減去 10，結果為 4](../../../../../translated_images/zh-TW/gdd-calculation-corn.64a58b7a7afcd0df.webp)

玉米當天累積了 4 GDD。假設某玉米品種需要 800 GDD 才能成熟，還需要 796 GDD 才能成熟。

✅ 做一些研究。找找看你家花園、學校或附近公園裡的植物成熟或結成果實所需的 GDD 數值。

## 使用溫度感測器資料計算 GDD

植物不會在固定日期生長——例如，你無法播下一顆種子，就確定植物會在整整 100 天後結果。農民只能大致估計植物需要多久才能生長，接著每天檢查作物何時成熟。

這會大幅增加大型農場的人力負擔，也有可能讓農民錯過意外提早成熟的作物。透過測量溫度，農民可以計算植物累積的 GDD，因此只需在預計成熟時間接近時檢查作物。

農民可以使用 IoT 裝置收集溫度資料，並在植物接近成熟時自動收到通知。常見的架構是讓 IoT 裝置測量溫度，再使用 MQTT 等方式透過網際網路發布這些遙測資料。伺服器端程式碼接著接收這些資料並儲存，例如存入資料庫。如此一來，之後就能分析資料，例如透過每日夜間執行的工作計算當天的 GDD、累計各種作物目前為止的 GDD，並在植物接近成熟時發出通知。

![遙測資料會傳送至伺服器，然後儲存到資料庫](../../../../../translated_images/zh-TW/save-telemetry-database.ddc9c6bea0c5ba39.webp)

伺服器端程式碼也可以在資料中加入額外資訊。例如，IoT 裝置可以發布識別碼來指出裝置是哪一台，而伺服器端程式碼可以利用這個識別碼查詢裝置的位置，以及它正在監測哪些作物。程式碼也可以加入目前時間等基本資料，因為有些 IoT 裝置沒有精確計時所需的硬體，或需要額外的程式碼才能透過網際網路讀取目前時間。

✅ 你認為為什麼不同田地的溫度可能不同？

### 任務－發布溫度資訊

依照適用的指南，使用你的 IoT 裝置透過 MQTT 發布溫度資料，以便日後分析：

* [Arduino－Wio Terminal](wio-terminal-temp-publish.md)
* [單板電腦－Raspberry Pi/虛擬 IoT 裝置](single-board-computer-temp-publish.md)

### 任務－擷取並儲存溫度資訊

IoT 裝置開始發布遙測資料後，就可以編寫伺服器端程式碼來訂閱並儲存這些資料。伺服器端程式碼不會將資料存入資料庫，而是將資料儲存至逗號分隔值 (CSV) 檔案。CSV 檔案會以文字列的方式儲存資料，每個值以逗號分隔，每筆記錄則另起一行。這是一種方便、人類可讀且支援廣泛的檔案儲存格式。

CSV 檔案會有兩個欄位—— <em>日期</em> 和 <em>溫度</em>. 「 <em>日期</em> 」欄位會設為伺服器收到訊息時的目前日期和時間；「 <em>溫度</em> 」則取自遙測訊息。

1. 重複第 4 課的步驟，建立用來訂閱遙測資料的伺服器端程式碼。你不需要加入發布命令的程式碼。

    步驟如下：

    * 設定並啟用 Python 虛擬環境

    * 安裝 paho-mqtt pip 套件

    * 撰寫程式碼，接收發布在遙測主題上的 MQTT 訊息

      > ⚠️ 如有需要，可以參考 [第 4 課中建立 Python 應用程式以接收遙測資料的說明](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    為此專案命名資料夾 `temperature-sensor-server`.

1. 請確認 `client_name` 符合此專案：

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. 在檔案頂端、現有匯入程式碼下方加入以下匯入項目：

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    這些項目會匯入一個讀取檔案的程式庫、一個處理 CSV 檔案的程式庫，以及一個處理日期和時間的程式庫。

1. 在 `handle_telemetry` 函式之前加入以下程式碼：

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    這段程式碼會宣告要寫入的檔案名稱，以及 CSV 檔案的欄標題名稱等常數。CSV 檔案的第一列傳統上會包含以逗號分隔的欄標題。

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. 將以下程式碼新增至 `handle_telemetry` 函式的結尾：

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    這段程式碼會開啟 CSV 檔案，然後在檔案末尾附加一列新資料。這列包含目前的日期和時間，並以方便閱讀的格式呈現，後面接著從 IoT 裝置接收到的溫度。資料會以 [ISO 8601 格式](https://wikipedia.org/wiki/ISO_8601) 儲存，並包含時區，但不包含微秒。

1. 請像之前一樣執行這段程式碼，並確認 IoT 裝置正在傳送資料。名為 `temperature.csv` 的 CSV 檔案會建立在相同的資料夾中。檢視檔案時，會看到日期/時間和溫度測量值：

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. 執行這段程式碼一段時間以擷取資料。理想情況下，應執行一整天，才能收集足夠的資料來計算 GDD。

    > 💁 如果你使用的是 Virtual IoT Device，請勾選 random 核取方塊並設定範圍，避免每次傳回溫度值時都得到相同的溫度。
    ![勾選 random 核取方塊並設定範圍](../../../../../translated_images/zh-TW/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 如果你想讓程式執行一整天，就必須確保執行伺服器程式碼的電腦不會進入睡眠狀態。你可以變更電源設定，或執行類似 [這個讓系統保持運作的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).
    
> 💁 你可以在 [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) 資料夾中找到這段程式碼。

### 任務 - 使用儲存的資料計算 GDD

伺服器擷取到溫度資料後，就可以計算植物的 GDD。

手動計算的步驟如下：

1. 找出植物的基礎溫度。例如，草莓的基礎溫度是 10°C。

1. 從 `temperature.csv`中找出當日的最高溫和最低溫

1. 使用前面提供的 GDD 計算方式計算 GDD

例如，若當日最高溫是 25°C，最低溫是 12°C：

![GDD = 25 加上 12 再除以 2，然後從結果中減去 10，得到 8.5](../../../../../translated_images/zh-TW/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

因此，草莓已累積 **8.5** GDD。草莓大約需要 250 GDD 才能結果，所以還需要一段時間。

---

## 🚀 挑戰

植物生長所需的不只是熱量。還需要哪些條件？

針對這些條件，找找看是否有感測器可以測量它們。又有哪些致動器可以控制這些條件？你會如何組合一個或多個 IoT 裝置，來最佳化植物生長？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## 複習與自學

* 在以下頁面進一步閱讀數位農業相關內容： [維基百科的數位農業頁面](https://wikipedia.org/wiki/Digital_agriculture)。也請在以下頁面進一步閱讀精準農業相關內容： [維基百科的精準農業頁面](https://wikipedia.org/wiki/Precision_agriculture).
* 完整的生長積溫計算方式比這裡提供的簡化方式更複雜。請在以下頁面進一步閱讀較複雜的公式，以及如何處理低於基準溫度的情況： [維基百科的生長積溫頁面](https://wikipedia.org/wiki/Growing_degree-day).
* 即使未來仍採用相同的耕作方式，糧食也可能短缺。請透過這部影片進一步了解高科技農業技術： [YouTube 上的未來高科技農場影片](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## 作業

[使用 Jupyter Notebook 將 GDD 資料視覺化](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->