# 硬體

IoT 中的 **T** 代表 **Things** （事物），指的是會與周遭世界互動的裝置。每個專案都以學生和業餘愛好者可取得的實際硬體為基礎。我們提供兩種 IoT 硬體選擇，您可以根據個人偏好、程式語言知識或喜好、學習目標和取得難易度來選擇。我們也提供「虛擬硬體」版本，適合無法取得硬體，或想在購買前先多了解的人。

> 💁 您不需要購買任何 IoT 硬體也能完成作業。您可以使用虛擬 IoT 硬體完成所有內容。

實體硬體可選擇 Arduino 或 Raspberry Pi。每個平台各有優缺點，並會在其中一堂初始課程中介紹。如果您還沒決定要使用哪個硬體平台，可以參閱 [第一個專案的第二課](./1-getting-started/lessons/2-deeper-dive/README.md) 來決定您最有興趣學習哪個硬體平台。

選擇這些特定硬體是為了降低課程和作業的複雜度。雖然其他硬體可能也能使用，但我們無法保證所有作業都能在您的裝置上執行，且不需要額外硬體。例如，許多 Arduino 裝置沒有 WiFi，而連線至雲端需要 WiFi，因此我們選擇內建 WiFi 的 Wio Terminal。

您還需要一些非技術用品，例如土壤或盆栽，以及水果或蔬菜。

## 購買套件

![Seeed studios 標誌](../../translated_images/zh-TW/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios 非常熱心地將所有硬體整理成方便購買的套件：

### Arduino - Wio Terminal

**[Seeed 與 Microsoft 初學者 IoT 套件 - Wio Terminal 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal 硬體套件](../../translated_images/zh-TW/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed 與 Microsoft 初學者 IoT 套件 - Raspberry Pi 4 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal 硬體套件](../../translated_images/zh-TW/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino 的所有裝置程式碼都是以 C++ 編寫。若要完成所有作業，您需要以下項目：

### Arduino 硬體

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>選用* - USB-C 纜線或 USB-A 轉 USB-C 轉接器。Wio Terminal 配有 USB-C 連接埠，並隨附 USB-C 轉 USB-A 纜線。如果您的 PC 或 Mac 只有 USB-C 連接埠，則需要 USB-C 纜線或 USB-A 轉 USB-C 轉接器。

### Arduino 專用感測器與致動器

這些是使用 Wio Terminal Arduino 裝置時所需的特定項目，使用 Raspberry Pi 時不需要。

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [麵包板跳線](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 耳機或其他配備 3.5mm 插孔的喇叭，或 JST 喇叭，例如：
  * [封閉式單聲道喇叭 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 容量不超過 16GB 的 microSD 卡；如果您的電腦沒有內建讀卡機，還需要能讓電腦讀取 SD 卡的連接器。 <strong>注意</strong> - Wio Terminal 僅支援最高 16GB 的 SD 卡，不支援容量更大的卡。

## Raspberry Pi

Raspberry Pi 的所有裝置程式碼都是以 Python 編寫。若要完成所有作業，您需要以下項目：

### Raspberry Pi 硬體

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B 及更新版本應可用於本課程中的作業。如果您打算直接在 Pi 上執行 VS Code，則需要配備至少 2GB RAM 的 Pi 4。如果您打算遠端存取 Pi，則任何 Pi 2B 及更新版本都適用。
* microSD 卡 (您可以購買隨附 microSD 卡的 Raspberry Pi 套件)；如果您的電腦沒有內建讀卡機，還需要能讓電腦讀取 SD 卡的連接器。
* USB 電源供應器 (您可以購買隨附電源供應器的 Raspberry Pi 4 套件)。如果您使用 Raspberry Pi 4，則需要 USB-C 電源供應器；較早期的裝置則需要 micro-USB 電源供應器。

### Raspberry Pi 專用感測器與致動器

這些是使用 Raspberry Pi 時所需的特定項目，使用 Arduino 裝置時不需要。

* [Grove Pi 基板帽](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi 相機模組](https://www.raspberrypi.org/products/camera-module-v2/)
* 麥克風和喇叭：

  請使用以下其中一種 (或同等產品):
  * 任何 USB 麥克風搭配任何 USB 喇叭、配備 3.5mm 插孔的喇叭，或在 Raspberry Pi 連接到配有喇叭的螢幕或電視時使用 HDMI 音訊輸出
  * 任何內建麥克風的 USB 耳機
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 搭配
    * 耳機或其他配備 3.5mm 插孔的喇叭，或 JST 喇叭，例如：
    * [封閉式單聲道喇叭 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB 擴音電話](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove 光線感測器](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove 按鈕](https://www.seeedstudio.com/Grove-Button.html)

## 感測器與致動器

Arduino 和 Raspberry Pi 學習路徑大多會使用到以下感測器與致動器：

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove 溫溼度感測器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove 電容式土壤濕度感測器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove 飛時測距感測器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 選用硬體

自動澆水課程會使用繼電器。您也可以選擇將此繼電器連接至 USB 供電的水泵，並使用下列硬體。

* [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB 端子](https://www.adafruit.com/product/3628)
* 矽膠管
* 紅色和黑色電線
* 小型一字螺絲起子

## 虛擬硬體

虛擬硬體學習路徑會提供以 Python 實作的感測器和致動器模擬器。您可以視手邊硬體的情況，在一般的開發裝置（例如 Mac、PC）上執行，或在 Raspberry Pi 上執行，只模擬您沒有的硬體。例如，如果您有 Raspberry Pi 相機，但沒有 Grove 感測器，就可以在 Pi 上執行虛擬裝置程式碼並模擬 Grove 感測器，同時使用實體相機。

虛擬硬體會使用 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit).

若要完成這些課程，您需要網路攝影機、麥克風和音訊輸出裝置，例如喇叭或耳機。這些裝置可以是內建或外接的，並且必須設定為可搭配您的作業系統運作，且可供所有應用程式使用。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->