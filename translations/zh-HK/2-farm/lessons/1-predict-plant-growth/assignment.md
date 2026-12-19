# 使用 Jupyter Notebook 視覺化 GDD 數據

## 指示

在本課程中，你使用 IoT 感測器收集了 GDD 數據。要取得良好的 GDD 數據，你需要收集多天的數據。你可以使用以下工具協助視覺化溫度數據及計算 GDD，例如 [Jupyter Notebooks](https://jupyter.org) 來分析數據。

首先收集幾天的數據。你需要確保伺服器程式碼在 IoT 裝置運作期間一直運行，可以調整電源管理設定，或執行類似 [這個保持系統啟用的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).

取得溫度數據後，你可以使用這個儲存庫中的 Jupyter Notebook 將數據視覺化並計算 GDD。Jupyter Notebook 會將程式碼和指示分成稱為 <em>儲存格</em>, 的區塊，通常使用 Python 程式碼。你可以閱讀指示，然後逐個執行程式碼區塊。你也可以編輯程式碼。例如，在這個 Notebook 中，你可以編輯用來計算植物 GDD 的基礎溫度。

1. 建立一個名為 `gdd-calculation`

1. 下載 [gdd.ipynb](./code-notebook/gdd.ipynb) 檔案並將它複製到 `gdd-calculation` 資料夾。

1. 複製 `temperature.csv` MQTT 伺服器建立的檔案

1. 在 `gdd-calculation` 資料夾中建立新的 Python 虛擬環境。

1. 安裝一些供 Jupyter Notebook 使用的 pip 套件，以及管理和繪製數據所需的程式庫：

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

    Jupyter 會啟動並在瀏覽器中開啟 Notebook。按照 Notebook 中的指示操作，將測量到的溫度視覺化，並計算生長度日。

    ![The jupyter notebook](../../../../../translated_images/zh-HK/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 評分準則

| 準則 | 優異 | 達標 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 收集數據 | 至少收集連續 2 天的完整數據 | 至少收集連續 1 天的完整數據 | 收集一些數據 |
| 計算 GDD | 成功執行 Notebook 並計算 GDD | 成功執行 Notebook | 無法執行 Notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->