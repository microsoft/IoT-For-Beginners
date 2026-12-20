# 硬件

物聯網中的 **「物」** 是指 <strong>物件</strong> ，即與周遭世界互動的裝置。每個專案都以學生和業餘愛好者可取得的實體硬件為基礎。視乎個人喜好、程式語言知識或偏好、學習目標及供應情況，我們提供兩種物聯網硬件供選擇。我們亦提供「虛擬硬件」版本，供未能取得硬件，或想在購買前先進一步了解的人使用。

> 💁 完成作業並不需要購買任何物聯網硬件。你可以使用虛擬物聯網硬件完成所有內容。

實體硬件可選擇 Arduino 或 Raspberry Pi。兩個平台各有優缺點，並會在其中一堂入門課程中一一介紹。如果你尚未決定使用哪個硬件平台，可以參閱 [第一個專案的第二課](./1-getting-started/lessons/2-deeper-dive/README.md) ，以決定你最有興趣學習哪個硬件平台。

選擇這些特定硬件，是為了降低課程和作業的複雜程度。雖然其他硬件或許也能使用，但我們無法保證所有作業都能在你的裝置上完成，除非另行添置硬件。例如，很多 Arduino 裝置沒有 Wi-Fi，而連接至雲端需要 Wi-Fi，因此我們選用內置 Wi-Fi 的 Wio Terminal。

你亦需要一些非技術用品，例如泥土或盆栽，以及水果或蔬菜。

## 購買套件

![Seeed Studios 標誌](../../translated_images/zh-MO/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios 非常熱心地將所有硬件製成方便購買的套件：

### Arduino - Wio Terminal

**[Seeed 與 Microsoft 初學者物聯網課程 - Wio Terminal 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal 硬件套件](../../translated_images/zh-MO/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed 與 Microsoft 初學者物聯網課程 - Raspberry Pi 4 入門套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal 硬件套件](../../translated_images/zh-MO/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino 的所有裝置程式碼均使用 C++ 編寫。要完成所有作業，你需要以下用品：

### Arduino 硬件

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>可選* - USB-C 線或 USB-A 轉 USB-C 轉接器。Wio Terminal 配備 USB-C 接口，並附有 USB-C 轉 USB-A 線。如果你的 PC 或 Mac 只有 USB-C 接口，便需要 USB-C 線或 USB-A 轉 USB-C 轉接器。

### Arduino 專用感應器和致動器

這些用品專供 Arduino 裝置 Wio Terminal 使用，與 Raspberry Pi 無關。

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [麵包板跳線](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 配備 3.5mm 插頭的耳機或其他揚聲器，或 JST 揚聲器，例如：
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 容量不超過 16GB 的 microSD 卡；如果你的電腦沒有內置讀卡器，還需要可連接電腦的讀卡器。 <strong>注意</strong> - Wio Terminal 只支援容量不超過 16GB 的 SD 卡，不支援更大容量的卡。

## Raspberry Pi

Raspberry Pi 的所有裝置程式碼均使用 Python 編寫。要完成所有作業，你需要以下用品：

### Raspberry Pi 硬件

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B 及以上版本應可用於本課程的作業。如果你計劃直接在 Pi 上執行 VS Code，則需要配備 2GB 或以上 RAM 的 Pi 4。如果你會遙距存取 Pi，任何 Pi 2B 及以上版本均可使用。
* microSD 卡 (你可以購買附有 microSD 卡的 Raspberry Pi 套件)；如果你的電腦沒有內置讀卡器，還需要可連接電腦的讀卡器。
* USB 電源供應器 (你可以購買附有電源供應器的 Raspberry Pi 4 套件)。使用 Raspberry Pi 4 時需要 USB-C 電源供應器；較早期的裝置則需要 micro-USB 電源供應器。

### Raspberry Pi 專用感應器和致動器

這些用品專供 Raspberry Pi 使用，與 Arduino 裝置無關。

* [Grove Pi 底板](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi 相機模組](https://www.raspberrypi.org/products/camera-module-v2/)
* 麥克風和揚聲器：

  請使用以下其中一種 (或同等產品):
  * 任何 USB 麥克風配搭任何 USB 揚聲器、配備 3.5mm 插頭的揚聲器，或在 Raspberry Pi 連接至附有揚聲器的螢幕或電視時使用 HDMI 音訊輸出
  * 任何內置麥克風的 USB 耳機
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 配搭
    * 配備 3.5mm 插頭的耳機或其他揚聲器，或 JST 揚聲器，例如：
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB 會議揚聲器](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove 光線感應器](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove 按鈕](https://www.seeedstudio.com/Grove-Button.html)

## 感應器和致動器

大部分所需的感應器和致動器均適用於 Arduino 和 Raspberry Pi 學習路徑：

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove 濕度和溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove 電容式土壤濕度感應器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove 飛行時間距離感應器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 可選硬件

自動澆水課程會使用繼電器。你亦可選擇使用以下硬件，將繼電器連接至由 USB 供電的水泵。

* [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB 接線端子](https://www.adafruit.com/product/3628)
* 矽膠管
* 紅色和黑色電線
* 小型一字螺絲批

## 虛擬硬件

虛擬硬件學習路徑會提供以 Python 編寫的感應器和致動器模擬器。視乎你可取得的硬件，你可以在一般開發裝置（例如 Mac 或 PC）上執行，也可以在 Raspberry Pi 上執行，只模擬你沒有的硬件。例如，如果你有 Raspberry Pi 相機，但沒有 Grove 感應器，便可以在 Pi 上執行虛擬裝置程式碼，模擬 Grove 感應器，同時使用實體相機。

虛擬硬件會使用 [CounterFit 專案](https://github.com/CounterFit-IoT/CounterFit).

要完成這些課程，你需要網絡攝影機、麥克風及音訊輸出裝置，例如揚聲器或耳機。這些裝置可以是內置或外接的，並須設定為可配合你的作業系統運作，且可供所有應用程式使用。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->