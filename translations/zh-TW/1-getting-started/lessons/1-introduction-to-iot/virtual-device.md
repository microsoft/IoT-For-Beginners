# 虛擬單板電腦

不必購買 IoT 裝置以及感測器和致動器，你可以使用電腦來模擬 IoT 硬體，而 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit) 可讓你在本機執行應用程式，以模擬感測器和致動器等 IoT 硬體，並透過本機 Python 程式碼存取這些感測器和致動器。這些程式碼的寫法與使用實體硬體在 Raspberry Pi 上撰寫的程式碼相同。

## 設定

若要使用 CounterFit，你需要在電腦上安裝一些免費軟體。

### 工作

安裝所需軟體。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) ，瞭解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。這是你將用來以 Python 撰寫虛擬裝置程式碼的編輯器。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，瞭解如何安裝 VS Code。

    > 💁 如果你有慣用的工具，也可以在這些課程中使用任何 Python IDE 或編輯器；不過，課程中的操作說明會以使用 VS Code 為準。

1. 安裝 VS Code 的 Pylance 擴充功能。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，瞭解如何在 VS Code 中安裝此擴充功能。

CounterFit 應用程式會依專案個別安裝，因此會在作業說明的適當時機提供安裝及設定指示。

## Hello world

開始使用新的程式語言或技術時，傳統上會建立「Hello World」應用程式，也就是會輸出類似下列文字的小型應用程式 `"Hello World"` ，以顯示所有工具都已正確設定。

虛擬 IoT 硬體的 Hello World 應用程式可確認你已正確安裝 Python 和 Visual Studio Code。它也會連線到 CounterFit，以使用虛擬 IoT 感測器和致動器。它不會使用任何硬體，只會透過連線確認一切運作正常。

這個應用程式會放在名為 `nightlight`的資料夾中，之後在本作業的後續部分會重複使用它，並加入不同的程式碼來建置夜燈應用程式。

### 設定 Python 虛擬環境

