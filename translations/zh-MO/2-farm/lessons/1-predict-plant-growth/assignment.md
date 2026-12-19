# 使用 Jupyter Notebook 將 GDD 資料視覺化

## 操作說明

在本課中，你使用 IoT 感應器收集了 GDD 資料。要取得良好的 GDD 資料，你需要連續多天收集資料。你可以使用以下工具來協助將溫度資料視覺化及計算 GDD，例如 [Jupyter Notebook](https://jupyter.org) 以分析資料。

首先收集幾天的資料。你需要確保 IoT 裝置運作期間，伺服器程式碼一直在執行；你可以調整電源管理設定，或執行類似 [這個保持系統活躍的 Python 指令碼](https://github.com/jaqsparow/keep-system-active).

取得溫度資料後，你可以使用此 repo 中的 Jupyter Notebook 將資料視覺化及計算 GDD。Jupyter Notebook 會將程式碼和說明分成稱為 <em>儲存格</em>, 的區塊，當中通常會使用 Python 程式碼。你可以閱讀說明，然後逐一執行每個程式碼區塊。你也可以編輯程式碼。例如，在這本 Notebook 中，你可以編輯用來計算植物 GDD 的基礎溫度。

1. 建立一個名為 `gdd-calculation`

1. 下載 [gdd.ipynb](./code-notebook/gdd.ipynb) 檔案，並將它複製到 `gdd-calculation` 資料夾中。

1. 複製由 MQTT 伺服器建立的 `temperature.csv` 檔案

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

    Jupyter 會啟動並在瀏覽器中開啟 Notebook。按照 Notebook 中的說明操作，將量度到的溫度視覺化，並計算生長積溫。

    ![The jupyter notebook](../../../../../translated_images/zh-MO/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 評分準則

| 評核準則 | 表現出色 | 達到要求 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 擷取資料 | 至少擷取連續 2 日的完整資料 | 至少擷取連續 1 日的完整資料 | 擷取部分資料 |
| 計算 GDD | 成功執行 Notebook 並計算 GDD | 成功執行 Notebook | 未能執行 Notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->