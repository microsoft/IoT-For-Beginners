# マイクとスピーカーを設定する - Wio Terminal

このレッスンでは、Wio Terminalにスピーカーを追加します。Wio Terminalにはマイクが内蔵されており、音声の録音に使用できます。

## ハードウェア

Wio Terminalにはマイクが内蔵されており、音声認識用の音声を取り込むことができます。

![Wio Terminalのマイク](../../../../../translated_images/ja/wio-mic.3f8c843dbe8ad917.webp)

スピーカーを追加するには、次の [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)を使用できます。これは、2つのMEMSマイク、スピーカーコネクター、ヘッドホンジャックを備えた外付けボードです。

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/ja/respeaker.f5d19d1c6b14ab16.webp)

ヘッドホン、3.5 mmジャック付きスピーカー、またはJST接続のスピーカー（たとえば [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

ReSpeaker 2-Mics Pi Hatを接続するには、40ピンのピン対ピン (オス-オスとも呼ばれる) ジャンパーケーブルが必要です。

> 💁 はんだ付けに慣れている場合は、 [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) を使ってReSpeakerを接続できます。

音声のダウンロードと再生に使用するSDカードも必要です。Wio Terminalが対応するSDカードの容量は最大16GBで、FAT32またはexFATでフォーマットする必要があります。

### タスク - ReSpeaker Pi Hatを接続する

1. Wio Terminalの電源を切った状態で、ジャンパーケーブルとWio Terminal背面のGPIOソケットを使って、ReSpeaker 2-Mics Pi HatをWio Terminalに接続します。

    ピンは次のように接続します。

    ![ピン配置図](../../../../../translated_images/ja/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. GPIOソケットが上を向き、左側に来るように、ReSpeakerとWio Terminalを配置します。

1. ReSpeakerのGPIOソケットの左上にあるソケットから始めます。ピン対ピンのジャンパーケーブルで、ReSpeakerの左上のソケットとWio Terminalの左上のソケットを接続します。

1. 左側のGPIOソケットに沿って、下まで同じように接続します。ピンがしっかり差し込まれていることを確認してください。

    ![左側のピンをWio Terminalの左側のピンに配線したReSpeaker](../../../../../translated_images/ja/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![左側のピンをWio Terminalの左側のピンに配線したReSpeaker](../../../../../translated_images/ja/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 ジャンパーケーブルがリボン状につながっている場合は、まとめたままにしてください。すべてのケーブルを順番どおりに接続しやすくなります。

1. ReSpeakerとWio Terminalの右側のGPIOソケットを使って、同じ作業を繰り返します。これらのケーブルは、すでに接続したケーブルを避けて通す必要があります。

    ![右側のピンをWio Terminalの右側のピンに配線したReSpeaker](../../../../../translated_images/ja/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![右側のピンをWio Terminalの右側のピンに配線したReSpeaker](../../../../../translated_images/ja/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 ジャンパーケーブルがリボン状につながっている場合は、2つのリボンに分けてください。既存のケーブルの両側に、それぞれ1つずつ通します。

    > 💁 粘着テープでピンを束ねると、すべてを接続するときにピンが抜けにくくなります。
    >
    > ![テープで固定したピン](../../../../../translated_images/ja/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. スピーカーを追加する必要があります。

    * JSTケーブル付きのスピーカーを使う場合は、ReSpeakerのJSTポートに接続します。

      ![JSTケーブルでReSpeakerに接続したスピーカー](../../../../../translated_images/ja/respeaker-jst-speaker.a441d177809df945.webp)

    * 3.5 mmジャック付きのスピーカーまたはヘッドホンを使う場合は、3.5 mmジャックソケットに差し込みます。

      ![3.5 mmジャックソケットを介してReSpeakerに接続したスピーカー](../../../../../translated_images/ja/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### タスク - SDカードをセットアップする

1. SDカードをコンピューターに接続します。SDカードスロットがない場合は、外付けカードリーダーを使用してください。

1. コンピューター上の適切なツールを使ってSDカードをフォーマットし、FAT32またはexFATファイルシステムを使用してください。

1. SDカードを、Wio Terminalの左側にある電源ボタンのすぐ下のSDカードスロットに挿入します。カードを奥まで押し込み、カチッとはまったことを確認してください。奥まで押し込むには、細い工具か別のSDカードが必要な場合があります。

    ![電源スイッチの下にあるSDカードスロットにSDカードを挿入する](../../../../../translated_images/ja/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 SDカードを取り出すには、カードを少し押し込むと排出されます。平らな先端のドライバーや別のSDカードなど、細い工具が必要です。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->