Python 的強大功能之一，是能夠安裝 [Pip 套件](https://pypi.org) ——這些是由其他人撰寫並發布到網際網路上的程式碼套件。你可以使用一個命令在電腦上安裝 Pip 套件，然後在程式碼中使用該套件。你將使用 Pip 安裝一個可與 CounterFit 通訊的套件。

根據預設，安裝套件後，該套件會在電腦上的所有位置都可使用，這可能會導致套件版本問題，例如某個應用程式相依於套件的某個版本，而你為另一個應用程式安裝新版本後，便會造成問題。若要解決這個問題，你可以使用 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，它本質上是存放在專用資料夾中的 Python 複本；安裝 Pip 套件時，套件只會安裝到該資料夾中。

> 💁 如果你使用的是 Raspberry Pi，就不需要在該裝置上設定虛擬環境來管理 Pip 套件，而是使用全域套件，因為 Grove 套件是由安裝程式指令碼全域安裝的。

#### 工作 - 設定 Python 虛擬環境

設定 Python 虛擬環境，並安裝 CounterFit 的 Pip 套件。

1. 在終端機或命令列中，選擇任意位置執行下列命令，以建立並進入新目錄：

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 接著執行下列命令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你必須明確呼叫 `python3` 來建立虛擬環境，以防除了 Python 3 之外也安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 就會使用 Python 2，而不是 Python 3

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

            > 如果你收到此系統已停用指令碼執行的錯誤，就需要設定適當的執行原則來啟用指令碼執行。你可以以系統管理員身分啟動 PowerShell，然後執行下列命令：

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            出現確認提示時，輸入 `Y` 。接著重新啟動 PowerShell，再試一次。

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 這些命令應該在你執行建立虛擬環境命令的同一個位置執行。你不需要進入 `.venv` 資料夾，應一律在建立虛擬環境時所在的資料夾中執行啟用命令，以及任何安裝套件或執行程式碼的命令。

1. 啟用虛擬環境後，預設的 `python` 命令會執行用來建立虛擬環境的 Python 版本。執行下列命令以查看版本：

    ```sh
    python --version
    ```

    輸出內容應包含以下資訊：

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 你的 Python 版本可能不同，只要是 3.6 或更高版本即可。如果不是，請刪除此資料夾、安裝較新的 Python 版本，然後再試一次。

1. 執行下列命令來安裝 CounterFit 的 Pip 套件。這些套件包含主要的 CounterFit 應用程式，以及 Grove 硬體的相容層。這些相容層可讓你撰寫程式碼時，彷彿正在使用 Grove 生態系統中的實體感測器和致動器進行程式設計，但實際連接的是虛擬 IoT 裝置。

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    這些 pip 套件只會安裝在虛擬環境中，在該環境之外無法使用。

### 撰寫程式碼

準備好 Python 虛擬環境後，你就可以撰寫「Hello World」應用程式的程式碼

#### 工作 - 撰寫程式碼

建立一個 Python 應用程式，將 `"Hello World"` 輸出到主控台。

1. 在終端機或命令列中，於虛擬環境內執行下列命令，以建立名為 `app.py`:

    * 在 Windows 上執行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上執行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中開啟目前的資料夾：

    ```sh
    code .
    ```

    > 💁 如果你的終端機傳回 `command not found` ，表示 VS Code 尚未加入 macOS 的 PATH。你可以依照 [VS Code 文件中從命令列啟動一節](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) 的指示，將 VS Code 加入 PATH，然後再執行該命令。在 Windows 和 Linux 上，VS Code 預設會安裝到 PATH 中。

1. VS Code 啟動時會啟用 Python 虛擬環境。選取的虛擬環境會顯示在底部狀態列：

    ![VS Code 顯示已選取的虛擬環境](../../../../../translated_images/zh-TW/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 啟動時 VS Code 終端機已在執行，該終端機就不會啟用虛擬環境。最簡單的做法是使用 <strong>終止作用中的終端機執行個體</strong> 按鈕關閉終端機：

    ![VS Code「終止作用中的終端機執行個體」按鈕](../../../../../translated_images/zh-TW/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    你可以從終端機提示字元前方是否有虛擬環境名稱，判斷終端機是否已啟用虛擬環境。例如，可能會顯示：

    ```sh
    (.venv) ➜  nightlight
    ```

    如果提示字元前方沒有 `.venv` ，表示終端機中的虛擬環境尚未啟用。

1. 選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``，以啟動新的 VS Code 終端機。新的終端機會載入虛擬環境，並在終端機中顯示啟用環境的呼叫命令。提示字元前方也會顯示虛擬環境的名稱 (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 開啟 VS Code 檔案總管中的 `app.py` 檔案，並加入下列程式碼：

    ```python
    print('Hello World!')
    ```

    「 `print` 函式會將傳入的任何內容輸出到主控台。

1. 在 VS Code 終端機中執行下列命令，以執行 Python 應用程式：

    ```sh
    python app.py
    ```

    輸出內容會如下所示：

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 你的「Hello World」程式已成功執行!

### 連線至「硬體」

作為第二個「Hello World」步驟，你將執行 CounterFit 應用程式，並將程式碼連線到該應用程式。這相當於將某些 IoT 硬體插入開發套件。

#### 工作 - 連線至「硬體」

1. 在 VS Code 終端機中，使用下列命令啟動 CounterFit 應用程式：

    ```sh
    counterfit
    ```

    應用程式會開始執行，並在網頁瀏覽器中開啟：

    ![The Counter Fit app running in a browser](../../../../../translated_images/zh-TW/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 在 `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    的最上方加入下列程式碼 `CounterFitConnection` 類別，該類別來自 `counterfit_connection` 模組，而此模組來自你先前安裝的 `counterfit-connection` pip 套件。接著，它會初始化與 CounterFit 應用程式的連線；該應用程式執行於 `127.0.0.1`，這是你隨時可以用來存取本機電腦的 IP 位址 (通常稱為 *localhost*)，並使用連接埠 5000。

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 你需要選取 <strong>建立新的整合式終端機</strong> 按鈕，以啟動新的 VS Code 終端機。這是因為 CounterFit 應用程式正在目前的終端機中執行。

    ![VS Code「建立新的整合式終端機」按鈕](../../../../../translated_images/zh-TW/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 在這個新終端機中，像先前一樣執行 `app.py` 檔案。CounterFit 的狀態會變更為 <strong>已連線</strong> ，而且 LED 會亮起。

    ![Counter Fit 顯示已連線](../../../../../translated_images/zh-TW/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 你可以在 [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) 資料夾中找到這段程式碼。

😀 你已成功連線至硬體!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->