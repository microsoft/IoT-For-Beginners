# 使用物联网设备统计库存 - 虚拟物联网硬件和 Raspberry Pi

结合预测结果及其边界框，可以统计图像中的库存数量

## 显示边界框

作为一种实用的调试步骤，你不仅可以打印边界框，还可以将它们绘制到拍摄图像时保存到磁盘的图像上。

### 任务 - 打印边界框

1. 确保 `stock-counter` 项目已在 VS Code 中打开；如果你使用的是虚拟物联网设备，请确保已激活虚拟环境。

1. 将 `print` 语句 `for` 所在的循环修改为以下内容，以便将边界框打印到控制台：

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. 将摄像头对准货架上的一些库存物品并运行应用。边界框将打印到控制台，其中左侧、顶部、宽度和高度的值范围为 0 到 1。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### 任务 - 在图像上绘制边界框

1. Pip 包 [Pillow](https://pypi.org/project/Pillow/) 可用于在图像上绘图。使用以下命令安装它：

    ```sh
    pip3 install pillow
    ```

    如果你使用的是虚拟物联网设备，请确保在已激活的虚拟环境中运行此命令。

1. 在 `app.py` 文件的顶部添加以下 import 语句：

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    这会导入编辑图像所需的代码。

1. 在 `app.py` 文件末尾添加以下代码：

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    这段代码会打开之前保存的图像以进行编辑。然后，它会遍历预测结果并获取边界框，再使用边界框中范围为 0 到 1 的值计算右下角坐标。接着，将这些值乘以图像的相应尺寸，转换为图像坐标。例如，如果图像宽 600 像素，左侧值为 0.5，那么转换后就是 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. 将摄像头对准货架上的一些库存物品并运行应用。你会在 VS Code 资源管理器中看到 `image.jpg` 文件，并且可以选中它来查看边界框。

    ![4 罐番茄酱，每罐周围都有边界框](../../../../../translated_images/zh-CN/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## 统计库存

在上图中，边界框有轻微重叠。如果重叠程度大得多，边界框可能指向同一个物体。要正确统计物体数量，需要忽略重叠显著的边界框。

### 任务 - 统计库存并忽略重叠

1. Pip 包 [Shapely](https://pypi.org/project/Shapely/) 可用于计算交集。如果你使用 Raspberry Pi，则需要先安装一个库依赖项：

    ```sh
    sudo apt install libgeos-dev
    ```

1. 安装 Shapely Pip 包：

    ```sh
    pip3 install shapely
    ```

    如果你使用的是虚拟物联网设备，请确保在已激活的虚拟环境中运行此命令。

1. 在 `app.py` 文件的顶部添加以下 import 语句：

    ```python
    from shapely.geometry import Polygon
    ```

    这会导入用于创建多边形以计算重叠部分的代码。

1. 在绘制边界框的代码上方，添加以下代码：

    ```python
    overlap_threshold = 0.20
    ```

    这定义了将边界框判定为同一物体前所允许的重叠百分比。0.20 表示允许重叠 20%。

1. 要使用 Shapely 计算重叠，需要将边界框转换为 Shapely 多边形。添加以下函数来完成此操作：

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    这会根据预测结果的边界框创建一个多边形。

1. 移除重叠物体的逻辑需要比较所有边界框；如果任意一对预测结果的边界框重叠超过阈值，就删除其中一个预测结果。要比较所有预测结果，可以先将预测结果 1 与 2、3、4 等进行比较，再将 2 与 3、4 等进行比较。以下代码会完成此操作：

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    重叠部分通过 Shapely 的 `Polygon.intersection` 方法计算，该方法会返回表示重叠部分的多边形。然后根据这个多边形计算面积。重叠阈值不是一个绝对值，而应是边界框面积的百分比，因此需要找出最小的边界框，并使用重叠阈值计算允许的重叠面积，使其不超过最小边界框的重叠百分比阈值。如果重叠超过该值，就会将此预测结果标记为删除。

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 将摄像头对准货架上的一些库存物品并运行应用。输出会显示未超过阈值的重叠边界框数量。尝试调整 `overlap_threshold` 值，看看哪些预测结果会被忽略。

> 💁 你可以在 [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) 或 [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) 文件夹中找到此代码。

😀 你的库存计数程序成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->