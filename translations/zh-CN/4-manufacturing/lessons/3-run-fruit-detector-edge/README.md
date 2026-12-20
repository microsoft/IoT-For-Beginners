# 在边缘设备上运行水果检测器

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-17.bc333c3c35ba8e42.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

本视频概述了如何在 IoT 设备上运行图像分类器，这是本课要介绍的主题。

[![Azure IoT Edge 上的 Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## 简介

在上一课中，你使用图像分类器对成熟和未成熟的水果进行分类，并将 IoT 设备摄像头拍摄的图像通过互联网发送到云服务。这些调用需要时间、会产生成本，而且根据你使用的图像数据类型，还可能涉及隐私问题。

在本课中，你将了解如何在边缘设备上运行机器学习 (ML) 模型——在你自己的网络上运行的 IoT 设备上，而不是在云端运行。你将了解边缘计算相对于云计算的优缺点、如何将 AI 模型部署到边缘设备，以及如何从 IoT 设备访问该模型。

本课将介绍：

* [边缘计算](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [注册 IoT Edge 设备](#register-an-iot-edge-device)
* [设置 IoT Edge 设备](#set-up-an-iot-edge-device)
* [导出模型](#export-your-model)
* [准备要部署的容器](#prepare-your-container-for-deployment)
* [部署容器](#deploy-your-container)
* [使用 IoT Edge 设备](#use-your-iot-edge-device)

## 边缘计算

边缘计算是指让计算机尽可能靠近数据生成的位置来处理 IoT 数据。数据处理不再放在云端，而是移到云的边缘，也就是你的内部网络。

![展示云端互联网服务和本地网络中 IoT 设备的架构图](../../../../../translated_images/zh-CN/cloud-without-edge.b4da641f6022c95e.webp)

到目前为止，在之前的课程中，你让设备收集数据并将数据发送到云端进行分析，在云端运行无服务器函数或 AI 模型。

![展示本地网络中的 IoT 设备连接到边缘设备，而边缘设备再连接到云端的架构图](../../../../../translated_images/zh-CN/cloud-with-edge.1e26462c62c126fe.webp)

边缘计算是指将部分云服务从云端移到与 IoT 设备处于同一网络的计算机上，仅在需要时才与云端通信。例如，你可以在边缘设备上运行 AI 模型来分析水果是否成熟，只将分析结果发送回云端，例如成熟和未成熟水果的数量。

✅ 想一想你目前为止构建的 IoT 应用。其中哪些部分可以移到边缘设备上？

### 优点

边缘计算的优点包括：

1. <strong>速度</strong> - 边缘计算非常适合对时间敏感的数据，因为操作在与设备相同的网络上执行，而不必通过互联网进行调用。这样可以提高速度，因为内部网络的运行速度通常远快于互联网连接，而且数据传输距离也短得多。

    > 💁 尽管互联网连接使用光缆，可以让数据以光速传输，但数据传到世界各地的云服务提供商仍然需要时间。例如，如果你从欧洲向美国的云服务发送数据，数据至少需要 28 毫秒才能通过光缆穿越大西洋，而且这还没有计算数据到达跨大西洋光缆、从电信号转换为光信号并在另一端转换回来，以及从光缆传到云服务提供商所需的时间。

    边缘计算所需的网络流量也更少，因此可以降低互联网连接可用带宽有限时因网络拥塞而导致数据传输变慢的风险。

1. <strong>远程访问</strong> - 当连接受限、没有连接，或持续连接的成本过高时，边缘计算仍然可以工作。例如，在基础设施有限的人道主义灾害区域工作时，或在发展中国家工作时。

1. <strong>成本更低</strong> - 在边缘设备上执行数据收集、存储、分析和触发操作，可以减少云服务的使用，从而降低 IoT 应用的总体成本。近年来，专为边缘计算设计的设备越来越多，例如 AI 加速器板，如 [NVIDIA 的 Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)，它可以使用基于 GPU 的硬件运行 AI 工作负载，而设备价格不到 100 美元。$100.

1. <strong>隐私与安全</strong> - 使用边缘计算时，数据留在你的网络中，不会上传到云端。这通常更适合敏感信息和个人身份信息，尤其是因为数据分析完成后无需存储，这大大降低了数据泄露的风险。此类数据包括医疗数据和监控摄像头录像。

1. <strong>处理不安全的设备</strong> - 如果你有存在已知安全漏洞、且不希望直接连接到网络或互联网的设备，可以将它们连接到与 IoT Edge 网关设备隔离的另一个网络。随后，该边缘设备也可以连接到你的更大范围网络或互联网，并管理来回传输的数据流。

1. <strong>支持不兼容的设备</strong> - 如果某些设备无法连接到 IoT Hub，例如只能通过 HTTP 连接的设备，或只能通过 Bluetooth 连接的设备，你可以将 IoT Edge 设备用作网关设备，把消息转发到 IoT Hub。

✅ 做一些调查：边缘计算还有哪些优点？

### 缺点

边缘计算也有缺点，因此在某些情况下云端可能是更好的选择：

1. <strong>可扩展性和灵活性</strong> - 云计算可以通过增加或减少服务器及其他资源，实时适应网络和数据需求。要增加边缘计算机，则需要手动添加更多设备。

1. <strong>可靠性和复原能力</strong> - 云计算通常会在多个位置提供多台服务器，以实现冗余和灾难恢复。要在边缘端达到相同级别的冗余，则需要大量投资和繁重的配置工作。

1. <strong>维护</strong> - 云服务提供商负责系统维护和更新。

✅ 做一些调查：边缘计算还有哪些缺点？

这些缺点实际上正好与使用云端的优点相反——你必须自己构建和管理这些设备，而不能依赖云服务提供商的专业知识和规模优势。

边缘计算本身的特性可以缓解一些风险。例如，如果你在工厂里运行边缘设备来收集机器数据，就无需考虑某些灾难恢复场景。如果工厂停电，你不需要备用边缘设备，因为生成边缘设备所处理数据的机器也会断电。

对于 IoT 系统，你通常会希望结合使用云计算和边缘计算，根据系统、客户和维护人员的需求发挥各项服务的优势。

## Azure IoT Edge

![Azure IoT Edge 徽标](../../../../../translated_images/zh-CN/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge 是一项服务，可以帮助你将工作负载从云端移到边缘设备上。你可以将设备设置为边缘设备，然后从云端向该边缘设备部署代码。这样就能结合使用云端和边缘设备的能力。

> 🎓 <em>工作负载</em> 是指执行某种工作的任何服务，例如 AI 模型、应用程序或无服务器函数。

例如，你可以在云端训练图像分类器，然后从云端将其部署到边缘设备。随后，IoT 设备会将图像发送到边缘设备进行分类，而不是通过互联网发送图像。如果需要部署模型的新版本，你可以在云端训练该版本，然后使用 IoT Edge 将边缘设备上的模型更新为新版本。

> 🎓 部署到 IoT Edge 的软件称为 <em>模块</em>. 默认情况下，IoT Edge 会运行与 IoT Hub 通信的模块，例如 `edgeAgent` 和 `edgeHub` 模块。部署图像分类器时，它会作为一个附加模块部署。

IoT Edge 集成在 IoT Hub 中，因此你可以使用管理 IoT 设备的同一项服务来管理边缘设备，并享有相同级别的安全性。

IoT Edge 运行来自 <em>容器</em> - 容器是独立运行、与计算机上的其他应用程序隔离的应用程序。运行容器时，它就像是在你的计算机中运行的一台独立计算机，拥有自己的软件、服务和应用程序。大多数情况下，除非你选择与容器共享某些内容（例如文件夹），否则容器无法访问计算机上的任何内容。容器随后会通过开放端口公开服务，你可以连接到这些服务，也可以将其公开到网络中。

![重定向到容器的 Web 请求](../../../../../translated_images/zh-CN/container-web-browser.4ee81dd4f0d8838c.webp)

例如，你可以让一个容器在端口 80（默认的 HTTP 端口）上运行网站，然后也可以在计算机的端口 80 上公开该网站。

✅ 做一些调查：了解容器以及 Docker 或 Moby 等服务。

你可以使用 Custom Vision 下载图像分类器并将其部署为容器，既可以直接在设备上运行，也可以通过 IoT Edge 部署。容器运行后，你可以使用与云端版本相同的 REST API 访问它，但终结点需指向运行该容器的边缘设备。

## 注册 IoT Edge 设备

要使用 IoT Edge 设备，必须先在 IoT Hub 中注册该设备。

### 任务 - 注册 IoT Edge 设备

1. 在 `fruit-quality-detector` 资源组中创建 IoT Hub。为其指定一个基于 `fruit-quality-detector`.

1. 在 IoT Hub 中注册名为 `fruit-quality-detector-edge` 的 IoT Edge 设备。执行此操作的命令与注册非边缘设备时使用的命令类似，但需要传入 `--edge-enabled` 标志。

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为 IoT Hub 的名称。

1. 使用以下命令获取设备的连接字符串：

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为 IoT Hub 的名称。

    Take a copy of the connection string that is shown in the output.

## 设置 IoT Edge 设备

在 IoT Hub 中创建边缘设备注册项后，就可以设置边缘设备了。

### 任务 - 安装并启动 IoT Edge Runtime

**IoT Edge Runtime 只能运行 Linux 容器.** 它可以在 Linux 上运行，也可以在 Windows 上通过 Linux 虚拟机运行。

* 如果你使用 Raspberry Pi 作为 IoT 设备，它运行的是受支持的 Linux 版本，可以承载 IoT Edge Runtime。请按照 [Microsoft 文档中的安装 Azure IoT Edge for Linux 指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 来安装 IoT Edge 并设置连接字符串。

    > 💁 请记住，Raspberry Pi OS 是 Debian Linux 的一个变体。

* 如果你没有使用 Raspberry Pi，但有一台 Linux 计算机，也可以运行 IoT Edge Runtime。请按照 [Microsoft 文档中的安装 Azure IoT Edge for Linux 指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) 来安装 IoT Edge 并设置连接字符串。

<em> 如果你使用 Windows，可以按照 [Microsoft 文档中“将第一个 IoT Edge 模块部署到 Windows 设备”快速入门的“安装并启动 IoT Edge Runtime”部分](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)进行操作。到达 </em>部署模块* 部分时即可停止。

* 如果你使用 macOS，可以在云端创建一台虚拟机 (VM) ，用作 IoT Edge 设备。这些是你可以在云端创建并通过互联网访问的计算机。你可以创建一台已安装 IoT Edge 的 Linux VM。请按照 [创建运行 IoT Edge 的虚拟机指南](vm-iotedge.md) 中的说明进行操作。

## 导出模型

要在边缘设备上运行分类器，必须先从 Custom Vision 导出该分类器。Custom Vision 可以生成两种类型的模型——标准模型和紧凑型模型。紧凑型模型使用各种技术来缩小模型的体积，使其小到可以下载并部署到 IoT 设备上。

创建图像分类器时，你使用了 *Food* 域，这是一个针对食品图像训练进行优化的模型版本。在 Custom Vision 中，你可以更改项目的域，并使用训练数据在新域中训练新模型。Custom Vision 支持的所有域都提供标准版和紧凑版。

### 任务 - 使用 Food (紧凑型) 域训练模型

1. 打开 Custom Vision 门户： [CustomVision.ai](https://customvision.ai) ，如果尚未登录，请先登录。然后打开你的 `fruit-quality-detector` 项目。

1. 选择 <strong>设置</strong> 按钮 (⚙ 图标)

1. 在 <em>域</em> 列表中，选择 *Food (紧凑型)*

1. 在 <em>导出功能</em>, 确保 *基本平台 (Tensorflow、CoreML、ONNX 等)* 已选中。

1. 在“设置”页面底部，选择 <strong>保存更改</strong>.

1. 使用 <strong>训练</strong> 按钮重新训练模型，并选择 <em>快速训练</em>.

### 任务 - 导出模型

模型训练完成后，需要将其导出为容器。

1. 选择 <strong>性能</strong> 选项卡，然后找到使用紧凑型域训练的最新迭代。

1. 选择 <strong>导出</strong> 按钮。

1. 选择 **DockerFile**, 然后选择与边缘设备相匹配的版本：

    * 如果你在 Linux 计算机、Windows 计算机或虚拟机上运行 IoT Edge，请选择 *Linux* 版本。
    * 如果你在 Raspberry Pi 上运行 IoT Edge，请选择 *ARM (Raspberry Pi 3)* 版本。

    > 🎓 Docker 是最常用的容器管理工具之一，而 DockerFile 是一组用于设置容器的说明。

1. 选择 <strong>导出</strong> 让 Custom Vision 创建相应文件，然后 <strong>下载</strong> 将它们下载为 zip 文件。

1. 将文件保存到计算机，然后解压文件夹。

## 准备要部署的容器

![容器会先构建并推送到容器注册表，然后通过 IoT Edge 从容器注册表部署到边缘设备](../../../../../translated_images/zh-CN/container-edge-flow.c246050dd60ceefd.webp)

下载模型后，需要将其构建为容器，然后推送到容器注册表（一个用于存储容器的在线位置）。接下来，IoT Edge 可以从注册表下载容器并将其推送到设备。

![Azure Container Registry 标志](../../../../../translated_images/zh-CN/azure-container-registry-logo.09494206991d4b29.webp)

本课程将使用 Azure Container Registry。此服务并非免费，因此为了节省费用，请务必在完成后 [清理项目](../../../clean-up.md) 。

> 💁 你可以在此处查看使用 Azure Container Registry 的费用： [Azure Container Registry 定价页](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### 任务 - 安装 Docker

要构建和部署分类器，你可能需要安装 [Docker](https://www.docker.com/).

只有当你计划在安装 IoT Edge 的设备之外的另一台设备上构建容器时，才需要执行此操作——安装 IoT Edge 时会为你安装 Docker。

1. 如果要在不同于 IoT Edge 设备的另一台设备上构建 Docker 容器，请按照 [Docker 安装页面](https://www.docker.com/products/docker-desktop) 上的 Docker 安装说明安装 Docker Desktop 或 Docker Engine。安装后请确保它正在运行。

### 任务 - 创建容器注册表资源

1. 在终端或命令提示符中运行以下命令，创建 Azure Container Registry 资源：

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    将 `<Container registry name>` 替换为容器注册表的唯一名称，只能使用字母和数字。名称可以基于 `fruitqualitydetector`。此名称会成为访问容器注册表的 URL 的一部分，因此必须在全球范围内唯一。

1. 使用以下命令登录 Azure Container Registry：

    ```sh
    az acr login --name <Container registry name>
    ```

    将 `<Container registry name>` 替换为你为容器注册表使用的名称。

1. 使用以下命令将容器注册表设置为管理员模式，以便生成密码：

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    将 `<Container registry name>` 替换为你为容器注册表使用的名称。

1. 使用以下命令为容器注册表生成密码：

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    将 `<Container registry name>` 替换为你为容器注册表使用的名称。

    Take a copy of the value of `PASSWORD`, as you will need this later.

### 任务 - 构建容器

你从 Custom Vision 下载的内容是一个 DockerFile，其中包含有关如何构建容器的说明，以及将在容器内运行的应用程序代码，用于托管自定义视觉模型并提供可供调用的 REST API。你可以使用 Docker 根据 DockerFile 构建带标记的容器，然后将其推送到容器注册表。

> 🎓 容器会被赋予一个标记，用于定义其名称和版本。需要更新容器时，可以使用相同的标记构建新版本。

1. 打开终端或命令提示符，并切换到从 Custom Vision 下载后解压的模型所在目录。

1. 运行以下命令来构建并标记映像：

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    将 `<platform>` 替换为此容器将运行的平台。如果你在 Raspberry Pi 上运行 IoT Edge，请将此项设为 `linux/armhf`，否则请设为 `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### 任务 - 将容器推送到容器注册表

1. 使用以下命令将容器推送到容器注册表：

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    将 `<Container registry name>` 替换为你为容器注册表使用的名称。

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. 若要验证推送是否成功，可以使用以下命令列出注册表中的容器：

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    将 `<Container registry name>` 替换为你为容器注册表使用的名称。

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    你将在输出中看到分类器。

## 部署容器

现在可以将容器部署到 IoT Edge 设备。若要进行部署，需要定义部署清单——一个列出要部署到边缘设备的模块的 JSON 文档。

### 任务 - 创建部署清单

1. 在计算机上的某个位置创建一个名为 `deployment.json` 的新文件。

1. 将以下内容添加到此文件中：

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 你可以在此处找到此文件： [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) 文件夹。

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. 在包含部署清单的文件夹中，运行以下命令：

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为 IoT Hub 的名称。

    The image classifier module will be deployed to your edge device.

### 任务 - 验证分类器是否正在运行

1. 连接到 IoT Edge 设备：

    * 如果使用 Raspberry Pi 运行 IoT Edge，请在终端中通过 ssh 连接，或通过 VS Code 中的远程 SSH 会话连接
    * 如果在 Windows 上的 Linux 容器中运行 IoT Edge，请按照 [验证配置是否成功指南](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) 中的步骤连接到 IoT Edge 设备。
    * 如果在虚拟机上运行 IoT Edge，可以使用 `adminUsername` 和 `password` 创建 VM 时设置的值，通过 SSH 登录计算机；可以使用 IP 地址或 DNS 名称：

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        或者：

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        出现提示时输入密码

1. 连接后，运行以下命令获取 IoT Edge 模块列表：

    ```sh
    iotedge list
    ```

    > 💁 你可能需要使用以下方式运行此命令： `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. 使用以下命令查看图像分类器模块的日志：

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 你可能需要使用以下方式运行此命令： `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### 任务 - 测试图像分类器

1. 你可以使用运行 IoT Edge 代理的计算机的 IP 地址或主机名，通过 CURL 测试图像分类器。查找 IP 地址：

    * 如果你正在运行 IoT Edge 的同一台计算机上操作，可以使用 `localhost` 作为主机名。
    * 如果使用虚拟机，可以使用该虚拟机的 IP 地址或 DNS 名称
    * 否则，可以获取运行 IoT Edge 的计算机的 IP 地址：
      * 在 Windows 10 上，请参阅 [查找你的 IP 地址指南](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * 在 macOS 上，请参阅 [如何在 Mac 上查找 IP 地址指南](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * 在 Linux 上，请参阅 [如何在 Linux 中查找 IP 地址指南](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 你可以运行以下 curl 命令，使用本地文件测试容器：

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    将 `<IP address or name>` 替换为运行 IoT Edge 的计算机的 IP 地址或主机名。将 `<file_Name>` 替换为要测试的文件名。

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 此处无需提供预测密钥，因为这里没有使用 Azure 资源。相反，应根据内部安全需求在内部网络上配置安全措施，而不是依赖公共终结点和 API 密钥。

## 使用 IoT Edge 设备

现在，图像分类器已部署到 IoT Edge 设备，你可以从 IoT 设备使用它。

### 任务 - 使用 IoT Edge 设备

按照相关指南，使用 IoT Edge 分类器对图像进行分类：

* [Arduino - Wio Terminal](wio-terminal.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer.md)

### 重新训练模型

在 IoT Edge 上运行图像分类器的一个缺点是它们未连接到 Custom Vision 项目。如果查看 Custom Vision 中的 <strong>预测</strong> 选项卡，你将看不到使用基于 Edge 的分类器分类的图像。

这是预期行为——图像不会发送到云端进行分类，因此不会在云端显示。使用 IoT Edge 的一个优点是保护隐私，确保图像不会离开你的网络；另一个优点是可以脱机工作，因此设备没有互联网连接时也无需上传图像。缺点是改进模型会更困难——你需要实现另一种图像存储方式，以便手动重新分类图像，从而改进并重新训练图像分类器。

✅ 思考如何上传图像以重新训练分类器。

---

## 🚀 挑战

在边缘设备上运行 AI 模型可能比在云端更快，因为网络传输距离更短。但也可能更慢，因为运行模型的硬件可能不如云端强大。

进行一些计时比较，看看调用边缘设备比调用云端更快还是更慢。思考导致差异或没有差异的原因。研究利用专用硬件在边缘更快地运行 AI 模型的方法。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 复习与自学

* 在 Wikipedia 的 [操作系统级虚拟化页面](https://wikipedia.org/wiki/OS-level_virtualization)
* 上进一步了解容器；在 NetworkWorld 的 [什么是边缘计算，它为何重要？文章](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* 中进一步了解边缘计算，重点关注 5G 如何帮助扩展边缘计算；观看 [Microsoft Channel9 上 Learn Live 的“了解如何在 Edge 上使用预构建的 AI 服务，通过 Azure IoT Edge 进行语言检测”节目，进一步了解如何在 IoT Edge 中运行 AI 服务](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 作业

[在边缘运行其他服务](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->