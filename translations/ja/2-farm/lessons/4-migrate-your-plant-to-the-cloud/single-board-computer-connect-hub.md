# IoT デバイスをクラウドに接続する - 仮想 IoT ハードウェアと Raspberry Pi

このレッスンでは、仮想 IoT デバイスまたは Raspberry Pi を IoT Hub に接続して、テレメトリを送信し、コマンドを受信します。

## デバイスを IoT Hub に接続する

次の手順では、デバイスを IoT Hub に接続します。

### タスク - IoT Hub に接続する

1. VS Code で `soil-moisture-sensor` フォルダーを開きます。仮想 IoT デバイスを使用する場合は、ターミナルで仮想環境が実行されていることを確認してください。

1. 追加の Pip パッケージをインストールします。

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` は、IoT Hub と通信するためのライブラリです。

1. 既存のインポートの下にある `app.py` ファイルの先頭に、次のインポートを追加します。

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    このコードは、IoT Hub と通信するための SDK をインポートします。

1. 次の `import paho.mqtt.client as mqtt` 行を削除します。このライブラリはもう必要ありません。トピック名を含むすべての MQTT コード、 `mqtt_client` を使用するコード、そして `handle_command`を使用するコードを削除します。 `while True:` ループは残し、 `mqtt_client.publish` 行だけをこのループから削除してください。

1. インポート文の下に、次のコードを追加します。

    ```python
    connection_string = "<connection string>"
    ```

    を、 `<connection string>` このレッスンの前半でデバイス用に取得した接続文字列に置き換えます。

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. このコードの下に、IoT Hub と通信できるデバイス クライアント オブジェクトを作成して接続するため、次のコードを追加します。

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. このコードを実行します。デバイスが接続されることを確認できます。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## テレメトリを送信する

デバイスが接続されたので、MQTT ブローカーの代わりに IoT Hub にテレメトリを送信できます。

### タスク - テレメトリを送信する

1. 次のコードを `while True` ループ内の sleep の直前に追加します。

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    このコードは、土壌水分の読み取り値を JSON 文字列として含む IoT Hub `Message` を作成し、デバイスからクラウドへのメッセージとして IoT Hub に送信します。

## コマンドを処理する

デバイスは、リレーを制御するためにサーバー コードから送信されるコマンドを処理する必要があります。これはダイレクト メソッド リクエストとして送信されます。

## タスク - ダイレクト メソッド リクエストを処理する

1. 次のコードを `while True` ループの前に追加します。

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    これは、IoT Hub からダイレクト メソッドが呼び出されたときに実行されるメソッド `handle_method_request`を定義します。各ダイレクト メソッドには名前があり、このコードは `relay_on` でリレーをオンにし、 `relay_off` でリレーをオフにするメソッドを想定しています。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. ダイレクト メソッドでは、呼び出し元のコードに処理されたことを知らせる応答が必要です。リクエストへの応答を作成するため、 `handle_method_request` 関数の最後に次のコードを追加します。

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    このコードは、HTTP ステータス コード 200 を含む応答をダイレクト メソッド リクエストに返し、IoT Hub に送信します。

1. この関数定義の下に、次のコードを追加します。

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    このコードは、ダイレクト メソッドが呼び出されたときに IoT Hub クライアントが `handle_method_request` 関数を呼び出すようにします。

> 💁 このコードは、 [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) または [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) フォルダーにあります。

😀 土壌水分センサーのプログラムが IoT Hub に接続されました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->