# インターネット経由でナイトライトを操作する - Wio Terminal

IoTデバイスは、 *test.mosquitto.org* と通信するようにコードを記述する必要があります。MQTTを使って、光センサーの読み取り値をテレメトリ値として送信し、LEDを操作するコマンドを受信します。

このレッスンでは、Wio TerminalをMQTTブローカーに接続します。

## WiFiおよびMQTTのArduinoライブラリをインストールする

MQTTブローカーと通信するには、Wio TerminalのWiFiチップを使用するためのArduinoライブラリと、MQTTで通信するためのライブラリをインストールする必要があります。Arduinoデバイスを開発する際は、オープンソースコードを含み、幅広い機能を実装するさまざまなライブラリを使用できます。Seeedは、Wio TerminalがWiFi経由で通信できるようにするライブラリを公開しています。また、他の開発者がMQTTブローカーと通信するライブラリを公開しており、これらをデバイスで使用します。

これらのライブラリはソースコードとして提供されており、PlatformIOに自動的にインポートして、デバイス向けにコンパイルできます。このため、Arduinoフレームワークに対応したデバイスであれば、ライブラリが必要とする固有のハードウェアを備えている限り、Arduinoライブラリを使用できます。Seeed WiFiライブラリのように、特定のハードウェア専用のライブラリもあります。

ライブラリはグローバルにインストールして必要に応じてコンパイルすることも、特定のプロジェクトにインストールすることもできます。この課題では、ライブラリをプロジェクトにインストールします。

✅ ライブラリの管理方法や、ライブラリの検索およびインストール方法について詳しくは、 [PlatformIOライブラリのドキュメント](https://docs.platformio.org/en/latest/librarymanager/index.html).

### タスク - WiFiおよびMQTTのArduinoライブラリをインストールする

Arduinoライブラリをインストールします。

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 次の内容を `platformio.ini` ファイルの末尾に追加します。

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    これにより、Seeed WiFiライブラリがインポートされます。 `@ <number>` 構文は、ライブラリの特定のバージョン番号を指定します。

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 次の内容を `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    これにより、 [PubSubClient](https://github.com/knolleary/pubsubclient)（Arduino用MQTTクライアント）がインポートされます。

## WiFiに接続する

これで、Wio TerminalをWiFiに接続できます。

### タスク - WiFiに接続する

Wio TerminalをWiFiに接続します。

1. 新しいファイルを `src` フォルダー内に作成し、名前を `config.h`とします。 `src` フォルダー、またはその中の `main.cpp` ファイルを選択して、エクスプローラーの <strong>新しいファイル</strong> ボタンをクリックすると作成できます。このボタンは、カーソルをエクスプローラー上に置いたときにのみ表示されます。

    ![新しいファイルボタン](../../../../../translated_images/ja/vscode-new-file-button.182702340fe6723c.webp)

1. このファイルに次のコードを追加して、WiFi認証情報の定数を定義します。

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    を置き換えて `<SSID>` WiFiのSSIDを指定します。 `<PASSWORD>` はWiFiのパスワードに置き換えます。

1. を開きます。 `main.cpp` ファイルを

1. 次の `#include` ディレクティブをファイルの先頭に追加します。

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    これにより、先ほど追加したライブラリのヘッダーファイルと、設定用ヘッダーファイルがインクルードされます。これらのヘッダーファイルは、PlatformIOにライブラリのコードを取り込ませるために必要です。これらのヘッダーファイルを明示的にインクルードしないと、一部のコードがコンパイルに含まれず、コンパイラーエラーが発生します。

1. 次のコードを `setup` 関数の前に追加します。

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    このコードは、デバイスがWiFiに接続されるまでループし、設定用ヘッダーファイルに記述されたSSIDとパスワードを使って接続を試みます。

1. この関数の呼び出しを、 `setup` 関数の末尾で、ピンの設定後に追加します。

    ```cpp
    connectWiFi();
    ```

1. WiFi接続が機能しているか確認するため、このコードをデバイスにアップロードします。シリアルモニターに次のように表示されます。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTTに接続する

Wio TerminalがWiFiに接続されると、MQTTブローカーに接続できます。

### タスク - MQTTに接続する

MQTTブローカーに接続します。

1. 次のコードを `config.h` ファイルの末尾に追加し、MQTTブローカーへの接続情報を定義します。

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    を置き換えて `<ID>` このデバイスクライアントの名前として使い、後でこのデバイスが公開および購読するトピックにも使う一意のIDを指定します。 *test.mosquitto.org* ブローカーは公開されており、この課題に取り組んでいる他の学生を含む多くの人が使用しています。一意のMQTTクライアント名とトピック名を使うことで、他の人のコードと競合しないようにできます。また、この課題の後半でサーバーコードを作成するときにも、このIDが必要になります。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. を開き、 `main.cpp` ファイルで、次のコードを `connectWiFi` 関数の後、 `setup` 関数の前に追加します。

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    このコードは、Wio TerminalのWiFiライブラリを使ってWiFiクライアントを作成し、それを使ってMQTTクライアントを作成します。

1. このコードの下に、次の内容を追加します。

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    この関数はMQTTブローカーへの接続を確認し、接続されていない場合は再接続します。接続されていない間は常にループし、設定用ヘッダーファイルで定義された一意のクライアント名を使って接続を試みます。

    If the connection fails, it retries after 5 seconds.

1. 次のコードを `reconnectMQTTClient` 関数の下に追加します。

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    このコードは、クライアントのMQTTブローカーを設定し、メッセージ受信時のコールバックも設定します。その後、ブローカーへの接続を試みます。

1. を `createMQTTClient` 関数内で、WiFiへの接続後に呼び出します。 `setup` 関数内で

1. 関数全体を次の内容に置き換えます。 `loop` を次の内容に置き換えます。

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    このコードは、まずMQTTブローカーに再接続します。接続は簡単に切れることがあるため、定期的に確認し、必要に応じて再接続するとよいでしょう。次に、 `loop` メソッドをMQTTクライアントで呼び出し、購読しているトピックに届いたメッセージを処理します。このアプリはシングルスレッドで動作するため、バックグラウンドスレッドではメッセージを受信できません。そのため、ネットワーク接続上で待機しているメッセージを処理する時間をメインスレッドに割り当てる必要があります。

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. コードをWio Terminalにアップロードし、シリアルモニターでデバイスがWiFiとMQTTに接続する様子を確認します。

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 このコードは [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) フォルダーにあります。

😀 デバイスをMQTTブローカーに正常に接続できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->