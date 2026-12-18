# インターネット経由でナイトライトを制御する - 仮想IoTハードウェアとRaspberry Pi

IoTデバイスは、 *test.mosquitto.org* を使用してMQTTで通信し、光センサーの読み取り値をテレメトリ値として送信するとともに、LEDを制御するコマンドを受信する必要があります。

このレッスンでは、Raspberry Piまたは仮想IoTデバイスをMQTTブローカーに接続します。

## MQTTクライアントパッケージをインストールする

MQTTブローカーと通信するには、Pi上、または仮想デバイスを使用している場合は仮想環境に、MQTTライブラリのpipパッケージをインストールする必要があります。

### タスク

pipパッケージをインストールする

1. VS Codeでナイトライトのプロジェクトを開きます。

1. 仮想IoTデバイスを使用している場合は、ターミナルで仮想環境が実行されていることを確認します。Raspberry Piを使用している場合は、仮想環境は使用しません。

1. 次のコマンドを実行して、MQTTのpipパッケージをインストールします。

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## デバイスのコードを作成する

デバイスのコードを作成する準備ができました。

### タスク

デバイスのコードを記述します。

1. 次のインポート文を `app.py` ファイルの先頭に追加します。

    ```python
    import paho.mqtt.client as mqtt
    ```

    この `paho.mqtt.client` ライブラリを使うと、アプリでMQTT通信ができます。

1. 光センサーとLEDの定義の後に、次のコードを追加します。

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    次の値 `<ID>` を、このデバイスのクライアント名として使用する一意のIDに置き換えます。このIDは、後でこのデバイスがパブリッシュおよびサブスクライブするトピックにも使用します。 *test.mosquitto.org* ブローカーは公開されており、この課題に取り組んでいる他の学生を含む多くの人が使用しています。一意のMQTTクライアント名とトピック名を使うことで、他の人のコードと競合しないようにできます。この課題の後半でサーバーコードを作成するときにも、このIDが必要になります。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. この新しいコードの下に次のコードを追加して、MQTTクライアントオブジェクトを作成し、MQTTブローカーに接続します。

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    このコードは、Pahoのバージョン2コールバックAPIを使用してクライアントオブジェクトを作成し、 `client_id` に一意のクライアント名を設定します。公開MQTTブローカーに接続し、バックグラウンドスレッドで実行される処理ループを開始して、サブスクライブしているトピックのメッセージを待ち受けます。Paho 2にはPython 3.7以降が必要です。現在サポートされているPythonのバージョンを使用してください。

1. 課題の前のパートのコードを実行したときと同じ方法で、このコードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行中で、光センサーとLEDが正しいピンに作成されていることを確認してください。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> このコードは、 [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) フォルダー、または [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) フォルダーにあります。

😀 デバイスをMQTTブローカーに正常に接続できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->