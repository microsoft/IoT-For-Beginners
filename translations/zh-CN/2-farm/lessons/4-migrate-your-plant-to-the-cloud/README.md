# 将你的植物迁移到云端

![本课的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-8.3f21f3c11159e6a0.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

本课是以下课程的一部分 [IoT for Beginners 项目 2：数字农业系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用 Azure IoT Hub 将设备连接到云端](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## 简介

在上一课中，你学习了如何将植物连接到 MQTT 代理，并从本地运行的服务器代码控制继电器。这构成了联网自动浇水系统的核心，此类系统既适用于家中的单株植物，也适用于商业农场。

IoT 设备通过公共 MQTT 代理进行通信，以演示相关原理，但这并不是最可靠或最安全的方式。在本课中，你将了解云，以及公共云服务提供的 IoT 功能。你还将学习如何将植物从公共 MQTT 代理迁移到这些云服务之一。

本课将介绍：

* [什么是云？](#what-is-the-cloud)
* [创建云订阅](#create-a-cloud-subscription)
* [云 IoT 服务](#cloud-iot-services)
* [在云端创建 IoT 服务](#create-an-iot-service-in-the-cloud)
* [与 IoT Hub 通信](#communicate-with-iot-hub)
* [将设备连接到 IoT 服务](#connect-your-device-to-the-iot-service)

## 什么是云？

在云出现之前，如果一家公司想要为员工提供服务 (例如数据库或文件存储)，或为公众提供服务 (例如网站)，就需要建造并运行数据中心。数据中心可能只是一个放着少量计算机的房间，也可能是一栋容纳大量计算机的大楼。公司需要管理所有事务，包括：

* 购买计算机
* 硬件维护
* 供电和制冷
* 网络
* 安全，包括保障建筑物安全以及保护计算机上的软件
* 软件安装和更新

这可能非常昂贵，需要各种专业技能的员工，而且在需要变更时速度很慢。例如，如果一家网店需要为繁忙的假日季做准备，就必须提前几个月规划，购买更多硬件、进行配置、安装硬件，并安装运行销售流程所需的软件。假日季结束、销售额回落后，他们付钱买来的计算机就会闲置，直到下一个旺季。

✅ 你认为这样能让公司快速行动吗？如果一家在线服装零售商因为某位名人穿着他们的衣服亮相而突然走红，他们能否足够迅速地提升计算能力，以应对订单突然激增？

### 别人的计算机

云常被戏称为“别人的计算机”。最初的想法很简单：与其购买计算机，不如租用别人的计算机。云计算提供商会管理大型数据中心，并负责购买和安装硬件、管理供电和制冷、维护网络和建筑安全、更新硬件和软件，以及处理所有其他事务。作为客户，你可以租用所需的计算机；需求激增时多租一些，需求下降时再减少租用数量。这些云数据中心遍布全球。

![Microsoft 云数据中心](../../../../../translated_images/zh-CN/azure-region-existing.73f704604f2aa6cb.webp)
![Microsoft 云数据中心规划中的扩建区域](../../../../../translated_images/zh-CN/azure-region-planned-expansion.a5074a1e8af74f15.webp)

这些数据中心的面积可达数平方公里。上面的图片拍摄于几年前，展示了 Microsoft 云数据中心的初始规模以及规划中的扩建区域。为扩建清理出的区域面积超过 5 平方公里。

> 💁 这些数据中心耗电量极大，因此有些甚至拥有自己的发电站。由于规模庞大且云服务提供商投入巨大，它们通常非常环保。与大量小型数据中心相比，它们的效率更高，主要使用可再生能源；云服务提供商还会努力减少浪费、降低用水量，并重新种植森林，以弥补为建设数据中心而砍伐的森林。你可以在以下网站了解一家云服务提供商如何致力于可持续发展： [Azure 可持续发展网站](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 做一些调查：了解主要的云服务，例如 [Microsoft 的 Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) 或 [Google 的 GCP](https://cloud.google.com)。它们有多少个数据中心？这些数据中心分布在世界各地的哪些地方？

使用云服务可以降低公司的成本，并让公司专注于自己的核心业务，而将云计算专业知识交由服务提供商掌握。公司不再需要租用或购买数据中心空间、向不同的供应商支付网络连接和电力费用，或雇用专业人员。相反，他们只需每月向云服务提供商支付一笔费用，就能获得所需的一切服务。

云服务提供商可以利用规模经济降低成本，以较低的价格批量购买计算机，投资开发工具以减少维护工作量，甚至设计并制造自己的硬件，从而改进云服务。

### Microsoft Azure

Azure 是 Microsoft 面向开发者的云平台，也是本课程将使用的云平台。下面的视频简要介绍了 Azure：

[![Azure 概览视频](../../../../../translated_images/zh-CN/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## 创建云订阅

要使用云服务，你需要向云服务提供商注册订阅。本课将注册 Microsoft Azure 订阅。若你已有 Azure 订阅，可以跳过此任务。本文所述的订阅信息在撰写时准确无误，但之后可能会有变化。

> 💁 如果你是通过学校学习本课程，可能已经可以使用 Azure 订阅。请向老师确认。

你可以注册两种不同类型的 Azure 免费订阅：

* **Azure 学生版** - 此订阅专为 18 岁及以上的学生设计。注册时无需信用卡，并使用学校电子邮件地址验证学生身份。注册后，你将获得价值$100 美元的云资源额度，以及包括 IoT 服务免费版本在内的免费服务。订阅有效期为 12 个月，只要你仍是学生，每年都可以续订。

* **Azure 免费订阅** - 此订阅面向非学生用户。注册订阅时需要提供信用卡，但不会向你的卡片收费；这只是为了验证你是真人而非机器人。你将获得 $200 美元额度，可在前 30 天内用于任何服务，同时还能使用 Azure 服务的免费层。额度用完后，除非你转为按需付费订阅，否则不会向你的卡片收费。

> 💁 Microsoft 确实为 18 岁以下的学生提供 Azure for Students Starter 订阅，但在撰写本文时，该订阅不支持任何 IoT 服务。

### 任务 - 注册免费云订阅

如果你是年满 18 岁的学生，可以注册 Azure 学生版订阅。你需要使用学校电子邮件地址进行验证。可通过以下两种方式之一完成注册：

* 注册 GitHub 学生开发者包，网址： [education.github.com/pack](https://education.github.com/pack)。该开发者包可让你使用一系列工具和优惠，包括 GitHub 和 Microsoft Azure。注册开发者包后，你就可以激活 Azure 学生版优惠。

* 直接在以下网址注册 Azure 学生版账户： [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 如果系统无法识别你的学校电子邮件地址，请在 [此仓库中提交问题](https://github.com/Microsoft/IoT-For-Beginners/issues) ，我们会看看能否将其添加到 Azure 学生版允许名单中。

如果你不是学生，或者没有有效的学校电子邮件地址，则可以注册 Azure 免费订阅。

* 在以下网址注册 Azure 免费订阅： [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## 云 IoT 服务

你一直在使用的公共 MQTT 测试代理是很好的学习工具，但作为商业用途的工具有不少缺点：

* 可靠性 - 这是一项不作任何保证的免费服务，可能随时关闭
* 安全性 - 它是公开的，因此任何人都可以监听你的遥测数据，或发送命令来控制你的硬件
* 性能 - 它只针对少量测试消息而设计，无法应对大量消息的发送
* 设备发现 - 无法知道有哪些设备已连接

云端 IoT 服务可以解决这些问题。大型云服务提供商负责维护这些服务，在可靠性方面投入大量资源，并随时准备解决可能出现的问题。服务内置了安全机制，可防止黑客读取你的数据或发送恶意命令。它们的性能也很高，每天能够处理数百万条消息，并能利用云的优势按需扩展。

> 💁 这些优势需要通过月费来换取，不过大多数云服务提供商都提供 IoT 服务的免费版本，限制每日消息数量或可连接的设备数量。对于开发者学习服务而言，这个免费版本通常已经足够。本课将使用免费版本。

IoT 设备可以通过设备 SDK 连接到云服务， (设备 SDK 是一个提供代码库的工具，帮助你使用该服务的功能)；也可以直接使用 MQTT 或 HTTP 等通信协议进行连接。通常使用设备 SDK 是最简单的方式，因为它会为你处理所有事情，例如确定要发布或订阅的主题，以及如何处理安全问题。

![设备通过设备 SDK 连接到服务。服务器代码也通过 SDK 连接到服务](../../../../../translated_images/zh-CN/iot-service-connectivity.7e873847921a5d6f.webp)

随后，你的设备会通过该服务与应用程序的其他部分通信，类似于你通过 MQTT 发送遥测数据和接收命令。通常，这会使用服务 SDK 或类似的库来实现。消息从设备发送到服务，应用程序的其他组件可以在服务中读取这些消息；之后也可以将消息发回设备。

![没有有效密钥的设备无法连接到 IoT 服务](../../../../../translated_images/zh-CN/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

这些服务通过了解所有可连接并发送数据的设备来实现安全控制：可以预先在服务中注册设备，也可以向设备提供密钥或证书，让它们在首次连接时用来向服务注册。未知设备无法连接；如果它们尝试连接，服务会拒绝连接并忽略它们发送的消息。

✅ 做一些调查：任何设备或代码都可以连接的开放式 IoT 服务有什么缺点？你能找到黑客利用这种服务的具体案例吗？

应用程序的其他组件可以连接到 IoT 服务，了解所有已连接或已注册的设备，并与这些设备逐个或批量直接通信。

> 💁 IoT 服务还提供其他功能，云服务提供商也提供可以连接到该服务的其他服务和应用程序。例如，如果你想将所有设备发送的遥测消息存储到数据库中，通常只需在云服务提供商的配置工具中点击几下，就能将该服务连接到数据库并将数据流式传输到其中。

## 在云端创建 IoT 服务

现在你已有 Azure 订阅，可以注册 IoT 服务。Microsoft 的 IoT 服务名为 Azure IoT Hub。

![Azure IoT Hub 徽标](../../../../../translated_images/zh-CN/azure-iot-hub-logo.28a19de76d0a1932.webp)

下面的视频简要介绍了 Azure IoT Hub：

[![Azure IoT Hub 概览视频](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 点击上方图片观看视频

✅ 花点时间调查并阅读以下文档中对 IoT Hub 的概述： [Microsoft IoT Hub 文档](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

可以通过 Web 门户或命令行界面配置 Azure 中提供的云服务 (CLI)。本任务将使用 CLI。

### 任务 - 安装 Azure CLI

要使用 Azure CLI，首先必须在你的 PC 或 Mac 上安装它。

1. 按照 [Azure CLI 文档](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) 中的说明安装 CLI。

1. Azure CLI 支持多种扩展，可添加管理各种 Azure 服务的功能。请在命令行或终端中运行以下命令，安装 IoT 扩展：

    ```sh
    az extension add --name azure-iot
    ```

1. 在命令行或终端中运行以下命令，通过 Azure CLI 登录 Azure 订阅。

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 如果你有多个 Azure 订阅，例如学校提供的订阅和你自己的 Azure for Students 订阅，则需要选择要使用的订阅。运行以下命令，列出你有权访问的所有订阅：

    ```sh
    az account list --output table
    ```

    在输出中，你会看到每个订阅的名称以及它的 `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    若要选择要使用的订阅，请使用以下命令：

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    将 `<SubscriptionId>` 替换为你要使用的订阅的 Id。运行此命令后，再次运行列出你的帐户的命令。你会看到 `IsDefault` 列的值对于你刚刚设置的订阅会显示为 `True` 。

### 任务 - 创建资源组

IoT Hub 实例、虚拟机、数据库或 AI 服务等 Azure 服务称为 <strong>资源</strong>. 每个资源都必须位于一个 <strong>资源组</strong>, 中，资源组是对一个或多个资源进行逻辑分组的方式。

> 💁 使用资源组意味着你可以一次管理多个服务。例如，完成此项目的所有课程后，可以删除资源组，其中的所有资源都会自动删除。

1. 全球各地有多个 Azure 数据中心，它们划分为不同的区域。创建 Azure 资源或资源组时，必须指定要在哪个位置创建。运行以下命令获取位置列表：

    ```sh
    az account list-locations --output table
    ```

    你会看到一个位置列表。这个列表会很长。

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    记下 `Name` 列中离你最近的区域的值。你可以在 [Azure 地理位置页面](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 运行以下命令，创建名为 `soil-moisture-sensor`的资源组。资源组名称在你的订阅中必须唯一。

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    将 `<location>` 替换为你在上一步中选择的位置。

### 任务 - 创建 IoT Hub

现在可以在资源组中创建 IoT Hub 资源。

1. 使用以下命令创建 IoT Hub 资源：

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    将 `<hub_name>` 替换为你的中心名称。此名称必须全球唯一，也就是说，任何人创建的其他 IoT Hub 都不能使用相同名称。此名称会用于指向中心的 URL，因此必须唯一。可以使用类似 `soil-moisture-sensor-` 这样的名称，并在末尾添加一个唯一标识符，例如一些随机单词或你的姓名。

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub 将会创建。此过程可能需要一两分钟。

## 与 IoT Hub 通信

在上一课中，你使用 MQTT 在不同主题上来回发送消息，并且不同主题有不同的用途。IoT Hub 不需要通过不同主题发送消息，而是提供了多种既定方式，让设备与 Hub 通信，或让 Hub 与设备通信。

> 💁 在底层，IoT Hub 与设备之间的通信可以使用 MQTT、HTTPS 或 AMQP。

* 设备到云 (D2C) 消息 - 这些消息由设备发送到 IoT Hub，例如遥测数据。随后，你的应用程序代码可以从 IoT Hub 读取这些消息。

    > 🎓 在底层，IoT Hub 使用名为 [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)的 Azure 服务。编写代码来读取发送到 Hub 的消息时，这些消息通常称为事件。

* 云到设备 (C2D) 消息 - 这些消息由应用程序代码经由 IoT Hub 发送到 IoT 设备

* 直接方法请求 - 这些消息由应用程序代码经由 IoT Hub 发送到 IoT 设备，请求设备执行某项操作，例如控制执行器。这些消息需要响应，以便应用程序代码判断请求是否已成功处理。

* 设备孪生 - 这些 JSON 文档在设备与 IoT Hub 之间保持同步，用于存储由设备报告的设置或其他属性，或存储需要在设备上设置的属性 (称为期望属性) ，由 IoT Hub 设置。

IoT Hub 可以在可配置的时长内存储消息和直接方法请求 (默认时长为一天)，因此，如果设备或应用程序代码断开连接，它在重新连接后仍可以检索离线期间发送的消息。设备孪生会永久保存在 IoT Hub 中，因此设备随时都可以重新连接并获取最新的设备孪生。

✅ 做一些调研：在 IoT Hub 文档中阅读有关这些消息类型的更多信息，参阅 [设备到云通信指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)以及 [云到设备通信指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) 。

## 将设备连接到 IoT 服务

创建 Hub 后，IoT 设备就可以连接到它。只有已注册的设备才能连接到服务，因此你需要先注册设备。注册后，你可以获取设备用于连接的连接字符串。此连接字符串专属于该设备，其中包含有关 IoT Hub 和设备的信息，以及允许此设备连接的密钥。

> 🎓 连接字符串是一个通用术语，指包含连接详细信息的一段文本。连接 IoT Hub、数据库和许多其他服务时都会使用连接字符串。它们通常由服务标识符（例如 URL）和安全信息（例如密钥）组成。这些信息会传递给 SDK，以便连接到服务。

> ⚠️ 应妥善保管连接字符串! 我们将在后续课程中更详细地介绍安全性。

### 任务 - 注册 IoT 设备

可以使用 Azure CLI 将 IoT 设备注册到 IoT Hub。

1. 运行以下命令注册设备：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT 设备使用 SDK 连接到 IoT Hub 时，需要使用一个连接字符串，其中包含 Hub 的 URL 和密钥。运行以下命令获取连接字符串：

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

1. 请保存输出中显示的连接字符串，稍后会用到。

### 任务 - 将 IoT 设备连接到云

按照相关指南将 IoT 设备连接到云：

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-connect-hub.md)

### 任务 - 监视事件

目前，你不需要更新服务器代码。你可以使用 Azure CLI 监视来自 IoT 设备的事件。

1. 确保 IoT 设备正在运行，并发送土壤湿度遥测值

1. 在命令提示符或终端中运行以下命令，以监视发送到 IoT Hub 的消息：

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    其中 `payload` 的内容将与 IoT 设备发送的消息相符。

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. 这些消息会自动附带多个属性，例如发送时间戳。这些属性称为 <em>注释</em>. 若要查看所有消息注释，请使用以下命令：

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    注释中的时间值采用 [UNIX 时间](https://wikipedia.org/wiki/Unix_time)表示自 1970 年 1 月 1 日午夜以来经过的秒数<sup>日</sup> 。

    Exit the event monitor when you are done.

### 任务 - 控制 IoT 设备

你还可以使用 Azure CLI 调用 IoT 设备上的直接方法。

1. 在命令提示符或终端中运行以下命令，调用 IoT 设备上的 `relay_on` 方法：

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 重复上述步骤，但将 `--method-name` 设置为 `relay_off`。你会看到继电器关闭，并看到 IoT 设备输出相应的信息。

---

## 🚀 挑战

IoT Hub 免费层每天允许发送 8,000 条消息。你编写的代码每 10 秒发送一条遥测消息。每 10 秒一条消息，一天会发送多少条消息？

想一想应该多久发送一次土壤湿度测量值？如何修改代码，在满足需要的情况下尽可能频繁地进行检查，但又不过于频繁，从而不超出免费层的限制？如果要添加第二台设备呢？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 复习与自学

Arduino 和 Python 的 IoT Hub SDK 都是开源的。GitHub 上的代码仓库中有许多示例，展示了如何使用不同的 IoT Hub 功能。

* 如果你使用的是 Wio Terminal，请查看 [GitHub 上的 Arduino 示例](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* 如果你使用的是 Raspberry Pi 或虚拟设备，请查看 [GitHub 上的 Python 示例](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## 作业

[了解云服务](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->