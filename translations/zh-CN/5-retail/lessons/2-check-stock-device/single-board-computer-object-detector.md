# 从 IoT 设备调用对象检测器 - 虚拟 IoT 硬件和 Raspberry Pi

发布对象检测器后，便可从 IoT 设备调用它。

## 复制图像分类器项目

库存检测器的大部分内容与之前课程中创建的图像分类器相同。

### 任务 - 复制图像分类器项目

1. 创建一个名为 `stock-counter` 的文件夹。如果你使用的是虚拟 IoT 设备，请在电脑上创建；如果使用的是 Raspberry Pi，请在 Raspberry Pi 上创建。如果使用虚拟 IoT 设备，请确保设置好虚拟环境。

1. 设置摄像头硬件。

    * 如果你使用的是 Raspberry Pi，则需要安装 PiCamera。你可能还希望将摄像头固定在一个位置，例如，把线缆挂在盒子或罐子上，或者用双面胶将摄像头固定在盒子上。
    * 如果你使用的是虚拟 IoT 设备，则需要安装 CounterFit 和 CounterFit PyCamera shim。如果要使用静态图像，请拍摄一些对象检测器尚未见过的图像；如果要使用网络摄像头，请确保它的位置能够拍摄到要检测的库存。

1. 按照 [制造项目第 2 课](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 中的步骤从摄像头采集图像。

1. 按照 [制造项目第 2 课](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 中的步骤调用图像分类器。这段代码的大部分内容都可以重复使用来检测对象。

## 将代码从分类器改为图像检测器

用于对图像分类的代码与用于检测对象的代码非常相似。主要区别在于调用 Custom Vision SDK 的方法以及调用结果。

### 任务 - 将代码从分类器改为图像检测器

1. 删除用于对图像分类并处理预测结果的三行代码：

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    删除这三行。

1. 添加以下代码以检测图像中的对象：

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    这段代码会调用 `detect_image` 预测器上的方法来运行对象检测器。然后，它会收集概率高于阈值的所有预测结果，并将它们打印到控制台。

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. 运行此代码后，程序会拍摄图像，将其发送给对象检测器，并打印检测到的对象。如果你使用的是虚拟 IoT 设备，请确保在 CounterFit 中设置了合适的图像，或者已选中我们的网络摄像头。如果你使用的是 Raspberry Pi，请确保摄像头对准货架上的物品。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 你可能需要将 `threshold` 调整为适合你图像的值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-CN/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在 [代码检测/树莓派](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) 或 [代码检测/虚拟 IoT 设备](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) 文件夹中找到此代码。

😀 库存计数器程序运行成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->