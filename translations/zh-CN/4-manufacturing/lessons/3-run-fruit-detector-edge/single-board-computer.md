# 使用基于 IoT Edge 的图像分类器对图像进行分类 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将使用运行在 IoT Edge 设备上的图像分类器。

## 使用 IoT Edge 分类器

可以将 IoT 设备重定向为使用 IoT Edge 图像分类器。图像分类器的 URL 是 `http://<IP address or name>/image`，将 `<IP address or name>` 替换为运行 IoT Edge 的计算机的 IP 地址或主机名。

Custom Vision 的 Python 库仅适用于托管在云端的模型，不适用于托管在 IoT Edge 上的模型。这意味着你需要使用 REST API 调用分类器。

### 任务 - 使用 IoT Edge 分类器

1. 打开 `fruit-quality-detector` 项目（如果尚未在 VS Code 中打开）。如果你使用的是虚拟 IoT 设备，请确保已激活虚拟环境。

1. 打开 `app.py` 文件，并删除 `azure.cognitiveservices.vision.customvision.prediction` 和 `msrest.authentication`.

1. 在文件顶部添加以下导入语句：

    ```python
    import requests
    ```

1. 图像保存到文件后，删除其后的所有代码，从 `image_file.write(image.read())` 直到文件末尾。

1. 在文件末尾添加以下代码：

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    将 `<URL>` 替换为分类器的 URL。

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. 运行代码，让摄像头对准一些水果、合适的图像集，或者如果使用虚拟 IoT 硬件，则让摄像头拍到网络摄像头画面中可见的水果。你将在控制台中看到输出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 你可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) 文件夹中找到此代码。

😀 你的水果品质分类器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->