# 地理围栏

![本课概览手绘笔记](../../../../../translated_images/zh-CN/lesson-14.63980c5150ae3c15.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

本视频概述了地理围栏以及如何在 Azure Maps 中使用它们，这些主题将在本课中介绍：

[![Microsoft Developer IoT 节目：使用 Azure Maps 实现地理围栏](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 简介

在前 3 节课中，你使用 IoT 定位了将农产品从农场运送到加工中心的卡车。你采集了 GPS 数据，将其发送到云端存储，并在地图上将其可视化。提高供应链效率的下一步，是在卡车即将抵达加工中心时收到提醒，这样负责卸货的工作人员就能准备好叉车和其他设备，在车辆抵达后立即开始作业。这样他们可以快速卸货，而你也不用白白花钱让卡车和司机等待。

在本课中，你将了解地理围栏——例如加工中心周围 2 公里车程范围内的区域等已定义的地理空间区域，以及如何测试 GPS 坐标是否位于地理围栏内或外，从而判断 GPS 传感器是否已进入或离开某个区域。

本课将介绍：

* [什么是地理围栏](#what-are-geofences)
* [定义地理围栏](#defining-a-geofence)
* [测试点是否位于地理围栏内](#testing-points-against-a-geofence)
* [在无服务器代码中使用地理围栏](#use-geofences-from-serverless-code)

> 🗑 这是本项目的最后一课，因此完成本课和作业后，别忘了清理云服务。你需要这些服务来完成作业，所以请先完成作业。
>
> 如有需要，请参阅 [清理项目指南](../../../clean-up.md) ，了解如何执行此操作。

## 什么是地理围栏

地理围栏是现实世界地理区域的虚拟边界。地理围栏可以是由一个点和半径定义的圆形 (例如建筑物周围宽 100 米的圆形区域)，也可以是覆盖某个区域的多边形，例如学校区域、城市边界，或大学或办公园区。

![地理围栏示例：微软公司商店周围的圆形地理围栏，以及微软西园区周围的多边形地理围栏](../../../../../translated_images/zh-CN/geofence-examples.172fbc534665769f.webp)

> 💁 你可能已经用过地理围栏，只是不知道而已。如果你曾在 iOS 提醒事项应用或 Google Keep 中根据位置设置提醒，就已经使用过地理围栏。这些应用会根据提供的位置设置地理围栏，并在手机进入地理围栏时提醒你。

你可能有很多理由想知道车辆是否位于地理围栏内：

* 为卸货做准备——收到车辆已到场的通知后，工作人员就能做好卸货准备，缩短车辆等待时间。这样司机一天可以完成更多配送，等待时间也更少。
* 税务合规——一些国家和地区（例如新西兰）只针对柴油车辆在公共道路上行驶时征收道路税，税额依据车辆重量计算。使用地理围栏可以跟踪车辆在公共道路而非农场或伐木区等场所的私人道路上行驶的里程。
* 监控盗窃——如果车辆只能停留在某个区域内（例如农场），但它离开了地理围栏，就可能是被盗了。
* 位置合规——工作场所、农场或工厂的某些区域可能禁止特定车辆进入，例如，载有人工肥料和杀虫剂的车辆应远离种植有机农产品的田地。如果车辆进入了地理围栏区域，就表示车辆违反了规定，可以通知司机。

✅ 你还能想到地理围栏的其他用途吗？

Azure Maps 是你在上一课中用于可视化 GPS 数据的服务，它允许你定义地理围栏，然后测试某个点是否位于地理围栏内。

## 定义地理围栏

地理围栏使用 GeoJSON 定义，与上一课中添加到地图的点相同。在这种情况下，它不是一个 `FeatureCollection` 类型，包含 `Point` 值，而是一个 `FeatureCollection` 包含 `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

多边形上的每个点都在数组中定义为一对经度和纬度值，这些点又放在一个数组中，该数组被设为 `coordinates`在上一课的 `Point` 中， `coordinates` 是一个包含 2 个值（纬度和经度）的数组，用于表示一个 `Polygon` 而在这里，它是一个由数组组成的数组，每个数组都包含 2 个值：经度和纬度。

> 💁 请记住，GeoJSON 使用 `longitude, latitude` 表示点，而不是 `latitude, longitude`

多边形坐标数组的条目数始终比多边形上的点数多 1，最后一个条目与第一个条目相同，用于闭合多边形。例如，矩形会有 5 个点。

![坐标示例](../../../../../translated_images/zh-CN/polygon-points.302193da381cb415.webp)

在上图中，有一个矩形。多边形坐标从左上角的 47,-122 开始，接着向右到达 47,-121，然后向下到达 46,-121，再向右到达 46,-122，最后返回起点 47,-122。这样多边形就有 5 个点：左上角、右上角、右下角、左下角，最后回到左上角以闭合图形。

✅ 尝试围绕你的家或学校创建一个 GeoJSON 多边形。可以使用 [GeoJSON.io](https://geojson.io/).

### 任务 - 定义地理围栏

要在 Azure Maps 中使用地理围栏，首先需要将其上传到 Azure Maps 帐户。上传后，你会获得一个唯一 ID，可用于测试某个点是否位于地理围栏内。要将地理围栏上传到 Azure Maps，需要使用 Maps Web API。你可以使用名为 [curl](https://curl.se).

> 🎓 Curl 是一种命令行工具，可用于向 Web 端点发送请求

1. 如果你使用 Linux、macOS 或较新版本的 Windows 10，可能已经安装了 curl。在终端或命令行中运行以下命令进行检查：

    ```sh
    curl --version
    ```

    如果没有看到 curl 的版本信息，则需要从 [curl 下载页面](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 创建一个包含多边形的 GeoJSON 文件。你将使用 GPS 传感器进行测试，因此请围绕你当前的位置创建一个多边形。你可以手动编辑上面的 GeoJSON 示例来创建，也可以使用 [GeoJSON.io](https://geojson.io/).

    GeoJSON 需要包含一个 `FeatureCollection`，其中包含一个 `Feature` ，其 `geometry` 类型为 `Polygon`.

    你 <strong>必须</strong> 还添加一个 `properties` ，与 `geometry` 处于同一层级，并且其中必须包含一个 `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    如果你使用 [GeoJSON.io](https://geojson.io/)，则需要手动将此项添加到空的 `properties` 中，可以在下载 JSON 文件后添加，也可以在应用中的 JSON 编辑器里添加。

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 将此文件保存为 `geofence.json`，然后在终端或控制台中导航到文件保存的位置。

1. 运行以下 curl 命令来创建地理围栏：

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 调用 Web 端点时，可以通过添加 `?` ，后跟键值对来向请求传递参数 `key=value`，键值对之间用 `&`.

1. Azure Maps 不会立即处理此请求，因此你需要使用 `location` 标头中提供的网址，检查上传请求是否已完成。向此地址发送 GET 请求即可查看状态。你需要在 `location` 网址末尾添加订阅密钥，方法是添加 `&subscription-key=<subscription_key>` 到末尾，并将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。运行以下命令：

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    将 `<location>` 替换为 `location` 标头中的值，并将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。

1. 检查响应中的 `status` 值。如果不是 `Succeeded`，请等待一分钟后重试。

1. 状态返回为 `Succeeded`后，查看响应中的 `resourceLocation` 。其中包含有关唯一 ID 的详细信息 (也称为 UDID) ，它对应 GeoJSON 对象。UDID 是 `metadata/`之后的值，不包括 `api-version`。例如，如果 `resourceLocation` 是：

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    那么 UDID 将是 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 测试点是否位于地理围栏内

将多边形上传到 Azure Maps 后，你可以测试某个点是否位于地理围栏内。具体做法是发出 Web API 请求，传入地理围栏的 UDID，以及要测试点的纬度和经度。

发出此请求时，你还可以传递一个名为 `searchBuffer`的值。它会告诉 Maps API 返回结果时要达到的精度。这是因为 GPS 并非完全准确，有时位置误差可能达到数米甚至更多。搜索缓冲区的默认值为 50 米，但你可以设置 0 米到 500 米之间的值。

API 调用返回结果时，其中一项内容是 `distance` 到地理围栏边缘最近点的距离；如果点在地理围栏外，距离为正值，如果在地理围栏内，则为负值。如果此距离小于搜索缓冲区，系统会以米为单位返回实际距离；否则返回 999 或 -999。999 表示该点在地理围栏外，且距离超出搜索缓冲区；-999 表示该点在地理围栏内，且距离超出搜索缓冲区。

![带有 50 米搜索缓冲区的地理围栏](../../../../../translated_images/zh-CN/search-buffer-and-distance.e6a79af3898183c7.webp)

在上图中，地理围栏的搜索缓冲区为 50 米。

* 位于地理围栏中心、远在搜索缓冲区内的点，其距离为 **-999**
* 远在搜索缓冲区外的点，其距离为 **999**
* 位于地理围栏内且处于搜索缓冲区内、距离地理围栏 6 米的点，其距离为 **6 米**
* 位于地理围栏外但处于搜索缓冲区内、距离地理围栏 39 米的点，其距离为 **39 米**

了解点到地理围栏边缘的距离非常重要；根据车辆位置做出决策时，还应结合其他信息，例如其他 GPS 读数、速度和道路数据。

例如，假设 GPS 读数显示车辆正沿着一条最终经过地理围栏旁边的道路行驶。如果某个 GPS 值不准确，错误地将车辆定位在地理围栏内，而实际上那里并没有车辆通行道路，那么就可以忽略这个读数。

![一条 GPS 轨迹显示一辆车沿 520 公路经过 Microsoft 园区，沿路都有 GPS 读数，但有一个读数位于园区内的地理围栏中](../../../../../translated_images/zh-CN/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

在上图中，Microsoft 园区的一部分被地理围栏覆盖。红线显示一辆卡车沿 520 公路行驶，圆圈表示 GPS 读数。这些读数大多准确地位于 520 公路沿线，但有一个不准确的读数位于地理围栏内。这个读数不可能是正确的——卡车不可能突然驶离 520 公路进入园区，然后又返回 520 公路，因为那里没有道路。检查此地理围栏的代码需要在根据地理围栏测试结果采取行动之前，考虑先前的读数。

✅ 你还需要检查哪些数据，才能判断某个 GPS 读数是否正确？

### 任务 - 针对地理围栏测试位置点

1. 首先构建 Web API 查询的 URL。格式如下：

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. 使用 curl 向此 URL 发出 GET 请求：

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 如果收到的响应代码是 `BadRequest`，并且错误为：
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > 那么你的 GeoJSON 缺少 `properties` 部分，其中包含 `geometryId`。你需要修正 GeoJSON，然后重复上述步骤，重新上传并获取新的 UDID。

1. 响应将包含一个 `geometries`列表，每个多边形对应一个；这些多边形是在用于创建地理围栏的 GeoJSON 中定义的。每个几何图形都有 3 个值得关注的字段： `distance`, `nearestLat` 和 `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` 以及 `nearestLon` 表示地理围栏边缘上距离所测试位置最近的点的纬度和经度。

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 使用地理围栏内外的位置多次重复此操作。

## 在无服务器代码中使用地理围栏

现在，你可以在 Functions 应用中添加一个新触发器，用地理围栏检查 IoT Hub GPS 事件数据。

### 使用者组

正如你在前面的课程中了解到的，IoT Hub 允许你重新播放已由 Hub 接收但尚未处理的事件。但如果有多个触发器连接，会发生什么情况？它如何知道哪些事件已由哪个触发器处理？

答案是，它无法做到! 相反，你可以定义多个独立连接来读取事件，每个连接都可以管理未读消息的重播。这些称为 <em>使用者组</em>. 连接到终结点时，可以指定要连接的使用者组。应用程序的每个组件都会连接到不同的使用者组

![一个 IoT Hub 使用 3 个使用者组，将相同的消息分发给 3 个不同的 Functions 应用](../../../../../translated_images/zh-CN/consumer-groups.a3262e26fc27ba20.webp)

理论上，每个使用者组最多可连接 5 个应用程序，它们都会在消息到达时收到消息。最佳做法是每个使用者组只由一个应用程序访问，以避免重复处理消息，并确保重启时所有排队的消息都能正确处理。例如，如果你在本地启动 Functions 应用，同时又在云中运行它，那么两个实例都会处理消息，导致存储帐户中出现重复的 Blob。

如果查看 `function.json` 文件中较早课程创建的 IoT Hub 触发器，你会在事件中心触发器绑定部分看到使用者组：

```json
"consumerGroup": "$Default"
```

创建 IoT Hub 时，会默认创建 `$Default` 使用者组。如果要添加额外的触发器，可以使用新的使用者组来添加。

> 💁 在本课程中，你将使用一个与存储 GPS 数据的函数不同的函数来测试地理围栏。这是为了演示如何使用使用者组，并将代码分开，以便更容易阅读和理解。在生产应用程序中，你可以采用多种架构设计方式——将两者放在同一个函数中，使用存储帐户触发器运行一个检查地理围栏的函数，或者使用多个函数。没有所谓的“正确方式”，具体取决于应用程序的其余部分和你的需求。

### 任务 - 创建新的使用者组

1. 运行以下命令，为你的 IoT Hub 创建名为 `geofence` 的新使用者组：

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。

1. 如果要查看 IoT Hub 的所有使用者组，请运行以下命令：

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    将 `<hub_name>` 替换为你为 IoT Hub 使用的名称。这将列出所有使用者组。

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 在较早的课程中运行 IoT Hub 事件监视器时，它连接到了 `$Default` 使用者组。这就是为什么你不能同时运行事件监视器和事件触发器。如果要同时运行两者，可以让所有 Function App 使用其他使用者组，并将 `$Default` 留给事件监视器。

### 任务 - 创建新的 IoT Hub 触发器

1. 向你在较早课程中创建的 `gps-trigger` Function App 添加新的 IoT Hub 事件触发器。将此函数命名为 `geofence-trigger`.

    > ⚠️ 如有需要，请参阅 [项目 2 第 5 课中有关创建 IoT Hub 事件触发器的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. 在 `function.json` 文件中配置 IoT Hub 连接字符串。该 `local.settings.json` 由 Function App 中的所有触发器共享。

1. 更新 `consumerGroup` 文件中的 `function.json` 值，使其引用新的 `geofence` 使用者组：

    ```json
    "consumerGroup": "geofence"
    ```

1. 此触发器需要使用 Azure Maps 帐户的订阅密钥，因此请在 `local.settings.json` 文件中添加一个名为 `MAPS_KEY`.

1. 的新条目。 `iot-hub-trigger` 运行 Functions App，确保它能够连接并处理消息。较早课程中的

    > 也会运行，并将 Blob 上传到存储空间。
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 为了避免在 Blob 存储中出现重复的 GPS 读数，你可以停止正在云中运行的 Functions App。执行此操作时，请使用以下命令： `<functions_app_name>` 将
    >
    > 替换为你为 Functions App 使用的名称。
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 稍后可以使用以下命令重新启动它： `<functions_app_name>` 将

### 替换为你为 Functions App 使用的名称。

任务 - 在触发器中测试地理围栏

1. 在本课程前面，你使用 curl 查询地理围栏，以查看某个位置点是否位于围栏内或围栏外。你也可以在触发器内部发出类似的 Web 请求。 `local.settings.json` 要查询地理围栏，你需要它的 UDID。在 `GEOFENCE_UDID` 文件中添加一个名为

1. 的新条目，并将其设为此值。 `__init__.py` 打开 `geofence-trigger` 文件中的新

1. 触发器。

    ```python
    import json
    import os
    import requests
    ```

    在文件顶部添加以下导入语句： `requests` 该

1. 包可用于发出 Web API 调用。Azure Maps 没有 Python SDK，因此需要通过 Web API 调用在 Python 代码中使用它。 `main` 在

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 方法的开头添加以下 2 行代码，以获取 Maps 订阅密钥： `for event in events` 循环内部，添加以下代码，从每个事件中获取纬度和经度：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    此代码会将事件正文中的 JSON 转换为字典，然后提取 `lat` 和 `lon` 字段中的 `gps` 。

1. 使用 `requests`时，无需像使用 curl 那样拼接很长的 URL，而是只使用 URL 部分，并以字典形式传递参数。添加以下代码来定义要调用的 URL 并配置参数：

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    中的各项 `params` 字典会与通过 curl 调用 Web API 时使用的键值对相对应。

1. 添加以下代码行来调用 Web API：

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    这会使用参数调用 URL，并获取一个响应对象。

1. 在其下方添加以下代码：

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    此代码假定只有 1 个几何图形，并从该几何图形中提取距离。然后根据距离记录不同的消息。

1. 运行此代码。在日志输出中，你会看到 GPS 坐标位于地理围栏内还是外；如果位置点在 50 米范围内，还会显示距离。根据 GPS 传感器的位置，尝试使用不同的地理围栏测试此代码；也可以尝试移动传感器 (例如通过手机共享 Wi-Fi 网络进行连接，或者在虚拟 IoT 设备上使用不同的坐标) 来观察这些变化。

1. 准备就绪后，将此代码部署到云中的 Functions App。别忘了部署新的应用程序设置。

    > ⚠️ 如有需要，请参阅 [项目 2 第 5 课中有关上传应用程序设置的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 如有需要，请参阅 [项目 2 第 5 课中有关部署 Functions App 的说明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 你可以在 [代码/functions](../../../../../3-transport/lessons/4-geofences/code/functions) 文件夹中找到此代码。

---

## 🚀 挑战

在本课程中，你使用包含单个多边形的 GeoJSON 文件添加了一个地理围栏。只要这些多边形具有不同的 `geometryId` 值，你就可以一次上传多个多边形；这些值位于 `properties` 部分。

尝试上传包含多个多边形的 GeoJSON 文件，并调整代码，以找出 GPS 坐标最接近哪个多边形，或位于哪个多边形内。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 复习与自学

* 在以下页面进一步了解地理围栏及其一些使用案例： [维基百科上的地理围栏页面](https://en.wikipedia.org/wiki/Geo-fence).
* 在以下文档中进一步了解 Azure Maps 地理围栏 API： [Microsoft Azure Maps Spatial - Get Geofence 文档](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 在以下文档中进一步了解使用者组： [Microsoft 文档中的 Azure Event Hubs 功能和术语 - 事件使用者](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 作业

[使用 Twilio 发送通知](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->