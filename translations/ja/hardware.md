# ハードウェア

IoTの **T** は **Things** を指し、私たちの周りの世界とやり取りするデバイスを意味します。各プロジェクトは、学生や愛好家が利用できる実際のハードウェアをベースにしています。個人の好み、プログラミング言語の知識や好み、学習目標、入手可能性に応じて使用できるIoTハードウェアを2種類用意しています。また、ハードウェアを持っていない方や、購入を決める前に詳しく学びたい方のために、「仮想ハードウェア」版も用意しています。

> 💁 課題を完了するためにIoTハードウェアを購入する必要はありません。仮想IoTハードウェアを使ってすべての作業を行えます。

物理ハードウェアの選択肢は、ArduinoまたはRaspberry Piです。それぞれのプラットフォームには長所と短所があり、最初のレッスンの1つですべて取り上げています。まだ使用するハードウェアプラットフォームを決めていない場合は、 [最初のプロジェクトのレッスン2](./1-getting-started/lessons/2-deeper-dive/README.md) を確認して、どのハードウェアプラットフォームを学びたいか決めることができます。

レッスンや課題を簡潔にするため、特定のハードウェアを選定しました。他のハードウェアでも動作する場合がありますが、追加のハードウェアなしですべての課題に対応できるとは保証できません。たとえば、多くのArduinoデバイスにはクラウドへの接続に必要なWi-Fiがありません。Wio TerminalはWi-Fiを内蔵しているため、採用されました。

また、土や鉢植え、果物や野菜など、技術以外のものもいくつか必要です。

## キットを購入する

![Seeed Studiosのロゴ](../../translated_images/ja/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studiosのご厚意により、すべてのハードウェアを購入しやすいキットとして提供しています。

### Arduino - Wio Terminal

**[SeeedおよびMicrosoftと学ぶ初心者向けIoT - Wio Terminalスターターキット](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminalハードウェアキット](../../translated_images/ja/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[SeeedおよびMicrosoftと学ぶ初心者向けIoT - Raspberry Pi 4スターターキット](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminalハードウェアキット](../../translated_images/ja/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino用のデバイスコードはすべてC++で書かれています。すべての課題を完了するには、以下が必要です。

### Arduinoハードウェア

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>任意* - USB-Cケーブル、またはUSB-AからUSB-Cへのアダプター。Wio TerminalにはUSB-Cポートがあり、USB-CからUSB-Aへのケーブルが付属しています。お使いのPCまたはMacにUSB-Cポートしかない場合は、USB-CケーブルかUSB-AからUSB-Cへのアダプターが必要です。

### Arduino専用のセンサーとアクチュエーター

これらはWio Terminal Arduinoデバイスで使用するためのものであり、Raspberry Piを使用する場合には関係ありません。

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ブレッドボード用ジャンパーワイヤー](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mmジャック付きのヘッドフォンまたはその他のスピーカー、あるいは次のようなJSTスピーカー：
  * [密閉型モノラルスピーカー - 2W 6オーム](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB以下のmicroSDカード。カードリーダーが内蔵されていない場合は、SDカードをコンピューターで使用するためのコネクターも必要です。 <strong>注意</strong> - Wio Terminalが対応するSDカードは最大16GBです。それを超える容量には対応していません。

## Raspberry Pi

Raspberry Pi用のデバイスコードはすべてPythonで書かれています。すべての課題を完了するには、以下が必要です。

### Raspberry Piハードウェア

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B以降のバージョンであれば、このレッスンの課題を実行できるはずです。Pi上でVS Codeを直接実行する予定の場合は、RAMが2GB以上のPi 4が必要です。Piにリモートでアクセスする場合は、Pi 2B以降であればどれでも動作します。
* microSDカード (microSDカードが付属するRaspberry Piキットもあります)。カードリーダーが内蔵されていない場合は、SDカードをコンピューターで使用するためのコネクターも必要です。
* USB電源 (電源が付属するRaspberry Pi 4キットもあります)。Raspberry Pi 4を使用する場合はUSB-C電源が必要です。それ以前のデバイスにはmicro-USB電源が必要です。

### Raspberry Pi専用のセンサーとアクチュエーター

これらはRaspberry Piで使用するためのものであり、Arduinoデバイスを使用する場合には関係ありません。

* [Grove Piベースハット](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Piカメラモジュール](https://www.raspberrypi.org/products/camera-module-v2/)
* マイクとスピーカー：

  以下のいずれかを使用してください (または同等品):
  * 任意のUSBマイクとUSBスピーカー、3.5mmジャックケーブル付きスピーカー、またはRaspberry Piをスピーカー内蔵のモニターやテレビに接続している場合はHDMI音声出力
  * マイク内蔵のUSBヘッドセット
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) と
    * 3.5mmジャック付きのヘッドフォンまたはその他のスピーカー、あるいは次のようなJSTスピーカー：
    * [密閉型モノラルスピーカー - 2W 6オーム](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USBスピーカーフォン](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove光センサー](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Groveボタン](https://www.seeedstudio.com/Grove-Button.html)

## センサーとアクチュエーター

必要なセンサーとアクチュエーターのほとんどは、ArduinoとRaspberry Piの両方の学習コースで使用します。

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Grove湿度・温度センサー](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove静電容量式土壌水分センサー](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Groveリレー](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove飛行時間型距離センサー](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 任意のハードウェア

自動水やりのレッスンでは、リレーを使用します。オプションとして、以下のハードウェアを使って、このリレーをUSB給電の水ポンプに接続できます。

* [6V水ポンプ](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB端子](https://www.adafruit.com/product/3628)
* シリコンチューブ
* 赤と黒のワイヤー
* 小型マイナスドライバー

## 仮想ハードウェア

仮想ハードウェアのコースでは、Pythonで実装されたセンサーとアクチュエーターのシミュレーターを使用します。ハードウェアの入手状況に応じて、MacやPCなど普段使用している開発用デバイスで実行することも、Raspberry Piで実行して持っていないハードウェアだけをシミュレートすることもできます。たとえば、Raspberry Piカメラは持っていてGroveセンサーは持っていない場合、Pi上で仮想デバイスコードを実行し、Groveセンサーをシミュレートしながら、物理カメラを使用できます。

仮想ハードウェアでは、 [CounterFitプロジェクト](https://github.com/CounterFit-IoT/CounterFit).

これらのレッスンを完了するには、ウェブカメラ、マイク、スピーカーやヘッドフォンなどの音声出力が必要です。これらは内蔵または外付けのどちらでもかまいませんが、お使いのオペレーティングシステムで動作するように設定し、すべてのアプリケーションから使用できる状態にしておく必要があります。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->