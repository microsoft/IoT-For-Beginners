# 從 IoT 裝置計算庫存 - 虛擬 IoT 硬件和 Raspberry Pi

結合預測結果和邊界框，可用來計算圖像中的庫存數量

## 顯示邊界框

作為一個有用的除錯步驟，你不但可以列印邊界框，還可以將它們繪製在擷取圖像時寫入磁碟的圖像上。

### 任務 - 列印邊界框

1. 確保 `stock-counter` 專案已在 VS Code 中開啟；如果你使用的是虛擬 IoT 裝置，亦請確保已啟用虛擬環境。

1. 將 `print` 陳述式中的 `for` 迴圈改為以下內容，以便將邊界框列印到主控台：

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. 將相機對準架上的一些庫存，然後執行應用程式。邊界框會列印到主控台，其左側、頂部、寬度和高度值介乎 0 至 1。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### 任務 - 在圖像上繪製邊界框

1. Pip 套件 [Pillow](https://pypi.org/project/Pillow/) 可用來在圖像上繪圖。使用以下命令安裝：

    ```sh
    pip3 install pillow
    ```

    如果你使用的是虛擬 IoT 裝置，請確保在已啟用的虛擬環境中執行此命令。

1. 在 `app.py` 檔案頂部加入以下 import 陳述式：

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    這會匯入編輯圖像所需的程式碼。

1. 在 `app.py` 檔案結尾加入以下程式碼：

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

    此程式碼會開啟先前儲存的圖像以進行編輯。接着，它會逐一檢查預測結果並取得邊界框，然後使用邊界框中介乎 0 至 1 的值計算右下角座標。接着，將這些值乘以圖像的相應尺寸，轉換為圖像座標。例如，如果一張寬 600 像素的圖像中，左側值為 0.5，轉換後便會是 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. 將相機對準架上的一些庫存，然後執行應用程式。你會看到 `image.jpg` 檔案出現在 VS Code 檔案總管中，你可以選取它以查看邊界框。

    ![4 罐番茄膏，每罐周圍都有邊界框](../../../../../translated_images/zh-MO/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## 計算庫存

在上方顯示的圖像中，邊界框有少許重疊。如果重疊範圍大得多，邊界框便可能指向同一個物件。要正確計算物件數量，你需要忽略重疊範圍顯著的邊界框。

### 任務 - 計算庫存並忽略重疊部分

1. Pip 套件 [Shapely](https://pypi.org/project/Shapely/) 可用來計算交集。如果你使用 Raspberry Pi，則需要先安裝一個程式庫相依項：

    ```sh
    sudo apt install libgeos-dev
    ```

1. 安裝 Shapely Pip 套件：

    ```sh
    pip3 install shapely
    ```

    如果你使用的是虛擬 IoT 裝置，請確保在已啟用的虛擬環境中執行此命令。

1. 在 `app.py` 檔案頂部加入以下 import 陳述式：

    ```python
    from shapely.geometry import Polygon
    ```

    這會匯入建立多邊形以計算重疊部分所需的程式碼。

1. 在繪製邊界框的程式碼之前，加入以下程式碼：

    ```python
    overlap_threshold = 0.20
    ```

    這會設定一個容許的重疊百分比；超出此百分比，邊界框便會被視為指向同一個物件。0.20 代表重疊 20%。

1. 要使用 Shapely 計算重疊部分，必須先將邊界框轉換為 Shapely 多邊形。加入以下函式以進行轉換：

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    這會使用預測結果的邊界框建立一個多邊形。

1. 移除重疊物件的邏輯會比較所有邊界框；如果任何一對預測結果的邊界框重疊程度超出閾值，便會刪除其中一個預測結果。若要比較所有預測結果，先比較預測結果 1 與 2、3、4 等，然後比較 2 與 3、4 等。以下程式碼會執行此操作：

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

    重疊部分是使用 Shapely 的 `Polygon.intersection` 方法計算的，該方法會傳回一個代表重疊部分的多邊形。接着會計算此多邊形的面積。此重疊閾值並非絕對值，而是需要以邊界框的百分比表示，因此會先找出最小的邊界框，再使用重疊閾值計算重疊面積必須低於多少，才不會超出該最小邊界框的重疊百分比閾值。如果重疊程度超出此值，便會將該預測結果標記為待刪除。

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 將相機對準架上的一些庫存，然後執行應用程式。輸出會顯示未有超出閾值重疊的邊界框數量。試着調整 `overlap_threshold` 值，看看哪些預測結果會被忽略。

> 💁 你可以在 [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) 或 [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) 資料夾中找到此程式碼。

😀 你的庫存計數程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->