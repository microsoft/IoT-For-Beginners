# IoTデバイスをクラウドに接続する - Wio Terminal

このレッスンでは、Wio TerminalをIoT Hubに接続して、テレメトリを送信し、コマンドを受信します。

## デバイスをIoT Hubに接続する

次のステップでは、デバイスをIoT Hubに接続します。

### タスク - IoT Hubに接続する

1. VS Codeで `soil-moisture-sensor` プロジェクトを開きます

1. ファイルを開きます。 `platformio.ini` を削除します。 `knolleary/PubSubClient` ライブラリの依存関係。これはパブリックMQTTブローカーへの接続に使用していましたが、IoT Hubへの接続には必要ありません。

1. 次のライブラリ依存関係を追加します。

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    この `Seeed Arduino RTC` ライブラリは、時刻の追跡に使用するWio Terminalのリアルタイムクロックとやり取りするコードを提供します。残りのライブラリにより、IoTデバイスがIoT Hubに接続できるようになります。

1. 次の内容を `platformio.ini` ファイルの末尾に追加します。

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    これにより、Arduino IoT Hubのコードをコンパイルする際に必要なコンパイラーフラグが設定されます。

1. を開きます `config.h` ヘッダーファイル。MQTTの設定をすべて削除し、デバイスの接続文字列用に次の定数を追加します。

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    を置き換えます `<connection string>` 先ほどコピーしたデバイスの接続文字列に置き換えます。

1. IoT Hubへの接続では、時間ベースのトークンを使用します。つまり、IoTデバイスは現在時刻を把握する必要があります。Windows、macOS、Linuxなどのオペレーティングシステムとは異なり、マイクロコントローラーはインターネット経由で現在時刻を自動的に同期しません。そのため、現在時刻を [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) サーバーから取得するコードを追加する必要があります。時刻を取得したら、Wio Terminalのリアルタイムクロックに保存できます。これにより、デバイスの電源が失われない限り、後で正確な時刻を取得できます。次のコードを含む新しいファイルを作成します。 `ntp.h` 次のコードを記述します。

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    このコードの詳細は、このレッスンの範囲外です。これは、 `initTime` という関数を定義し、NTPサーバーから現在時刻を取得して、Wio Terminalのクロックを設定します。

1. を開きます `main.cpp` ファイルを開き、 `PubSubClient.h` ヘッダーファイル、 `PubSubClient` 変数の宣言、 `reconnectMQTTClient` メソッドと `createMQTTClient` これらの変数やメソッドの呼び出しを含む、すべてのMQTTコードを削除します。このファイルには、WiFiへの接続、土壌水分の取得、およびそのデータを含むJSONドキュメントの作成に関するコードだけを記述します。

1. 次の `#include` ディレクティブを `main.cpp` ファイルの先頭に追加して、IoT Hubライブラリ用のヘッダーファイルと時刻設定用のヘッダーファイルをインクルードします。

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. 次の呼び出しを `setup` 関数の末尾に追加して、現在時刻を設定します。

    ```cpp
    initTime();
    ```

1. 次の変数宣言を、includeディレクティブのすぐ下にあるファイルの先頭に追加します。

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    これは `IOTHUB_DEVICE_CLIENT_LL_HANDLE`を宣言します。IoT Hubへの接続を表すハンドルです。

1. この下に、次のコードを追加します。

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    これは、接続や切断など、IoT Hubへの接続状態が変化したときに呼び出されるコールバック関数を宣言します。状態はシリアルポートに出力されます。

1. この下に、IoT Hubに接続する関数を追加します。

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    このコードはIoT Hubライブラリを初期化し、次に `config.h` ヘッダーファイルにある接続文字列を使用して接続を作成します。この接続はMQTTに基づいています。接続に失敗すると、そのことがシリアルポートに出力されます。出力にこれが表示される場合は、接続文字列を確認してください。最後に、接続状態のコールバックを設定します。

1. この関数を `setup` 関数内で、呼び出しの後に呼び出します `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTTクライアントの場合と同様に、このコードは単一スレッドで実行されるため、Hubとの間で送受信されるメッセージを処理する時間が必要です。これを行うために、次のコードを `loop` 関数の先頭に追加します。

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. このコードをビルドしてアップロードします。シリアルモニターに接続状況が表示されます。

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    出力には、NTP時刻の取得に続いて、デバイスクライアントが接続する様子が表示されます。接続には数秒かかる場合があるため、デバイスの接続中に土壌水分が出力に表示されることがあります。

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## テレメトリを送信する

デバイスが接続されたので、MQTTブローカーではなくIoT Hubにテレメトリを送信できます。

### タスク - テレメトリを送信する

1. 次の関数を `setup` 関数の上に追加します。

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    このコードは、パラメーターとして渡された文字列からIoT Hubメッセージを作成し、Hubに送信した後、メッセージオブジェクトをクリーンアップします。

1. このコードを `loop` 関数内で、テレメトリをシリアルポートに送信する行の直後に呼び出します。

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## コマンドを処理する

リレーを制御するために、デバイスはサーバーコードからのコマンドを処理する必要があります。これはダイレクトメソッド要求として送信されます。

## タスク - ダイレクトメソッド要求を処理する

1. 次のコードを `connectIoTHub` 関数の前に追加します。

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    このコードは、ダイレクトメソッド要求を受信したときにIoT Hubライブラリが呼び出せるコールバックメソッドを定義します。要求されたメソッドは `method_name` パラメーターで渡されます。この関数は、呼び出されたメソッドをシリアルポートに出力し、メソッド名に応じてリレーをオンまたはオフにします。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. 次のコードを `directMethodCallback` 関数の末尾に追加します。

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    ダイレクトメソッド要求には応答が必要です。応答は、テキストによる応答と戻りコードの2つで構成されます。このコードは、次のJSONドキュメントのような結果を作成します。

    ```JSON
    {
        "Result": ""
    }
    ```

    これは次に、 `response` パラメーターにコピーされ、この応答のサイズが `response_size` パラメーターに設定されます。このコードは次に、 `IOTHUB_CLIENT_OK` を返して、メソッドが正しく処理されたことを示します。

1. 次のコードを `connectIoTHub` 関数の末尾に追加して、コールバックを接続します。

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. この `loop` 関数は、 `IoTHubDeviceClient_LL_DoWork` 関数を呼び出して、IoT Hubから送信されたイベントを処理します。これは `delay`のため10秒ごとにしか呼び出されず、ダイレクトメソッドも10秒ごとにしか処理されません。効率を高めるには、10秒の遅延を複数の短い遅延に分け、その都度 `IoTHubDeviceClient_LL_DoWork` を呼び出します。これを行うには、次のコードを `loop` 関数の上に追加します。

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    このコードは繰り返しループし、 `IoTHubDeviceClient_LL_DoWork` を呼び出して、その都度100ミリ秒待機します。これは、  `delay_time` パラメーターで指定された時間だけ遅延するまで繰り返されます。これにより、デバイスがダイレクトメソッド要求の処理を待つ時間は最大でも100ミリ秒になります。

1. 関数内で、 `loop` の呼び出しを削除し、 `IoTHubDeviceClient_LL_DoWork`呼び出しを次のコードに置き換えて、この新しい関数を呼び出します。 `delay(10000)` この新しい関数を呼び出すには、次のようにします。

    ```cpp
    work_delay(10000);
    ```

> 💁 このコードは [コード/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) フォルダーにあります。

😀 土壌水分センサープログラムがIoT Hubに接続されました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->