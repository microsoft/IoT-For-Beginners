# タイマーを設定する - 仮想IoTハードウェアとRaspberry Pi

このレッスンでは、サーバーレスコードを呼び出して音声を理解し、その結果に基づいて仮想IoTデバイスまたはRaspberry Piにタイマーを設定します。

## タイマーを設定する

音声認識の呼び出しから返されたテキストをサーバーレスコードに送信してLUISで処理し、タイマーの秒数を取得する必要があります。この秒数を使ってタイマーを設定できます。

タイマーはPythonの `threading.Timer` クラスを使って設定できます。このクラスは待ち時間と関数を受け取り、待ち時間が経過するとその関数を実行します。

### タスク - テキストをサーバーレス関数に送信する

1. を開きます `smart-timer` プロジェクトをVS Codeで開きます。仮想IoTデバイスを使用している場合は、ターミナルで仮想環境が有効になっていることを確認してください。

1. の上にある `process_text` 関数の上に、次の名前の関数を宣言します: `get_timer_time` 作成したRESTエンドポイントを呼び出すには、次のようにします:

    ```python
    def get_timer_time(text):
    ```

1. URLを定義する次のコードをこの関数に追加します:

    ```python
    url = '<URL>'
    ```

    を置き換えます `<URL>` 前のレッスンでコンピューター上またはクラウド上に作成したRESTエンドポイントのURLに置き換えます。

1. テキストを呼び出しにJSONとして渡すプロパティに設定するため、次のコードを追加します:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. その下で、応答ペイロードから `seconds` を取得します。呼び出しに失敗した場合は0を返します:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    HTTP呼び出しが成功すると、200番台のステータスコードが返されます。テキストが処理され、「タイマーを設定」インテントとして認識された場合、サーバーレスコードは200を返します。

### タスク - バックグラウンドスレッドでタイマーを設定する

1. Pythonのthreadingライブラリをインポートするため、ファイルの先頭に次のimport文を追加します:

    ```python
    import threading
    ```

1. の上にある `process_text` 関数の上に、応答を読み上げる関数を追加します。今はコンソールに書き込むだけですが、このレッスンの後半ではテキストを読み上げるようにします。

    ```python
    def say(text):
        print(text)
    ```

1. その下に、タイマーの完了を知らせるためにタイマーから呼び出される関数を追加します:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    この関数はタイマーの分数と秒数を受け取り、タイマーの完了を知らせる文を作成します。分数と秒数を確認し、値がある単位だけを含めます。たとえば分数が0の場合、メッセージには秒数だけが含まれます。この文はその後、 `say` 関数に渡されます。

1. その下に、次の `create_timer` タイマーを作成する関数を追加します:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    この関数はコマンドで送信されるタイマーの合計秒数を受け取り、分と秒に変換します。その後、合計秒数を使ってタイマーオブジェクトを作成して開始し、分数と秒数を含むリストを渡します。 `announce_timer` 関数と、分数と秒数を含むリストを渡します。タイマーが終了すると、 `announce_timer` 関数を呼び出し、このリストの内容を引数として渡します。リストの最初の項目は `minutes` 引数として渡され、2番目の項目は `seconds` 引数として渡されます。

1. の末尾に `create_timer` タイマーの開始を知らせるメッセージを作成し、ユーザーに読み上げるためのコードを追加します:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    ここでも、値のある時間単位だけが含まれます。この文はその後、 `say` 関数に渡されます。

1. の末尾に次の内容を追加し、 `process_text` テキストからタイマーの時間を取得してから、タイマーを作成します:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    タイマーは、秒数が0より大きい場合にのみ作成されます。

1. アプリを実行し、関数アプリも実行中であることを確認します。いくつかタイマーを設定すると、タイマーの設定時と終了時に出力が表示されます:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> このコードは [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) または [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) フォルダーにあります。

😀 タイマープログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->