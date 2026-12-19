# 对图像进行分类 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将把摄像头拍摄的图像发送到自定义视觉服务进行分类。

## 将图像发送到自定义视觉

自定义视觉服务提供了一个可用于对图像进行分类的 Python SDK。

### 任务 - 将图像发送到自定义视觉

1. 打开 `fruit-quality-detector` 文件夹。如果你使用的是虚拟 IoT 设备，请确保终端中的虚拟环境正在运行。

1. 用于将图像发送到自定义视觉的 Python SDK 可通过 Pip 软件包获取。使用以下命令安装：

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. 在 `app.py` 文件的顶部添加以下导入语句：

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    这会从自定义视觉库中导入一些模块：一个用于使用预测密钥进行身份验证，另一个用于提供能够调用自定义视觉的预测客户端类。

1. 在文件末尾添加以下代码：

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    将 `<prediction_url>` 替换为你从本课前面 *预测 URL* 对话框中复制的 URL。将 `<prediction key>` 替换为你从同一对话框中复制的预测密钥。

1. 由 *预测 URL* 对话框提供的预测 URL 是为直接调用 REST 终结点而设计的。Python SDK 会在不同位置使用该 URL 的各个部分。添加以下代码，将此 URL 拆分为所需的部分：

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    这会拆分 URL，提取 `https://<location>.api.cognitive.microsoft.com`的终结点、项目 ID 和已发布迭代的名称。

1. 使用以下代码创建一个用于执行预测的预测器对象：

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    使用 `prediction_credentials` 来包装预测密钥。然后使用它们创建一个指向该终结点的预测客户端对象。

1. 使用以下代码将图像发送到自定义视觉：

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    这会将图像倒回到起始位置，然后将其发送给预测客户端。

1. 最后，使用以下代码显示结果：

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    这会遍历返回的所有预测，并在终端中显示它们。返回的概率是介于 0 到 1 之间的浮点数，其中 0 表示图像与标签匹配的概率为 0%，1 表示匹配概率为 100%。

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. 运行代码，将摄像头对准一些水果、合适的图像集，或者在使用虚拟 IoT 硬件时，将网络摄像头对准可见的水果。你将在控制台中看到输出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    你可以看到拍摄的图像，以及自定义视觉中 <strong>预测</strong> 选项卡中的这些值。

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/zh-CN/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 你可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) 文件夹中找到此代码。

😀 你的水果质量分类程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->