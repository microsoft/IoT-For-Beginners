# GPSデータを読み取る - Raspberry Pi

このレッスンでは、Raspberry PiにGPSセンサーを追加し、そこから値を読み取ります。

## ハードウェア

Raspberry PiにはGPSセンサーが必要です。

使用するセンサーは [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)です。このセンサーは複数のGPSシステムに接続できるため、高速かつ正確に位置を特定できます。センサーは2つの部分で構成されています。センサーの中核となる電子回路と、衛星からの電波を受信するため、細いワイヤーで接続された外部アンテナです。

これはUARTセンサーなので、GPSデータをUART経由で送信します。

## GPSセンサーを接続する

Grove GPSセンサーはRaspberry Piに接続できます。

### タスク - GPSセンサーを接続する

GPSセンサーを接続します。

![Grove GPSセンサー](../../../../../translated_images/ja/grove-gps-sensor.247943bf69b03f0d.webp)

1. Groveケーブルの一方の端をGPSセンサーのソケットに差し込みます。向きは一方向にしか入りません。

1. Raspberry Piの電源を切った状態で、Groveケーブルのもう一方の端を、次の表示があるUARTソケットに接続します： **UART** Piに取り付けたGrove Base hat上のソケットです。このソケットは中央の列にあり、SDカードスロットに近い側、USBポートやイーサネットソケットとは反対側にあります。

    ![UARTソケットに接続されたGrove GPSセンサー](../../../../../translated_images/ja/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 取り付けたアンテナが空を見通せるようにGPSセンサーを配置します。できれば、開いた窓のそばか屋外に設置してください。アンテナの前に障害物がないほうが、より明瞭な信号を受信できます。

## GPSセンサーをプログラムする

これで、Raspberry Piから接続したGPSセンサーを使えるようプログラムできます。

### タスク - GPSセンサーをプログラムする

デバイスをプログラムします。

1. Piの電源を入れ、起動するまで待ちます

1. GPSセンサーには2つのLEDがあります。データの送信時に点滅する青色のLEDと、衛星からデータを受信しているときに毎秒点滅する緑色のLEDです。Piの電源を入れたときに、青色のLEDが点滅していることを確認してください。数分後に緑色のLEDが点滅します。点滅しない場合は、アンテナの位置を変えてみてください。

1. Pi上で直接、またはRemote SSH拡張機能を使って接続し、VS Codeを起動します。

    > ⚠️ 必要に応じて、 [レッスン1のVS Codeのセットアップと起動手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Bluetoothに対応する新しいバージョンのRaspberry Piでは、Bluetooth用のシリアルポートとGrove UARTポート用のシリアルポートが競合します。これを解決するには、次の手順を実行します：

    1. VS Codeのターミナルから、 `/boot/config.txt` ファイルを `nano`を使って編集します。これは組み込みのターミナル用テキストエディターです。次のコマンドを実行してください：

        ```sh
        sudo nano /boot/config.txt
        ```

        > このファイルは、 `sudo` 権限で編集する必要があるため、VS Codeでは編集できません。VS Codeはこの権限で実行されません。

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        お使いのデバイスで通常使用するキーボードショートカットを使って貼り付けできます (`Ctrl+v` （Windows、Linux、Raspberry Pi OSでは `Cmd+v` 、macOSでは).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. このファイルには、スペースで区切られた複数の/と/の組があります。キー `console`に対応するキーと値の組をすべて削除してください。おそらく次のようになっています：

        ```output
        console=serial0,115200 console=tty1 
        ```

        カーソルキーでこれらの項目に移動し、通常の `del` または `backspace` キーで削除できます。

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        変更後の内容は次のようになります：

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 上記の手順に従って、このファイルを保存してnanoを終了します

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. ターミナルから、 `pi` ユーザーのホームディレクトリ内にある `gps-sensor`という名前のフォルダーを作成します。このフォルダー内に、という名前のファイルを作成します `app.py`.

1. このフォルダーをVS Codeで開きます

1. GPSモジュールはUARTデータをシリアルポート経由で送信します。Pythonコードからシリアルポートと通信するには、 `pyserial` というPipパッケージをインストールします：

    ```sh
    pip3 install pyserial
    ```

1. 次のコードを `app.py` ファイルに追加します：

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    このコードは `serial` モジュールを `pyserial` Pipパッケージからインポートします。次に `/dev/ttyAMA0` シリアルポートに接続します。これは、Grove Pi Base HatがUARTポートに使用するシリアルポートのアドレスです。その後、このシリアル接続に残っているデータをすべて消去します。

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. このコードを実行します。次のようなGPSセンサーからの生データが表示されます：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > コードを停止して再起動するときに次のいずれかのエラーが発生した場合は、 `try - except` ブロックをwhileループに追加してください。

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> このコードは [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) フォルダーにあります。

😀 GPSセンサープログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->