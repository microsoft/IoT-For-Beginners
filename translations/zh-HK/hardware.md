# 硬件

IoT 中的 **T** 代表 <strong>物件</strong> ，指的是會與周遭世界互動的裝置。每個專案均以學生和業餘愛好者可取得的實體硬件為基礎。視乎個人喜好、程式語言知識或偏好、學習目標及供應情況，我們提供兩種 IoT 硬件供你選擇。我們亦提供「虛擬硬件」版本，讓沒有硬件或想在購買前進一步了解的人使用。

> 💁 你無須購買任何 IoT 硬件也能完成作業。你可以使用虛擬 IoT 硬件完成所有內容。

實體硬件可選 Arduino 或 Raspberry Pi。兩個平台各有優缺點，初期其中一課會一一介紹。如果你尚未決定使用哪個硬件平台，可以先閱讀 [第一個專案的第二課](./1-getting-started/lessons/2-deeper-dive/README.md) 以決定自己對學習哪個硬件平台最感興趣。

選用這些特定硬件，是為了降低課程和作業的複雜程度。雖然其他硬件可能也能使用，但我們無法保證所有作業都能在你的裝置上完成，除非額外配備硬件。例如，許多 Arduino 裝置沒有 WiFi，而連接雲端需要 WiFi，因此我們選用內置 WiFi 的 Wio Terminal。

你亦需要準備幾件非技術用品，例如泥土或盆栽，以及水果或蔬菜。

## 購買套件

![Seeed studios 標誌](../../translated_images/zh-HK/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios 非常友善地將所有硬件製成套件，方便購買：

### Arduino - Wio Terminal

**[Seeed 與 Microsoft 的初學者 IoT 課程 - Wio Terminal 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal 硬件套件](../../translated_images/zh-HK/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed 與 Microsoft 的初學者 IoT 課程 - Raspberry Pi 4 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal 硬件套件](../../translated_images/zh-HK/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino 的所有裝置程式碼均以 C++ 編寫。要完成所有作業，你需要以下物品：

### Arduino 硬件

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>選擇性* - USB-C 纜線或 USB-A 轉 USB-C 轉接器。Wio Terminal 配備 USB-C 連接埠，並附有 USB-C 轉 USB-A 纜線。如果你的 PC 或 Mac 只有 USB-C 連接埠，便需要 USB-C 纜線或 USB-A 轉 USB-C 轉接器。

### Arduino 專用感應器和致動器

這些配件專供 Wio Terminal Arduino 裝置使用，與 Raspberry Pi 無關。

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [麵包板跳線](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 附有 3.5mm 插頭的耳機或其他喇叭，或 JST 喇叭，例如：
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 容量不超過 16GB 的 microSD 卡；如果你的電腦沒有內置讀卡器，亦要準備可將 SD 卡連接至電腦的讀卡器。 <strong>注意</strong> - Wio Terminal 只支援容量不超過 16GB 的 SD 卡，不支援更大容量的卡。

## Raspberry Pi

Raspberry Pi 的所有裝置程式碼均以 Python 編寫。要完成所有作業，你需要以下物品：

### Raspberry Pi 硬件

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B 及更新版本應可用於本課程的作業。如果你打算直接在 Pi 上執行 VS Code，則需要配備 2GB 或以上 RAM 的 Pi 4。如果你會遠端存取 Pi，任何 Pi 2B 或更新版本都適用。
* microSD 卡 (你可以購買附有 microSD 卡的 Raspberry Pi 套件)；如果你的電腦沒有內置讀卡器，亦要準備可將 SD 卡連接至電腦的讀卡器。
* USB 電源供應器 (你可以購買附有電源供應器的 Raspberry Pi 4 套件)。如果你使用 Raspberry Pi 4，便需要 USB-C 電源供應器；較舊的裝置則需要 micro-USB 電源供應器。

### Raspberry Pi 專用感應器和致動器

這些配件專供 Raspberry Pi 使用，與 Arduino 裝置無關。

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* 咪高峰和喇叭：

  使用以下其中一種 (或同等配件):
  * 任何 USB 咪高峰配搭任何 USB 喇叭、附有 3.5mm 插頭的喇叭；如果 Raspberry Pi 連接到配備喇叭的螢幕或電視，亦可使用 HDMI 音訊輸出
  * 任何內置咪高峰的 USB 耳機
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 配搭
    * 附有 3.5mm 插頭的耳機或其他喇叭，或 JST 喇叭，例如：
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove 光線感應器](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove 按鈕](https://www.seeedstudio.com/Grove-Button.html)

## 感應器和致動器

大部分所需的感應器和致動器在 Arduino 和 Raspberry Pi 學習路徑中都會使用：

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove 濕度和溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove 電容式土壤濕度感應器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove 飛行時間距離感應器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 選擇性硬件

自動澆水課程會使用繼電器。你亦可選擇將此繼電器連接至由 USB 供電的水泵，並使用以下硬件。

* [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB 接線端子](https://www.adafruit.com/product/3628)
* 矽膠管
* 紅色和黑色電線
* 小型一字螺絲批

## 虛擬硬件

虛擬硬件學習路徑會提供以 Python 實作的感應器和致動器模擬器。視乎你可使用的硬件，你可以在一般的開發裝置（例如 Mac 或 PC）上執行模擬器，也可以在 Raspberry Pi 上執行，只模擬你沒有的硬件。例如，如果你有 Raspberry Pi Camera，但沒有 Grove 感應器，便可以在 Pi 上執行虛擬裝置程式碼，模擬 Grove 感應器，同時使用實體相機。

虛擬硬件會使用 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit).

要完成這些課程，你需要網絡攝影機、咪高峰和音訊輸出裝置，例如喇叭或耳機。這些裝置可以是內置或外置的，並須設定為可配合你的作業系統運作，而且可供所有應用程式使用。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->