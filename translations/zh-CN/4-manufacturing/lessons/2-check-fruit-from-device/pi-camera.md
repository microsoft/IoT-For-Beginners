# 拍摄图像 - Raspberry Pi

在本课的这一部分中，你将为 Raspberry Pi 添加一个摄像头传感器，并从中读取图像。

## 硬件

Raspberry Pi 需要一个摄像头。

你将使用的摄像头是 [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)。这款摄像头专为 Raspberry Pi 设计，通过 Pi 上的专用接口连接。

> 💁 这款摄像头使用 [Camera Serial Interface（摄像头串行接口），这是 Mobile Industry Processor Interface Alliance 制定的一种协议](https://wikipedia.org/wiki/Camera_Serial_Interface)，简称 MIPI-CSI。这是一种用于传输图像的专用协议

## 连接摄像头

可以使用排线将摄像头连接到 Raspberry Pi。

### 任务 - 连接摄像头

![一台 Raspberry Pi 摄像头](../../../../../translated_images/zh-CN/pi-camera-module.4278753c31bd6e75.webp)

1. 关闭 Pi 电源。

1. 将摄像头随附的排线连接到摄像头。具体操作是：轻轻拉动固定座中的黑色塑料卡扣，使其稍微弹出，然后将排线滑入插槽，蓝色一面背对镜头，金属触点条朝向镜头。排线完全插入后，将黑色塑料卡扣推回原位。

    你可以在以下文档中找到有关如何打开卡扣并插入排线的动画： [Raspberry Pi 摄像头模块入门文档](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![插入摄像头模块的排线](../../../../../translated_images/zh-CN/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. 从 Pi 上取下 Grove Base Hat。

1. 将排线穿过 Grove Base Hat 上的摄像头插槽。确保排线的蓝色一面朝向标有 **A0**, **A1** 等字样的模拟端口。

    ![穿过 Grove Base Hat 的排线](../../../../../translated_images/zh-CN/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. 将排线插入 Pi 上的摄像头接口。同样，向上拉起黑色塑料卡扣，插入排线，然后将卡扣推回原位。排线的蓝色一面应朝向 USB 和以太网端口。

    ![连接到 Pi 摄像头插座的排线](../../../../../translated_images/zh-CN/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. 重新装上 Grove Base Hat

## 编写摄像头程序

现在可以使用 [PiCamera](https://pypi.org/project/picamera/) Python 库对 Raspberry Pi 进行编程以使用摄像头。

### 任务 - 启用旧版摄像头模式

遗憾的是，随着 Raspberry Pi OS Bullseye 的发布，操作系统自带的摄像头软件发生了变化，这意味着 PiCamera 默认不再可用。目前正在开发替代方案 PiCamera2，但尚未准备好使用。

目前，你可以将 Pi 设置为旧版摄像头模式，以便使用 PiCamera。摄像头接口默认也处于禁用状态，但开启旧版摄像头软件后会自动启用该接口。

1. 启动 Pi 并等待其完成引导

1. 直接在 Pi 上启动 VS Code，或通过 Remote SSH 扩展进行连接。

1. 在终端中运行以下命令：

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    这将切换一项设置以启用旧版摄像头软件，然后重新启动 Pi，使该设置生效。

1. 等待 Pi 重新启动，然后重新启动 VS Code。

### 任务 - 编写摄像头程序

为设备编写程序。

1. 在终端中，在 `pi` 用户主目录中创建一个名为 `fruit-quality-detector`的文件夹。在此文件夹中创建一个名为 `app.py`.

1. 在 VS Code 中打开此文件夹

1. 要与摄像头交互，可以使用 PiCamera Python 库。使用以下命令安装相应的 Pip 包：

    ```sh
    pip3 install picamera
    ```

1. 将以下代码添加到你的 `app.py` 文件中：

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    此代码导入了一些必需的库，包括 `PiCamera` 库。

1. 在此代码下方添加以下代码以初始化摄像头：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    此代码创建一个 PiCamera 对象，并将分辨率设为 640x480。虽然支持更高的分辨率 (最高可达 3280x2464)但图像分类器处理的图像尺寸要小得多 (227x227) 因此无需拍摄和发送更大的图像。

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/zh-CN/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    摄像头启动需要几秒钟，因此需要 `time.sleep(2)`

1. 在此代码下方添加以下代码，以二进制数据的形式拍摄图像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    此代码创建一个 `BytesIO` 对象来存储二进制数据。摄像头会将图像读取为 JPEG 文件，并存储在此对象中。此对象带有一个位置指示器，用于记录当前在数据中的位置，以便在需要时将更多数据写入末尾，因此 `image.seek(0)` 这一行会将该位置移回开头，以便稍后读取所有数据。

1. 在此代码下方添加以下代码，将图像保存到文件：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    此代码打开一个名为 `image.jpg` 的文件进行写入，然后从 `BytesIO` 对象中读取所有数据并将其写入文件。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 将摄像头对准某个物体，然后运行此代码。

1. 拍摄的图像将保存为 `image.jpg` 并存放在当前文件夹中。你可以在 VS Code 资源管理器中看到此文件。选择该文件即可查看图像。如果需要旋转图像，请根据需要更新 `camera.rotation = 0` 这一行，然后再拍一张照片。

> 💁 你可以在以下位置找到这段代码： [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) 文件夹。

😀 摄像头程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->