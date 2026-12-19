# 捕获图像 - 虚拟 IoT 硬件

在本课程的这一部分，你将为虚拟 IoT 设备添加一个摄像头传感器，并从中读取图像。

## 硬件

虚拟 IoT 设备将使用一个模拟摄像头，它会发送来自文件或网络摄像头的图像。

### 将摄像头添加到 CounterFit

要使用虚拟摄像头，你需要在 CounterFit 应用中添加一个。

#### 任务 - 将摄像头添加到 CounterFit

将 Camera 添加到 CounterFit 应用中。

1. 在计算机上创建一个新的 Python 应用，放在名为 `fruit-quality-detector` 的文件夹中，其中包含一个名为 `app.py` 的文件，并创建 Python 虚拟环境，然后添加 CounterFit pip 包。

    > ⚠️ 如有需要，可参考 [第 1 课中创建和设置 CounterFit Python 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安装一个额外的 Pip 包，以安装 CounterFit shim。该 shim 可通过模拟部分 [Picamera Pip 包](https://pypi.org/project/picamera/)来与摄像头传感器通信。请确保在已激活虚拟环境的终端中安装此包。

    ```sh
    pip install counterfit-shims-picamera
    ```

1. 确保 CounterFit Web 应用正在运行

1. 创建摄像头：

    1. 在 <em>创建传感器</em> 框中，在 <em>传感器</em> 面板中，展开 <em>传感器类型</em> 框并选择 <em>摄像头</em>.

    1. 将 <em>名称</em> 设为 `Picamera`

    1. 选择 <strong>添加</strong> 按钮以创建摄像头

    ![摄像头设置](../../../../../translated_images/zh-CN/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    摄像头将被创建并显示在传感器列表中。

    ![已创建的摄像头](../../../../../translated_images/zh-CN/counterfit-camera.001ec52194c8ee5d.webp)

## 编写摄像头程序

现在可以编写虚拟 IoT 设备的程序来使用虚拟摄像头了。

### 任务 - 编写摄像头程序

为设备编写程序。

1. 确保 `fruit-quality-detector` 应用已在 VS Code 中打开

1. 打开 `app.py` 文件

1. 在 `app.py` 的顶部添加以下代码，以将应用连接到 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 将以下代码添加到你的 `app.py` 文件中：

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    此代码会导入一些所需的库，包括 `PiCamera` 类，它来自 counterfit_shims_picamera 库。

1. 在此代码下方添加以下代码以初始化摄像头：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    此代码会创建一个 PiCamera 对象，并将分辨率设为 640x480。虽然支持更高的分辨率，但图像分类器使用的图像要小得多， (227x227) 因此无需捕获和发送更大的图像。

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. 在此代码下方添加以下代码，以二进制数据的形式捕获图像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    此代码会创建一个 `BytesIO` 对象来存储二进制数据。图像会从摄像头读取为 JPEG 文件，并存储在此对象中。该对象有一个位置指示器，用于记录当前在数据中的位置，以便在需要时将更多数据写入末尾，因此 `image.seek(0)` 这一行会将该位置移回开头，以便之后读取所有数据。

1. 在此代码下方，添加以下代码以将图像保存到文件：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    此代码会打开一个名为 `image.jpg` 的文件用于写入，然后从 `BytesIO` 对象中读取所有数据并写入该文件。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 配置 CounterFit 中摄像头要捕获的图像。你可以将 <em>来源</em> 设为 <em>文件</em>, 并上传一个图像文件；也可以将 <em>来源</em> 设为 <em>网络摄像头</em>, 以从网络摄像头捕获图像。选择图片或网络摄像头后，请确保点击 <strong>设置</strong> 按钮。

    ![CounterFit 中以文件作为图像来源，并设置网络摄像头作为来源，预览画面中有人手持香蕉](../../../../../translated_images/zh-CN/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. 图像将被捕获并保存为 `image.jpg` ，存放在当前文件夹中。你可以在 VS Code 资源管理器中看到此文件。选择该文件即可查看图像。如果图像需要旋转，请按需更新 `camera.rotation = 0` 这一行，然后重新拍摄。

> 💁 你可以在 [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) 文件夹中找到此代码。

😀 摄像头程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->