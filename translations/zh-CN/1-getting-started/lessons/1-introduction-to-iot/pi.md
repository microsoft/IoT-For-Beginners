# Raspberry Pi

这款 [Raspberry Pi](https://raspberrypi.org) 是一台单板计算机。你可以使用各种设备和生态系统添加传感器和执行器；在本系列课程中，我们将使用名为 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)的硬件生态系统。你将为 Pi 编写代码，并使用 Python 访问 Grove 传感器。

![Raspberry Pi 4](../../../../../translated_images/zh-CN/raspberry-pi-4.fd4590d308c3d456.webp)

## 设置

如果你使用 Raspberry Pi 作为 IoT 硬件，有两种选择：你可以完成所有课程并直接在 Pi 上编写代码，也可以远程连接到一台“无头”Pi，并在电脑上编写代码。

开始之前，你还需要将 Grove Base Hat 连接到 Pi。

### 任务 - 设置

在 Pi 上安装 Grove Base Hat 并配置 Pi

1. 将 Grove Base Hat 连接到 Pi。Hat 上的插座与 Pi 上的所有 GPIO 引脚相对应，将其沿引脚滑到底，使其牢固地安装在底座上。它安装在 Pi 上方，将 Pi 覆盖起来。

    ![安装 Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. 决定要如何为 Pi 编写程序，然后前往下面相应的部分：

    * [直接在 Pi 上操作](#work-directly-on-your-pi)
    * [远程访问并为 Pi 编写代码](#remote-access-to-code-the-pi)

### 直接在 Pi 上操作

如果你想直接在 Pi 上操作，可以使用 Raspberry Pi OS 桌面版，并安装所需的所有工具。

#### 任务 - 直接在 Pi 上操作

将 Pi 设置为开发环境。

1. 按照 [Raspberry Pi 设置指南](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) 中的说明设置 Pi，并将其连接到键盘、/鼠标/和显示器，再连接到 WiFi 或以太网网络，并更新软件。

要使用 Grove 传感器和执行器为 Pi 编写程序，你需要安装编辑器，以便编写设备代码，还需要安装与 Grove 硬件交互所需的各种库和工具。

1. Pi 重启后，点击顶部菜单栏中的 <strong>终端</strong> 图标启动终端，或者选择 *菜单 -> 附件 -> 终端*

1. 运行以下命令，确保操作系统和已安装的软件均为最新版本：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. 运行以下命令，安装 Grove 硬件所需的所有库：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    首先安装 Git，并安装用于安装 Python 软件包的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 使用菜单重启 Pi，或在终端中运行以下命令：

    ```sh
    sudo reboot
    ```

1. Pi 重启后，重新启动终端并运行以下命令，以安装 [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - 这是你将用于编写 Python 设备代码的编辑器。

    ```sh
    sudo apt install code
    ```

    安装完成后，可以从顶部菜单打开 VS Code。

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. 安装 Pylance。这是一个为 VS Code 提供 Python 语言支持的扩展。有关如何在 VS Code 中安装此扩展的说明，请参阅 [Pylance 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 。

### 远程访问并为 Pi 编写代码

你无需直接在 Pi 上编写代码，而是可以让它以“无头”模式运行，也就是说不连接键盘、/鼠标/和显示器，然后使用 Visual Studio Code 在电脑上配置 Pi 并为其编写代码。

#### 设置 Pi OS

要远程编写代码，需要将 Pi OS 安装到 SD 卡上。

##### 任务 - 设置 Pi OS

设置无头 Pi OS。

1. 从 **Raspberry Pi Imager** 下载该工具，网址位于 [Raspberry Pi OS 软件页面](https://www.raspberrypi.org/software/) ，然后安装它

1. 将 SD 卡插入电脑；如有需要，请使用适配器

1. 启动 Raspberry Pi Imager

1. 在 Raspberry Pi Imager 中，选择 **CHOOSE OS** 按钮，然后选择 *Raspberry Pi OS (其他)*, 然后选择 *Raspberry Pi OS Lite (32 位)*

    ![已选择 Raspberry Pi OS Lite 的 Raspberry Pi Imager](../../../../../translated_images/zh-CN/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite 是不带桌面 UI 或基于 UI 的工具的 Raspberry Pi OS 版本。无头 Pi 不需要这些功能，因此安装包更小，启动速度也更快。

1. 选择 **CHOOSE STORAGE** 按钮，然后选择你的 SD 卡

1. 按 **Advanced Options** 打开高级选项 `Ctrl+Shift+X`。这些选项允许你在将 Raspberry Pi OS 写入 SD 卡之前进行一些预配置。

    1. 勾选 **Enable SSH** 复选框，并为 `pi` 用户设置密码。之后你将使用此密码登录 Pi。

    1. 如果计划通过 WiFi 连接到 Pi，请勾选 **Configure WiFi** 复选框，输入 WiFi SSID 和密码，并选择 WiFi 所在国家/地区。如果要使用以太网线，则无需进行此操作。请确保连接的网络与电脑所连接的网络相同。

    1. 勾选 **Set locale settings** 复选框，并设置所在国家/地区和时区

    1. 选择 **SAVE** 按钮

1. 选择 **WRITE** 按钮，将操作系统写入 SD 卡。如果使用 macOS，系统会要求你输入密码，因为用于写入磁盘映像的底层工具需要特权访问权限。

操作系统将写入 SD 卡。完成后，操作系统会弹出 SD 卡并通知你。将 SD 卡从电脑中取出，插入 Pi，为 Pi 接通电源，然后等待约 2 分钟，让它完成启动。

#### 连接到 Pi

下一步是远程访问 Pi。你可以使用 `ssh`，它适用于 macOS、Linux 和近期版本的 Windows。

##### 任务 - 连接到 Pi

远程访问 Pi。

1. 启动终端或命令提示符，然后输入以下命令以连接到 Pi：

    ```sh
    ssh pi@raspberrypi.local
    ```

    如果你使用的是较旧版本的 Windows，且没有安装 `ssh` ，则可以使用 OpenSSH。你可以在 [OpenSSH 安装文档](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. 中找到安装说明。连接到 Pi 后，它会要求你输入密码。

    通过 `<hostname>.local` 在网络上查找计算机是 Linux 和 Windows 最近才加入的功能。如果你使用 Linux 或 Windows，并遇到找不到主机名的错误，则需要安装其他软件来启用 ZeroConf 网络 (Apple 也将其称为 Bonjour):

    1. 如果你使用 Linux，请运行以下命令安装 Avahi：

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. 如果你使用 Windows，启用 ZeroConf 最简单的方法是安装 [适用于 Windows 的 Bonjour Print Services](http://support.apple.com/kb/DL999)。你也可以安装 [适用于 Windows 的 iTunes](https://www.apple.com/itunes/download/) 来获取较新版本的实用工具 (该工具没有独立版本).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. 输入你在 Raspberry Pi Imager 的 Advanced Options 中设置的密码

#### 在 Pi 上配置软件

连接到 Pi 后，需要确保操作系统为最新版本，并安装与 Grove 硬件交互所需的各种库和工具。

##### 任务 - 在 Pi 上配置软件

配置已安装的 Pi 软件并安装 Grove 库。

1. 在你的 `ssh` 会话中，运行以下命令以更新并重启 Pi：

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi 将进行更新并重启。Pi 重启后， `ssh` 会话将结束，因此等待约 30 秒后再重新连接。

1. 在重新连接的 `ssh` 会话中，运行以下命令以安装 Grove 硬件所需的所有库：

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    首先安装 Git，并安装用于安装 Python 软件包的 Pip。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 运行以下命令重启 Pi：

    ```sh
    sudo reboot
    ```

    该 `ssh` 会话将在 Pi 重启时结束。无需重新连接。

#### 配置 VS Code 以进行远程访问

配置好 Pi 后，你可以使用电脑上的 Visual Studio Code (VS Code) 连接到它。这是一款免费的开发文本编辑器，你将使用它编写 Python 设备代码。

##### 任务 - 配置 VS Code 以进行远程访问

安装所需软件并远程连接到 Pi。

1. 按照 [VS Code 文档](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. 中的说明 [VS Code Remote Development using SSH 文档](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) 安装所需组件

1. 按照相同的说明，将 VS Code 连接到 Pi

1. 连接后，按照 [管理扩展](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) 说明，将 [Pylance 扩展](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 远程安装到 Pi 上

## Hello world

开始学习一门新的编程语言或技术时，通常会创建一个“Hello World”应用——一个输出类似文本的小型应用 `"Hello World"` ，以表明所有工具均已正确配置。

Pi 上的 Hello World 应用将确保 Python 和 Visual Studio Code 已正确安装。

此应用将放在名为 `nightlight`的文件夹中，之后本作业的其他部分会使用不同代码重复利用该文件夹来构建夜灯应用。

### 任务 - Hello World

创建 Hello World 应用。

1. 启动 VS Code，可以直接在 Pi 上启动，也可以在电脑上启动并使用 Remote SSH 扩展连接到 Pi

1. 通过选择 *终端 -> 新建终端，或按下 `` CTRL+` ``。终端将在 `pi` 用户的主目录中打开。

1. 运行以下命令以创建代码目录，并在其中创建一个名为 `app.py` 的 Python 文件：

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. 通过选择 *文件 -> 打开...* 并选择 *nightlight* 文件夹，然后选择 <strong>确定</strong>

    ![VS Code 打开对话框中显示 nightlight 文件夹](../../../../../translated_images/zh-CN/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. 在 VS Code 资源管理器中打开 `app.py` 文件，并添加以下代码：

    ```python
    print('Hello World!')
    ```

    该 `print` 函数会将传入的任何内容打印到控制台。

1. 在 VS Code 终端中，运行以下命令来启动 Python 应用：

    ```sh
    python app.py
    ```

    > 💁 如果你除了 Python 3 还安装了 Python 2，可能需要显式调用 `python3` 来运行此代码 (最新版本)。如果你安装了 Python 2，那么调用 `python` 会使用 Python 2 而非 Python 3。默认情况下，最新版本的 Raspberry Pi OS 仅安装 Python 3。

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 你可以在 [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) 文件夹中找到此代码。

😀 你的“Hello World”程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->