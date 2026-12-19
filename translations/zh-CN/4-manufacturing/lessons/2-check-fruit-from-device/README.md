# 通过 IoT 设备检查水果质量

![本课内容概览手绘笔记](../../../../../translated_images/zh-CN/lesson-16.215daf18b00631fb.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片可查看大图。

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## 简介

在上一课中，你学习了图像分类器，以及如何训练它们来检测好水果和坏水果。要在 IoT 应用程序中使用此图像分类器，你需要能够使用某种摄像头拍摄图像，并将图像发送到云端进行分类。

本课将介绍摄像头传感器，以及如何将它们与 IoT 设备配合使用来拍摄图像。你还将学习如何从 IoT 设备调用图像分类器。

本课将介绍：

* [摄像头传感器](#camera-sensors)
* [使用 IoT 设备拍摄图像](#capture-an-image-using-an-iot-device)
* [发布图像分类器](#publish-your-image-classifier)
* [从 IoT 设备对图像进行分类](#classify-images-from-your-iot-device)
* [改进模型](#Improve-the-model)

## 摄像头传感器

顾名思义，摄像头传感器就是可以连接到 IoT 设备的摄像头。它们可以拍摄静态图像，也可以捕获流式视频。有些会返回原始图像数据，另一些则会将图像数据压缩为 JPEG 或 PNG 等图像文件。通常，与 IoT 设备配合使用的摄像头比你可能熟悉的摄像头小得多，分辨率也低得多，不过你也可以买到媲美顶级手机的高分辨率摄像头。你可以找到各种可更换镜头、多摄像头配置、红外热成像摄像头或紫外线摄像头。

![场景中的光线经过镜头，并聚焦在 CMOS 传感器上](../../../../../translated_images/zh-CN/cmos-sensor.75f9cd74decb1371.webp)

大多数摄像头传感器使用由光电二极管组成的图像传感器。镜头将图像聚焦到图像传感器上，数千或数百万个光电二极管检测照射到各自上的光线，并将其记录为像素数据。

> 💁 镜头会将图像倒置，随后摄像头传感器会将图像翻转回正确方向。你的眼睛也是如此——你看到的图像倒映在眼睛后部，随后由大脑进行校正。

> 🎓 图像传感器称为有源像素传感器 (APS)，而最常见的 APS 类型是互补金属氧化物半导体传感器，简称 CMOS。你可能听说过摄像头传感器使用的 CMOS 传感器这一说法。

摄像头传感器是数字传感器，会将图像数据作为数字数据发送，通常借助提供通信功能的库。摄像头使用 SPI 等协议进行连接，以便发送大量数据——图像的数据量远大于温度传感器等传感器提供的单个数值。

✅ IoT 设备在图像大小方面有哪些限制？请特别考虑微控制器硬件的限制。

## 使用 IoT 设备拍摄图像

你可以使用 IoT 设备拍摄图像并进行分类。

### 任务 - 使用 IoT 设备拍摄图像

按照相应指南，使用 IoT 设备拍摄图像：

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [单板计算机 - Raspberry Pi](pi-camera.md)
* [单板计算机 - 虚拟设备](virtual-device-camera.md)

## 发布图像分类器

你在上一课中训练了图像分类器。要从 IoT 设备使用它，必须先发布模型。

### 模型迭代

在上一课训练模型时，你可能会注意到 <strong>性能</strong> 选项卡旁边显示着迭代版本。首次训练模型时，你会看到 *迭代 1* 训练结果。使用预测图像改进模型后，你会看到 *迭代 2* 训练结果。

每次训练模型时，都会生成一个新的迭代版本。这样可以跟踪使用不同数据集训练出的模型版本。执行 <strong>快速测试</strong>, 时，可以使用下拉菜单选择迭代版本，从而比较多个迭代版本的结果。

对某个迭代版本满意后，可以发布它，以便外部应用程序使用。这样，你可以让设备使用一个已发布的版本，同时通过多次迭代来开发新版本，待满意后再发布新版本。

### 任务 - 发布迭代版本

可以在 Custom Vision 门户中发布迭代版本。

1. 打开 Custom Vision 门户 [CustomVision.ai](https://customvision.ai) 如果尚未登录，请登录。然后打开你的 `fruit-quality-detector` 项目。

1. 选择顶部选项中的 <strong>性能</strong> 选项卡

1. 选择侧边 <em>迭代</em> 列表中的最新迭代版本

1. 选择该迭代版本的 <strong>发布</strong> 按钮

    ![发布按钮](../../../../../translated_images/zh-CN/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. 在 <em>发布模型</em> 对话框中，将 <em>预测资源</em> 设置为你在上一课中创建的 `fruit-quality-detector-prediction` 资源。将名称保留为 `Iteration2`，然后选择 <strong>发布</strong> 按钮。

1. 发布后，选择 **预测 URL** 按钮。系统会显示预测 API 的详细信息，你需要这些信息才能从 IoT 设备调用模型。下方部分标记为 <em>如果你有图像文件</em>, ，其中显示的就是所需详细信息。复制显示的 URL，其格式类似于：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    其中 `<location>` 是你创建自定义视觉资源时所用的位置，而 `<id>` 是由字母和数字组成的长 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-CN/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 发布新的迭代版本时，它会有不同的名称。你认为该如何更改 IoT 设备正在使用的迭代版本？

## 从 IoT 设备对图像进行分类

现在，你可以使用这些连接详细信息从 IoT 设备调用图像分类器。

### 任务 - 从 IoT 设备对图像进行分类

按照相应指南，使用 IoT 设备对图像进行分类：

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-classify-image.md)

## 改进模型

你可能会发现，使用连接到 IoT 设备的摄像头时，得到的结果与你的预期不符。预测结果并不总是像上传计算机中的图像那样准确。这是因为模型的训练数据与用于预测的数据不同。

要让图像分类器获得最佳效果，应使用尽可能类似于预测图像的图像来训练模型。例如，如果使用手机摄像头拍摄训练图像，那么图像质量、清晰度和颜色都会与连接到 IoT 设备的摄像头拍摄的图像不同。

![两张香蕉照片：左侧是 IoT 设备在光线较暗的环境下拍摄的低分辨率照片，右侧是手机在光线良好的环境下拍摄的高分辨率照片](../../../../../translated_images/zh-CN/banana-picture-compare.174df164dc326a42.webp)

在上图中，左侧的香蕉照片是用 Raspberry Pi Camera 拍摄的，右侧的照片则是用 iPhone 在同一地点拍摄的同一根香蕉。两者的画质差异明显——iPhone 拍摄的照片更清晰，色彩更明亮，对比度也更高。

✅ 还有哪些因素可能导致 IoT 设备拍摄的图像产生错误预测？请考虑 IoT 设备可能使用的环境，以及哪些因素会影响拍摄的图像。

要改进模型，可以使用 IoT 设备拍摄的图像重新训练模型。

### 任务 - 改进模型

1. 使用 IoT 设备对多张成熟和未成熟水果的图像进行分类。

1. 在 Custom Vision 门户中，使用 <em>预测</em> 选项卡中的图像重新训练模型。

    > ⚠️ 如有需要，请参阅 [第 1 课中有关重新训练分类器的说明](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. 如果你的图像与最初用于训练的图像差异很大，可以在 <em>训练图像</em> 选项卡中选择所有原始图像，然后选择 <strong>删除</strong> 按钮，将这些图像全部删除。要选择图像，请将光标移到图像上，出现勾选标记后，选择该标记即可选中或取消选中图像。

1. 按照上述步骤训练模型的新迭代版本并将其发布。

1. 在代码中更新终结点 URL，然后重新运行应用。

1. 重复这些步骤，直到你对预测结果满意为止。

---

## 🚀 挑战

图像分辨率或光照对预测结果有多大影响？

尝试在设备代码中更改图像的分辨率，看看这是否会影响图像质量。也可以尝试改变光照。

如果你要创建一款销售给农场或工厂的生产设备，会如何确保它始终提供稳定的结果？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## 复习与自学

你使用门户训练了自定义视觉模型。这需要准备好可用的图像，而在现实世界中，你可能无法获得与设备摄像头拍摄内容相匹配的训练数据。你可以通过训练 API 直接从设备进行训练来解决这个问题，使用 IoT 设备拍摄的图像训练模型。

* 阅读有关训练 API 的内容： [使用 Custom Vision SDK 快速入门](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## 作业

[响应分类结果](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->