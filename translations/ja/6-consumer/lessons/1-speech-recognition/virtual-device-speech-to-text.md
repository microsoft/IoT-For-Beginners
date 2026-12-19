# 音声からテキストへ - 仮想IoTデバイス

このレッスンでは、音声サービスを使ってマイクから取り込んだ音声をテキストに変換するコードを作成します。

## 音声をテキストに変換する

Windows、Linux、macOSでは、音声サービスのPython SDKを使ってマイクの音声を聞き取り、検出された音声をテキストに変換できます。音声レベルを継続的に監視し、音声レベルが下がったとき（発話のまとまりの終わりなど）に、その音声をテキストに変換するために送信します。

### タスク - 音声をテキストに変換する

1. コンピューター上に、次の名前のフォルダーを作成し、その中に新しいPythonアプリを作成します。 `smart-timer` 次の名前の単一ファイルと `app.py` Python仮想環境を用意します。

1. 音声サービス用のPipパッケージをインストールします。仮想環境を有効にしたターミナルからインストールしてください。

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ 次のエラーが表示された場合:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pipを更新する必要があります。次のコマンドを実行してから、もう一度パッケージをインストールしてください
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 次のインポート文を追加します `app.py` ファイルに:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    これにより、音声の認識に使用するクラスがインポートされます。

1. 次のコードを追加して、設定を宣言します:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    次の値を置き換えます `<key>` 音声サービスのAPIキーに置き換えます。次の値を置き換えます `<location>` 音声サービスのリソースを作成したときに使用した場所に置き換えます。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. 次のコードを追加して、音声認識器を作成します:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. 音声認識器はバックグラウンドスレッドで動作し、音声を聞き取り、音声に含まれる発話をテキストに変換します。コールバック関数を使ってテキストを取得できます。これは、自分で定義して認識器に渡す関数です。音声が検出されるたびにコールバックが呼び出されます。次のコードを追加してコールバックを定義し、認識器に渡します。また、テキストを処理してコンソールに出力する関数も定義します:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. 音声認識器は、明示的に開始したときにのみ音声の聞き取りを始めます。次のコードを追加して認識を開始します。これはバックグラウンドで実行されるため、アプリケーションを実行し続けるには、スリープする無限ループも必要です。

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. このアプリを実行します。マイクに向かって話すと、テキストに変換された音声がコンソールに出力されます。

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    さまざまな種類の文や、同じように聞こえるものの意味が異なる単語を含む文を試してみましょう。たとえば、英語で話す場合は「I want to buy two bananas and an apple too」と言ってみてください。単語の音だけでなく文脈に基づいて、to、two、tooが正しく使われることを確認できます。

> 💁 このコードは次の [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) フォルダーにあります。

😀 音声からテキストへの変換プログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->