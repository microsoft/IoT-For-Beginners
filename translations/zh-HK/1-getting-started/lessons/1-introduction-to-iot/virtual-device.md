# 虛擬單板電腦

與其購買 IoT 裝置以及感應器和致動器，不如使用電腦模擬 IoT 硬件。你可以使用 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit) 讓你在本機執行模擬 IoT 硬件（例如感應器和致動器）的應用程式，並透過本機 Python 程式碼存取這些感應器和致動器。這些程式碼的寫法，與使用實體硬件在 Raspberry Pi 上編寫的程式碼相同。

## 設定

要使用 CounterFit，你需要在電腦上安裝一些免費軟件。

### 工作

安裝所需軟件。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) 以了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。你會使用這個編輯器，以 Python 編寫虛擬裝置程式碼。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 以了解如何安裝 VS Code。

    > 💁 如果你有慣用的工具，也可以在這些課堂中使用任何 Python IDE 或編輯器；不過，課堂指示會以使用 VS Code 為準。

1. 安裝 VS Code Pylance 擴充功能。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 以了解如何在 VS Code 安裝這個擴充功能。

CounterFit 應用程式的安裝和設定指示，會在作業指示的相關部分提供，因為它需要按個別專案安裝。

## Hello world

開始接觸新的程式語言或技術時，傳統做法是建立一個「Hello World」應用程式——一個會輸出類似以下文字的小型應用程式： `"Hello World"` ，以確認所有工具都已正確設定。

虛擬 IoT 硬件的 Hello World 應用程式，會確保你已正確安裝 Python 和 Visual Studio Code。它亦會連接 CounterFit，以使用虛擬 IoT 感應器和致動器。它不會使用任何硬件，只會連接以確認一切運作正常。

這個應用程式會放在名為 `nightlight`的資料夾中，並會在這份作業的後續部分配合不同程式碼重複使用，以建立夜燈應用程式。

### 設定 Python 虛擬環境

