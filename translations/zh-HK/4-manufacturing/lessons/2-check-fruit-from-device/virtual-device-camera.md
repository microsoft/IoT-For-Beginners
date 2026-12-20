# 擷取影像 - Virtual IoT Hardware

在本課程的這個部分，你會為虛擬 IoT 裝置加入相機感應器，並從中讀取影像。

## 硬件

虛擬 IoT 裝置會使用模擬相機，傳送來自檔案或網絡攝影機的影像。

### 在 CounterFit 加入相機

要使用虛擬相機，你需要在 CounterFit 應用程式中加入一部相機

#### 工作 - 在 CounterFit 加入相機

在 CounterFit 應用程式中加入相機。

1. 在電腦上建立一個新的 Python 應用程式，並放在名為 `fruit-quality-detector` 的資料夾中，當中只包含一個名為 `app.py` 的檔案和一個 Python 虛擬環境，並加入 CounterFit pip 套件。

    > ⚠️ 如有需要，你可以參考 [第 1 課中建立及設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝額外的 Pip 套件，以安裝 CounterFit shim，透過模擬部分 [Picamera Pip 套件](https://pypi.org/project/picamera/)，讓程式可以與相機感應器通訊。請確保你在已啟用虛擬環境的終端機中安裝。

    ```sh
    pip install counterfit-shims-picamera
    ```

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立相機：

    1. 在 <em>建立感應器</em> 方框中，於 <em>感應器</em> 窗格內，開啟 <em>感應器類型</em> 方框，然後選擇 <em>相機</em>.

    1. 將 <em>名稱</em> 設為 `Picamera`

    1. 選擇 <strong>加入</strong> 按鈕以建立相機

    ![相機設定](../../../../../translated_images/zh-HK/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    相機會建立，並顯示在感應器清單中。

    ![已建立的相機](../../../../../translated_images/zh-HK/counterfit-camera.001ec52194c8ee5d.webp)

## 編寫相機程式

現在可以編寫虛擬 IoT 裝置的程式，讓它使用虛擬相機。

### 工作 - 編寫相機程式

為裝置編寫程式。

1. 確保 `fruit-quality-detector` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 頂部加入以下程式碼，以連接應用程式與 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在你的 `app.py` 檔案中加入以下程式碼：

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    這段程式碼會匯入所需的程式庫，包括 `PiCamera` 類別，該類別來自 counterfit_shims_picamera 程式庫。

1. 在下方加入以下程式碼，以初始化相機：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    這段程式碼會建立一個 PiCamera 物件，並將解像度設為 640x480。雖然支援更高的解像度，但影像分類器使用的影像小得多，只有 (227x227) 因此無需擷取及傳送更大的影像。

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. 在下方加入以下程式碼，以二進制資料擷取影像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    這段程式碼會建立一個 `BytesIO` 物件，用來儲存二進制資料。影像會以 JPEG 檔案格式從相機讀取，並儲存在此物件中。此物件有一個位置指示器，用來記錄目前在資料中的位置，讓你在需要時可以將更多資料寫到末端，因此 `image.seek(0)` 這一行會將此位置移回開頭，以便稍後讀取所有資料。

1. 在下方加入以下程式碼，將影像儲存至檔案：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    這段程式碼會開啟一個名為 `image.jpg` 的檔案以供寫入，然後從 `BytesIO` 物件讀取所有資料，並將資料寫入檔案。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 設定 CounterFit 中相機要擷取的影像。你可以將 <em>來源</em> 設為 <em>檔案</em>, ，然後上載影像檔；或者將 <em>來源</em> 設為 <em>網絡攝影機</em>, ，並從網絡攝影機擷取影像。選擇圖片或網絡攝影機後，記得按 <strong>設定</strong> 按鈕。

    ![CounterFit 中以檔案作為影像來源，並在網絡攝影機預覽中顯示一名手持香蕉的人](../../../../../translated_images/zh-HK/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. 影像會被擷取並儲存為 `image.jpg` ，存放在目前資料夾中。你會在 VS Code 檔案總管中看到這個檔案。選取檔案即可檢視影像。如需旋轉影像，請按需要更新 `camera.rotation = 0` 這一行，然後再拍攝一張照片。

> 💁 你可以在 [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的相機程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->