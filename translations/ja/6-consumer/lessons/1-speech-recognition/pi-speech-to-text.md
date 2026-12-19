# 音声からテキストへ - Raspberry Pi

このレッスンでは、音声サービスを使って、録音した音声をテキストに変換するコードを作成します。

## 音声を音声サービスに送信する

音声はREST APIを使って音声サービスに送信できます。音声サービスを使用するには、まずアクセストークンをリクエストし、そのトークンを使ってREST APIにアクセスします。これらのアクセストークンは10分後に期限切れになるため、常に最新の状態を保てるよう、コードで定期的にリクエストする必要があります。

### タスク - アクセストークンを取得する

1. お使いのPi上の `smart-timer` プロジェクトを開きます。

1. 次の `play_audio` 関数を削除します。これは不要になりました。話した内容をスマートタイマーに繰り返させる必要はありません。

1. 次のインポート文を `app.py` ファイルの先頭に追加します：

    ```python
    import requests
    ```

1. 音声サービスの設定を宣言するため、次のコードを `while True` ループの上に追加します：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    次の `<key>` を音声サービスリソースのAPIキーに置き換えます。次の `<location>` を、音声サービスリソースの作成時に使用した場所に置き換えます。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. その下に、アクセストークンを取得する次の関数を追加します：

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    この関数はトークン発行エンドポイントを呼び出し、APIキーをヘッダーとして渡します。この呼び出しは、音声サービスを呼び出すために使用できるアクセストークンを返します。

1. その下に、REST APIを使って録音した音声をテキストに変換する関数を定義します：

    ```python
    def convert_speech_to_text(buffer):
    ```

1. この関数の中で、REST APIのURLとヘッダーを設定します：

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    これは音声サービスリソースの場所を使ってURLを組み立てます。次に、 `get_access_token` 関数から取得したアクセストークンと、音声の録音に使用したサンプルレートをヘッダーに設定します。最後に、音声に含まれる言語を指定するURLパラメーターを定義します。

1. その下に、REST APIを呼び出してテキストを取得する次のコードを追加します：

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    これはURLを呼び出し、応答で返されるJSON値をデコードします。 `RecognitionStatus` 応答内の値は、呼び出しによって音声をテキストに正常に変換できたかどうかを示します。これが `Success` の場合、関数はテキストを返し、そうでなければ空の文字列を返します。

1. の上に `while True:` 、音声テキスト変換サービスから返されたテキストを処理する関数を定義します。この関数は、現時点ではテキストをコンソールに出力するだけです。

    ```python
    def process_text(text):
        print(text)
    ```

1. 最後に、 `play_audio` ループ内の呼び出しを、 `while True` 関数の呼び出しに置き換え、テキストを `convert_speech_to_text` 関数に渡します： `process_text` ：

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. コードを実行します。ボタンを押して、マイクに向かって話します。話し終わったらボタンを離すと、音声がテキストに変換され、コンソールに出力されます。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    さまざまな種類の文や、同じように聞こえても意味が異なる単語を含む文を試してみましょう。たとえば英語で話す場合は、「I want to buy two bananas and an apple too」と言ってみてください。単語の音だけでなく文脈に基づいて、正しいto、two、tooが使われることに注目しましょう。

> 💁 このコードは [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) フォルダーにあります。

😀 音声テキスト変換プログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->