Python 的強大功能之一，是可以安裝 [Pip 套件](https://pypi.org) ——這些是由其他人編寫並發佈到互聯網的程式碼套件。你可以用一個指令在電腦上安裝 Pip 套件，然後在程式碼中使用該套件。你會使用 Pip 安裝一個用來與 CounterFit 通訊的套件。

預設情況下，安裝套件後，電腦上的所有位置都可以使用它，這可能會引致套件版本方面的問題——例如，某個應用程式依賴某個版本的套件，而你為另一個應用程式安裝新版本後，該套件便無法正常運作。要解決這個問題，你可以使用 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，本質上就是放在專用資料夾中的 Python 副本；安裝 Pip 套件時，它們只會安裝到該資料夾。

> 💁 如果你使用 Raspberry Pi，就不需要在該裝置上設定虛擬環境來管理 Pip 套件，而是使用全域套件，因為 Grove 套件已由安裝指令碼全域安裝。

#### 工作 - 設定 Python 虛擬環境

設定 Python 虛擬環境，並安裝 CounterFit 所需的 Pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並進入新目錄：

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 現在執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你必須明確呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外亦安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 就會使用 Python 2，而不是 Python 3

1. 啟動虛擬環境：

    * 在 Windows 上：
        * 如果你使用命令提示字元，或透過 Windows Terminal 使用命令提示字元，請執行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用 PowerShell，請執行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > 如果你遇到系統禁止執行指令碼的錯誤，就需要設定合適的執行原則，以啟用指令碼執行。你可以先以管理員身分啟動 PowerShell，然後執行以下指令：

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            輸入 `Y` 以確認提示。然後重新啟動 PowerShell，再試一次。

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 這些指令應在你執行建立虛擬環境指令的同一個位置執行。你不需要進入 `.venv` 資料夾；你應在建立虛擬環境時所在的位置執行啟動指令，以及任何安裝套件或執行程式碼的指令。

1. 虛擬環境啟動後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出內容應包括以下內容：

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 你的 Python 版本可能不同——只要是 3.6 或以上版本便可以。如果不是，請刪除這個資料夾，安裝較新版本的 Python，然後再試一次。

1. 執行以下指令以安裝 CounterFit 所需的 Pip 套件。這些套件包括 CounterFit 主應用程式，以及 Grove 硬件的模擬介面。這些模擬介面讓你可以編寫程式碼，彷彿正在使用 Grove 生態系統中的實體感應器和致動器編程，但實際上連接的是虛擬 IoT 裝置。

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    這些 pip 套件只會安裝在虛擬環境中，在虛擬環境以外無法使用。

### 編寫程式碼

Python 虛擬環境準備就緒後，你便可以為「Hello World」應用程式編寫程式碼

#### 工作 - 編寫程式碼

建立一個 Python 應用程式，以在主控台輸出 `"Hello World"` 。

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

    > 💁 如果終端機傳回 `command not found` ，在 macOS 上表示 VS Code 尚未加入你的 PATH。你可以按照 [VS Code 文件中「從命令列啟動」一節的指示](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) 將 VS Code 加入 PATH，然後執行該指令。在 Windows 和 Linux 上，VS Code 預設會安裝到你的 PATH。

1. VS Code 啟動時會啟用 Python 虛擬環境。已選取的虛擬環境會顯示在底部狀態列：

    ![VS Code 顯示已選取的虛擬環境](../../../../../translated_images/zh-HK/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 啟動時終端機已在執行，該終端機就不會啟用虛擬環境。最簡單的做法是使用 <strong>終止使用中的終端機執行個體</strong> 按鈕關閉終端機：

    ![VS Code「終止使用中的終端機執行個體」按鈕](../../../../../translated_images/zh-HK/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    你可以查看終端機提示字元前面是否有虛擬環境名稱，以判斷終端機是否已啟用虛擬環境。例如，可能會顯示：

    ```sh
    (.venv) ➜  nightlight
    ```

    如果提示字元前面沒有 `.venv` ，終端機中的虛擬環境便未啟用。

1. 選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``，即可啟動新的 VS Code 終端機。新終端機會載入虛擬環境，並在終端機中顯示啟動環境的呼叫指令。提示字元前面亦會顯示虛擬環境名稱 (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 開啟 VS Code 檔案總管中的 `app.py` 檔案，並加入以下程式碼：

    ```python
    print('Hello World!')
    ```

    此 `print` 函式會將傳入的任何內容輸出到主控台。

1. 在 VS Code 終端機中執行以下指令，以執行 Python 應用程式：

    ```sh
    python app.py
    ```

    輸出內容會顯示以下內容：

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 你的「Hello World」程式成功了!

### 連接「硬件」

作為第二個「Hello World」步驟，你會執行 CounterFit 應用程式，並將程式碼連接到它。這相當於把 IoT 硬件插入開發套件。

#### 工作 - 連接「硬件」

1. 在 VS Code 終端機中，執行以下指令啟動 CounterFit 應用程式：

    ```sh
    counterfit
    ```

    應用程式會開始執行，並在網頁瀏覽器中開啟：

    ![The Counter Fit app running in a browser](../../../../../translated_images/zh-HK/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 在 `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    頂部加入以下程式碼 `CounterFitConnection` 此程式碼會匯入 `counterfit_connection` 類別；它來自 `counterfit-connection` 模組，而該模組則來自你之前安裝的 `127.0.0.1`pip 套件。然後，它會初始化與 CounterFit 應用程式的連線；該應用程式正在 (上執行。這是一個你可以用來存取本機電腦的 IP 位址 *，通常稱為*)，並使用連接埠 5000。

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 你需要選取 <strong>建立新的整合式終端機</strong> 按鈕來啟動新的 VS Code 終端機。這是因為 CounterFit 應用程式正在目前的終端機中執行。

    ![VS Code「建立新的整合式終端機」按鈕](../../../../../translated_images/zh-HK/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 在這個新終端機中，執行 `app.py` 檔案，做法與之前相同。CounterFit 的狀態會變成 <strong>已連線</strong> 而且 LED 會亮起。

    ![Counter Fit 顯示已連線](../../../../../translated_images/zh-HK/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 你可以在 [程式碼/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) 資料夾中找到這段程式碼。

😀 你成功連接到硬件了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->