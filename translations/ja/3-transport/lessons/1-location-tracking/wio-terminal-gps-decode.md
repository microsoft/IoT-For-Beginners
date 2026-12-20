# GPSデータのデコード - Wio Terminal

このレッスンでは、Wio TerminalがGPSセンサーから読み取ったNMEAメッセージをデコードし、緯度と経度を抽出します。

## GPSデータのデコード

シリアルポートから生のNMEAデータを読み取った後、オープンソースのNMEAライブラリを使ってデコードできます。

### タスク - GPSデータのデコード

GPSデータをデコードするようにデバイスをプログラムします。

1. 次の `gps-sensor` アプリのプロジェクトを、まだ開いていない場合は開きます

1. 次の [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ライブラリへの依存関係をプロジェクトの `platformio.ini` ファイルに追加します。このライブラリには、NMEAデータをデコードするコードが含まれています。

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. 次のファイル `main.cpp`に、TinyGPSPlusライブラリのincludeディレクティブを追加します。

    ```cpp
    #include <TinyGPS++.h>
    ```

1. 次の `Serial3`の宣言の下に、NMEA文を処理するTinyGPSPlusオブジェクトを宣言します。

    ```cpp
    TinyGPSPlus gps;
    ```

1. 次の `printGPSData` 関数の内容を次のように変更します。

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    このコードは、UARTシリアルポートから次の文字を読み取り、 `gps` NMEAデコーダーに渡します。文字ごとに、デコーダーが有効な文を読み取ったかどうかを確認し、続いて有効な位置情報を読み取ったかどうかを確認します。位置情報が有効な場合は、その位置情報と、この測位に使用された衛星の数をシリアルモニターに出力します。

1. コードをビルドして、Wio Terminalにアップロードします。

1. アップロードしたら、シリアルモニターを使ってGPSの位置情報を確認できます。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 このコードは [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) フォルダーにあります。

😀 GPSセンサーのデータデコードプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->