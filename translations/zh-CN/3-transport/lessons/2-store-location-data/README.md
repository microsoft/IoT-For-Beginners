# 存储位置数据

![本课课程速览涂鸦笔记](../../../../../translated_images/zh-CN/lesson-12.ca7f53039712a3ec.webp)

> 涂鸦笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## 简介

在上一课中，你学习了如何使用 GPS 传感器采集位置数据。要使用这些数据来可视化一辆满载食品的卡车的位置及其行程，需要将数据发送到云端的 IoT 服务，然后存储在某个位置。

在本课中，你将了解存储 IoT 数据的不同方式，并学习如何使用无服务器代码存储 IoT 服务中的数据。

本课将介绍：

* [结构化数据和非结构化数据](#structured-and-unstructured-data)
* [将 GPS 数据发送到 IoT Hub](#send-gps-data-to-an-iot-hub)
* [热路径、温路径和冷路径](#hot-warm-and-cold-paths)
* [使用无服务器代码处理 GPS 事件](#handle-gps-events-using-serverless-code)
* [Azure 存储帐户](#azure-storage-accounts)
* [将无服务器代码连接到存储](#connect-your-serverless-code-to-storage)

## 结构化数据和非结构化数据

计算机系统处理数据，而数据的形态和大小各不相同。它可以是单个数字、大量文本、视频和图像，也可以是 IoT 数据。数据通常可分为两类—— <em>结构化</em> 数据和 <em>非结构化</em> 数据。

* <strong>结构化数据</strong> 是具有明确、固定结构且不会改变的数据，通常对应于相互关联的数据表。例如，个人信息包括姓名、出生日期和地址。

* <strong>非结构化数据</strong> 是没有明确、固定结构的数据，其中包括结构可能频繁变化的数据。例如，文档，如文字文档或电子表格。

✅ 做一些调查：你还能想到哪些结构化数据和非结构化数据的例子？

> 💁 此外还有半结构化数据，它具有结构，但不符合固定的数据表格式

IoT 数据通常被视为非结构化数据。

想象一下，你要为一家大型商业农场的车队添加 IoT 设备。你可能会想为不同类型的车辆使用不同的设备。例如：

* 对于拖拉机等农用车辆，你需要 GPS 数据来确保它们在正确的田地作业
* 对于将食品运送到仓库的货车，你需要 GPS 数据以及速度和加速度数据，以确保驾驶员安全驾驶，还需要驾驶员身份和启动/停止数据，以确保驾驶员遵守当地有关工作时间的法律
* 对于冷藏车，你还需要温度数据，以确保食品在运输途中不会过热或过冷而变质

这些数据可能会不断变化。例如，如果 IoT 设备位于卡车驾驶室内，那么它发送的数据可能会随着拖车的更换而变化；比如只有在使用冷藏拖车时才发送温度数据。

✅ 还可以采集哪些 IoT 数据？想想卡车可能运载的货物类型，以及维护数据。

这些数据因车辆而异，但都会发送到同一个 IoT 服务进行处理。IoT 服务需要能够处理这些非结构化数据，并以便于搜索或分析的方式存储，同时兼容不同的数据结构。

### SQL 与 NoSQL 存储

数据库是一种允许你存储和查询数据的服务。数据库分为两类——SQL 和 NoSQL

#### SQL 数据库

最早的数据库是关系数据库管理系统 (RDBMS)，也称为关系数据库。它们也被称为 SQL 数据库，名称源自结构化查询语言 (SQL) ，这种语言用于与数据库交互，以添加、删除、更新或查询数据。这些数据库由架构组成，即一组定义明确的数据表，类似于电子表格。每张表都有多个命名列。插入数据时，你需要向表中添加一行，并为每一列填入值。这样可以让数据保持非常固定的结构——不过你可以根据需要将某些列留空；若要添加新列，则必须在数据库中执行此操作，并为现有行填入值。这些数据库是关系型的，也就是说，一张表可以与另一张表建立关联。

![一个关系数据库示意图：User 表的 ID 与 purchases 表中的 user ID 列相关联，而 products 表的 ID 与 purchases 表中的 product ID 相关联](../../../../../translated_images/zh-CN/sql-database.be160f12bfccefd3.webp)

例如，如果你将用户的个人信息存储在一张表中，就会为每个用户设置某种内部唯一 ID，并在包含用户姓名和地址的表格行中使用该 ID。如果你还想在另一张表中存储该用户的其他信息，例如购买记录，就需要在新表中设置一列用于存放该用户的 ID。查找用户时，可以使用其 ID 从一张表中获取个人信息，并从另一张表中获取购买记录。

SQL 数据库非常适合存储结构化数据，也适合需要确保数据符合架构的情况。

✅ 如果你以前没有使用过 SQL，请花点时间阅读 [维基百科上的 SQL 页面](https://wikipedia.org/wiki/SQL).

一些知名的 SQL 数据库包括 Microsoft SQL Server、MySQL 和 PostgreSQL。

✅ 做一些调查：了解这些 SQL 数据库及其功能。

#### NoSQL 数据库

NoSQL 数据库之所以叫 NoSQL，是因为它们不像 SQL 数据库那样具有固定的结构。它们也称为文档数据库，因为可以存储文档等非结构化数据。

> 💁 尽管名称如此，一些 NoSQL 数据库也允许你使用 SQL 查询数据。

![NoSQL 数据库中的文件夹和文档](../../../../../translated_images/zh-CN/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL 数据库没有预先定义的架构来限制数据的存储方式；你可以插入任意非结构化数据，通常使用 JSON 文档。这些文档可以像计算机上的文件一样整理到文件夹中。不同文档可以包含不同字段。例如，如果你要存储农场车辆的 IoT 数据，有些文档可能包含加速度计和速度数据字段，另一些则可能包含拖车温度字段。如果你增加一种新型卡车，例如配有内置秤以追踪所运农产品重量的卡车，那么 IoT 设备可以添加这个新字段，并且无需更改数据库即可存储该字段。

一些知名的 NoSQL 数据库包括 Azure CosmosDB、MongoDB 和 CouchDB。

✅ 做一些调查：了解这些 NoSQL 数据库及其功能。

在本课中，你将使用 NoSQL 存储来存储 IoT 数据。

## 将 GPS 数据发送到 IoT Hub

在上一课中，你从连接到 IoT 设备的 GPS 传感器采集了 GPS 数据。要将这些 IoT 数据存储在云端，你需要将其发送到 IoT 服务。你将再次使用 Azure IoT Hub，也就是在上一个项目中使用的同一个 IoT 云服务。

![将 GPS 遥测数据从 IoT 设备发送到 IoT Hub](../../../../../translated_images/zh-CN/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### 任务——将 GPS 数据发送到 IoT Hub

1. 使用免费层创建一个新的 IoT Hub。

    > ⚠️ 你可以参考 [项目 2 第 4 课中创建 IoT Hub 的说明](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) （如有需要）。

    记得创建一个新的资源组。为新资源组命名为 `gps-sensor`，并为新的 IoT Hub 取一个唯一名称，名称基于 `gps-sensor`，例如 `gps-sensor-<your name>`.

    > 💁 如果你仍保留上一个项目中的 IoT Hub，可以重复使用。创建其他服务时，记得使用此 IoT Hub 的名称及其所属资源组的名称。

1. 向 IoT Hub 添加新设备。将此设备命名为 `gps-sensor`。获取该设备的连接字符串。

1. 更新设备代码，使用上一步中的设备连接字符串，将 GPS 数据发送到新的 IoT Hub。

    > ⚠️ 你可以参考 [项目 2 第 4 课中将设备连接到 IoT 的说明](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) （如有需要）。

1. 发送 GPS 数据时，请使用以下格式的 JSON：

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. 每分钟发送一次 GPS 数据，以免耗尽每日消息配额。

如果你使用 Wio Terminal，记得添加所有必需的库，并使用 NTP 服务器设置时间。代码还需要使用上一课的现有代码，确保在发送 GPS 位置之前已从串行端口读取所有数据。使用以下代码构建 JSON 文档：

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

如果你使用虚拟 IoT 设备，记得使用虚拟环境安装所有必需的库。

对于 Raspberry Pi 和虚拟 IoT 设备，请使用上一课中的现有代码获取纬度和经度值，然后使用以下代码按正确的 JSON 格式发送这些值：

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 你可以在以下位置找到此代码： [代码/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [代码/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) 或 [代码/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) 文件夹。

运行设备代码，并使用 `az iot hub monitor-events` CLI 命令确认消息正在流入 IoT Hub。

## 热路径、温路径和冷路径

从 IoT 设备流向云端的数据并不总是实时处理。有些数据需要实时处理，有些可以稍后不久处理，还有些可以晚得多再处理。流向不同服务、并由这些服务在不同时间处理的数据流，称为热路径、温路径和冷路径。

### 热路径

热路径指需要实时或近乎实时处理的数据。警报会使用热路径数据，例如在车辆接近仓库时发出警报，或在冷藏车内温度过高时发出警报。

要使用热路径数据，代码需要在云服务收到事件后立即作出响应。

### 温路径

温路径指收到后不久即可处理的数据，例如用于报告或短期分析的数据。你可以使用温路径数据生成车辆每日里程报告，所用数据是在前一天收集的。

温路径数据在云服务收到后，会存储在某种可快速访问的存储中。

### 冷路径

冷路径指历史数据，将数据长期存储起来，以便在需要时进行处理。例如，你可以使用冷路径生成车辆年度里程报告，或者分析路线以找出最优路线并降低燃料成本。

冷路径数据存储在数据仓库中——数据仓库是专为存储大量永不更改且可快速、轻松查询的数据而设计的数据库。通常，你会在云应用程序中设置定期作业，每天、每周或每月的固定时间运行，将数据从温路径存储移至数据仓库。

✅ 想想你在这些课程中迄今采集的数据。它属于热路径、温路径还是冷路径数据？

## 使用无服务器代码处理 GPS 事件

数据流入 IoT Hub 后，你可以编写无服务器代码，监听发布到与 Event Hub 兼容的终结点的事件。这属于温路径——这些数据将被存储，并在下一课中用于生成行程报告。

![将 GPS 遥测数据从 IoT 设备发送到 IoT Hub，然后通过事件中心触发器发送到 Azure Functions](../../../../../translated_images/zh-CN/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### 任务——使用无服务器代码处理 GPS 事件

1. 使用 Azure Functions CLI 创建 Azure Functions 应用。使用 Python 运行时，并在名为 `gps-trigger`的文件夹中创建，同时使用相同名称作为 Functions App 项目名称。请确保为此创建虚拟环境。

    > ⚠️ 你可以参考 [项目 2 第 5 课中创建 Azure Functions 项目的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) （如有需要）。

1. 添加一个使用 IoT Hub 的 Event Hub 兼容终结点的 IoT Hub 事件触发器。

    > ⚠️ 你可以参考 [项目 2 第 5 课中创建 IoT Hub 事件触发器的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) （如有需要）。

1. 在 `local.settings.json` 文件中设置 Event Hub 兼容终结点连接字符串，并使用 `function.json` 文件中该条目的键。

1. 使用 Azurite 应用作为本地存储模拟器

1. 运行 Functions 应用，确保它正在接收来自 GPS 设备的事件。确认 IoT 设备也在运行并发送 GPS 数据。

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure 存储帐户

![Azure 存储徽标](../../../../../translated_images/zh-CN/azure-storage-logo.605c0f602c640d48.webp)

Azure 存储帐户是一种通用存储服务，可以通过多种不同方式存储数据。你可以将数据存储为 Blob、队列、表或文件，也可以同时使用这些方式。

### Blob 存储

“ *Blob* ”一词意为二进制大型对象，但现在已成为任何非结构化数据的统称。你可以在 Blob 存储中存储任何数据，从包含 IoT 数据的 JSON 文档到图像和电影文件。Blob 存储采用 <em>容器</em>, 的概念，也就是用于存储数据的命名存储桶，类似于关系数据库中的表。这些容器可以包含一个或多个文件夹来存储 Blob，每个文件夹也可以包含其他文件夹，类似于在计算机硬盘上存储文件的方式。

本课将使用 Blob 存储来存储 IoT 数据。

✅ 做一些调查：阅读有关 [Azure Blob 存储](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### 表存储

表存储允许你存储半结构化数据。表存储实际上是一种 NoSQL 数据库，因此无需预先定义一组表，但它的设计用途是将数据存储在一个或多个表中，并使用唯一键来标识每一行。

✅ 做一些调查：阅读有关 [Azure 表存储](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### 队列存储

队列存储允许你在队列中存储最大为 64KB 的消息。你可以将消息添加到队列末尾，并从队列前端读取消息。只要还有存储空间，队列就会无限期地保存消息，因此可以长期存储消息，并在需要时读取。例如，如果你想每月运行一次作业来处理 GPS 数据，可以每天将数据添加到队列中，一个月结束时再处理队列中的所有消息。

✅ 做一些调查：阅读有关 [Azure 队列存储](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### 文件存储

文件存储是在云端存储文件，任何应用或设备都可以使用行业标准协议进行连接。你可以将文件写入文件存储，然后将其挂载为 PC 或 Mac 上的驱动器。

✅ 做一些调查：阅读有关 [Azure 文件存储](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## 将无服务器代码连接到存储

现在，函数应用需要连接到 Blob 存储，以存储来自 IoT Hub 的消息。实现方式有两种：

* 在函数代码中，使用 Blob 存储 Python SDK 连接到 Blob 存储，并将数据写入 Blob
* 使用输出函数绑定将函数的返回值绑定到 Blob 存储，以便自动保存 Blob

本课将使用 Python SDK，了解如何与 Blob 存储交互。

![将 GPS 遥测数据从 IoT 设备发送到 IoT Hub，再通过事件中心触发器发送到 Azure Functions，最后保存到 Blob 存储](../../../../../translated_images/zh-CN/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

数据将保存为具有以下格式的 JSON Blob：

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### 任务 - 将无服务器代码连接到存储

1. 创建 Azure 存储帐户。名称可以类似于 `gps<your name>`.

    > ⚠️ 如有需要，可以参考 [项目 2 第 5 课中有关创建存储帐户的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  。

    如果你还保留着上一个项目中的存储帐户，可以重复使用。

    > 💁 稍后在本课中部署 Azure Functions 应用时，也可以使用同一个存储帐户。

1. 运行以下命令，获取存储帐户的连接字符串：

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    将 `<storage_name>` 替换为你在上一步中创建的存储帐户名称。

1. 在 `local.settings.json` 文件中为存储帐户连接字符串添加新条目，并使用上一步中的值。将其命名为 `STORAGE_CONNECTION_STRING`

1. 在 `requirements.txt` 文件中添加以下内容，以安装 Azure 存储 Pip 包：

    ```sh
    azure-storage-blob
    ```

    在虚拟环境中安装此文件中的包。

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 在 `__init__.py` 文件中的 `iot-hub-trigger`部分，添加以下导入语句：

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    此 `json` 系统模块将用于读取和写入 JSON，此 `os` 系统模块将用于读取连接字符串，此 `uuid` 系统模块将用于为 GPS 读数生成唯一 ID。

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. 在 `main` 方法之前，添加以下辅助函数：

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python Blob SDK 没有用于在容器不存在时创建容器的辅助方法。这段代码会从 `local.settings.json` 文件 (或部署到云端后的应用程序设置)中加载连接字符串，然后据此创建一个 `BlobServiceClient` 类，以便与 Blob 存储帐户交互。接着，它会遍历 Blob 存储帐户中的所有容器，查找名称与指定名称相同的容器；如果找到，就会返回一个 `ContainerClient` 类，以便与该容器交互并创建 Blob。如果没有找到，则会创建容器并返回新容器的客户端。

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. 与土壤湿度数据不同，这段代码需要存储每个事件，因此请在 `for event in events:` 循环内的 `main` 函数中，位于 `logging` 语句下方添加以下代码：

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    这段代码会从事件元数据中获取设备 ID，然后用它来创建 Blob 名称。Blob 可以存储在文件夹中，设备 ID 将作为文件夹名称，这样每台设备的所有 GPS 事件都会存储在同一个文件夹中。Blob 名称由该文件夹和文档名称组成，两者以正斜杠分隔，类似于 Linux 和 macOS 的路径 (Windows 路径也类似，但 Windows 使用反斜杠)。文档名称是使用 Python 的 `uuid` 模块生成的唯一 ID，文件类型为 `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. 在此代码下方添加以下代码：

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    这段代码使用 `get_or_create_container` 辅助类获取容器客户端，然后使用 Blob 名称获取 Blob 客户端对象。这些 Blob 客户端可以指向现有 Blob，也可以像本例一样指向新 Blob。

1. 在此代码后添加以下代码：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    这段代码会构建要写入 Blob 存储的 Blob 正文。它是一个 JSON 文档，包含设备 ID、遥测数据发送到 IoT Hub 的时间，以及遥测数据中的 GPS 坐标。

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. 在此代码下方添加以下内容：

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    这段代码会记录即将写入 Blob 的相关详细信息，然后将 Blob 正文作为新 Blob 的内容上传。

1. 运行 Functions 应用。你会在输出中看到所有 GPS 事件对应的 Blob 正在写入：

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 请确保没有同时运行 IoT Hub 事件监视器。

> 💁 你可以在 [代码/函数](../../../../../3-transport/lessons/2-store-location-data/code/functions) 文件夹中找到此代码。

### 任务 - 验证上传的 Blob

1. 若要查看创建的 Blob，可以使用 [Azure 存储资源管理器](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)（这是一款免费工具，可用于查看和管理存储帐户），也可以使用 CLI。

    1. 若要使用 CLI，首先需要一个帐户密钥。运行以下命令以获取此密钥：

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        将 `<storage_name>` 替换为存储帐户名称。

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        将 `<storage_name>` 替换为存储帐户名称，并将 `<key1>` 替换为 `key1` 上一步中复制的值。

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. 使用以下命令下载其中一个 Blob：

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        将 `<storage_name>` 替换为存储帐户名称，并将 `<key1>` 替换为 `key1` 前一步中复制的值。

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### 任务 - 将 Functions 应用部署到云端

现在，Functions 应用已经可以正常运行，你可以将它部署到云端。

1. 使用之前创建的存储帐户创建新的 Azure Functions 应用。名称可以类似于 `gps-sensor-` 并在末尾添加唯一标识符，例如一些随机词或你的姓名。

    > ⚠️ 如有需要，可以参考 [项目 2 第 5 课中有关创建 Functions 应用的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) 。

1. 将 `IOT_HUB_CONNECTION_STRING` 和 `STORAGE_CONNECTION_STRING` 的值上传到应用程序设置

    > ⚠️ 如有需要，可以参考 [项目 2 第 5 课中有关上传应用程序设置的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) 。

1. 将本地 Functions 应用部署到云端。

    > ⚠️ 如有需要，可以参考 [项目 2 第 5 课中有关部署 Functions 应用的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) 。

---

## 🚀 挑战

GPS 数据并非完全准确，检测到的位置可能会有几米甚至更大的偏差，在隧道和高楼林立的区域尤其如此。

思考一下，卫星导航如何克服这一问题？你的卫星导航设备掌握了哪些数据，可以据此更准确地预测你的位置？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## 复习与自学

* 阅读维基百科上的结构化数据介绍： [维基百科上的数据模型页面](https://wikipedia.org/wiki/Data_model)
* 阅读维基百科上的半结构化数据介绍： [维基百科上的半结构化数据页面](https://wikipedia.org/wiki/Semi-structured_data)
* 阅读维基百科上的非结构化数据介绍： [维基百科上的非结构化数据页面](https://wikipedia.org/wiki/Unstructured_data)
* 在以下文档中进一步了解 Azure 存储和不同的存储类型： [Azure 存储文档](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## 作业

[研究函数绑定](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->