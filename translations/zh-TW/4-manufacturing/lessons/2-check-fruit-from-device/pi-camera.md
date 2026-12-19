# 拍攝影像 - Raspberry Pi

在本課程的這個部分，您將在 Raspberry Pi 上新增相機感測器，並從中讀取影像。

## 硬體

Raspberry Pi 需要一台相機。

您將使用的相機是 [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)。這款相機專為 Raspberry Pi 設計，並透過 Pi 上的專用連接器連接。

> 💁 這款相機使用 [Camera Serial Interface（相機序列介面），這是 Mobile Industry Processor Interface Alliance 的一種通訊協定](https://wikipedia.org/wiki/Camera_Serial_Interface)，簡稱 MIPI-CSI。這是一種專門用來傳送影像的通訊協定

## 連接相機

可以使用排線將相機連接到 Raspberry Pi。

### 任務 - 連接相機

![Raspberry Pi 相機](../../../../../translated_images/zh-TW/pi-camera-module.4278753c31bd6e75.webp)

1. 關閉 Pi 電源。

1. 將相機隨附的排線連接到相機。為此，輕輕拉動插座上的黑色塑膠卡扣，讓它稍微彈出，再將排線滑入插槽，藍色面朝向遠離鏡頭的方向，金屬接點條朝向鏡頭。排線完全插入後，將黑色塑膠卡扣推回原位。

    您可以在以下文件中找到示範如何打開卡扣並插入排線的動畫： [Raspberry Pi Camera 模組入門指南文件](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![插入相機模組的排線](../../../../../translated_images/zh-TW/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. 從 Pi 上取下 Grove Base Hat。

1. 將排線穿過 Grove Base Hat 上的相機插槽。確定排線的藍色面朝向標示為 **A0**, **A1** 等

    ![穿過 Grove Base Hat 的排線](../../../../../translated_images/zh-TW/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. 將排線插入 Pi 上的相機連接埠。同樣地，先拉起黑色塑膠卡扣，插入排線，再將卡扣推回原位。排線的藍色面應朝向 USB 和乙太網路連接埠。

    ![連接到 Pi 相機插槽的排線](../../../../../translated_images/zh-TW/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. 重新裝回 Grove Base Hat

## 程式控制相機

現在可以使用 [PiCamera](https://pypi.org/project/picamera/) Python 程式庫來編寫程式，控制 Raspberry Pi 使用相機。

### 任務 - 啟用舊版相機模式

很遺憾，隨著 Raspberry Pi OS Bullseye 發行版推出，作業系統隨附的相機軟體有所變更，這表示 PiCamera 預設已無法運作。目前正在開發名為 PiCamera2 的替代方案，但尚未準備就緒，無法使用。

目前，您可以將 Pi 設為舊版相機模式，讓 PiCamera 能夠運作。相機插槽預設也會停用，但開啟舊版相機軟體時會自動啟用插槽。

1. 啟動 Pi，並等待它開機完成

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

1. 在終端機中執行以下命令：

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    這會切換一項設定以啟用舊版相機軟體，接著重新啟動 Pi，讓該設定生效。

1. 等待 Pi 重新啟動，然後再次啟動 VS Code。

### 任務 - 編寫相機程式

為裝置編寫程式。

1. 在終端機中，於 `pi` 使用者的家目錄中建立名為 `fruit-quality-detector`。在此資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟此資料夾

1. 若要與相機互動，可以使用 PiCamera Python 程式庫。請使用以下命令安裝此程式庫的 Pip 套件：

    ```sh
    pip3 install picamera
    ```

1. 在您的 `app.py` 檔案中加入以下程式碼：

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    這段程式碼會匯入一些必要的程式庫，包括 `PiCamera` 程式庫。

1. 在這段程式碼下方加入以下程式碼，以初始化相機：

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    這段程式碼會建立 PiCamera 物件，並將解析度設為 640x480。雖然支援更高的解析度 (最高可達 3280x2464)，但影像分類器使用的影像小得多 (227x227) 因此不需要擷取並傳送更大的影像。

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/zh-TW/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    相機需要幾秒鐘才能啟動，因此 `time.sleep(2)`

1. 在這段程式碼下方加入以下程式碼，以二進位資料的形式擷取影像：

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    這段程式碼會建立一個 `BytesIO` 物件來儲存二進位資料。相機會將影像讀取為 JPEG 檔案，並儲存在這個物件中。這個物件有一個位置指標，用來記錄目前在資料中的位置，因此必要時可以將更多資料寫入末尾；所以 `image.seek(0)` 這一行會將位置移回開頭，讓稍後可以讀取所有資料。

1. 在下方加入以下程式碼，將影像儲存至檔案：

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    這段程式碼會開啟名為 `image.jpg` 的檔案以供寫入，然後從 `BytesIO` 物件中讀取所有資料並寫入檔案。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. 將相機對準某個物品，然後執行這段程式碼。

1. 影像會擷取並儲存為 `image.jpg` 於目前的資料夾中。您會在 VS Code 檔案總管中看到這個檔案。選取檔案即可檢視影像。如果需要旋轉影像，請視需要更新 `camera.rotation = 0` 這一行，然後再拍一張照片。

> 💁 您可以在 [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) 資料夾中找到這段程式碼。

😀 您的相機程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->