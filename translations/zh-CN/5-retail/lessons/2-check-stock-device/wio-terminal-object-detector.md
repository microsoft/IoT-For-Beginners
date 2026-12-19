# 从 IoT 设备调用对象检测器 - Wio Terminal

发布对象检测器后，就可以从 IoT 设备使用它。

## 复制图像分类器项目

库存检测器的大部分内容与之前课程中创建的图像分类器相同。

### 任务 - 复制图像分类器项目

1. 按照 [制造项目第 2 课](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    中的步骤，将 ArduCam 连接到 Wio Terminal。你可能还需要将摄像头固定在一个位置，例如把线缆挂在盒子或罐子上，或者用双面胶将摄像头固定在盒子上。

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `stock-counter`.

1. 重复 [制造项目第 2 课](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 中的步骤，从摄像头捕获图像。

1. 重复 [制造项目第 2 课](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 中的步骤，调用图像分类器。这些代码中的大部分都将重复用于检测对象。

## 将代码从分类器改为图像检测器

用于图像分类的代码与用于对象检测的代码非常相似。主要区别在于调用的 URL（从 Custom Vision 获取）以及调用返回的结果。

### 任务 - 将代码从分类器改为图像检测器

1. 在 `main.cpp` 文件顶部添加以下 include 指令：

    ```cpp
    #include <vector>
    ```

1. 将 `classifyImage` 函数重命名为 `detectStock`，包括函数名称以及 `buttonPressed` 函数中的调用。

1. 在 `detectStock` 函数上方，声明一个阈值，以过滤掉概率较低的检测结果：

    ```cpp
    const float threshold = 0.3f;
    ```

    图像分类器每个标签只返回一个结果，而对象检测器会返回多个结果，因此需要过滤掉概率较低的结果。

1. 在 `detectStock` 函数上方，声明一个用于处理预测结果的函数：

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    该函数接收一个预测结果列表，并将其打印到串行监视器。

1. 在 `detectStock` 函数中，将遍历预测结果的 `for` 循环内容替换为以下代码：

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    此循环会遍历预测结果，并将概率与阈值进行比较。所有概率高于阈值的预测结果都会添加到一个 `list` 中，并传递给 `processPredictions` 函数。

1. 上传并运行代码。将摄像头对准货架上的物品，然后按 C 按钮。你将在串行监视器中看到输出：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 你可能需要将 `threshold` 调整为适合图像的值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-CN/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在 [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) 文件夹中找到这段代码。

😀 你的库存计数器程序运行成功！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->