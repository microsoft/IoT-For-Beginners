# Raspberry Pi

這部 [Raspberry Pi](https://raspberrypi.org) 是一部單板電腦。你可以透過各種裝置和生態系統新增感應器和致動器，而在本系列課程中，我們會使用名為 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)的硬件生態系統。你會使用 Python 編寫 Pi 程式，並存取 Grove 感應器。

![Raspberry Pi 4](../../../../../translated_images/zh-MO/raspberry-pi-4.fd4590d308c3d456.webp)

## 設定

如果你使用 Raspberry Pi 作為 IoT 硬件，有兩種選擇：你可以完成所有課程，並直接在 Pi 上編寫程式；或者將 Pi 設定為「無頭」模式，從電腦遠端連接並編寫程式。

開始之前，你亦需要將 Grove Base Hat 連接至 Pi。

### 任務 — 設定

在 Pi 上安裝 Grove base hat 並設定 Pi

1. 將 Grove base hat 連接至 Pi。Hat 上的插座會套在 Pi 的所有 GPIO 針腳上，沿着針腳一直滑到底，穩固地安裝在底座上。它會覆蓋在 Pi 上。

    ![安裝 Grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. 決定要如何為 Pi 編寫程式，然後前往以下相關章節：

    * [直接在 Pi 上操作](#work-directly-on-your-pi)
    * [遠端連接 Pi 並編寫程式](#remote-access-to-code-the-pi)

### 直接在 Pi 上操作

如果你想直接在 Pi 上操作，可以使用 Raspberry Pi OS 桌面版，並安裝所需的所有工具。

#### 任務 — 直接在 Pi 上操作

設定 Pi 以進行開發。

1. 按照 [Raspberry Pi 設定指南](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) 中的指示設定 Pi，並連接鍵盤/滑鼠/和螢幕，將 Pi 連接至 WiFi 或乙太網絡，並更新軟件。

要使用 Grove 感應器和致動器為 Pi 編寫程式，你需要安裝編輯器，以便編寫裝置程式碼，以及安裝與 Grove 硬件互動的各種程式庫和工具。

1. Pi 重新啟動後，按一下 <strong>終端機</strong> 圖示啟動終端機，或選擇 *選單 -> 配件 -> 終端機*

1. 執行以下指令，確保作業系統和已安裝的軟件均為最新版本：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. 執行以下指令，安裝 Grove 硬件所需的所有程式庫：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    首先會安裝 Git，以及用來安裝 Python 套件的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 使用選單重新啟動 Pi，或在終端機中執行以下指令：

    ```sh
    sudo reboot
    ```

1. Pi 重新啟動後，再次啟動終端機，並執行以下指令以安裝 [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ——你會使用這個編輯器以 Python 編寫裝置程式碼。

    ```sh
    sudo apt install code
    ```

    安裝完成後，可以從頂部選單開啟 VS Code。

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. 安裝 Pylance。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能說明文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安裝此擴充功能。

### 遠端連接 Pi 並編寫程式

你不一定要直接在 Pi 上編寫程式，也可以讓 Pi 以「無頭」模式運作，也就是不連接鍵盤/滑鼠/和螢幕，並使用 Visual Studio Code 在電腦上設定 Pi 及編寫程式。

#### 設定 Pi OS

要遠端編寫程式，需要將 Pi OS 安裝至 SD 卡。

##### 任務 — 設定 Pi OS

設定無頭模式的 Pi OS。

1. 下載 **Raspberry Pi Imager** ，前往 [Raspberry Pi OS 軟件頁面](https://www.raspberrypi.org/software/) 並安裝該程式

1. 將 SD 卡插入電腦，如有需要，請使用轉接器

1. 啟動 Raspberry Pi Imager

1. 在 Raspberry Pi Imager 中，選取 **CHOOSE OS** 按鈕，然後選取 *Raspberry Pi OS (Other)*, ，接着選取 *Raspberry Pi OS Lite (32-bit)*

    ![已選取 Raspberry Pi OS Lite 的 Raspberry Pi Imager](../../../../../translated_images/zh-MO/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite 是不含桌面介面或圖形介面工具的 Raspberry Pi OS 版本。無頭模式的 Pi 不需要這些功能；使用 Lite 版本可縮小安裝大小，並加快啟動速度。

1. 選取 **CHOOSE STORAGE** 按鈕，然後選取你的 SD 卡

1. 按下 **Advanced Options** 開啟進階選項 `Ctrl+Shift+X`。這些選項可讓你在將 Raspberry Pi OS 寫入 SD 卡之前，預先進行部分設定。

    1. 勾選 **Enable SSH** 核取方塊，並為 `pi` 使用者設定密碼。稍後登入 Pi 時會用到這個密碼。

    1. 如果你打算透過 WiFi 連接 Pi，請勾選 **Configure WiFi** 核取方塊，並輸入 WiFi SSID 和密碼，以及選取 WiFi 所在的國家或地區。如果你會使用乙太網絡線，則無需設定此項。請確保所連接的網絡與電腦使用的是同一個網絡。

    1. 勾選 **Set locale settings** 核取方塊，並設定所在國家或地區及時區

    1. 選取 **SAVE** 按鈕

1. 選取 **WRITE** 按鈕，將作業系統寫入 SD 卡。如果你使用 macOS，系統會要求你輸入密碼，因為用來寫入磁碟映像檔的底層工具需要特權存取權限。

作業系統會寫入 SD 卡。完成後，作業系統會退出 SD 卡，並通知你。從電腦取出 SD 卡，插入 Pi，為 Pi 接通電源，然後等待約 2 分鐘，讓 Pi 完成啟動。

#### 連接至 Pi

下一步是遠端存取 Pi。你可以使用 `ssh`；此功能適用於 macOS、Linux 和近期版本的 Windows。

##### 任務 — 連接至 Pi

遠端存取 Pi。

1. 啟動終端機或命令提示字元，然後輸入以下指令以連接至 Pi：

    ```sh
    ssh pi@raspberrypi.local
    ```

    如果你使用的 Windows 版本較舊，且未安裝 `ssh` ，可以使用 OpenSSH。你可以在 [OpenSSH 安裝說明文件](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. 中找到安裝指示。這樣應該可以連接至 Pi，並提示你輸入密碼。

    透過 `<hostname>.local` 在網絡上尋找電腦，是 Linux 和 Windows 相對近期才加入的功能。如果你使用 Linux 或 Windows，並遇到找不到主機名稱的錯誤，就需要安裝額外軟件以啟用 ZeroConf 網絡 (Apple 亦稱之為 Bonjour):

    1. 如果你使用 Linux，請執行以下指令安裝 Avahi：

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. 如果你使用 Windows，啟用 ZeroConf 最簡單的方法是安裝 [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)。你亦可以安裝 [iTunes for Windows](https://www.apple.com/itunes/download/) 以取得較新版本的工具 (該工具沒有獨立版本可供使用).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. 輸入你在 Raspberry Pi Imager 的 Advanced Options 中設定的密碼

#### 在 Pi 上設定軟件

連接至 Pi 後，你需要確保作業系統為最新版本，並安裝與 Grove 硬件互動的各種程式庫和工具。

##### 任務 — 在 Pi 上設定軟件

設定已安裝的 Pi 軟件，並安裝 Grove 程式庫。

1. 在你的 `ssh` 工作階段中，執行以下指令以更新 Pi，然後重新啟動：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi 會進行更新並重新啟動。Pi 重新啟動時， `ssh` 工作階段會結束；請等待約 30 秒，然後重新連接。

1. 在重新連接的 `ssh` 工作階段中，執行以下指令，安裝 Grove 硬件所需的所有程式庫：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    首先會安裝 Git，以及用來安裝 Python 套件的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 執行以下指令重新啟動 Pi：

    ```sh
    sudo reboot
    ```

    你的 `ssh` 工作階段會在 Pi 重新啟動時結束，無需重新連接。

#### 設定 VS Code 以供遠端存取

設定好 Pi 後，你可以使用 Visual Studio Code (VS Code) 從電腦連接至 Pi。這是一款免費的開發者文字編輯器，你會使用它以 Python 編寫裝置程式碼。

##### 任務 — 設定 VS Code 以供遠端存取

安裝所需軟件，並遠端連接至 Pi。

1. 按照 [VS Code 說明文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. 中的指示操作，並參閱 [使用 SSH 進行 VS Code 遠端開發說明文件](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) 以安裝所需元件

1. 按照相同指示，將 VS Code 連接至 Pi

1. 連接後，按照 [管理擴充功能](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) 的指示，將 [Pylance 擴充功能](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 遠端安裝至 Pi

## Hello world

開始學習新的程式語言或技術時，傳統上會建立一個「Hello World」應用程式——一個會輸出類似以下文字的小型應用程式 `"Hello World"` ，以顯示所有工具均已正確設定。

Pi 上的 Hello World 應用程式可確保你已正確安裝 Python 和 Visual Studio Code。

此應用程式會放在名為 `nightlight`的資料夾中，並會在本作業的後續部分重複使用，配合不同程式碼來建立夜燈應用程式。

### 任務 — Hello World

建立 Hello World 應用程式。

1. 直接在 Pi 上啟動 VS Code，或在電腦上啟動，並使用 Remote SSH 擴充功能連接至 Pi

1. 透過選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``。終端機會在 `pi` 使用者的主目錄中開啟。

1. 執行以下指令，建立一個存放程式碼的資料夾，並在該資料夾中建立一個名為 `app.py` 的 Python 檔案：

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. 在 VS Code 中開啟此資料夾，方法是選取 *檔案 -> 開啟...* ，然後選取 *nightlight* 資料夾，再選取 <strong>確定</strong>

    ![顯示 nightlight 資料夾的 VS Code 開啟對話方塊](../../../../../translated_images/zh-MO/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. 在 VS Code 檔案總管中開啟 `app.py` 檔案，並加入以下程式碼：

    ```python
    print('Hello World!')
    ```

    這個 `print` 函式會將傳入的任何內容輸出至主控台。

1. 在 VS Code 終端機中執行以下指令，以執行 Python 應用程式：

    ```sh
    python app.py
    ```

    > 💁 如果除了最新版本的 Python 3 外，還安裝了 Python 2，你可能需要明確呼叫 `python3` 來執行這段程式碼 (最新版本)。如果你安裝了 Python2，呼叫 `python` 時會使用 Python 2，而非 Python 3。根據預設，最新版本的 Raspberry Pi OS 只會安裝 Python 3。

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 你可以在以下位置找到這段程式碼： [程式碼/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) 資料夾。

😀 你的「Hello World」程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->