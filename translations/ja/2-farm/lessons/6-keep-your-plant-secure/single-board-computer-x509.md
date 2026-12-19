# デバイスコードで X.509 証明書を使用する - 仮想 IoT ハードウェアと Raspberry Pi

このレッスンでは、X.509 証明書を使用して、仮想 IoT デバイスまたは Raspberry Pi を IoT Hub に接続します。

## デバイスを IoT Hub に接続する

次の手順では、X.509 証明書を使用してデバイスを IoT Hub に接続します。

### タスク - IoT Hub に接続する

1. キーと証明書のファイルを、IoT デバイスのコードがあるフォルダーにコピーします。VS Code Remote SSH を使って Raspberry Pi に接続していて、PC または Mac 上でキーを作成した場合は、VS Code のエクスプローラーにファイルをドラッグ アンド ドロップしてコピーできます。

1. 次の `app.py` ファイルを開きます

1. X.509 証明書を使って接続するには、IoT Hub のホスト名と X.509 証明書が必要です。まず、デバイス クライアントを作成する前に次のコードを追加し、ホスト名を含む変数を作成します。

    ```python
    host_name = "<host_name>"
    ```

    次の値を `<host_name>` IoT Hub のホスト名に置き換えます。これは `HostName` セクションの `connection_string`から取得できます。これは IoT Hub の名前で、末尾は `.azure-devices.net`

1. この下に、デバイス ID の変数を宣言します。

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. X.509 ファイルを扱う `X509` クラスのインスタンスが必要です。さらに `X509` を `azure.iot.device` モジュールからインポートするクラスの一覧に追加します。

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. 次の `X509` クラスのインスタンスを、証明書ファイルとキー ファイルを使って作成します。次のコードを `host_name` 宣言の下に追加します。

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    これにより `X509` クラスが、先ほど作成した `soil-moisture-sensor-x509-cert.pem` ファイルと `soil-moisture-sensor-x509-key.pem` ファイルを使って作成されます。

1. 接続文字列から `device_client` を作成するコード行を、次のコードに置き換えます。

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    これにより、接続文字列の代わりに X.509 証明書を使って接続します。
    
1. 次の `connection_string` 変数を含む行を削除します。

1. コードを実行します。IoT Hub に送信されるメッセージを監視し、これまでと同様にダイレクト メソッドのリクエストを送信します。デバイスが接続して土壌水分の測定値を送信し、ダイレクト メソッドのリクエストを受信することを確認できます。

> このコードは [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) または [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) フォルダーにあります。

😀 土壌水分センサーのプログラムが、X.509 証明書を使って IoT Hub に接続されました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->