# Wio Terminal

この [Seeed Studios製のWio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) はArduino互換のマイクロコントローラーで、WiFiと一部のセンサーおよびアクチュエーターを内蔵し、 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Seeed StudiosのWio Terminal](../../../../../translated_images/ja/wio-terminal.b8299ee16587db9a.webp)

## セットアップ

Wio Terminalを使用するには、コンピューターに無料のソフトウェアをインストールする必要があります。また、WiFiに接続する前にWio Terminalのファームウェアを更新する必要があります。

### タスク - セットアップ

必要なソフトウェアをインストールし、ファームウェアを更新します。

1. Visual Studio Codeをインストールする (VS Code)。これは、デバイスのコードをC/C++で記述するために使用するエディターです。VS Codeのインストール方法については、 [VS Codeのドキュメント](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) を参照してください。

    > 💁 Arduino開発で人気のある別のIDEは [Arduino IDE](https://www.arduino.cc/en/software)です。このツールに慣れている場合は、VS CodeとPlatformIOの代わりに使用できます。ただし、レッスンではVS Codeを使う方法を説明します。

1. VS CodeのPlatformIO拡張機能をインストールします。これは、マイクロコントローラーをC/C++でプログラミングするためのVS Code拡張機能です。VS Codeへのインストール方法については、 [PlatformIO拡張機能のドキュメント](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) を参照してください。この拡張機能は、CおよびC++コードを扱うためにMicrosoft C/C++拡張機能に依存しており、C/C++拡張機能はPlatformIOをインストールすると自動的にインストールされます。

1. Wio Terminalをコンピューターに接続します。Wio Terminalの底面にはUSB-Cポートがあり、これをコンピューターのUSBポートに接続する必要があります。Wio TerminalにはUSB-CからUSB-Aへのケーブルが付属していますが、コンピューターにUSB-Cポートしかない場合は、USB-CケーブルまたはUSB-AからUSB-Cへのアダプターが必要です。

1. 以下の説明に従ってください： [Wio Terminal WikiのWiFi概要ドキュメント](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) Wio Terminalをセットアップし、ファームウェアを更新します。

## Hello world

新しいプログラミング言語やテクノロジーを始めるときは、「Hello World」アプリケーションを作るのが慣例です。これは、次のようなテキストを出力する小さなアプリケーションです： `"Hello World"` これにより、すべてのツールが正しく設定されていることを確認できます。

Wio Terminal用のHello Worldアプリを作成することで、Visual Studio Codeが正しくインストールされ、PlatformIOと連携してマイクロコントローラー開発用に設定されていることを確認できます。

### PlatformIOプロジェクトを作成する

最初の手順は、Wio Terminal用に設定されたPlatformIOを使って新しいプロジェクトを作成することです。

#### タスク - PlatformIOプロジェクトを作成する

PlatformIOプロジェクトを作成します。

1. Wio Terminalをコンピューターに接続する

1. VS Codeを起動する

1. PlatformIOアイコンはサイドメニューバーにあります：

    ![PlatformIOメニュー項目](../../../../../translated_images/ja/vscode-platformio-menu.297be26b9733e5c4.webp)

    このメニュー項目を選択し、次に *PIO Home -> Open*

    ![PlatformIOのOpenオプション](../../../../../translated_images/ja/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. ウェルカム画面で、 **+ New Project** ボタンを選択します

    ![新しいプロジェクトのボタン](../../../../../translated_images/ja/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 次の画面でプロジェクトを設定します： *Project Wizard*:

    1. プロジェクト名を入力します `nightlight`

    1. 次の *Board* ドロップダウンで `WIO` と入力してボードを絞り込み、 *Seeeduino Wio Terminal*

    1. はそのままにします： *Framework* は *Arduino*

    1. 「 *Use default location* 」チェックボックスをオンのままにするか、オフにしてプロジェクトの保存場所を選択します

    1. 次に、 **Finish** ボタンを選択します

    ![完了したプロジェクトウィザード](../../../../../translated_images/ja/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIOは、Wio Terminal用のコードをコンパイルするために必要なコンポーネントをダウンロードし、プロジェクトを作成します。数分かかる場合があります。

### PlatformIOプロジェクトを確認する

VS Codeのエクスプローラーには、PlatformIOウィザードで作成された複数のファイルとフォルダーが表示されます。

#### フォルダー

* `.pio` - このフォルダーには、ライブラリやコンパイル済みコードなど、PlatformIOが必要とする一時データが格納されます。削除すると自動的に再作成されるため、GitHubなどのサイトでプロジェクトを共有する場合に、ソースコード管理へ追加する必要はありません。
* `.vscode` - このフォルダーには、PlatformIOとVS Codeが使用する設定が格納されます。削除すると自動的に再作成されるため、GitHubなどのサイトでプロジェクトを共有する場合に、ソースコード管理へ追加する必要はありません。
* `include` - このフォルダーは、コードにライブラリを追加するときに必要となる外部ヘッダーファイル用です。このレッスンでは、このフォルダーを使用しません。
* `lib` - このフォルダーは、コードから呼び出す外部ライブラリ用です。このレッスンでは、このフォルダーを使用しません。
* `src` - このフォルダーには、アプリケーションのメインソースコードが格納されます。最初は1つのファイルが含まれています - `main.cpp`.
* `test` - このフォルダーには、コードの単体テストを置きます

#### ファイル

* `main.cpp` - このファイルは、 `src` フォルダーにあり、アプリケーションのエントリーポイントが含まれています。このファイルを開くと、次のコードがあります：

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    デバイスの起動時に、Arduinoフレームワークはまず `setup` 関数を1回実行し、その後デバイスの電源が切られるまで `loop` 関数を繰り返し実行します。

* `.gitignore` - このファイルには、GitHubのリポジトリへのアップロードなど、コードをgitのソースコード管理に追加する際に無視するファイルやディレクトリが記載されています。

* `platformio.ini` - このファイルには、デバイスとアプリの設定が含まれます。このファイルを開くと、次のコードがあります：

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    この `[env:seeed_wio_terminal]` セクションには、Wio Terminalの設定が含まれます。複数の `env` セクションを指定すれば、複数のボード向けにコードをコンパイルできます。

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` Wio Terminalが使用するハードウェアを定義します (ATSAMD51ベースのマイクロコントローラー)
  * `board = seeed_wio_terminal` マイクロコントローラーボードの種類を定義します (Wio Terminal)
  * `framework = arduino` このプロジェクトがArduinoフレームワークを使用することを定義します。

### Hello Worldアプリを作成する

これでHello Worldアプリを作成する準備ができました。

#### タスク - Hello Worldアプリを作成する

Hello Worldアプリを作成します。

1. 次の `main.cpp` ファイルをVS Codeで開きます

1. コードを次のように変更します：

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    この `setup` 関数はシリアルポートへの接続を初期化します。この場合は、Wio Terminalをコンピューターに接続するために使うUSBポートです。パラメーター `9600` は [ボーレート](https://wikipedia.org/wiki/Symbol_rate) (（シンボルレートとも呼ばれます）)、つまりシリアルポートを介してデータを送信する速度をビット毎秒で指定します。この設定では、毎秒9,600ビット（ (0と1) ）のデータが送信されます。その後、シリアルポートの準備ができるまで待機します。

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Wio Terminalをアップロードモードにします。新しいコードをデバイスにアップロードするたびに、この操作が必要です：

    1. 電源スイッチを素早く2回下に引き下げます。引き下げるたびに、スイッチはオンの位置に戻ります。

    1. USBポートの右側にある青いステータスLEDを確認します。点滅しているはずです。
    
    [![Wio Terminalをアップロードモードにする方法を示す動画](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    上の画像をクリックすると、操作方法の動画が表示されます。

1. コードをビルドしてWio Terminalにアップロードする

    1. VS Codeのコマンドパレットを開きます

    1. と入力して `PlatformIO Upload` アップロードオプションを検索し、 *PlatformIO: Upload*

        ![コマンドパレットのPlatformIOアップロードオプション](../../../../../translated_images/ja/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIOは、必要に応じてアップロード前にコードを自動的にビルドします。

    1. コードがコンパイルされ、Wio Terminalにアップロードされます

        > 💁 macOSを使用している場合、 <em>ディスクが正しく取り出されませんでした</em> という通知が表示されます。これは、書き込み処理の一環としてWio Terminalがドライブとしてマウントされ、コンパイル済みコードがデバイスに書き込まれると切断されるためです。この通知は無視してかまいません。

    ⚠️ アップロードポートを使用できないというエラーが表示された場合は、まずWio Terminalがコンピューターに接続されていること、画面左側のスイッチで電源が入っていること、アップロードモードになっていることを確認してください。底面の緑色のライトが点灯し、青色のライトが点滅しているはずです。それでもエラーが出る場合は、電源のオン/オフスイッチを素早く2回続けて下げてWio Terminalを強制的にアップロードモードにし、もう一度アップロードしてください。

PlatformIOにはシリアルモニターがあり、Wio TerminalからUSBケーブル経由で送信されたデータを監視できます。これを使うと、次の `Serial.println("Hello World");` コマンドから送信されたデータを確認できます。

1. VS Codeのコマンドパレットを開きます

1. と入力して `PlatformIO Serial` シリアルモニターのオプションを検索し、 *PlatformIO: Serial Monitor*

    ![コマンドパレットのPlatformIOシリアルモニターオプション](../../../../../translated_images/ja/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    新しいターミナルが開き、シリアルポート経由で送信されたデータがこのターミナルに表示されます：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` は、5秒ごとにシリアルモニターに出力されます。

> 💁 このコードは [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) フォルダーにあります。

😀「Hello World」プログラムは成功しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->