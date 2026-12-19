# 運用 IoT 預測植物生長

![本課程的速寫筆記概覽](../../../../../translated_images/zh-HK/lesson-5.42b234299279d263.webp)

> 速寫筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可檢視較大的版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## 簡介

植物需要一些特定條件才能生長：水、二氧化碳、養分、光和熱。本課程會教你如何透過測量空氣溫度，計算植物的生長速度和成熟速度。

本課程會涵蓋：

* [數碼農業](#digital-agriculture)
* [為甚麼溫度對耕種很重要？](#why-is-temperature-important-when-farming)
* [測量環境溫度](#measure-ambient-temperature)
* [積溫日 (GDD)](#growing-degree-days)
* [使用溫度感應器數據計算 GDD](#calculate-gdd-using-temperature-sensor-data)

## 數碼農業

數碼農業正在改變耕種方式，透過各種工具收集、儲存和分析農業數據。我們目前正處於世界經濟論壇所稱的「第四次工業革命」時期，而數碼農業的興起則被稱為「第四次農業革命」，或「農業 4.0」。

> 🎓 數碼農業一詞亦涵蓋整個「農業價值鏈」，即從農場到餐桌的整個過程。當中包括追蹤農產品在運送和加工期間的品質、倉庫和電子商務系統，甚至拖拉機租賃應用程式!

這些變革讓農民提高產量、減少使用化肥和殺蟲劑，並更有效地用水。雖然這些技術主要在較富裕的國家使用，但感應器和其他裝置的價格正逐漸下降，令發展中國家也更容易採用。

數碼農業促成的一些技術包括：

* 測量溫度——測量溫度有助農民預測植物的生長和成熟情況。
* 自動灌溉——測量土壤濕度，並在土壤太乾時啟動灌溉系統，而不是按時間灌溉。按時間灌溉可能會令農作物在炎熱乾旱時缺水，或在下雨時水分過多。只在土壤需要時灌溉，農民便能善用水資源。
* 害蟲防治——農民可以使用自動化機械人或無人機上的鏡頭檢查害蟲，然後只在有需要的地方施用殺蟲劑，減少殺蟲劑的用量，以及流入本地水源的殺蟲劑徑流。

✅ 做一些資料搜集。還有哪些技術可用來提高農作物產量？

> 🎓 「精準農業」一詞指按田塊，甚至田塊內的不同區域，觀察、測量和應對農作物的情況。這包括測量水分、養分和害蟲水平，並作出精準應對，例如只為田地的一小部分灌溉。

## 為甚麼溫度對耕種很重要？

學習植物時，大多數學生都會學到水、光、二氧化碳 (CO<sub>2</sub>) 和養分的重要性。植物也需要溫暖才能生長——因此隨着氣溫上升，植物會在春天開花；短暫的暖和天氣會令雪花蓮或水仙提早萌芽；而溫室和暖房則非常適合促進植物生長。

> 🎓 暖房和溫室的作用相近，但有一個重要分別。暖房以人工方式加熱，讓農民更精確地控制溫度；溫室則依靠太陽提供熱力，通常只透過窗戶或其他開口散熱。

植物有基礎或最低溫度、最佳溫度和最高溫度，全部以每日平均氣溫為準。

* 基礎溫度——植物生長所需的最低每日平均溫度。
* 最佳溫度——最能促進生長的每日平均溫度。
* 最高溫度——植物能承受的最高溫度。超過這個溫度，植物便會停止生長，以節省水分並維持生存。

> 💁 這些都是平均溫度，是日間和夜間溫度的平均值。植物在日間和夜間也需要不同的溫度，才能更有效地進行光合作用，並在夜間節省能量。

不同植物品種的基礎、最佳和最高溫度都不一樣。因此，有些植物在炎熱的國家茁壯生長，有些則適合較寒冷的國家。

✅ 做一些資料搜集。看看你在花園、學校或附近公園種植的植物，能否找到它們的基礎溫度。

![一幅顯示生長速度隨溫度上升而提高，然後在溫度過高時下降的圖表](../../../../../translated_images/zh-HK/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

上圖顯示一個生長速度與溫度的例子。低於基礎溫度時，植物不會生長。生長速度會逐漸提高至最佳溫度，然後在達到高峰後下降。到達最高溫度時，生長便會停止。

不同植物品種的圖表形狀各異。有些植物在超過最佳溫度後，生長速度會急劇下降；有些植物則從基礎溫度升至最佳溫度的速度較慢。

> 💁 農民若要讓植物生長得最好，就需要知道這三個溫度值，並了解所種植物的生長曲線形狀。

如果農民能控制溫度，例如在商業暖房內，便可以為所種植物調節環境。例如，商業暖房種植番茄時，日間會把溫度設定在約 25°C，夜間則約為 20°C，以令植物生長得最快。

> 🍅 配合這些溫度、人工照明、化肥和受控的 CO<sub>2</sub> 水平，商業種植者便能全年種植和收成。

## 測量環境溫度

溫度感應器可配合 IoT 裝置使用，以測量環境溫度。

### 任務——測量溫度

按照相關指南，使用你的 IoT 裝置監測溫度：

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [單板電腦 - Raspberry Pi](pi-temp.md)
* [單板電腦 - 虛擬裝置](virtual-device-temp.md)

## 積溫日

積溫日 (亦稱為積溫單位) 是一種根據溫度測量植物生長的方法。假設植物有足夠的水分、養分和 CO<sub>2</sub>，溫度便會決定生長速度。

積溫日（GDD）按日計算，方法是計算某日攝氏平均氣溫高於植物基礎溫度的部分。每種植物都需要一定數量的 GDD 才能生長、開花、結成果實或成熟。每天累積的 GDD 越多，植物生長得越快。

> 🇺🇸 對美國人來說，也可以用華氏溫度計算積溫日。5 GDD<sup>C</sup> (攝氏積溫日) 相當於 9 GDD<sup>F</sup> (華氏積溫日).

GDD 的完整公式有點複雜，但常用一個簡化方程式作為不錯的近似值：

![GDD = T max + T min 除以 2，再減去 T base](../../../../../translated_images/zh-HK/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - 積溫日的數量
* **T<sub>max</sub>** - 每日最高溫度，以攝氏度計
* **T<sub>min</sub>** - 每日最低溫度，以攝氏度計
* **T<sub>base</sub>** - 植物的基礎溫度，以攝氏度計

> 💁 有些計算方法會處理 T<sub>max</sub> 高於 30°C，或 T<sub>min</sub> 低於 T<sub>base</sub>的情況，但暫時先不考慮這些情況。

### 例子——粟米/玉米 🌽

視乎品種而定，粟米 (或玉米) 成熟需要 800 至 2,700 GDD，基礎溫度為 10°C。

在第一個氣溫高於基礎溫度的日子，測得以下溫度：

| 測量項目 | 溫度 °C |
| :---------- | :-----: |
| 最高     | 16      |
| 最低     | 12      |

把這些數值代入計算：

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

計算如下：

![GDD = 16 + 12 除以 2，再減去 10，結果是 4](../../../../../translated_images/zh-HK/gdd-calculation-corn.64a58b7a7afcd0df.webp)

粟米在當日累積了 4 GDD。假設某個粟米品種需要 800 GDD 才成熟，便還需要 796 GDD 才能成熟。

✅ 做一些資料搜集。看看你在花園、學校或附近公園種植的植物，能否找到它們成熟或結出農作物所需的 GDD 數量。

## 使用溫度感應器數據計算 GDD

植物不會按固定日期生長——例如，你不能播下一顆種子，便確定植物會在整整 100 日後結果。相反，農民可以大概估算植物需要多久才能生長，然後每天檢查農作物是否已經成熟。

這會大幅增加大型農場的勞動力需求，而且農民可能會錯過意外提早成熟的農作物。透過測量溫度，農民可以計算植物累積的 GDD，只需在預計成熟時間臨近時檢查農作物。

農民可使用 IoT 裝置收集溫度數據，並在植物接近成熟時自動收到通知。常見的架構是由 IoT 裝置測量溫度，然後使用 MQTT 等方式透過互聯網傳送這些遙測數據。伺服器程式碼會接收這些數據，並把數據儲存到某個地方，例如資料庫。這樣之後便可以分析數據，例如透過每晚執行的工作計算當日 GDD、累計各種農作物至今的 GDD，並在植物接近成熟時發出提示。

![遙測數據會傳送到伺服器，然後儲存到資料庫](../../../../../translated_images/zh-HK/save-telemetry-database.ddc9c6bea0c5ba39.webp)

伺服器程式碼亦可以加入額外資訊，補充數據。例如，IoT 裝置可以傳送識別碼以指出裝置的身分，而伺服器程式碼可用它查找裝置的位置，以及它正在監測哪些農作物。伺服器程式碼亦可以加入目前時間等基本資料，因為有些 IoT 裝置沒有追蹤準確時間所需的硬件，或需要額外的程式碼才能透過互聯網讀取目前時間。

✅ 你認為為甚麼不同田地的溫度可能會不同？

### 任務——發佈溫度資訊

按照相關指南，使用你的 IoT 裝置透過 MQTT 發佈溫度數據，以便日後分析：

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-temp-publish.md)

### 任務——擷取並儲存溫度資訊

IoT 裝置開始發佈遙測數據後，便可以編寫伺服器程式碼來訂閱這些數據並加以儲存。伺服器程式碼不會把數據儲存到資料庫，而是會儲存到逗號分隔值 (CSV) 檔案。CSV 檔案會以文字形式將數據儲存為多列數值，每個數值以逗號分隔，而每筆記錄則另起一行。這是一種方便、易讀且支援度高的檔案儲存方式。

CSV 檔案會有兩欄—— *date* 和 *temperature*. 「 *date* 」欄會設定為伺服器收到訊息時的目前日期和時間；「 *temperature* 」則取自遙測訊息。

1. 重複課程 4 的步驟，建立伺服器程式碼以訂閱遙測數據。你不需要加入發佈指令的程式碼。

    步驟如下：

    * 設定並啟動 Python 虛擬環境

    * 安裝 paho-mqtt pip 套件

    * 編寫程式碼，接收在遙測主題上發佈的 MQTT 訊息

      > ⚠️ 如有需要，可參考 [課程 4 中建立 Python 應用程式以接收遙測數據的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    為這個專案的資料夾命名 `temperature-sensor-server`.

1. 確保 `client_name` 能反映這個專案：

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. 在檔案頂部、現有匯入項目下方加入以下匯入項目：

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    這會匯入用來讀取檔案的程式庫、用來處理 CSV 檔案的程式庫，以及協助處理日期和時間的程式庫。

1. 在 `handle_telemetry` 函式之前加入以下程式碼：

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    這段程式碼會宣告一些常數，分別用作要寫入的檔案名稱，以及 CSV 檔案的欄標題名稱。CSV 檔案的第一列傳統上會以逗號分隔各欄標題。

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. 在以下 `handle_telemetry` 函式的結尾加入以下程式碼：

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    這段程式碼會開啟 CSV 檔案，然後在檔案末尾新增一列。該列包含目前的日期和時間，並以易於閱讀的格式呈現，後面則是從 IoT 裝置接收到的溫度。資料會以 [ISO 8601 格式](https://wikipedia.org/wiki/ISO_8601) 儲存，並包含時區，但不含微秒。

1. 請按照之前的方法執行這段程式碼，並確保你的 IoT 裝置正在傳送資料。名為 `temperature.csv` 的 CSV 檔案會建立在同一個資料夾中。如果你查看檔案，就會看到日期/時間和溫度測量值：

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. 執行這段程式碼一段時間以擷取資料。理想情況下，你應該讓它執行一整天，以收集足夠的資料來計算 GDD。

    > 💁 如果你使用 Virtual IoT Device，請選取隨機核取方塊並設定範圍，避免每次傳回溫度值時都得到相同的溫度。
    ![選取隨機核取方塊並設定範圍](../../../../../translated_images/zh-HK/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 如果你想讓程式執行一整天，就需要確保執行伺服器程式碼的電腦不會進入睡眠狀態；你可以變更電源設定，或執行類似 [這個可讓系統保持啟用狀態的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).
    
> 💁 你可以在 [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) 資料夾中找到這段程式碼。

### 任務 - 使用儲存的資料計算 GDD

伺服器擷取溫度資料後，就可以計算植物的 GDD。

手動計算的步驟如下：

1. 找出植物的基礎溫度。例如，草莓的基礎溫度是 10°C。

1. 從 `temperature.csv`中找出當天的最高和最低溫度

1. 使用之前提供的 GDD 計算方法計算 GDD

例如，如果當天的最高溫度是 25°C，而最低溫度是 12°C：

![GDD = 25 加 12 再除以 2，然後從結果中減去 10，得出 8.5](../../../../../translated_images/zh-HK/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

因此，草莓已累積 **8.5** GDD。草莓大約需要 250 GDD 才會結果，所以還要等一段時間。

---

## 🚀 挑戰

植物生長需要的不只是熱量。還需要甚麼？

對於這些因素，找找有沒有可以測量它們的感應器。又有沒有可以控制這些因素水平的致動器？你會如何組合一個或多個 IoT 裝置，以改善植物生長？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## 複習及自學

* 在以下頁面進一步了解數碼農業： [維基百科的數碼農業頁面](https://wikipedia.org/wiki/Digital_agriculture)。也可以在以下頁面進一步了解精準農業： [維基百科的精準農業頁面](https://wikipedia.org/wiki/Precision_agriculture).
* 完整的生長度日計算方法比這裏提供的簡化方法複雜得多。請在以下頁面進一步了解較複雜的方程式，以及如何處理低於基準值的溫度： [維基百科的生長度日頁面](https://wikipedia.org/wiki/Growing_degree-day).
* 即使我們繼續使用相同的耕作方法，未來的糧食也可能短缺。請透過以下內容進一步了解高科技耕作技術： [YouTube 上的《未來的高科技農場》影片](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## 作業

[使用 Jupyter Notebook 將 GDD 資料視覺化](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->