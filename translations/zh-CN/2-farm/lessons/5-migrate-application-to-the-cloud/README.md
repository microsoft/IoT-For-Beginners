# 将应用程序逻辑迁移到云端

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-9.dfe99c8e891f48e1.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。


本课是以下课程的一部分 [物联网初学者项目 2：数字农业系列课程](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用无服务器代码控制物联网设备](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## 简介

在上一课中，你学习了如何将植物土壤湿度监测和继电器控制连接到基于云的物联网服务。下一步是将控制继电器定时的服务器代码迁移到云端。在本课中，你将学习如何使用无服务器函数来实现这一点。

本课将涵盖：

* [什么是无服务器？](#what-is-serverless)
* [创建无服务器应用程序](#create-a-serverless-application)
* [创建 IoT Hub 事件触发器](#create-an-iot-hub-event-trigger)
* [从无服务器代码发送直接方法请求](#send-direct-method-requests-from-serverless-code)
* [将无服务器代码部署到云端](#deploy-your-serverless-code-to-the-cloud)

## 什么是无服务器？

无服务器（或无服务器计算）是指创建小段代码，并在不同类型的事件发生时在云端运行这些代码。事件发生后，代码就会运行，并接收有关该事件的数据。这些事件可能来自许多不同的来源，包括 Web 请求、放入队列的消息、数据库中的数据更改，或物联网设备发送到物联网服务的消息。

![物联网服务向无服务器服务发送事件，由多个函数同时运行并处理所有事件](../../../../../translated_images/zh-CN/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 如果你以前使用过数据库触发器，可以把它理解为同一回事：代码由某个事件触发，例如插入一行数据。

![同时发送大量事件时，无服务器服务会扩展，以便同时运行并处理所有事件](../../../../../translated_images/zh-CN/serverless-scaling.f8c769adf0413fd1.webp)

只有事件发生时，代码才会运行；其他时候，代码不会持续运行。事件发生后，代码会被加载并运行。这使得无服务器具有很强的扩展性——如果许多事件同时发生，云服务提供商就可以在其可用的服务器上，按需同时运行任意多个函数。这种方式的缺点是，如果你需要在不同事件之间共享信息，就必须将信息保存到数据库等位置，而不能只将其存储在内存中。

你的代码会编写为一个函数，并将事件详细信息作为参数传入。你可以使用多种编程语言编写这些无服务器函数。

> 🎓 无服务器也称为函数即服务 (FaaS) 因为每个事件触发器都是通过代码中的一个函数实现的。

尽管名称中有“无服务器”，但无服务器确实会使用服务器。之所以这样命名，是因为作为开发人员，你不必关心运行代码所需的服务器；你只需关心代码能否在事件发生时运行。云服务提供商提供无服务器 <em>运行时</em> 负责管理服务器分配、网络、存储、CPU、内存以及运行代码所需的一切资源。这种模式意味着你无需按服务器付费，因为服务并没有专属服务器。相反，你只需为代码的运行时间和使用的内存量付费。

> 💰 无服务器是云端运行代码最经济的方式之一。例如，在撰写本文时，某云服务提供商允许所有无服务器函数每月合计执行 1,000,000 次后才开始收费，此后每$1,000,000 次执行收费 0.20 美元。代码未运行时，你无需付费。

对于物联网开发人员来说，无服务器模式非常理想。你可以编写一个函数，在连接到云托管物联网服务的任何物联网设备发送消息时调用它。你的代码会处理发送的所有消息，但只会在需要时运行。

✅ 回顾一下你编写的服务器代码，它通过 MQTT 监听消息。如何使用无服务器在云端运行这段代码？你认为需要如何修改代码才能支持无服务器计算？

> 💁 除了运行代码之外，无服务器模式也正扩展到其他云服务。例如，云端提供无服务器数据库，并采用无服务器定价模式，你只需为对数据库执行的请求付费，例如查询或插入操作；费用通常根据处理请求所需的工作量计算。例如，按主键查询一行的费用会低于涉及多个表、返回数千行的复杂操作。

## 创建无服务器应用程序

Microsoft 的无服务器计算服务称为 Azure Functions。

![Azure Functions 徽标](../../../../../translated_images/zh-CN/azure-functions-logo.1cfc8e3204c9c44a.webp)

下面的短视频概述了 Azure Functions

[![Azure Functions 概览视频](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 点击上方图片观看视频

✅ 花点时间了解一下，并阅读以下文档中对 Azure Functions 的概述： [Microsoft Azure Functions 文档](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

要编写 Azure Functions，首先要使用你选择的语言创建一个 Azure Functions 应用。Azure Functions 开箱即支持 Python、JavaScript、TypeScript、C##、F##、Java 和 PowerShell。本课将介绍如何使用 Python 编写 Azure Functions 应用。

> 💁 Azure Functions 还支持自定义处理程序，因此你可以使用任何支持 HTTP 请求的语言编写函数，包括 COBOL 等较老的语言。

Functions 应用由一个或多个 <em>触发器</em> 组成——这些函数会响应事件。一个 Functions 应用中可以有多个触发器，并且它们共享通用配置。例如，你可以在 Functions 应用的配置文件中设置 IoT Hub 的连接详细信息，应用中的所有函数都可以使用这些信息来连接并监听事件。

### 任务 - 安装 Azure Functions 工具

> 撰写本文时，Azure Functions 代码工具尚不能在 Apple Silicon 上与 Python 项目完全兼容。你需要改用基于 Intel 的 Mac、Windows PC 或 Linux PC。

Azure Functions 的一大优势是可以在本地运行。云端使用的同一个运行时也可以在你的计算机上运行，这样你就能编写响应物联网消息的代码，并在本地运行。你甚至可以在处理事件时调试代码。对代码满意后，就可以将其部署到云端。

Azure Functions 工具以 CLI 的形式提供，称为 Azure Functions Core Tools。

1. 按照以下文档中的说明安装 Azure Functions Core Tools： [Azure Functions Core Tools 文档](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. 安装适用于 VS Code 的 Azure Functions 扩展。此扩展支持创建、调试和部署 Azure Functions。有关说明，请参阅 [Azure Functions 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) 了解如何在 VS Code 中安装此扩展。

将 Azure Functions 应用部署到云端时，需要使用少量云存储来存放应用程序文件、日志文件等内容。在本地运行 Functions 应用时，仍然需要连接到云存储，但你可以使用名为 [Azurite](https://github.com/Azure/Azurite)的存储模拟器，而不必使用实际的云存储。它在本地运行，但模拟云存储。

> 🎓 在 Azure 中，Azure Functions 使用的存储是 Azure Storage 帐户。这些帐户可以存储文件、Blob、表中的数据或队列中的数据。多个应用可以共享一个存储帐户，例如 Functions 应用和 Web 应用。

1. Azurite 是一个 Node.js 应用，因此你需要安装 Node.js。你可以在以下网站找到下载和安装说明： [Node.js 网站](https://nodejs.org/)。如果你使用的是 Mac，也可以通过 [Homebrew](https://formulae.brew.sh/formula/node).

1. 使用以下命令安装 Azurite (`npm` 是在安装 Node.js 时一并安装的工具):

    ```sh
    npm install -g azurite
    ```

1. 创建一个名为 `azurite` 的文件夹，供 Azurite 用来存储数据：

    ```sh
    mkdir azurite
    ```

1. 运行 Azurite，并将这个新文件夹传递给它：

    ```sh
    azurite --location azurite
    ```

    Azurite 存储模拟器将启动，并准备好供本地 Functions 运行时连接。

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### 任务 - 创建 Azure Functions 项目

可以使用 Azure Functions CLI 创建新的 Functions 应用。

1. 为 Functions 应用创建一个文件夹并进入该文件夹。将其命名为 `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. 在此文件夹中创建 Python 虚拟环境：

    ```sh
    python3 -m venv .venv
    ```

1. 激活虚拟环境：

    * 在 Windows 上：
        * 如果你使用命令提示符，或通过 Windows Terminal 使用命令提示符，请运行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用 PowerShell，请运行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * 在 macOS 或 Linux 上，运行：

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 这些命令应在你运行创建虚拟环境命令时所在的同一位置执行。你无需进入 `.venv` 文件夹；始终应在创建虚拟环境时所在的文件夹中运行激活命令，以及安装软件包或运行代码的命令。

1. 运行以下命令，在此文件夹中创建 Functions 应用：

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    这将在当前文件夹中创建三个文件：

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. 该 `local.settings.json` 文件包含 Functions 应用将使用的存储帐户设置。默认情况下，此设置为空，因此需要设置。若要连接到 Azurite 本地存储模拟器，请将此值设为：

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. 使用 requirements 文件安装所需的 Pip 软件包：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 所需的 Pip 软件包必须列在此文件中，这样 Functions 应用部署到云端时，运行时才能确保安装正确的软件包。

1. 要测试一切是否正常工作，可以启动 Functions 运行时。运行以下命令即可：

    ```sh
    func start
    ```

    你会看到运行时启动，并报告找不到任何作业函数 (触发器).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ 如果收到防火墙通知，请授予 `func` 应用程序读取和写入网络的权限。

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > 只要 Functions 应用能正常启动并列出正在运行的函数，就可以忽略这些警告。如 [Microsoft Docs 问答中的这个问题](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) 所述，可以忽略此警告。

1. 按 `ctrl+c`.

1. 停止 Functions 应用。

    ```sh
    code .
    ```

    在 VS Code 中打开当前文件夹：你可以先打开 VS Code，再打开此文件夹；也可以运行以下命令：

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![此通知](../../../../../translated_images/zh-CN/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. 确保 VS Code 终端中的 Python 虚拟环境正在运行。如有必要，请先终止它，然后重新启动。

## 创建 IoT Hub 事件触发器

Functions 应用是无服务器代码的外壳。若要响应 IoT Hub 事件，可以向此应用添加 IoT Hub 触发器。此触发器需要连接到发送到 IoT Hub 的消息流并对其作出响应。若要获取此消息流，触发器需要连接到 IoT Hub 的 <em>事件中心兼容终结点</em>.

IoT Hub 基于另一项名为 Azure Event Hubs 的 Azure 服务。Event Hubs 是一项允许你发送和接收消息的服务，而 IoT Hub 在此基础上添加了 IoT 设备相关功能。连接到 IoT Hub 并读取消息的方式，与使用 Event Hubs 时相同。

✅ 做一些调查：阅读 [Azure Event Hubs 文档](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)中的 Event Hubs 概述。其基本功能与 IoT Hub 有何异同？

IoT 设备要连接到 IoT Hub，必须使用一个密钥，以确保只有获准的设备才能连接。连接以读取消息时也是如此；你的代码需要一个包含密钥以及 IoT Hub 详细信息的连接字符串。

> 💁 你获取的默认连接字符串具有 **iothubowner** 权限，这会让使用它的任何代码拥有 IoT Hub 的完整权限。理想情况下，你应使用所需的最低权限进行连接。下一课将介绍这一点。

触发器连接后，每当有消息发送到 IoT Hub，就会调用函数中的代码，而不论消息来自哪个设备。消息会作为参数传递给触发器。

### 任务 - 获取事件中心兼容终结点连接字符串

1. 在 VS Code 终端中运行以下命令，以获取 IoT Hub 事件中心兼容终结点的连接字符串：

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你用于 IoT Hub 的名称。

1. 在 VS Code 中，打开 `local.settings.json` 文件。在 `Values` 部分中添加以下值：

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    将 `<connection string>` 替换为上一步中的值。你需要在上一行后添加逗号，使其成为有效的 JSON。

### 任务 - 创建事件触发器

现在可以创建事件触发器了。

1. 在 VS Code 终端中，从 `soil-moisture-trigger` 文件夹内运行以下命令：

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    这会创建一个名为 `iot-hub-trigger`的新 Function。该触发器将连接到 IoT Hub 上的事件中心兼容终结点，因此可以使用事件中心触发器。没有专门的 IoT Hub 触发器。

这会在 `soil-moisture-trigger` 文件夹中创建一个名为 `iot-hub-trigger` 的文件夹，其中包含此函数。此文件夹中将包含以下文件：

* `__init__.py` - 这是包含触发器的 Python 代码文件，它使用标准的 Python 文件命名约定将此文件夹变成 Python 模块。

    此文件将包含以下代码：

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    触发器的核心是 `main` 函数。正是这个函数接收来自 IoT Hub 的事件并被调用。此函数有一个名为 `event` 的参数，其中包含一个 `EventHubEvent`。每当有消息发送到 IoT Hub，就会调用此函数，并将该消息作为 `event`传入，同时还会传入一些属性，这些属性与你在上一课中看到的注释相同。

    The core of this function logs the event.

* `function.json` - 其中包含触发器的配置。主要配置位于名为 `bindings`的部分中。绑定是 Azure Functions 与其他 Azure 服务之间连接的术语。此函数具有指向事件中心的输入绑定——它连接到事件中心并接收数据。

    > 💁 你也可以使用输出绑定，将函数的输出发送到另一项服务。例如，你可以添加指向数据库的输出绑定，并从函数返回 IoT Hub 事件，这样事件就会自动插入数据库。

    ✅ 做一些调查：阅读 [Azure Functions 触发器和绑定概念文档](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    中的 `bindings` 部分包含绑定的配置。需要关注的值包括：

  * `"type": "eventHubTrigger"` - 此项告知函数需要侦听来自事件中心的事件
  * `"name": "events"` - 这是事件中心事件所使用的参数名称。它与 Python 代码中 `main` 函数的参数名称相匹配。
  * `"direction": "in"` - 这是一个输入绑定，来自事件中心的数据会传入函数
  * `"connection": ""` - 此项定义用于读取连接字符串的设置名称。在本地运行时，会从 `local.settings.json` 文件中读取此设置。

    > 💁 连接字符串不能存储在 `function.json` 文件中，必须从设置中读取。这是为了防止你意外泄露连接字符串。

1. 由于 [Azure Functions 模板中的一个 bug](https://github.com/Azure/azure-functions-templates/issues/1250)， `function.json` 的 `cardinality` 字段的值不正确。请将此字段从 `many` 更改为 `one`:

    ```json
    "cardinality": "one",
    ```

1. 更新 `"connection"` 的值，使其指向你添加到 `function.json` 文件中的新值： `local.settings.json` 文件：

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 请记住——这里需要指向设置，而不是包含实际的连接字符串。

1. 连接字符串包含 `eventHubName` 值，因此 `function.json` 文件中的此值需要清空。请将此值更新为空字符串：

    ```json
    "eventHubName": "",
    ```

### 任务 - 运行事件触发器

1. 确保 IoT Hub 事件监视器未在运行。如果它与 Functions 应用同时运行，Functions 应用将无法连接并使用事件。

    > 💁 多个应用可以使用不同的 <em>使用者组</em>. 连接到 IoT Hub 终结点。后续课程会介绍这些内容。

1. 若要运行 Functions 应用，请在 VS Code 终端中运行以下命令

    ```sh
    func start
    ```

    Functions 应用将启动，并发现 `iot-hub-trigger` 函数。然后它会处理过去一天内已发送到 IoT Hub 的所有事件。

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    每次调用函数时，输出都会以一个 `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` 块包围，这样你就可以看到每次函数调用处理了多少条消息。

1. 确保 IoT 设备正在运行，你会看到新的土壤湿度消息出现在 Functions 应用中。

1. 停止并重新启动 Functions 应用。你会看到它不会再次处理之前的消息，只会处理新消息。

> 💁 VS Code 也支持对 Functions 进行调试。你可以点击每行代码开头旁边的边框来设置断点，也可以将光标置于某行代码上并选择 *运行 -> 切换断点*, ，或按 `F9`。你可以通过选择 *运行 -> 开始调试*, 、按 `F5`，或选择 <em>运行和调试</em> 窗格并选择 <strong>开始调试</strong> 按钮来启动调试器。这样就可以查看正在处理的事件的详细信息。

#### 故障排除

* 如果遇到以下错误：

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    请检查 Azurite 是否正在运行，并确认你已在 `AzureWebJobsStorage` 文件中将 `local.settings.json` 设置为 `UseDevelopmentStorage=true`.

* 如果遇到以下错误：

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    请检查你是否已在 `cardinality` 文件中将 `function.json` 设置为 `one`.

* 如果遇到以下错误：

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    请检查你是否已在 `eventHubName` 文件中将 `function.json` 设置为空字符串。

## 从无服务器代码发送直接方法请求

到目前为止，你的 Functions 应用一直通过事件中心兼容终结点侦听来自 IoT Hub 的消息。现在需要向 IoT 设备发送命令。这需要通过 <em>注册表管理器</em>. 注册表管理器是一种工具，可用于查看注册到 IoT Hub 的设备，并通过发送云到设备消息、直接方法请求或更新设备孪生来与这些设备通信。你还可以使用它在 IoT Hub 中注册、更新或删除 IoT 设备。

若要连接到注册表管理器，你需要一个连接字符串。

### 任务 - 获取注册表管理器连接字符串

1. 若要获取连接字符串，请运行以下命令：

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你用于 IoT Hub 的名称。

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. 在 VS Code 中，打开 `local.settings.json` 文件。在 `Values` 部分中添加以下值：

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    将 `<connection string>` 替换为上一步中的值。你需要在上一行后添加逗号，使其成为有效的 JSON。

### 任务 - 向设备发送直接方法请求

1. 注册表管理器的 SDK 可通过 Pip 包获取。将以下行添加到 `requirements.txt` 文件中，以添加对此包的依赖项：

    ```sh
    azure-iot-hub
    ```

1. 确保 VS Code 终端已激活虚拟环境，然后运行以下命令来安装 Pip 包：

    ```sh
    pip install -r requirements.txt
    ```

1. 将以下导入项添加到 `__init__.py` 文件中：

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    这会导入一些系统库，以及用于与注册表管理器交互并发送直接方法请求的库。

1. 删除 `main` 方法中的代码，但保留方法本身。

1. 在 `main` 方法中添加以下代码：

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    此代码会提取事件正文，其中包含 IoT 设备发送的 JSON 消息。

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. 在这段代码下方添加以下代码：

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    此代码从消息中获取土壤湿度。然后检查土壤湿度，并根据其数值，为 `relay_on` 或 `relay_off` 直接方法请求创建一个辅助类。方法请求不需要负载，因此会发送一个空的 JSON 文档。

1. 在这段代码下方添加以下代码：

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    此代码从 `REGISTRY_MANAGER_CONNECTION_STRING` 文件加载 `local.settings.json` 。此文件中的值可作为环境变量使用，并且可以通过 `os.environ` 函数读取；该函数会返回包含所有环境变量的字典。

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. 在此下方添加以下代码：

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    此代码会指示注册表管理器将直接方法请求发送到发送遥测数据的设备。

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. 运行 Functions 应用，并确保 IoT 设备正在发送数据。你会看到消息正在处理，直接方法请求正在发送。将土壤湿度传感器移入和移出土壤，观察数值变化以及继电器的开启和关闭。

> 💁 你可以在 [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) 文件夹中找到此代码。

## 将无服务器代码部署到云端

现在代码已在本地正常运行，下一步是将 Functions App 部署到云端。

### 任务 - 创建云资源

你的 Functions 应用需要部署到 Azure 中的 Functions App 资源，该资源位于你为 IoT Hub 创建的资源组中。你还需要在 Azure 中创建一个存储帐户，以取代当前在本地运行的模拟存储帐户。

1. 运行以下命令以创建存储帐户：

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    将 `<storage_name>` 替换为你的存储帐户名称。此名称会成为用于访问存储帐户的 URL 的一部分，因此必须全局唯一。名称只能使用小写字母和数字，不能包含其他字符，且长度最多为 24 个字符。可以使用类似 `sms` 这样的名称，并在末尾添加唯一标识符，例如一些随机词或你的姓名。

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. 运行以下命令以创建 Function App：

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    将 `<location>` 替换为你在上一课创建资源组时使用的位置。

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### 任务 - 上传应用程序设置

开发 Functions App 时，你将一些设置存储在 `local.settings.json` 文件中，用于保存 IoT Hub 的连接字符串。这些设置需要写入 Azure 中 Functions App 的应用程序设置，以便代码能够使用它们。

> 🎓 `local.settings.json` 文件仅用于本地开发设置，不应将其提交到 GitHub 等源代码管理系统。部署到云端后，应使用应用程序设置。应用程序设置是云端托管的键/值对，代码或运行时连接到 IoT Hub 时，会从环境变量中读取这些设置。

1. 运行以下命令，在 Functions App 的应用程序设置中设置 `IOT_HUB_CONNECTION_STRING` 设置：

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    将 `<functions_app_name>` 替换为你为 Functions App 使用的名称。

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. 重复上述步骤，但将 `REGISTRY_MANAGER_CONNECTION_STRING` 的值设为 `local.settings.json` 文件中的相应值。

运行这些命令时，它们还会输出函数应用的所有应用程序设置列表。你可以用它检查设置的值是否正确。

> 💁 你会看到 `AzureWebJobsStorage`已设置了一个值。在你的 `local.settings.json` 文件中，此处设置的值用于本地存储模拟器。创建 Functions App 时，你将存储帐户作为参数传入，该值会自动设置到此项中。

### 任务 - 将 Functions App 部署到云端

现在 Functions App 已准备就绪，可以部署代码了。

1. 在 VS Code 终端中运行以下命令，以发布 Functions App：

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    将 `<functions_app_name>` 替换为你为 Functions App 使用的名称。

代码将打包并发送到 Functions App，在那里进行部署并启动。控制台会输出大量信息，最后显示部署确认信息和已部署函数的列表。在本例中，列表中只有触发器。

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

确保 IoT 设备正在运行。通过调整土壤湿度或将传感器移入和移出土壤来改变湿度。土壤湿度变化时，你会看到继电器开启和关闭。

---

## 🚀 挑战

在上一课中，你通过在继电器开启期间以及关闭后的一小段时间内取消订阅 MQTT 消息，来控制继电器的运行时间。在这里无法使用这种方法——你不能取消订阅 IoT Hub 触发器。

思考一下可以在 Functions App 中处理此问题的不同方法。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## 复习与自学

* 在以下页面了解无服务器计算： [维基百科上的无服务器计算页面](https://wikipedia.org/wiki/Serverless_computing)
* 阅读有关在 Azure 中使用无服务器的内容，其中还包含更多示例： [Azure 博客文章：为 IoT 需求采用无服务器架构](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* 在以下频道了解更多有关 Azure Functions 的信息： [Azure Functions YouTube 频道](https://www.youtube.com/c/AzureFunctions)

## 作业

[添加手动继电器控制](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->