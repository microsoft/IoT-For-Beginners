# インターネット経由でナイトライトを操作する - 仮想IoTハードウェアとRaspberry Pi

IoTデバイスが通信できるようにコードを記述する必要があります： *test.mosquitto.org* MQTTを使用して光センサーの読み取り値をテレメトリ値として送信し、LEDを制御するコマンドを受信します。

このレッスンでは、Raspberry Piまたは仮想IoTデバイスをMQTTブローカーに接続します。

## MQTTクライアントパッケージをインストールする

MQTTブローカーと通信するには、Pi、または仮想デバイスを使用している場合は仮想環境に、pipでMQTTライブラリパッケージをインストールする必要があります。

### タスク

pipパッケージをインストールする

1. VS Codeでナイトライトプロジェクトを開きます。

1. 仮想IoTデバイスを使用している場合は、ターミナルで仮想環境が実行されていることを確認してください。Raspberry Piを使用している場合、仮想環境は使用しません。

1. 次のコマンドを実行して、MQTTのpipパッケージをインストールします：

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## デバイスのコードを記述する

デバイスのコードを記述する準備ができました。

### タスク

デバイスのコードを記述します。

1. 次のインポート文を `app.py` ファイルの先頭に追加します：

    ```python
    import paho.mqtt.client as mqtt
    ```

    この `paho.mqtt.client` ライブラリを使うと、アプリがMQTT経由で通信できるようになります。

1. 光センサーとLEDの定義の後に、次のコードを追加します：

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    置き換える対象は `<ID>` です。このデバイスクライアントの名前として使用する一意のIDを設定し、後でこのデバイスがパブリッシュおよびサブスクライブするトピックにも使用します。 *test.mosquitto.org* ブローカーは公開されており、この課題に取り組んでいる他の学生を含む多くの人が使用しています。一意のMQTTクライアント名とトピック名を設定すると、他の人のコードと衝突するのを防げます。また、この課題の後半でサーバーコードを作成するときにも、このIDが必要になります。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. この新しいコードの下に次のコードを追加して、MQTTクライアントオブジェクトを作成し、MQTTブローカーに接続します：

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    このコードは、Pahoのバージョン2コールバックAPIを使用してクライアントオブジェクトを作成し、 `client_id` には一意のクライアント名を設定します。公開MQTTブローカーに接続し、サブスクライブしているトピックのメッセージを待ち受ける処理ループをバックグラウンドスレッドで開始します。Paho 2にはPython 3.7以降が必要です。現在サポートされているPythonのバージョンを使用してください。

1. 課題の前のパートで実行したのと同じ方法でコードを実行します。仮想IoTデバイスを使用している場合は、CounterFitアプリが実行されていて、光センサーとLEDが正しいピンに作成されていることを確認してください。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> このコードは [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) フォルダー、または [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) フォルダーにあります。

😀 デバイスをMQTTブローカーに正常に接続できました。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->