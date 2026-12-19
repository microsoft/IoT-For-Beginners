# 从 IoT 设备检查库存

![本课概览图解](../../../../../translated_images/zh-CN/lesson-20.0211df9551a8abb3.webp)

> 图解作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## 简介

在上一课中，你了解了对象检测在零售业中的不同用途。你还学习了如何训练对象检测器来识别库存。在本课中，你将学习如何在 IoT 设备上使用对象检测器来清点库存。

本课将介绍：

* [库存清点](#stock-counting)
* [从 IoT 设备调用对象检测器](#call-your-object-detector-from-your-iot-device)
* [边界框](#bounding-boxes)
* [重新训练模型](#retrain-the-model)
* [清点库存](#count-stock)

> 🗑 这是本项目的最后一课，因此完成本课和作业后，别忘了清理云服务。你需要这些服务来完成作业，所以请务必先完成作业。
>
> 如有需要，请参阅 [清理项目指南](../../../clean-up.md) 了解如何进行清理。

## 库存清点

对象检测器可用于检查库存，包括清点库存或确保库存位于正确位置。配备摄像头的 IoT 设备可以部署在商店各处来监控库存，首先可以部署在需要及时补货的重点区域，例如存放少量高价值商品的区域。

例如，如果摄像头对着一组货架，这组货架最多可放置 8 罐番茄酱，而对象检测器只检测到 7 罐，那么就说明少了一罐，需要补货。

![货架上有 7 罐番茄酱，上排 4 罐，下排 3 罐](../../../../../translated_images/zh-CN/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

在上图中，对象检测器检测到一组可放置 8 罐番茄酱的货架上有 7 罐。IoT 设备不仅可以发送需要补货的通知，还可以指出缺失商品的位置；如果你使用机器人补货，这是一项重要数据。

> 💁 根据商店情况和商品受欢迎程度，可能不会因为只少了一罐就补货。你需要构建一种算法，根据商品、顾客和其他标准来确定何时补货。

✅ 你还能想到哪些可以结合对象检测和机器人的场景？

有时货架上会放着错误的库存。这可能是补货时的人为失误，也可能是顾客改变了购买决定，把商品放回了第一个空位。如果这是罐头等不易腐坏的商品，只会造成不便。如果是冷冻或冷藏等易腐坏商品，可能就无法再出售，因为也许无法确定商品离开冰柜多久了。

对象检测可用于检测意料之外的商品，并在检测到后提醒人或机器人尽快将其放回原处。

![番茄酱货架上放着一罐不该出现的玉米笋](../../../../../translated_images/zh-CN/stock-rogue-corn.be1f3ada8c457854.webp)

在上图中，一罐玉米笋被放在番茄酱旁边的货架上。对象检测器检测到了它，因此 IoT 设备可以通知人或机器人将罐头放回正确的位置。

## 从 IoT 设备调用对象检测器

你在上一课中训练的对象检测器可以从 IoT 设备调用。

### 任务 - 发布对象检测器的一个迭代

迭代版本可通过 Custom Vision 门户发布。

1. 打开 Custom Vision 门户： [CustomVision.ai](https://customvision.ai) 如果尚未登录，请先登录。然后打开你的 `stock-detector` 项目。

1. 选择顶部选项中的 <strong>性能</strong> 选项卡

1. 从侧边的 <em>迭代版本</em> 列表中选择最新的迭代版本

1. 选择该迭代版本的 <strong>发布</strong> 按钮

    ![“发布”按钮](../../../../../translated_images/zh-CN/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. 在 <em>发布模型</em> 对话框中，将 <em>预测资源</em> 设置为你在上一课中创建的 `stock-detector-prediction` 资源。保留名称 `Iteration2`不变，然后选择 <strong>发布</strong> 按钮。

1. 发布后，选择 **预测 URL** 按钮。此处会显示预测 API 的详细信息，你需要用这些信息从 IoT 设备调用模型。下方部分的标签为 <em>如果你有图像文件</em>, ，那么你需要这些详细信息。复制显示的 URL，它的格式类似于：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    其中 `<location>` 是你创建自定义视觉资源时所用的位置，而 `<id>` 是由字母和数字组成的长 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-CN/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 发布新的迭代版本时，它会有不同的名称。你认为如何更改 IoT 设备正在使用的迭代版本？

### 任务 - 从 IoT 设备调用对象检测器

按照下面适用于你的设备的指南，从 IoT 设备使用对象检测器：

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [单板计算机 - Raspberry Pi/虚拟设备](single-board-computer-object-detector.md)

## 边界框

使用对象检测器时，返回结果不仅包含检测到的对象及其标签和概率，还包含对象的边界框。这些边界框定义了对象检测器以给定概率检测到对象的位置。

> 💁 边界框是一个框，用于标出包含检测到对象的区域，也就是对象的边界。

Custom Vision 中 <strong>预测</strong> 选项卡里的预测结果会在用于预测的图像上绘制边界框。

![货架上有 4 罐番茄酱，预测结果显示检测到的 4 个对象的概率分别为 35.8%、33.5%、25.7% 和 16.6%](../../../../../translated_images/zh-CN/custom-vision-stock-prediction.942266ab1bcca341.webp)

在上图中，检测到了 4 罐番茄酱。结果中，每个检测到的对象上都叠加了一个红色方框，表示该对象的边界框。

✅ 在 Custom Vision 中打开预测结果，查看边界框。

边界框由 4 个值定义：顶部、左侧、高度和宽度。这些值的范围为 0 到 1，表示相对于图像尺寸的百分比位置。原点 (即 0,0 位置) 位于图像左上角，因此顶部值表示距图像顶部的距离，而边界框底部的位置等于顶部值加上高度。

![番茄酱罐头周围的边界框](../../../../../translated_images/zh-CN/bounding-box.1420a7ea0d3d15f7.webp)

上图宽 600 像素、高 800 像素。边界框从顶部向下 320 像素处开始，因此顶部坐标为 0.4 (800 x 0.4 = 320)。从左侧开始，边界框横向起始位置为 240 像素，因此左侧坐标为 0.4 (600 x 0.4 = 240)。边界框高 240 像素，因此高度值为 0.3 (800 x 0.3 = 240)。边界框宽 120 像素，因此宽度值为 0.2 (600 x 0.2 = 120).

| 坐标 | 值 |
| ---------- | ----: |
| 顶部        | 0.4   |
| 左侧       | 0.4   |
| 高度     | 0.3   |
| 宽度      | 0.2   |

使用 0 到 1 之间的百分比值意味着，无论图像缩放到什么尺寸，边界框的起始位置都在从左侧和顶部量起 0.4 处，并且其高度为图像高度的 0.3，宽度为图像宽度的 0.2。

你可以结合边界框和概率来评估检测的准确度。例如，对象检测器可能会检测到多个彼此重叠的对象，比如检测到一个罐头在另一个罐头里面。你的代码可以检查边界框，判断这种情况不可能发生，并忽略与其他对象大幅重叠的对象。

![两个边界框与一罐番茄酱重叠](../../../../../translated_images/zh-CN/overlap-object-detection.d431e03cae75072a.webp)

在上面的示例中，一个边界框表示预测到一罐番茄酱，概率为 78.3%。第二个边界框略小，位于第一个边界框内，概率为 64.3%。你的代码可以检查边界框，发现它们完全重叠，并忽略概率较低的结果，因为一个罐头不可能位于另一个罐头里面。

✅ 你能想到在哪种情况下检测到一个对象位于另一个对象内是合理的吗？

## 重新训练模型

与图像分类器一样，你可以使用 IoT 设备采集的数据重新训练模型。使用这些真实场景中的数据，可以确保模型在 IoT 设备上使用时效果良好。

与图像分类器不同，你不能只给图像添加标签。相反，你需要检查模型检测到的每个边界框。如果边界框框错了对象，就需要删除；如果位置不正确，就需要调整。

### 任务 - 重新训练模型

1. 确保使用 IoT 设备采集了各种图像。

1. 在 <strong>预测</strong> 选项卡中选择一张图像。你会看到表示检测到对象的边界框的红色方框。

1. 逐个检查每个边界框。先选择一个边界框，你会看到显示标签的弹出窗口。必要时，使用边界框角上的控件调整大小。如果标签有误，请使用 **X** 按钮将其删除，然后添加正确的标签。如果边界框中没有包含对象，请使用垃圾桶按钮将其删除。

1. 完成后关闭编辑器，该图像就会从 <strong>预测</strong> 选项卡移至 <strong>训练图像</strong> 选项卡。对所有预测结果重复此过程。

1. 使用 <strong>训练</strong> 按钮重新训练模型。训练完成后，发布该迭代版本，并更新 IoT 设备，使其使用新迭代版本的 URL。

1. 重新部署代码并测试 IoT 设备。

## 清点库存

结合检测到的对象数量和边界框，你可以清点货架上的库存。

### 任务 - 清点库存

按照下面适用于你的设备的指南，使用 IoT 设备上的对象检测器结果清点库存：

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [单板计算机 - Raspberry Pi/虚拟设备](single-board-computer-count-stock.md)

---

## 🚀 挑战

你能检测出错误的库存吗？使用多种对象训练模型，然后更新应用，在检测到错误库存时发出警报。

还可以进一步尝试检测同一货架上并排摆放的库存，并通过为边界框定义范围，判断是否有商品放错位置。

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## 复习与自学

* 通过以下指南，进一步了解如何构建端到端库存检测系统： [Microsoft Docs 上的边缘库存缺货检测模式指南](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* 观看以下视频，了解结合多种 IoT 和云服务构建端到端零售解决方案的其他方法： [零售解决方案幕后揭秘 - 动手实践! YouTube 视频](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## 作业

[在边缘设备上使用对象检测器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->