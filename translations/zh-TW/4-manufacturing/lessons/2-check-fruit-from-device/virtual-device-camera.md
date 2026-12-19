# 擷取影像 - Virtual IoT Hardware

在本課程的這個部分，你將在虛擬 IoT 裝置中新增相機感測器，並從中讀取影像。

## 硬體

虛擬 IoT 裝置將使用模擬相機，傳送檔案中的影像或來自網路攝影機的影像。

### 將相機新增至 CounterFit

若要使用虛擬相機，你需要在 CounterFit 應用程式中新增一個相機

#### 任務 - 將相機新增至 CounterFit

將 Camera 新增至 CounterFit 應用程式。

1. 在電腦上建立新的 Python 應用程式，放在名為 `fruit-quality-detector` 的資料夾中，資料夾內只包含一個名為 `app.py` 的檔案，並建立 Python 虛擬環境，然後新增 CounterFit pip 套件。

    > ⚠️ 如有需要，請參閱 [第 1 課中建立及設定 CounterFit Python 專案的說明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝額外的 Pip 套件，以安裝 CounterFit shim，藉由模擬部分 [Picamera Pip 套件](https://pypi.org/project/picamera/)來與 Camera 感測器通訊。請確認你是在已啟用虛擬環境的終端機中安裝。

    ```sh
    pip install counterfit-shims-picamera
    ```

1. 確認 CounterFit 網頁應用程式正在執行

1. 建立相機：

    1. 在 <em>建立感測器</em> 方塊中，前往 <em>感測器</em> 窗格，展開 <em>感測器類型</em> 方塊，然後選取 *Camera*.

    1. 將 <em>名稱</em> 設為 `Picamera`

    1. 選取 <strong>新增</strong> 按鈕以建立相機

    ![相機設定](../../../../../translated_images/zh-TW/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    相機將會建立並出現在感測器清單中。

    ![建立的相機](../../../../../translated_images/zh-TW/counterfit-camera.001ec52194c8ee5d.webp)

## 設定相機程式

現在可以設定虛擬 IoT 裝置的程式，讓它使用虛擬相機。

### 任務 - 設定相機程式

設定裝置程式。

1. 確認 `fruit-quality-detector` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 的頂端新增下列程式碼，以將應用程式連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 將下列程式碼新增至你的 `app.py` 檔案：

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    這段程式碼會匯入一些所需的程式庫，包括來自 `PiCamera` 程式庫的 counterfit_shims_picamera 類別。

1. 在下方新增下列程式碼以初始化相機：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    這段程式碼會建立 PiCamera 物件，並將解析度設為 640x480。雖然支援更高的解析度，但影像分類器使用小得多的影像即可運作 (227x227) 因此不需要擷取並傳送較大的影像。

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. 在下方新增下列程式碼，以二進位資料的形式擷取影像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    這段程式碼會建立 `BytesIO` 物件來儲存二進位資料。影像會以 JPEG 檔案的形式從相機讀取，並儲存在這個物件中。這個物件有一個位置指標，用來記錄資料中的目前位置，讓需要時可以將更多資料寫入末尾，因此 `image.seek(0)` 這一行會將位置移回開頭，以便稍後讀取所有資料。

1. 在下方新增下列程式碼，將影像儲存至檔案：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    這段程式碼會開啟名為 `image.jpg` 的檔案以供寫入，接著從 `BytesIO` 物件讀取所有資料，並將資料寫入檔案。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 設定 CounterFit 中相機要擷取的影像。你可以將 <em>來源</em> 設為 <em>檔案</em>, ，然後上傳影像檔；也可以將 <em>來源</em> 設為 <em>網路攝影機</em>, ，然後從網路攝影機擷取影像。選取圖片或網路攝影機後，請務必按下 <strong>設定</strong> 按鈕。

    ![CounterFit 中已將檔案設為影像來源，並將網路攝影機設定為顯示一位手持香蕉的人物預覽](../../../../../translated_images/zh-TW/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. 影像會被擷取並儲存為 `image.jpg` ，存放在目前的資料夾中。你可以在 VS Code 檔案總管中看到這個檔案。選取檔案即可檢視影像。如需旋轉影像，請視需要更新 `camera.rotation = 0` 這一行，然後再次拍攝。

> 💁 你可以在 [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) 資料夾中找到這段程式碼。

😀 相機程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->