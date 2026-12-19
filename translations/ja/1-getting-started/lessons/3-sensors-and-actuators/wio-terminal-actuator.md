# 夜間ライトを作る - Wio Terminal

このレッスンでは、Wio TerminalにLEDを追加し、それを使って夜間ライトを作ります。

## ハードウェア

夜間ライトには、アクチュエーターが必要です。

アクチュエーターは **LED**, 、つまり [発光ダイオード](https://wikipedia.org/wiki/Light-emitting_diode) のことで、電流が流れると光を放ちます。これはオンとオフの2つの状態を持つデジタルアクチュエーターです。値1を送るとLEDが点灯し、0を送ると消灯します。これは外部のGroveアクチュエーターなので、Wio Terminalに接続する必要があります。

夜間ライトのロジックを疑似コードで表すと、次のようになります。

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LEDを接続する

Grove LEDは複数のLEDを選べるモジュールとして提供されているため、好きな色を選べます。

#### タスク - LEDを接続する

LEDを接続します。

![Grove LED](../../../../../translated_images/ja/grove-led.6c853be93f473cf2.webp)

1. 好きなLEDを選び、LEDモジュールの2つの穴に脚を差し込みます。

    LEDは発光ダイオードであり、ダイオードは一方向にしか電流を流せない電子部品です。そのため、LEDは正しい向きに接続する必要があります。向きを間違えると動作しません。

    LEDの脚の一方はプラス端子、もう一方はマイナス端子です。LEDは完全な円形ではなく、片側が少し平らになっています。少し平らな側がマイナス端子です。LEDをモジュールに接続するときは、丸みのある側の脚を、モジュールの外側にある「 **+** 」と表示されたソケットに接続し、平らな側の脚はモジュールの中央に近いソケットに接続してください。

1. LEDモジュールには、明るさを調節できる回転式のボタンがあります。まずは小さなプラスドライバーを使い、反時計回りに回せるところまで回して、明るさを最大にしてください。

1. Groveケーブルの片端をLEDモジュールのソケットに差し込みます。向きは一通りしかありません。

1. Wio Terminalをコンピューターやその他の電源から取り外した状態で、画面を正面に見たときに右側にあるWio TerminalのGroveソケットに、Groveケーブルのもう一方の端を接続します。電源ボタンから最も遠いソケットです。

    > 💁 右側のGroveソケットは、アナログまたはデジタルのセンサーやアクチュエーターに使用できます。左側のソケットは、I<sup>2</sup>Cとデジタルのセンサーやアクチュエーター専用です。I<sup>2</sup>Cについては、後のレッスンで説明します。

![右側のソケットに接続されたGrove LED](../../../../../translated_images/ja/wio-led.265a1897e72d7f21.webp)

## 夜間ライトをプログラムする

内蔵の光センサーとGrove LEDを使って、夜間ライトをプログラムできるようになりました。

### タスク - 夜間ライトをプログラムする

夜間ライトをプログラムします。

1. この課題の前のパートで作成した夜間ライトのプロジェクトをVS Codeで開きます

1. 次の行を `setup` 関数の末尾に追加します：

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    この行は、Groveポート経由でLEDと通信するために使用するピンを設定します。

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. ループ関数内の `delay` の直前に次のコードを追加します：

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    このコードは `light` の値を確認します。これが300未満の場合、 `HIGH` の値を `D0` デジタルピンに送ります。これは `HIGH` 値1で、LEDを点灯させます。光の値が300以上の場合は、 `LOW` 値0がピンに送られ、LEDが消灯します。

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. 前と同じように、Wio Terminalをコンピューターに再接続して、新しいコードを書き込みます。

1. シリアルモニターを接続します。光の値がターミナルに出力されます。

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. 光センサーを覆ったり、覆いを外したりします。光のレベルが300以下になるとLEDが点灯し、300を超えると消灯することを確認してください。

![光のレベルに応じて点灯・消灯する、Wio Terminalに接続されたLED](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 このコードは [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) フォルダーにあります。

😀 夜間ライトのプログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->