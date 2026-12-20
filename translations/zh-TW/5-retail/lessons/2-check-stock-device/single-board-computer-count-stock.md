# 從 IoT 裝置計算庫存 - 虛擬 IoT 硬體與 Raspberry Pi

結合預測結果與其邊界框，即可計算影像中的庫存數量

## 顯示邊界框

作為有用的偵錯步驟，除了列印邊界框之外，您也可以將它們繪製在拍攝影像時寫入磁碟的影像上。

### 工作 - 列印邊界框

1. 確認 `stock-counter` 專案已在 VS Code 中開啟，並且若您使用虛擬 IoT 裝置，虛擬環境已啟用。

1. 將 `print` 陳述式 `for` 迴圈中的內容變更如下，以便將邊界框列印到主控台：

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. 將相機對準架上的一些庫存商品來執行應用程式。邊界框會列印到主控台，並提供介於 0 到 1 的 left、top、width 和 height 值。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### 工作 - 在影像上繪製邊界框

1. Pip 套件 [Pillow](https://pypi.org/project/Pillow/) 可用來在影像上繪圖。使用以下命令安裝：

    ```sh
    pip3 install pillow
    ```

    若您使用虛擬 IoT 裝置，請務必在已啟用的虛擬環境中執行此命令。

1. 在 `app.py` 檔案的最上方加入以下 import 陳述式：

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    這會匯入編輯影像所需的程式碼。

1. 在 `app.py` 檔案的結尾加入以下程式碼：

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

    這段程式碼會開啟先前儲存的影像以進行編輯。接著，它會逐一處理預測結果並取得邊界框，然後使用介於 0 到 1 的邊界框值計算右下角座標。接著，將這些值乘上影像的相應尺寸，轉換為影像座標。例如，若影像寬度為 600 像素，而 left 值為 0.5，轉換後的值會是 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. 將相機對準架上的一些庫存商品來執行應用程式。您會看到 `image.jpg` 檔案出現在 VS Code 檔案總管中，您可以選取它來查看邊界框。

    ![4 罐番茄糊，每罐周圍都有邊界框](../../../../../translated_images/zh-TW/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## 計算庫存數量

在上方顯示的影像中，邊界框有些微重疊。如果重疊程度大得多，邊界框可能就代表同一個物件。若要正確計算物件數量，您需要忽略有明顯重疊的框。

### 工作 - 忽略重疊來計算庫存數量

1. Pip 套件 [Shapely](https://pypi.org/project/Shapely/) 可用來計算交集。若您使用 Raspberry Pi，必須先安裝一個程式庫相依套件：

    ```sh
    sudo apt install libgeos-dev
    ```

1. 安裝 Shapely Pip 套件：

    ```sh
    pip3 install shapely
    ```

    若您使用虛擬 IoT 裝置，請務必在已啟用的虛擬環境中執行此命令。

1. 在 `app.py` 檔案的最上方加入以下 import 陳述式：

    ```python
    from shapely.geometry import Polygon
    ```

    這會匯入建立多邊形以計算重疊所需的程式碼。

1. 在繪製邊界框的程式碼上方，加入以下程式碼：

    ```python
    overlap_threshold = 0.20
    ```

    這會定義邊界框被視為同一個物件前所允許的重疊百分比。0.20 表示 20% 的重疊。

1. 若要使用 Shapely 計算重疊，必須將邊界框轉換為 Shapely 多邊形。加入以下函式來進行轉換：

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    這會使用預測結果的邊界框建立多邊形。

1. 移除重疊物件的邏輯會比較所有邊界框；如果任一組預測結果的邊界框重疊程度超過門檻，就刪除其中一個預測結果。若要比較所有預測結果，請將預測結果 1 分別與 2、3、4 等比較，接著將 2 與 3、4 等比較。以下程式碼會執行這項操作：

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

    重疊部分會使用 Shapely 的 `Polygon.intersection` 方法計算，該方法會回傳一個表示重疊部分的多邊形。接著會計算這個多邊形的面積。重疊門檻不是絕對值，而必須以邊界框的百分比表示，因此會先找出最小的邊界框，再使用重疊門檻計算重疊面積上限，使其不超過最小邊界框的重疊百分比門檻。若重疊超過此值，就會將該預測結果標記為待刪除。

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 將相機對準架上的一些庫存商品來執行應用程式。輸出會顯示未超過門檻的重疊邊界框數量。試著調整 `overlap_threshold` 值，看看哪些預測結果會被忽略。

> 💁 您可以在 [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) 或 [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) 資料夾中找到這段程式碼。

😀 您的庫存計數程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->