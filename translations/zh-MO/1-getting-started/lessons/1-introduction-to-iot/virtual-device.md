# 虛擬單板電腦

與其購買 IoT 裝置以及感應器和致動器，不如使用你的電腦來模擬 IoT 硬件。 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit) 可讓你在本機執行一個模擬 IoT 硬件（例如感應器和致動器）的應用程式，並透過本機 Python 程式碼存取這些感應器和致動器；這些程式碼的寫法與使用實體硬件在 Raspberry Pi 上編寫的程式碼相同。

## 設定

要使用 CounterFit，你需要在電腦上安裝一些免費軟件。

### 任務

安裝所需軟件。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) 以了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。這是你用來以 Python 編寫虛擬裝置程式碼的編輯器。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 以了解如何安裝 VS Code。

    > 💁 如果你有偏好的工具，也可以在這些課程中使用任何 Python IDE 或編輯器，但課程中的指示會以使用 VS Code 為準。

1. 安裝 VS Code Pylance 擴充功能。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 以了解如何在 VS Code 中安裝此擴充功能。

由於 CounterFit 應用程式是按專案安裝，因此在作業指示中會於相關時候提供安裝和設定該應用程式的指示。

## Hello world

開始學習新的程式語言或技術時，傳統上會建立一個「Hello World」應用程式——一個會輸出類似以下文字的小型應用程式 `"Hello World"` ，以顯示所有工具均已正確設定。

虛擬 IoT 硬件的 Hello World 應用程式可確保你已正確安裝 Python 和 Visual Studio Code。它亦會連接到 CounterFit，以使用虛擬 IoT 感應器和致動器。它不會使用任何硬件，只會透過連線來確認一切運作正常。

此應用程式會放在名為 `nightlight`的資料夾中，之後在本作業的其他部分會使用不同程式碼再次使用，以建立夜燈應用程式。

### 設定 Python 虛擬環境

