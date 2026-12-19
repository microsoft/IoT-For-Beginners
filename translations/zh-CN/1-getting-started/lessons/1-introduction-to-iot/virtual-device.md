# 虚拟单板计算机

无需购买 IoT 设备以及传感器和执行器，您可以使用计算机来模拟 IoT 硬件。 [CounterFit 项目](https://github.com/CounterFit-IoT/CounterFit) 它可以让您在本地运行一个应用来模拟传感器和执行器等 IoT 硬件，并通过本地 Python 代码访问这些传感器和执行器。编写这些代码的方式与使用实体硬件在 Raspberry Pi 上编写代码相同。

## 设置

要使用 CounterFit，您需要在计算机上安装一些免费的软件。

### 任务

安装所需的软件。

1. 安装 Python。有关说明，请参阅 [Python 下载页面](https://www.python.org/downloads/) 了解如何安装最新版本的 Python。

1. 安装 Visual Studio Code (VS Code)。您将使用此编辑器编写虚拟设备的 Python 代码。有关说明，请参阅 [VS Code 文档](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 了解如何安装 VS Code。

    > 💁 如果您更喜欢使用其他工具，也可以在这些课程中使用任何 Python IDE 或编辑器；不过，课程中的说明将基于 VS Code。

1. 安装 VS Code Pylance 扩展。此扩展可为 VS Code 提供 Python 语言支持。有关说明，请参阅 [Pylance 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 了解如何在 VS Code 中安装此扩展。

将在作业说明中的相应步骤提供安装和配置 CounterFit 应用的说明，因为它需要针对每个项目单独安装。

## Hello World

开始学习一种新的编程语言或技术时，通常会创建一个“Hello World”应用——一个可以输出类似以下文本的小应用 `"Hello World"` ，以确认所有工具均已正确配置。

用于虚拟 IoT 硬件的 Hello World 应用可确保你已正确安装 Python 和 Visual Studio Code。它还会连接到用于虚拟 IoT 传感器和执行器的 CounterFit。它不会使用任何硬件，只会通过连接来验证一切是否正常。

此应用将放在名为 `nightlight`的文件夹中，之后作业的其他部分会再次使用它，并通过不同的代码来构建夜灯应用。

### 配置 Python 虚拟环境

Python 的一项强大功能是能够安装 [Pip 包](https://pypi.org) ——这些是由其他人编写并发布到互联网上的代码包。只需一条命令，就可以在计算机上安装 Pip 包，然后在代码中使用它。你将使用 Pip 安装一个用于与 CounterFit 通信的包。

默认情况下，安装的包会在计算机上的所有位置都可用，这可能导致包版本问题，例如，一个应用依赖的某个版本会因你为另一个应用安装了新版而无法正常工作。为了解决这个问题，你可以使用 [Python 虚拟环境](https://docs.python.org/3/library/venv.html)，它本质上是存放在专用文件夹中的一份 Python 副本。安装 Pip 包时，包只会安装到该文件夹中。

> 💁 如果你使用的是 Raspberry Pi，那么无需在该设备上设置虚拟环境来管理 Pip 包，而是使用全局包，因为 Grove 包由安装脚本全局安装。

#### 任务 - 配置 Python 虚拟环境

配置 Python 虚拟环境，并安装 CounterFit 所需的 Pip 包。

1. 在终端或命令行中，选择任意位置，运行以下命令来创建并进入新目录：

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 现在运行以下命令，在 `.venv` 文件夹中创建虚拟环境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要明确调用 `python3` 来创建虚拟环境，以防除了 Python 3 之外还安装了 Python 2 (最新版本)。如果安装了 Python2，那么调用 `python` 将使用 Python 2，而不是 Python 3

1. 激活虚拟环境：

    * 在 Windows 上：
        * 如果你使用的是命令提示符，或 Windows Terminal 中的命令提示符，请运行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用的是 PowerShell，请运行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > 如果出现有关此系统已禁用脚本运行的错误，你需要通过设置适当的执行策略来启用脚本运行。为此，请以管理员身份启动 PowerShell，然后运行以下命令：

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            出现确认提示时，输入 `Y` 。然后重新启动 PowerShell，再试一次。

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 这些命令应在你运行创建虚拟环境命令时所在的位置执行。你无需进入 `.venv` 文件夹；你应始终在创建虚拟环境时所在的文件夹中运行激活命令，以及安装包或运行代码的命令。

1. 激活虚拟环境后，默认的 `python` 命令将运行用于创建虚拟环境的 Python 版本。运行以下命令查看版本：

    ```sh
    python --version
    ```

    输出应包含以下内容：

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 你的 Python 版本可能有所不同——只要是 3.6 或更高版本即可。如果不是，请删除此文件夹，安装较新版本的 Python，然后重试。

1. 运行以下命令，安装 CounterFit 所需的 Pip 包。这些包包括 CounterFit 主应用，以及用于 Grove 硬件的适配层。这些适配层让你可以像使用 Grove 生态系统中的实体传感器和执行器编写程序一样编写代码，但实际连接的是虚拟 IoT 设备。

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    这些 pip 包只会安装在虚拟环境中，在此环境之外不可用。

### 编写代码

Python 虚拟环境准备就绪后，你就可以编写“Hello World”应用的代码了

#### 任务 - 编写代码

创建一个 Python 应用，将 `"Hello World"` 输出到控制台。

1. 在终端或命令行中，运行以下命令，在虚拟环境内创建名为 `app.py`:

    * 的 Python 文件。在 Windows 上运行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上运行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中打开当前文件夹：

    ```sh
    code .
    ```

    > 💁 如果终端返回 `command not found` ，这表示 macOS 上的 VS Code 尚未添加到 PATH。你可以按照 [VS Code 文档中“从命令行启动”一节](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) 中的说明将 VS Code 添加到 PATH，然后运行该命令。在 Windows 和 Linux 上，VS Code 默认已添加到 PATH。

1. 启动 VS Code 后，它会激活 Python 虚拟环境。所选虚拟环境会显示在底部状态栏中：

    ![VS Code 显示已选中的虚拟环境](../../../../../translated_images/zh-CN/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 启动时终端已经在运行，那么该终端不会激活虚拟环境。最简单的做法是使用 <strong>终止活动终端实例</strong> 按钮关闭终端：

    ![VS Code“终止活动终端实例”按钮](../../../../../translated_images/zh-CN/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    如果终端已激活虚拟环境，可以从终端提示符前缀中的虚拟环境名称判断。例如，可能显示为：

    ```sh
    (.venv) ➜  nightlight
    ```

    如果提示符前面没有 `.venv` 作为前缀，则表示终端中的虚拟环境尚未激活。

1. 选择 *终端 -> 新建终端，或按 `` CTRL+` ``。新终端会加载虚拟环境，并在终端中显示相应的激活调用。提示符中也会显示虚拟环境的名称 (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 打开 VS Code 资源管理器中的 `app.py` 文件，并添加以下代码：

    ```python
    print('Hello World!')
    ```

    这个 `print` 函数会将传入的内容打印到控制台。

1. 在 VS Code 终端中运行以下命令，启动 Python 应用：

    ```sh
    python app.py
    ```

    输出中会显示以下内容：

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 你的“Hello World”程序运行成功!

### 连接“硬件”

作为第二步“Hello World”练习，你将运行 CounterFit 应用并将代码连接到它。这相当于将某些 IoT 硬件插入开发套件。

#### 任务 - 连接“硬件”

1. 在 VS Code 终端中，使用以下命令启动 CounterFit 应用：

    ```sh
    counterfit
    ```

    应用将开始运行，并在 Web 浏览器中打开：

    ![The Counter Fit app running in a browser](../../../../../translated_images/zh-CN/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 将以下代码添加到 `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    此代码导入 `CounterFitConnection` 类，该类来自 `counterfit_connection` 模块，而该模块来自你之前安装的 `counterfit-connection` pip 包。随后，它会初始化与运行在 `127.0.0.1`上的 CounterFit 应用的连接。这是一个 IP 地址，你可以始终通过它访问本地计算机 (通常称为 *localhost*)，使用的端口为 5000。

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 你需要通过选择 <strong>创建新的集成终端</strong> 按钮来启动新的 VS Code 终端。这是因为 CounterFit 应用正在当前终端中运行。

    ![VS Code“创建新的集成终端”按钮](../../../../../translated_images/zh-CN/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 在这个新终端中，像之前一样运行 `app.py` 文件。CounterFit 的状态将变为 <strong>已连接</strong> 并且 LED 会亮起。

    ![CounterFit 显示已连接](../../../../../translated_images/zh-CN/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 你可以在 [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) 文件夹中找到此代码。

😀 你已成功连接到硬件!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->