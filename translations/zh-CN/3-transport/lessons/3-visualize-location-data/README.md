# 可视化位置数据

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-13.a259db1485021be7.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

本视频概述了 Azure Maps 与 IoT，这项服务将在本课中介绍。

[![Azure Maps - Microsoft Azure 企业级位置平台](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## 简介

在上一课中，你学习了如何使用无服务器代码从传感器获取 GPS 数据，并将其保存到云端存储容器中。现在，你将了解如何在 Azure 地图上可视化这些点。你将学习如何在网页上创建地图，了解 GeoJSON 数据格式，以及如何使用它在地图上绘制捕获的所有 GPS 点。

本课将介绍：

* [什么是数据可视化](#what-is-data-visualization)
* [地图服务](#map-services)
* [创建 Azure Maps 资源](#create-an-azure-maps-resource)
* [在网页上显示地图](#show-a-map-on-a-web-page)
* [GeoJSON 格式](#the-geojson-format)
* [使用 GeoJSON 在地图上绘制 GPS 数据](#plot-gps-data-on-a-map-using-geojson)

> 💁 本课会涉及少量 HTML 和 JavaScript。如果你想进一步了解使用 HTML 和 JavaScript 进行 Web 开发，请查看 [面向初学者的 Web 开发](https://github.com/microsoft/Web-Dev-For-Beginners).

## 什么是数据可视化

顾名思义，数据可视化就是以更便于人们理解的方式呈现数据。它通常与图表相关，但任何有助于人们更好地理解数据并据此做出决策的图形化表示方式，都属于数据可视化。

举个简单的例子——在农场项目中，你采集了土壤湿度读数。以下是一个可能的表格，其中记录了 2021 年 6 月 1 日每小时采集的土壤湿度数据：

| 日期             | 读数 |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

人们很难理解这些数据。它只是一串毫无意义的数字。可视化这些数据的第一步，可以是将其绘制成折线图：

![上述数据的折线图](../../../../../translated_images/zh-CN/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

还可以添加一条线，标示自动灌溉系统在土壤湿度读数达到 450 时启动的时间，以进一步完善图表：

![土壤湿度折线图，其中在 450 处有一条线](../../../../../translated_images/zh-CN/chart-soil-moisture-relay.fbb391236d34a64d.webp)

通过这张图表，不仅可以快速了解土壤湿度，还能看出灌溉系统启动的时间点。

图表并不是可视化数据的唯一工具。追踪天气的 IoT 设备可以使用 Web 应用或移动应用，通过符号来展示天气状况，例如用云朵符号表示阴天，用雨云表示雨天，等等。数据可视化的方式有很多，有些严肃，有些有趣。

✅ 想一想你见过哪些数据可视化方式。哪些方式最清晰，并能让你最快做出决策？

最好的可视化方式能帮助人们快速做出决策。例如，工业机械旁摆满了显示各种读数的仪表，让人难以判断；但发生故障时亮起的红灯，可以帮助人们迅速做出决定。有时，最好的可视化方式就是一盏闪烁的灯!

处理 GPS 数据时，最清晰的可视化方式可能是在地图上绘制数据。例如，显示送货卡车的地图可以帮助加工厂的员工了解卡车何时到达。如果地图不仅显示卡车当前位置，还能展示车上货物的大致情况，工厂员工就可以做好相应安排——如果看到一辆冷藏车即将到达，他们就知道需要在冰箱里腾出空间。

## 地图服务

使用地图是一项有趣的工作，而且有很多选择，例如 Bing Maps、Leaflet、Open Street Maps 和 Google Maps。本课将介绍 [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) 以及如何使用它们显示 GPS 数据。

![Azure Maps 徽标](../../../../../translated_images/zh-CN/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps 是“一组地理空间服务和 SDK，使用最新的地图数据为 Web 和移动应用提供地理环境信息”。开发人员可以使用这些工具创建精美的交互式地图，实现推荐行车路线、提供交通事故信息、室内导航、搜索功能、海拔信息、天气服务等功能。

✅ 试用一些 [地图代码示例](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

你可以将地图显示为空白画布、地图瓦片、卫星图像、叠加道路的卫星图像、各种灰度地图、用于显示海拔的阴影地形图、夜间视图地图以及高对比度地图。通过将地图与 [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)集成，你可以获取地图的实时更新。你可以启用各种控件来控制地图的行为和外观，使其响应捏合、拖动和点击等操作。若要控制地图的外观，可以添加气泡、线条、多边形、热力图等图层。具体采用哪种地图样式，取决于你选择的 SDK。

你可以通过使用 Azure Maps 的 [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)、 [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)，或者在开发移动应用时使用其 [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

在本课中，你将使用 Web SDK 绘制地图，并显示传感器 GPS 位置的路径。

## 创建 Azure Maps 资源

第一步是创建 Azure Maps 帐户。

### 任务 - 创建 Azure Maps 资源

1. 在终端或命令提示符中运行以下命令，在你的 `gps-sensor` 资源组中创建 Azure Maps 资源：

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    这将创建一个名为 `gps-sensor`的 Azure Maps 资源。使用的层级为 `S1`，这是付费层级，包含多种功能，但也提供相当多的免费调用额度。

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. 你需要获取地图资源的 API 密钥。使用以下命令获取此密钥：

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    复制 `PrimaryKey` 值。

## 在网页上显示地图

接下来，你可以在网页上显示地图。我们只需使用一个 `html` 文件来创建这个小型 Web 应用；请注意，在生产环境或团队环境中，Web 应用通常会涉及更多组成部分!

### 任务 - 在网页上显示地图

1. 在本地计算机的某个文件夹中创建一个名为 index.html 的文件。添加 HTML 标记来容纳地图：

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    地图将在 `myMap` `div`中加载。添加一些样式，使其占据页面的整个宽度和高度。

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. 在开始 `<head>` 标记下方，添加一个外部样式表来控制地图显示，并添加一个来自 Web SDK 的外部脚本来管理地图行为：

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    此样式表包含地图外观的设置，而脚本文件包含加载地图的代码。添加这段代码类似于包含 C++ 头文件或导入 Python 模块。

1. 在该脚本下方，添加一个脚本块来启动地图。

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/zh-CN/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 在本地处理 Web 应用的一种更好的方式是安装 [http-server](https://www.npmjs.com/package/http-server)。你需要先安装 [node.js](https://nodejs.org/) 和 [npm](https://www.npmjs.com/) 才能使用此工具。安装好这些工具后，你可以导航到 `index.html` 文件所在的位置并输入 `http-server`。Web 应用将在本地 Web 服务器上打开 [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON 格式

现在，你已经准备好 Web 应用并显示了地图，接下来需要从存储帐户中提取 GPS 数据，并在地图上方的标记图层中显示这些数据。在开始之前，我们先来看看 Azure Maps 所需的 [GeoJSON](https://wikipedia.org/wiki/GeoJSON) 格式。

[GeoJSON](https://geojson.org/) 是一种开放标准 JSON 规范，采用特殊格式来处理地理相关数据。你可以使用 [geojson.io](https://geojson.io)测试示例数据来了解它；这个工具也可用于调试 GeoJSON 文件。

示例 GeoJSON 数据如下：

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

特别值得注意的是，数据采用了如下嵌套方式： `Feature` 位于一个 `FeatureCollection`，其中包含 `geometry` ，用于表示纬度和经度。 `coordinates` 坐标。

✅ 构建 geoJSON 时，请注意对象中 `latitude` 和 `longitude` 的顺序，否则点的位置就会不正确! GeoJSON 要求点的坐标顺序为 `lon,lat` 而不是 `lat,lon`.

`Geometry` 可以有不同类型，例如单个点或多边形。本例中是一个点，指定了两个坐标：经度和纬度。

✅ Azure Maps 除了支持标准 GeoJSON，还支持一些 [增强功能](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) 包括绘制圆形和其他几何图形的功能。

## 使用 GeoJSON 在地图上绘制 GPS 数据

现在，你已准备好使用上一课中构建的存储中的数据。提醒一下，这些数据以多个文件的形式存储在 Blob 存储中，因此你需要检索这些文件并解析它们，以便 Azure Maps 使用其中的数据。

### 任务 - 配置存储以便网页访问

如果你调用存储来获取数据，可能会惊讶地发现浏览器控制台中出现错误。这是因为你需要为 [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) 设置此存储的权限，以允许外部 Web 应用读取其中的数据。

> 🎓 CORS 是“跨源资源共享”（Cross-Origin Resource Sharing）的缩写。出于安全原因，通常需要在 Azure 中显式设置。它可以阻止你不希望访问数据的网站获取数据。

1. 运行以下命令以启用 CORS：

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    将 `<storage_name>` 替换为存储帐户的名称。将 `<key1>` 替换为存储帐户的帐户密钥。

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### 任务 - 从存储加载 GPS 数据

1. 将 `init` 函数的全部内容替换为以下代码：

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    将 `<storage_name>` 替换为存储帐户的名称。将 `<subscription_key>` 替换为 Azure Maps 帐户的 API 密钥。

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. 添加 `loadJSON` 函数到脚本块中，位于 `init` 函数下方：

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    fetch 例程会调用此函数来解析 JSON 数据，并将其转换为可作为 GeoJSON 读取的经度和纬度坐标。
    解析后，数据会作为 GeoJSON `Feature`的一部分设置。地图将会初始化，你绘制的数据路径周围会出现一些小圆点：

1. 在浏览器中加载 HTML 页面。页面会加载地图，然后从存储中加载所有 GPS 数据并将其绘制在地图上。

    ![西雅图附近圣爱德华州立公园的地图，圆圈显示了一条沿公园边缘延伸的路径](../../../../../translated_images/zh-CN/map-path.896832e72dc696ff.webp)

> 💁 你可以在 [代码](../../../../../3-transport/lessons/3-visualize-location-data/code) 文件夹中找到此代码。

---

## 🚀 挑战

在地图上将静态数据显示为标记很不错。你能否增强此 Web 应用，使用带时间戳的 json 文件添加动画，并显示标记随时间变化的路径？下面是一些 [示例](https://azuremapscodesamples.azurewebsites.net/) ，展示了如何在地图中使用动画。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## 复习与自学

Azure Maps 特别适用于 IoT 设备。

* 了解一些 [Microsoft Docs 上的 Azure Maps 文档](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* 通过以下内容深入了解地图制作和航点： [Microsoft Learn 上的 Azure Maps 自学模块：创建你的第一个路线查找应用](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## 作业

[部署你的应用](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->