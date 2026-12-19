# 擷取影像 - Raspberry Pi

在本部分課堂中，你會為 Raspberry Pi 加上相機感應器，並從中讀取影像。

## 硬件

Raspberry Pi 需要一部相機。

你會使用的相機是 [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)。這部相機專為 Raspberry Pi 設計，並透過 Pi 上的專用連接器連接。

> 💁 這部相機使用 [Camera Serial Interface，這是由 Mobile Industry Processor Interface Alliance 制定的通訊協定](https://wikipedia.org/wiki/Camera_Serial_Interface)，稱為 MIPI-CSI。這是一種專門用來傳送影像的通訊協定

## 連接相機

你可以使用排線將相機連接到 Raspberry Pi。

### 任務 - 連接相機

![Raspberry Pi 相機](../../../../../translated_images/zh-HK/pi-camera-module.4278753c31bd6e75.webp)

1. 關閉 Pi 電源。

1. 將相機隨附的排線連接到相機。首先，輕輕拉起固定座上的黑色塑膠夾，使它稍微鬆開，然後將排線滑入插槽，藍色的一面背向鏡頭，金屬接點條則面向鏡頭。排線完全插入後，將黑色塑膠夾推回原位。

    你可以在以下文件中找到示範如何打開夾子並插入排線的動畫： [Raspberry Pi 相機模組入門文件](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![插入相機模組的排線](../../../../../translated_images/zh-HK/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. 從 Pi 上移除 Grove Base Hat。

1. 將排線穿過 Grove Base Hat 上的相機插槽。確保排線的藍色一面朝向標示為 **A0**, **A1** 等字樣的模擬輸入埠。

    ![穿過 Grove Base Hat 的排線](../../../../../translated_images/zh-HK/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. 將排線插入 Pi 上的相機連接埠。再次拉起黑色塑膠夾，插入排線，然後將夾子推回原位。排線的藍色一面應朝向 USB 和以太網路連接埠。

    ![連接到 Pi 相機插槽的排線](../../../../../translated_images/zh-HK/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. 重新裝上 Grove Base Hat

## 編寫相機程式

現在可以使用 [PiCamera](https://pypi.org/project/picamera/) Python 程式庫編寫程式來使用 Raspberry Pi 相機。

### 任務 - 啟用舊版相機模式

不幸的是，隨着 Raspberry Pi OS Bullseye 推出，作業系統隨附的相機軟件有所變更，因此 PiCamera 預設不再運作。目前正在開發名為 PiCamera2 的替代方案，但尚未準備好使用。

目前，你可以將 Pi 設定為舊版相機模式，讓 PiCamera 能夠運作。相機插槽預設亦已停用，但啟用舊版相機軟件後，插槽便會自動啟用。

1. 啟動 Pi，並等待它完成開機

1. 直接在 Pi 上啟動 VS Code，或使用 Remote SSH 擴充功能連線。

1. 在終端機執行以下指令：

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    這會切換設定以啟用舊版相機軟件，然後重新啟動 Pi，讓設定生效。

1. 等待 Pi 重新啟動，然後再次啟動 VS Code。

### 任務 - 編寫相機程式

編寫裝置程式。

1. 在終端機中，於 `pi` 使用者的主目錄內建立一個名為 `fruit-quality-detector`的資料夾。然後在此資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟此資料夾

1. 你可以使用 PiCamera Python 程式庫與相機互動。使用以下指令安裝此程式庫的 Pip 套件：

    ```sh
    pip3 install picamera
    ```

1. 在你的 `app.py` 檔案中加入以下程式碼：

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    這段程式碼會匯入所需的程式庫，包括 `PiCamera` 程式庫。

1. 在下方加入以下程式碼以初始化相機：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    這段程式碼會建立 PiCamera 物件，並將解像度設為 640x480。雖然支援更高的解像度 (最高可達 3280x2464)，但影像分類器使用的影像尺寸小得多，只有 (227x227) 因此無需擷取和傳送更大的影像。

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/zh-HK/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    相機需要幾秒鐘才能啟動，因此要加入 `time.sleep(2)`

1. 在下方加入以下程式碼，以二進制資料形式擷取影像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    這段程式碼會建立一個 `BytesIO` 物件來儲存二進制資料。相機會以 JPEG 檔案格式讀取影像，並將它儲存在此物件中。此物件設有位置指標，用來記錄目前在資料中的位置，以便在需要時將更多資料寫入末尾，因此 `image.seek(0)` 這一行會將位置移回開端，讓之後可以讀取所有資料。

1. 在下方加入以下程式碼，將影像儲存到檔案：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    這段程式碼會開啟名為 `image.jpg` 的檔案以供寫入，然後從 `BytesIO` 物件讀取所有資料，並將資料寫入檔案。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 將相機對準某個物件，然後執行這段程式碼。

1. 擷取的影像會儲存為 `image.jpg` 在目前的資料夾中。你會在 VS Code 檔案總管中看到此檔案。選取檔案即可查看影像。如果需要旋轉影像，請按需要更新 `camera.rotation = 0` 這一行，然後再拍一張照片。

> 💁 你可以在以下位置找到這段程式碼： [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) 資料夾。

😀 你的相機程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->