Python 的其中一項強大功能，是能夠安裝 [Pip 套件](https://pypi.org) ——這些套件是由其他人編寫並發佈到互聯網上的程式碼套件。你只需使用一個指令，就可以在電腦上安裝 Pip 套件，然後在程式碼中使用該套件。你會使用 Pip 安裝一個用來與 CounterFit 通訊的套件。

預設情況下，安裝套件後，該套件便可在電腦上的任何位置使用，這可能會引致套件版本方面的問題——例如，某個應用程式依賴某個版本的套件，但當你為另一個應用程式安裝新版本時，該套件便無法正常運作。要解決這個問題，你可以使用 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，它基本上是放在專用資料夾中的 Python 副本；安裝 Pip 套件時，套件只會安裝到該資料夾中。

> 💁 如果你使用 Raspberry Pi，便無需在該裝置上設定虛擬環境來管理 Pip 套件，而是使用全域套件，因為 Grove 套件已由安裝程式指令碼全域安裝。

#### 任務 - 設定 Python 虛擬環境

設定 Python 虛擬環境，並安裝 CounterFit 所需的 Pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並進入新目錄：

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 現在執行以下指令，在 `.venv` 資料夾

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你必須明確地呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外亦安裝了 Python 2 (最新版本)。如果你安裝了 Python 2，呼叫 `python` 便會使用 Python 2，而不是 Python 3

1. 啟用虛擬環境：

    * 在 Windows 上：
        * 如果你使用命令提示字元，或透過 Windows Terminal 使用命令提示字元，請執行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用 PowerShell，請執行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > 如果出現錯誤，指出此系統已停用執行指令碼，你需要設定適當的執行原則，以啟用指令碼執行。你可以以系統管理員身分啟動 PowerShell，然後執行以下指令：

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            輸入 `Y` ，並在系統要求確認時按下。然後重新啟動 PowerShell，再試一次。

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 這些指令應在你執行建立虛擬環境指令時所在的位置執行。你無需進入 `.venv` 資料夾；你應一直在建立虛擬環境時所在的資料夾中執行啟用指令，以及安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出應包含以下內容：

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 你的 Python 版本可能會有所不同——只要是 3.6 或以上版本便可。如果不是，請刪除此資料夾，安裝較新版本的 Python，然後再試一次。

1. 執行以下指令以安裝 CounterFit 所需的 Pip 套件。這些套件包括 CounterFit 主應用程式，以及 Grove 硬件的模擬介面。這些模擬介面讓你可以編寫程式碼，彷彿正在使用 Grove 生態系統中的實體感應器和致動器進行程式設計，但實際上連接的是虛擬 IoT 裝置。

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    這些 Pip 套件只會安裝在虛擬環境中，在此環境以外將無法使用。

### 編寫程式碼

準備好 Python 虛擬環境後，你便可以為「Hello World」應用程式編寫程式碼

#### 任務 - 編寫程式碼

建立一個 Python 應用程式，將 `"Hello World"` 輸出到主控台。

1. 在終端機或命令列中，於虛擬環境內執行以下指令，以建立名為 `app.py`:

    * 在 Windows 上執行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上執行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中開啟目前資料夾：

    ```sh
    code .
    ```

    > 💁 如果終端機傳回 `command not found` ，表示 VS Code 尚未加入 macOS 的 PATH。你可以按照 [VS Code 文件中「從命令列啟動」一節的指示](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) 將 VS Code 加入 PATH，然後執行該指令。在 Windows 和 Linux 上，VS Code 預設會安裝到 PATH 中。

1. VS Code 啟動時會啟用 Python 虛擬環境。所選的虛擬環境會顯示在底部狀態列：

    ![VS Code 顯示所選的虛擬環境](../../../../../translated_images/zh-MO/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 啟動時 VS Code 終端機已在執行，該終端機便不會啟用虛擬環境。最簡單的做法是使用 <strong>終止使用中的終端機執行個體</strong> 按鈕關閉終端機：

    ![VS Code「終止使用中的終端機執行個體」按鈕](../../../../../translated_images/zh-MO/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    你可以從終端機提示字元中是否以虛擬環境名稱作為前綴，判斷終端機是否已啟用虛擬環境。例如，可能會顯示：

    ```sh
    (.venv) ➜  nightlight
    ```

    如果提示字元中沒有以 `.venv` 作為前綴，表示終端機中的虛擬環境尚未啟用。

1. 選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``，即可啟動新的 VS Code 終端機。新的終端機會載入虛擬環境，並在終端機中顯示啟用環境的呼叫指令。提示字元中亦會顯示虛擬環境名稱 (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 開啟 VS Code 檔案總管中的 `app.py` 檔案，並加入以下程式碼：

    ```python
    print('Hello World!')
    ```

    這個 `print` 函式會將傳入的內容輸出到主控台。

1. 在 VS Code 終端機中執行以下指令，以執行 Python 應用程式：

    ```sh
    python app.py
    ```

    輸出中會顯示以下內容：

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 你的「Hello World」程式成功了!

### 連接「硬件」

作為第二個「Hello World」步驟，你會執行 CounterFit 應用程式，並將程式碼連接到它。這相當於將某些 IoT 硬件插入開發套件的虛擬版本。

#### 任務 - 連接「硬件」

1. 在 VS Code 終端機中，使用以下指令啟動 CounterFit 應用程式：

    ```sh
    counterfit
    ```

    應用程式會啟動，並在網頁瀏覽器中開啟：

    ![The Counter Fit app running in a browser](../../../../../translated_images/zh-MO/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 在 `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    的頂部加入以下程式碼 `CounterFitConnection` 此程式碼會從 `counterfit_connection` 模組匯入 `counterfit-connection` 類別；該模組來自你先前安裝的 `127.0.0.1`pip 套件。然後，它會初始化與正在以下位置執行的 CounterFit 應用程式的連線 (；這是一個 IP 位址，你可以一直用來存取本機電腦 *，通常稱為*)，使用連接埠 5000。

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 你需要選取 <strong>建立新的整合式終端機</strong> 按鈕，以啟動新的 VS Code 終端機。這是因為 CounterFit 應用程式正在目前的終端機中執行。

    ![VS Code「建立新的整合式終端機」按鈕](../../../../../translated_images/zh-MO/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 在這個新終端機中，像之前一樣執行 `app.py` 檔案。CounterFit 的狀態會變為 <strong>已連線</strong> 而 LED 亦會亮起。

    ![Counter Fit 顯示為已連線](../../../../../translated_images/zh-MO/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 你可以在 [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) 資料夾中找到此程式碼。

😀 你成功連接到硬件了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->