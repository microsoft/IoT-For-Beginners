# 利用物联网预测植物生长

![本课内容概览速写](../../../../../translated_images/zh-CN/lesson-5.42b234299279d263.webp)

> 速写作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## 简介

植物需要一些特定条件才能生长——水、二氧化碳、营养物质、光和热。本课将介绍如何通过测量空气温度来计算植物的生长和成熟速度。

本课将介绍：

* [数字农业](#digital-agriculture)
* [为什么温度对农业很重要？](#why-is-temperature-important-when-farming)
* [测量环境温度](#measure-ambient-temperature)
* [积温日 (GDD)](#growing-degree-days)
* [使用温度传感器数据计算 GDD](#calculate-gdd-using-temperature-sensor-data)

## 数字农业

数字农业正在改变农业生产方式，人们使用各种工具收集、存储和分析农业数据。我们正处于世界经济论坛所称的“第四次工业革命”时期，而数字农业的兴起则被称为“第四次农业革命”，或“农业 4.0”。

> 🎓 数字农业一词还涵盖整个“农业价值链”，也就是从农场到餐桌的完整过程。它包括在农产品运输和加工过程中追踪其质量、仓储和电子商务系统，甚至还包括拖拉机租赁应用!

这些变化使农民能够提高产量、减少化肥和农药的使用，并更有效地用水。虽然这类技术主要用于较富裕的国家，但传感器和其他设备的价格正在逐渐下降，使其在发展中国家也更容易普及。

数字农业支持的一些技术包括：

* 温度测量——测量温度可以帮助农民预测植物的生长和成熟情况。
* 自动浇水——测量土壤湿度，在土壤过于干燥时启动灌溉系统，而不是按固定时间浇水。定时浇水可能导致作物在炎热干旱时期缺水，或在下雨时浇水过多。只在土壤需要时浇水，农民就能优化用水。
* 病虫害防治——农民可以使用自动机器人或无人机上的摄像头检查病虫害，然后只在需要的地方施用农药，从而减少农药用量，并降低农药径流对当地水源的污染。

✅ 做一些调查。还有哪些技术可以提高农业产量？

> 🎓“精准农业”一词用于描述按地块乃至地块内的部分区域观察、测量作物并采取相应措施。这包括测量水分、养分和病虫害水平，并作出精准响应，例如只给田地的一小部分浇水。

## 为什么温度对农业很重要？

学习植物知识时，大多数学生都会了解到水、光、二氧化碳 (CO<sub>2</sub>) 和营养物质的重要性。植物也需要温暖才能生长——这就是为什么随着气温上升，植物会在春天开花；为什么短暂的暖和天气就能让雪花莲或水仙花早早萌芽；也解释了温室为何如此有利于植物生长。

> 🎓 温床和温室的作用相似，但有一个重要区别。温床通过人工加热，让农民能够更准确地控制温度；温室则依靠阳光取暖，通常只能通过窗户或其他开口来排出热量。

植物有基温（最低温度）、最适温度和最高温度，这些温度都以日平均气温为依据。

* 基温——植物生长所需的最低日平均温度。
* 最适温度——植物生长最旺盛时的日平均温度。
* 最高温度——植物能够承受的最高温度。超过这一温度后，植物会停止生长，以尽量保存水分并维持生命。

> 💁 这里说的是平均温度，即日间和夜间温度的平均值。植物在白天和夜间也需要不同的温度，这有助于它们更有效地进行光合作用，并在夜间节省能量。

不同植物物种的基温、最适温度和最高温度各不相同。因此有些植物适合在炎热的国家生长，而有些则适合在较冷的国家生长。

✅ 做一些调查。看看你家花园、学校或当地公园里的植物是否有基温资料。

![一张显示生长速率随温度升高而上升、之后因温度过高而下降的图表](../../../../../translated_images/zh-CN/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

上图展示了一个生长速率与温度关系的示例。在达到基温之前，植物不会生长。生长速率会随着温度上升而提高，直到达到最适温度，然后在超过这一峰值后下降。达到最高温度时，生长会停止。

不同植物物种的图形形状各不相同。有些植物超过最适温度后生长速率会急剧下降，有些则从基温到最适温度的增长较为缓慢。

> 💁 为了让作物生长得最好，农民需要了解这三个温度值，并掌握所种植物的生长曲线形状。

如果农民能够控制温度，例如在商业温室中，就可以为所种植物优化温度条件。例如，种植番茄的商业温室会将白天温度设为约 25°C，夜间温度设为 20°C，以实现最快生长。

> 🍅 将这些温度与人工照明、化肥和受控的 CO<sub>2</sub> 水平结合起来，商业种植者就可以全年种植和收获。

## 测量环境温度

温度传感器可与物联网设备配合使用，以测量环境温度。

### 任务——测量温度

按照相应指南，使用物联网设备监测温度：

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [单板计算机 - Raspberry Pi](pi-temp.md)
* [单板计算机 - 虚拟设备](virtual-device-temp.md)

## 积温日

积温日 (也称为生长度单位) 是一种根据温度测量植物生长情况的方法。假设植物获得了足够的水分、养分和 CO<sub>2</sub>，温度就决定了生长速率。

积温日（GDD）按天计算，指一天的摄氏平均气温高于植物基温的部分。每种植物都需要一定数量的 GDD 才能生长、开花、结出作物并成熟。每天的 GDD 越多，植物生长得越快。

> 🇺🇸 对美国人来说，积温日也可以用华氏度计算。5 个 GDD<sup>C</sup> (摄氏积温日) 相当于 9 个 GDD<sup>F</sup> (华氏积温日).

GDD 的完整公式有些复杂，但通常会使用一个简化公式作为近似值：

![GDD = T max + T min 除以 2，再减去 T base](../../../../../translated_images/zh-CN/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** ——积温日的数量
* **T<sub>max</sub>** ——每日最高温度，单位为摄氏度
* **T<sub>min</sub>** ——每日最低温度，单位为摄氏度
* **T<sub>base</sub>** ——植物的基温，单位为摄氏度

> 💁 有些计算方法会处理 T<sub>max</sub> 高于 30°C 或 T<sub>min</sub> 低于 T<sub>base</sub>的情况，但我们暂时忽略这些情况。

### 示例——玉米/玉米 🌽

根据品种不同，玉米 (或称 maize) 成熟需要 800 到 2,700 GDD，基温为 10°C。

在第一个气温高于基温的日子里，测得以下温度：

| 测量项 | 温度 °C |
| :---------- | :-----: |
| 最高温度     | 16      |
| 最低温度     | 12      |

将这些数值代入计算：

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

计算如下：

![GDD = 16 + 12 除以 2，再减去 10，结果为 4](../../../../../translated_images/zh-CN/gdd-calculation-corn.64a58b7a7afcd0df.webp)

玉米当天获得了 4 个 GDD。假设某个玉米品种需要 800 个 GDD 才能成熟，那么它还需要 796 个 GDD 才能成熟。

✅ 做一些调查。看看你家花园、学校或当地公园里的植物是否有达到成熟或产出作物所需的 GDD 数量资料。

## 使用温度传感器数据计算 GDD

植物不会按照固定日期生长——例如，你无法种下一颗种子，然后确定植物恰好在 100 天后结果。相反，作为农民，你可以大致了解植物需要多长时间才能生长，然后每天检查作物是否成熟。

这会给大型农场带来巨大的劳动负担，而且如果作物意外提前成熟，农民也可能错过收获时机。通过测量温度，农民可以计算植物已获得的 GDD，从而只需在预计成熟期临近时进行检查。

农民可以使用物联网设备收集温度数据，在植物接近成熟时自动收到通知。典型的架构是由物联网设备测量温度，然后使用 MQTT 等方式通过互联网发布遥测数据。服务器端代码随后会接收这些数据并将其存储在某处，例如数据库中。这样之后就可以分析数据，例如通过夜间运行的任务计算当天的 GDD、汇总每种作物目前的 GDD，并在植物接近成熟时发出提醒。

![遥测数据发送到服务器，然后保存到数据库](../../../../../translated_images/zh-CN/save-telemetry-database.ddc9c6bea0c5ba39.webp)

服务器端代码还可以通过添加其他信息来补充数据。例如，物联网设备可以发布一个标识符，用来指出它是哪台设备；服务器端代码可以利用这个标识符查找设备的位置以及它正在监测的作物。代码还可以添加当前时间等基本数据，因为有些物联网设备没有准确计时所需的硬件，或者需要额外的代码才能从互联网上读取当前时间。

✅ 你认为为什么不同田地的温度可能会有所不同？

### 任务——发布温度信息

按照相应指南，使用物联网设备通过 MQTT 发布温度数据，以便稍后进行分析：

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [单板计算机 - Raspberry Pi/虚拟物联网设备](single-board-computer-temp-publish.md)

### 任务——捕获并存储温度信息

物联网设备开始发布遥测数据后，就可以编写服务器端代码来订阅并存储这些数据。服务器端代码不会将数据保存到数据库，而是保存到逗号分隔值 (CSV) 文件中。CSV 文件以文本形式按行存储数值，各值之间用逗号分隔，每条记录另起一行。这是一种便于阅读、易于理解且支持广泛的文件数据保存方式。

CSV 文件包含两列—— <em>日期</em> 和 <em>温度</em>. “ <em>日期</em> ”列设置为服务器收到消息时的当前日期和时间，“ <em>温度</em> ”来自遥测消息。

1. 重复第 4 课中的步骤，创建用于订阅遥测数据的服务器端代码。无需添加发布命令的代码。

    具体步骤如下：

    * 配置并启用 Python 虚拟环境

    * 安装 paho-mqtt pip 包

    * 编写代码，以监听发布在遥测主题上的 MQTT 消息

      > ⚠️ 如有需要，可以参考 [第 4 课中关于创建 Python 应用以接收遥测数据的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    为此项目的文件夹命名 `temperature-sensor-server`.

1. 确保 `client_name` 能反映此项目：

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. 在文件顶部、现有导入语句下方添加以下导入语句：

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    这会导入一个用于读取文件的库、一个用于处理 CSV 文件的库，以及一个用于处理日期和时间的库。

1. 在 `handle_telemetry` 函数之前添加以下代码：

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    这段代码声明了一些常量，分别用于指定要写入的文件名以及 CSV 文件的列标题。按照惯例，CSV 文件的第一行包含用逗号分隔的列标题。

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. 将以下代码添加到 `handle_telemetry` 函数的末尾：

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    这段代码会打开 CSV 文件，然后在末尾追加一行新数据。该行包含格式化为人类可读格式的当前日期和时间，后面是从 IoT 设备接收到的温度。数据以 [ISO 8601 格式](https://wikipedia.org/wiki/ISO_8601) 存储，包含时区，但不包含微秒。

1. 按照之前相同的方式运行这段代码，并确保 IoT 设备正在发送数据。名为 `temperature.csv` 的 CSV 文件将在同一文件夹中创建。如果查看该文件，你会看到日期/时间和温度测量值：

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. 运行这段代码一段时间以采集数据。理想情况下，应运行一整天，以收集足够的数据来计算 GDD。

    > 💁 如果你使用的是 Virtual IoT Device，请选中随机复选框并设置一个范围，以免每次返回温度值时都得到相同的温度。
    ![选中随机复选框并设置一个范围](../../../../../translated_images/zh-CN/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 如果你想运行一整天，就需要确保运行服务器代码的计算机不会进入睡眠状态。你可以更改电源设置，或者运行类似于 [这个可让系统保持运行的 Python 脚本](https://github.com/jaqsparow/keep-system-active).
    
> 💁 你可以在 [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) 文件夹中找到这段代码。

### 任务 - 使用存储的数据计算 GDD

服务器采集到温度数据后，就可以计算植物的 GDD。

手动计算的步骤如下：

1. 查找植物的基准温度。例如，草莓的基准温度是 10°C。

1. 从 `temperature.csv`中，查找当天的最高温度和最低温度

1. 使用前面给出的 GDD 计算方法计算 GDD

例如，如果当天的最高温度为 25°C，最低温度为 12°C：

![GDD = 25 加 12 后除以 2，再从结果中减去 10，得到 8.5](../../../../../translated_images/zh-CN/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

因此，草莓已获得 **8.5** GDD。草莓需要大约 250 GDD 才能结果，所以还需要等待一段时间。

---

## 🚀 挑战

植物生长所需的不仅仅是热量。还需要什么？

针对这些因素，找找是否有可以测量它们的传感器。有没有可以控制这些因素水平的执行器？你会如何组合一个或多个 IoT 设备来优化植物生长？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## 复习与自学

* 在以下页面阅读更多关于数字农业的内容： [数字农业维基百科页面](https://wikipedia.org/wiki/Digital_agriculture)。还可以在以下页面阅读更多关于精准农业的内容： [精准农业维基百科页面](https://wikipedia.org/wiki/Precision_agriculture).
* 完整的生长度日计算比这里给出的简化算法更复杂。请在以下页面进一步了解更复杂的公式，以及如何处理低于基准温度的情况： [生长度日维基百科页面](https://wikipedia.org/wiki/Growing_degree-day).
* 即使我们仍采用相同的耕作方式，未来也可能面临食物短缺。通过这段视频了解更多高科技农业技术： [YouTube 上的《未来的高科技农场》视频](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## 作业

[使用 Jupyter Notebook 可视化 GDD 数据](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->