# Raspberry Pi

這台 [Raspberry Pi](https://raspberrypi.org) 是一台單板電腦。您可以使用各種裝置和生態系統新增感測器和致動器；在本課程中，我們會使用名為 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)的硬體生態系統。您將為 Pi 撰寫程式，並使用 Python 存取 Grove 感測器。

![Raspberry Pi 4](../../../../../translated_images/zh-TW/raspberry-pi-4.fd4590d308c3d456.webp)

## 設定

如果您使用 Raspberry Pi 作為 IoT 硬體，有兩種選擇：您可以完成所有課程並直接在 Pi 上撰寫程式，也可以遠端連線至「無頭」Pi，並從電腦撰寫程式。

開始之前，您也需要將 Grove Base Hat 連接到 Pi。

### 任務－設定

在 Pi 上安裝 Grove Base Hat，並設定 Pi

1. 將 Grove Base Hat 連接到 Pi。Hat 上的插座會套在 Pi 的所有 GPIO 接腳上，沿著接腳一路向下滑動，穩固地安裝到底座上。它會覆蓋在 Pi 上方。

    ![安裝 Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. 決定您想如何為 Pi 撰寫程式，並前往下方相關章節：

    * [直接在 Pi 上操作](#work-directly-on-your-pi)
    * [遠端存取 Pi 並撰寫程式](#remote-access-to-code-the-pi)

### 直接在 Pi 上操作

如果您想直接在 Pi 上操作，可以使用 Raspberry Pi OS 桌面版，並安裝所需的所有工具。

#### 任務－直接在 Pi 上操作

設定 Pi 以進行開發。

1. 按照 [Raspberry Pi 設定指南](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) 設定 Pi，並連接鍵盤、/滑鼠/和螢幕，將它連接到 Wi-Fi 或乙太網路，並更新軟體。

若要使用 Grove 感測器和致動器為 Pi 撰寫程式，您需要安裝編輯器來撰寫裝置程式碼，還要安裝與 Grove 硬體互動的各種程式庫和工具。

1. Pi 重新啟動後，按一下頂端選單列上的 <strong>終端機</strong> 圖示，或選擇 *選單－> 附屬應用程式－> 終端機*

1. 執行以下命令，確保作業系統和已安裝的軟體都是最新版本：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. 執行以下命令，安裝 Grove 硬體所需的所有程式庫：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    這會先安裝 Git，以及用來安裝 Python 套件的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 使用選單重新啟動 Pi，或在終端機中執行以下命令：

    ```sh
    sudo reboot
    ```

1. Pi 重新啟動後，再次開啟終端機並執行以下命令以安裝 [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) －您將使用這個編輯器以 Python 撰寫裝置程式碼。

    ```sh
    sudo apt install code
    ```

    安裝完成後，您可以在頂端選單中找到 VS Code。

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. 安裝 Pylance。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 以瞭解如何在 VS Code 中安裝此擴充功能。

### 遠端存取 Pi 並撰寫程式

您不必直接在 Pi 上撰寫程式，也可以讓它以「無頭」模式執行，也就是不連接鍵盤、/滑鼠/和螢幕，並從電腦使用 Visual Studio Code 設定和撰寫程式。

#### 設定 Pi OS

若要遠端撰寫程式，必須先將 Pi OS 安裝到 SD 卡。

##### 任務－設定 Pi OS

設定無頭 Pi OS。

1. 下載 **Raspberry Pi Imager** ，可在 [Raspberry Pi OS 軟體頁面](https://www.raspberrypi.org/software/) 取得，並安裝它

1. 將 SD 卡插入電腦，必要時可使用轉接器

1. 啟動 Raspberry Pi Imager

1. 在 Raspberry Pi Imager 中，選取 **CHOOSE OS** 按鈕，然後選取 *Raspberry Pi OS (Other)*, 接著選取 *Raspberry Pi OS Lite (32-bit)*

    ![已選取 Raspberry Pi OS Lite 的 Raspberry Pi Imager](../../../../../translated_images/zh-TW/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite 是不含桌面 UI 或以 UI 為基礎之工具的 Raspberry Pi OS 版本。無頭 Pi 不需要這些功能，因此安裝檔較小，開機速度也更快。

1. 選取 **CHOOSE STORAGE** 按鈕，然後選取 SD 卡

1. 按下 **Advanced Options** 以開啟進階選項 `Ctrl+Shift+X`。這些選項可讓您在將 Raspberry Pi OS 寫入 SD 卡之前，先進行部分預先設定。

    1. 勾選 **Enable SSH** 核取方塊，並為 `pi` 使用者設定密碼。稍後您會使用這個密碼登入 Pi。

    1. 如果您打算透過 Wi-Fi 連接 Pi，請勾選 **Configure WiFi** 核取方塊，輸入 Wi-Fi SSID 和密碼，並選取 Wi-Fi 所在國家/地區。如果您會使用乙太網路線，就不必這麼做。請確認連線的網路與電腦所使用的網路相同。

    1. 勾選 **Set locale settings** 核取方塊，並設定您的國家/地區和時區

    1. 選取 **SAVE** 按鈕

1. 選取 **WRITE** 按鈕，將作業系統寫入 SD 卡。如果您使用 macOS，系統會要求您輸入密碼，因為用來寫入磁碟映像檔的底層工具需要特殊權限。

作業系統會寫入 SD 卡。完成後，作業系統會退出 SD 卡，並通知您。從電腦取出 SD 卡，插入 Pi，為 Pi 接上電源，然後等待約 2 分鐘，讓它完成開機。

#### 連線至 Pi

下一步是遠端存取 Pi。您可以使用 `ssh`，macOS、Linux 和近期版本的 Windows 都有提供此功能。

##### 任務－連線至 Pi

遠端存取 Pi。

1. 啟動終端機或命令提示字元，輸入以下命令以連線至 Pi：

    ```sh
    ssh pi@raspberrypi.local
    ```

    如果您使用的 Windows 版本較舊，且沒有安裝 `ssh` ，可以使用 OpenSSH。您可以在 [OpenSSH 安裝文件](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. 中找到安裝說明。這應該會連線至 Pi，並提示您輸入密碼。

    透過 `<hostname>.local` 在網路上尋找電腦，是 Linux 和 Windows 近期才加入的功能。如果您使用 Linux 或 Windows，並遇到找不到主機名稱的錯誤，就需要安裝額外軟體來啟用 ZeroConf 網路 (Apple 也稱其為 Bonjour):

    1. 如果您使用 Linux，請執行以下命令安裝 Avahi：

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. 如果您使用 Windows，啟用 ZeroConf 最簡單的方法是安裝 [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)。您也可以安裝 [iTunes for Windows](https://www.apple.com/itunes/download/) 以取得此工具較新的版本 (此工具沒有獨立版本).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. 輸入您在 Raspberry Pi Imager 的 Advanced Options 中設定的密碼

#### 在 Pi 上設定軟體

連線至 Pi 後，您需要確保作業系統是最新版本，並安裝與 Grove 硬體互動的各種程式庫和工具。

##### 任務－在 Pi 上設定軟體

設定已安裝的 Pi 軟體，並安裝 Grove 程式庫。

1. 在您的 `ssh` 工作階段中，執行以下命令更新 Pi，然後重新啟動：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi 將會更新並重新啟動。重新啟動 Pi 時， `ssh` 工作階段會結束；請等待約 30 秒，再重新連線。

1. 在重新連線後的 `ssh` 工作階段中，執行以下命令，安裝 Grove 硬體所需的所有程式庫：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    這會先安裝 Git，以及用來安裝 Python 套件的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 執行以下命令重新啟動 Pi：

    ```sh
    sudo reboot
    ```

    此 `ssh` 工作階段會在 Pi 重新啟動時結束。不需要重新連線。

#### 設定 VS Code 以供遠端存取

設定好 Pi 後，您可以使用 Visual Studio Code (（VS Code）) 從電腦連線至它。這是一款免費的開發用文字編輯器，您將使用它以 Python 撰寫裝置程式碼。

##### 任務－設定 VS Code 以供遠端存取

安裝所需軟體，並遠端連線至 Pi。

1. 按照 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. 中的說明 [VS Code Remote Development using SSH 文件](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) 安裝所需元件

1. 按照相同的說明，將 VS Code 連線至 Pi

1. 連線後，按照 [管理擴充功能](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) 的說明，安裝 [Pylance 擴充功能](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 並將它遠端安裝至 Pi

## Hello world

開始學習新的程式語言或技術時，通常會建立「Hello World」應用程式，也就是一個會輸出類似以下文字的小型應用程式 `"Hello World"` ，以確認所有工具都已正確設定。

Pi 的 Hello World 應用程式可確保 Python 和 Visual Studio Code 都已正確安裝。

此應用程式會放在名為 `nightlight`的資料夾中，之後本作業的其他部分會重複使用此資料夾中的程式碼來建立夜燈應用程式。

### 任務－Hello World

建立 Hello World 應用程式。

1. 在 Pi 上直接啟動 VS Code，或在電腦上啟動並使用 Remote SSH 擴充功能連線至 Pi

1. 選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``。它會在 `pi` 使用者的家目錄中開啟。

1. 執行下列命令以建立程式碼目錄，並在其中建立名為 `app.py` 的 Python 檔案：

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. 選取 *檔案 -> 開啟...* 並選取 *nightlight* 資料夾，然後選取 <strong>確定</strong>

    ![VS Code 開啟對話方塊中顯示 nightlight 資料夾](../../../../../translated_images/zh-TW/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. 開啟 `app.py` 檔案，並新增下列程式碼：

    ```python
    print('Hello World!')
    ```

    這個 `print` 函式會將傳入的任何內容印出到主控台。

1. 在 VS Code 終端機中，執行下列命令來執行 Python 應用程式：

    ```sh
    python app.py
    ```

    > 💁 如果除了 Python 3 之外也安裝了 Python 2，您可能需要明確呼叫 `python3` 來執行這段程式碼 (最新版本)。如果您安裝了 Python2，呼叫 `python` 會使用 Python 2，而非 Python 3。預設情況下，最新版本的 Raspberry Pi OS 只會安裝 Python 3。

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 您可以在 [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) 資料夾中找到這段程式碼。

😀 您的「Hello World」程式執行成功！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->