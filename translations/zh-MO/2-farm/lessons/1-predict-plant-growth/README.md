# 利用物聯網預測植物生長

![本課程概覽的手繪筆記](../../../../../translated_images/zh-MO/lesson-5.42b234299279d263.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)。按一下圖片可查看較大的版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## 簡介

植物需要一些條件才能生長——水、二氧化碳、養分、光和熱。在本課程中，你將學習如何透過測量氣溫，計算植物的生長率和成熟率。

本課程將涵蓋：

* [數碼農業](#digital-agriculture)
* [為甚麼溫度對耕作很重要？](#why-is-temperature-important-when-farming)
* [測量環境溫度](#measure-ambient-temperature)
* [生長積溫日數 (GDD)](#growing-degree-days)
* [使用溫度感應器資料計算 GDD](#calculate-gdd-using-temperature-sensor-data)

## 數碼農業

數碼農業正透過使用工具收集、儲存和分析農業資料，改變我們的耕作方式。世界經濟論壇將我們目前所處的時期稱為「第四次工業革命」，而數碼農業的興起則被稱為「第四次農業革命」，亦即「農業 4.0」。

> 🎓 數碼農業一詞亦涵蓋整個「農業價值鏈」，即從農場到餐桌的整個過程。當中包括在農產品運送和加工期間追蹤其品質、倉庫和電子商務系統，甚至拖拉機租用應用程式!

這些改變讓農民得以提高產量、減少使用肥料和殺蟲劑，並更有效地用水。雖然這些技術主要在較富裕的國家使用，但感應器和其他裝置的價格正逐漸下降，令發展中國家的使用者也更容易取得。

數碼農業帶來的一些技術包括：

* 溫度測量——測量溫度有助農民預測植物的生長和成熟情況。
* 自動灌溉——測量土壤濕度，並在土壤過於乾燥時啟動灌溉系統，而不是按預定時間灌溉。定時灌溉可能會令農作物在炎熱乾旱期間水分不足，或在下雨時吸收過多水分。只在土壤需要時灌溉，農民便可更有效地利用水資源。
* 害蟲防治——農民可以使用自動化機械人或無人機上的攝影機檢查害蟲，然後只在有需要的地方施用殺蟲劑，減少殺蟲劑的用量，以及流入當地水源的殺蟲劑徑流。

✅ 做一些資料搜集。還有哪些技術可以提高農業產量？

> 🎓 「精準農業」一詞用來指按田塊，甚至田塊內的不同區域，觀察、測量和應對農作物的情況。這包括測量水分、養分和害蟲水平，並作出精準應對，例如只灌溉田地中的一小部分。

## 為甚麼溫度對耕作很重要？

學習植物時，大多數學生都會學到水、光、二氧化碳 (CO<sub>2</sub>) 和養分的重要性。植物也需要溫暖才能生長——因此氣溫上升時，植物會在春天開花；短暫的暖和天氣會令雪花蓮或黃水仙提早萌芽；而溫床和溫室也非常適合促進植物生長。

> 🎓 溫床和溫室的作用相似，但有一個重要分別。溫床以人工方式加熱，讓農民更精確地控制溫度；溫室則依靠陽光取暖，通常只能透過窗戶或其他開口散熱。

植物有基礎溫度（最低溫度）、最適溫度和最高溫度，這些數值均以每日平均溫度為基礎。

* 基礎溫度——植物生長所需的最低每日平均溫度。
* 最適溫度——能讓植物生長得最多的最佳每日平均溫度。
* 最高溫度——植物能承受的最高溫度。超過這個溫度後，植物會停止生長，以保存水分並維持存活。

> 💁 這些都是平均溫度，即日間和夜間溫度的平均值。植物在日間和夜間也需要不同的溫度，這有助它們更有效地進行光合作用，並在夜間節省能量。

不同植物品種的基礎溫度、最適溫度和最高溫度各不相同。這就是為甚麼有些植物在炎熱的國家生長得好，有些則適合較寒冷的國家。

✅ 做一些資料搜集。看看你家中花園、學校或附近公園的植物，能否找到它們的基礎溫度。

![一幅顯示生長率隨溫度上升而提高，溫度過高時則下降的圖表](../../../../../translated_images/zh-MO/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

上圖顯示了生長率與溫度關係的例子。低於基礎溫度時，植物不會生長。生長率會隨溫度上升，直至達到最適溫度，之後便會下降。達到最高溫度時，植物便會停止生長。

這幅圖表的形狀因植物品種而異。有些植物在超過最適溫度後生長率會急劇下降，有些則由基礎溫度升至最適溫度的過程較緩慢。

> 💁 農民若要讓植物生長得最好，就需要知道這三個溫度值，並了解所種植物的生長曲線形狀。

如果農民能控制溫度，例如在商用溫床內，便可為所種植物設定最理想的條件。例如，種植番茄的商用溫床會把日間溫度設定在約 25°C，夜間則約為 20°C，以達至最快的生長速度。

> 🍅 若再配合人造燈光、肥料和受控的二氧化碳<sub>2</sub> 含量，商業種植者便可以全年種植和收成。

## 測量環境溫度

溫度感應器可配合物聯網裝置，用來測量環境溫度。

### 任務——測量溫度

按照相關指南，使用你的物聯網裝置監測溫度：

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [單板電腦 - Raspberry Pi](pi-temp.md)
* [單板電腦 - 虛擬裝置](virtual-device-temp.md)

## 生長積溫日數

生長積溫日數 (又稱生長積溫單位) 是一種根據溫度測量植物生長情況的方法。假設植物有足夠的水分、養分和二氧化碳<sub>2</sub>，溫度便會決定生長率。

生長積溫日數（GDD）按日計算，方法是以攝氏度計算當日平均溫度與植物基礎溫度之間的差值（只計高於基礎溫度的部分）。每種植物都需要一定數量的 GDD 才能生長、開花、結成果實並成熟。每天累積的 GDD 越多，植物生長得越快。

> 🇺🇸 對美國人來說，生長積溫日數也可以用華氏度計算。5 GDD<sup>C</sup> (攝氏生長積溫日數) 相當於 9 GDD<sup>F</sup> (華氏生長積溫日數).

GDD 的完整公式稍為複雜，但通常會使用一條簡化方程式作為良好近似值：

![GDD = T max + T min 除以 2，再減去 T base](../../../../../translated_images/zh-MO/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** ——生長積溫日數
* **T<sub>max</sub>** ——每日最高氣溫，單位為攝氏度
* **T<sub>min</sub>** ——每日最低氣溫，單位為攝氏度
* **T<sub>base</sub>** ——植物的基礎溫度，單位為攝氏度

> 💁 有些公式會處理 T<sub>max</sub> 高於 30°C，或 T<sub>min</sub> 低於 T<sub>base</sub>的情況，但我們暫時不會考慮這些情況。

### 例子——玉米/玉米 🌽

視乎品種而定，玉米 (或粟米) 成熟需要 800 至 2,700 GDD，基礎溫度為 10°C。

在高於基礎溫度的第一天，測得以下溫度：

| 測量項目 | 溫度 °C |
| :---------- | :-----: |
| 最高     | 16      |
| 最低     | 12      |

將這些數字代入計算式：

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

計算如下：

![GDD = 16 + 12 除以 2，再減去 10，結果為 4](../../../../../translated_images/zh-MO/gdd-calculation-corn.64a58b7a7afcd0df.webp)

玉米當天累積了 4 GDD。假設某個玉米品種需要 800 GDD 才能成熟，便還需要 796 GDD 才能成熟。

✅ 做一些資料搜集。看看你家中花園、學校或附近公園的植物，能否找到它們成熟或結成果實所需的 GDD 數量。

## 使用溫度感應器資料計算 GDD

植物不會按固定日期生長——例如，你不能種下一顆種子，然後確定植物會在剛好 100 天後結果。相反，農民只能大致估計植物需要多長時間生長，然後每天檢查農作物是否已經成熟。

在大型農場，這會大幅增加人力需求，而且農民可能會錯過意外提早成熟的農作物。透過測量溫度，農民可以計算植物已累積的 GDD，從而只需在接近預計成熟時間時檢查農作物。

農民可使用物聯網裝置收集溫度資料，並在植物接近成熟時自動收到通知。典型的架構是由物聯網裝置測量溫度，然後使用 MQTT 等方式透過互聯網發布這些遙測資料。伺服器程式碼會接收這些資料並儲存到某處，例如資料庫。這樣一來，之後便可以分析資料，例如透過每晚執行的工作計算當日的 GDD、累計每種農作物至今的 GDD，並在植物接近成熟時發出提示。

![遙測資料會傳送至伺服器，然後儲存到資料庫](../../../../../translated_images/zh-MO/save-telemetry-database.ddc9c6bea0c5ba39.webp)

伺服器程式碼亦可在資料中加入額外資訊。例如，物聯網裝置可以發布識別碼，指出自己是哪一部裝置；伺服器程式碼便可用這個識別碼查找裝置的位置，以及它正在監測哪些農作物。伺服器程式碼也可以加入目前時間等基本資料，因為有些物聯網裝置沒有準確計時所需的硬件，或需要額外的程式碼才能透過互聯網讀取目前時間。

✅ 你認為為甚麼不同田地的溫度可能會有所不同？

### 任務——發布溫度資料

按照相關指南，使用你的物聯網裝置透過 MQTT 發布溫度資料，以便日後進行分析：

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [單板電腦 - Raspberry Pi/虛擬物聯網裝置](single-board-computer-temp-publish.md)

### 任務——擷取和儲存溫度資料

物聯網裝置開始發布遙測資料後，便可編寫伺服器程式碼來訂閱並儲存這些資料。伺服器程式碼不會把資料儲存到資料庫，而是會儲存為逗號分隔值 (CSV) 檔案。CSV 檔案以文字形式逐行儲存資料，每個值以逗號分隔，每筆記錄各佔一行。這是一種方便、易讀且支援廣泛的檔案儲存格式。

CSV 檔案會有兩欄—— <em>日期</em> 和 <em>溫度</em>. 「 <em>日期</em> 」欄會記錄伺服器收到訊息時的目前日期和時間；「 <em>溫度</em> 」則來自遙測訊息。

1. 重複課程 4 的步驟，編寫伺服器程式碼以訂閱遙測資料。你不需要加入發布指令的程式碼。

    步驟如下：

    * 設定並啟用 Python 虛擬環境

    * 安裝 paho-mqtt pip 套件

    * 編寫程式碼，以接收發布到遙測主題的 MQTT 訊息

      > ⚠️ 如有需要，可參閱 [課程 4 中建立 Python 應用程式以接收遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    為這個專案命名資料夾 `temperature-sensor-server`.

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

    這會匯入一個用來讀取檔案的程式庫、一個用來處理 CSV 檔案的程式庫，以及一個用來處理日期和時間的程式庫。

1. 在 `handle_telemetry` 函數之前加入以下程式碼：

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    這段程式碼會為要寫入的檔案名稱，以及 CSV 檔案的欄標題名稱宣告一些常數。CSV 檔案的第一行通常會以逗號分隔欄標題。

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. 將以下程式碼加到 `handle_telemetry` 函式的末尾：

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    這段程式碼會開啟 CSV 檔案，然後在末尾附加一列新資料。該列包含目前日期和時間，並以易於閱讀的格式呈現，後面接着 IoT 裝置傳回的溫度。資料會以 [ISO 8601](https://wikipedia.org/wiki/ISO_8601) 格式儲存，包含時區，但不包含微秒。

1. 以之前相同的方式執行這段程式碼，並確保你的 IoT 裝置正在傳送資料。名為 `temperature.csv` 的 CSV 檔案會在同一個資料夾中建立。如果你檢視該檔案，會看到日期/時間及溫度測量值：

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. 執行這段程式碼一段時間，以收集資料。理想情況下，你應該執行一整天，收集足夠的資料來計算 GDD。

    > 💁 如果你使用 Virtual IoT Device，請選取隨機核取方塊並設定範圍，避免每次傳回溫度值時都得到相同的溫度。
    ![選取隨機核取方塊並設定範圍](../../../../../translated_images/zh-MO/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 如果你想要執行一整天，就必須確保執行伺服器程式碼的電腦不會進入睡眠狀態。你可以變更電源設定，或執行類似 [這個讓系統保持運作的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).
    
> 💁 你可以在 [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) 資料夾中找到這段程式碼。

### 任務 — 使用儲存的資料計算 GDD

伺服器收集到溫度資料後，就可以計算植物的 GDD。

手動計算的步驟如下：

1. 找出該植物的基礎溫度。例如，草莓的基礎溫度是 10°C。

1. 從 `temperature.csv`中找出當日的最高和最低氣溫

1. 使用前文提供的 GDD 計算方法計算 GDD

例如，當日最高氣溫為 25°C，最低氣溫為 12°C：

![GDD = (25 + 12) 除以 2，再從結果中減去 10，得出 8.5](../../../../../translated_images/zh-MO/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

因此，草莓已累積 **8.5** 個 GDD。草莓需要約 250 個 GDD 才會結果，所以還要等一段時間。

---

## 🚀 挑戰

植物生長需要的不只是熱量。還需要甚麼？

找出有沒有能測量這些因素的感應器。又有沒有能控制這些因素水平的致動器？你會如何組合一個或多個 IoT 裝置，以促進植物生長？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## 複習及自學

* 在以下頁面閱讀更多有關數碼農業的資料： [維基百科的數碼農業頁面](https://wikipedia.org/wiki/Digital_agriculture)。另外，亦可在以下頁面閱讀更多有關精準農業的資料： [維基百科的精準農業頁面](https://wikipedia.org/wiki/Precision_agriculture).
* 完整的生長積溫計算比此處提供的簡化版本複雜。請在以下頁面進一步了解較複雜的方程式，以及如何處理低於基準溫度的情況： [維基百科的生長積溫頁面](https://wikipedia.org/wiki/Growing_degree-day).
* 即使我們繼續使用相同的耕作方法，未來的糧食仍可能短缺。請透過以下影片了解更多高科技耕作技術： [YouTube 上的未來高科技農場影片](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## 作業

[使用 Jupyter Notebook 將 GDD 資料視覺化](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->