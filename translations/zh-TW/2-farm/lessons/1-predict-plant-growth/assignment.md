# 使用 Jupyter Notebook 視覺化 GDD 資料

## 操作說明

在本課程中，您使用 IoT 感測器收集了 GDD 資料。若要取得良好的 GDD 資料，您需要收集多天的資料。若要協助視覺化溫度資料並計算 GDD，可以使用例如 [Jupyter Notebook](https://jupyter.org) 來分析資料。

請先收集幾天的資料。您需要確保 IoT 裝置運作期間，伺服器程式碼一直在執行；您可以調整電源管理設定，或執行類似 [這個保持系統運作的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).

取得溫度資料後，您可以使用此儲存庫中的 Jupyter Notebook 將資料視覺化並計算 GDD。Jupyter Notebook 會將程式碼和說明混合在稱為 <em>儲存格</em>, 的區塊中，通常使用 Python 撰寫程式碼。您可以閱讀說明，然後逐一執行每個程式碼區塊。您也可以編輯程式碼。例如，在這個 Notebook 中，您可以編輯用來計算植物 GDD 的基準溫度。

1. 建立一個名為 `gdd-calculation`

1. 下載 [gdd.ipynb](./code-notebook/gdd.ipynb) 檔案，並將它複製到 `gdd-calculation` 資料夾中。

1. 複製 `temperature.csv` 由 MQTT 伺服器建立的檔案

1. 在 `gdd-calculation` 資料夾中建立新的 Python 虛擬環境。

1. 安裝一些用於 Jupyter Notebook 的 pip 套件，以及管理和繪製資料所需的程式庫：

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. 在 Jupyter 中執行 Notebook：

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter 會啟動並在瀏覽器中開啟 Notebook。請按照 Notebook 中的說明操作，將測得的溫度視覺化，並計算生長度日。

    ![The jupyter notebook](../../../../../translated_images/zh-TW/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 評分規準

| 評量標準 | 優異 | 達到標準 | 需要改進 |
| -------- | --------- | -------- | ----------------- |
| 擷取資料 | 至少擷取完整 2 天的資料 | 至少擷取完整 1 天的資料 | 擷取一些資料 |
| 計算 GDD | 成功執行 Notebook 並計算 GDD | 成功執行 Notebook | 無法執行 Notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->