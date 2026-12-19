# GPSデータを読み取る - Wio Terminal

このレッスンでは、Wio TerminalにGPSセンサーを追加し、そこから値を読み取ります。

## ハードウェア

Wio TerminalにはGPSセンサーが必要です。

ここで使用するセンサーは、 [Grove GPS Air530センサー](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)です。このセンサーは複数のGPSシステムに接続できるため、高速かつ正確に位置を特定できます。センサーは2つの部分で構成されています。センサーの主要な電子部品と、衛星からの電波を受信するため、細いワイヤーで接続された外部アンテナです。

これはUARTセンサーなので、UART経由でGPSデータを送信します。

### GPSセンサーを接続する

Grove GPSセンサーはWio Terminalに接続できます。

#### タスク - GPSセンサーを接続する

GPSセンサーを接続します。

![Grove GPSセンサー](../../../../../translated_images/ja/grove-gps-sensor.247943bf69b03f0d.webp)

1. Groveケーブルの一端をGPSセンサーのソケットに差し込みます。向きは一方向にしか合いません。

1. Wio Terminalをコンピューターやその他の電源から外した状態で、Groveケーブルのもう一端を、画面を見たときにWio Terminalの左側にあるGroveソケットに接続します。電源ボタンに最も近いソケットです。

    ![Grove GPSセンサーを左側のソケットに接続した状態](../../../../../translated_images/ja/wio-gps-sensor.19fd52b81ce58095.webp)

1. 取り付けたアンテナが空を見通せるようにGPSセンサーを配置します。できれば、開いた窓のそばか屋外に置いてください。アンテナの前に障害物がないと、より明瞭な信号を受信しやすくなります。

1. これでWio Terminalをコンピューターに接続できます。

1. GPSセンサーには2つのLEDがあります。データ送信時に点滅する青色LEDと、衛星からデータを受信しているときに毎秒点滅する緑色LEDです。Wio Terminalの電源を入れたときに青色LEDが点滅していることを確認してください。数分後に緑色LEDが点滅します。点滅しない場合は、アンテナの位置を調整してください。

## GPSセンサーをプログラムする

これで、Wio Terminalをプログラムして接続済みのGPSセンサーを使用できます。

### タスク - GPSセンサーをプログラムする

デバイスをプログラムします。

1. PlatformIOを使って、新しいWio Terminalプロジェクトを作成します。プロジェクト名を `gps-sensor`とします。 `setup` 関数にコードを追加して、シリアルポートを設定します。

1. 次のincludeディレクティブを `main.cpp` ファイルの先頭に追加します。これにより、左側のGroveポートをUART用に設定する関数を含むヘッダーファイルが読み込まれます。

    ```cpp
    #include <wiring_private.h>
    ```

1. その下に、UARTポートへのシリアルポート接続を宣言する次のコード行を追加します。

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. 内部シグナルハンドラーの一部をこのシリアルポートにリダイレクトするコードを追加する必要があります。次のコードを `Serial3` 宣言の下に追加します。

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. ポートを設定している `setup` 関数内で、次のコードを使ってUARTシリアルポートを設定します。 `Serial` ポートを次のコードで設定します。

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. このコードの下にある `setup` 関数に、Groveピンをシリアルポートに接続する次のコードを追加します。

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. 次の関数の前に、次の関数を追加します。 `loop` GPSデータをシリアルモニターに送信します。

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. 関数に、UARTシリアルポートから読み取り、出力をシリアルモニターに表示する次のコードを追加します。 `loop` 関数に次のコードを追加して、UARTシリアルポートから読み取り、出力をシリアルモニターに表示します。

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    このコードはUARTシリアルポートから読み取ります。 `readStringUntil` 関数は終端文字（この場合は改行）まで読み取ります。これにより、NMEA文全体を読み取ります。 (NMEA文は改行文字で終了します)。UARTシリアルポートからデータを読み取れる間は、データを読み取り、 `printGPSData` 関数を介してシリアルモニターに送信します。これ以上データを読み取れなくなると、 `loop` 1秒間待機します (1,000ms).

1. コードをビルドし、Wio Terminalにアップロードします。

1. アップロードしたら、シリアルモニターを使ってGPSデータを確認できます。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 このコードは [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) フォルダーにあります。

😀 GPSセンサープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->