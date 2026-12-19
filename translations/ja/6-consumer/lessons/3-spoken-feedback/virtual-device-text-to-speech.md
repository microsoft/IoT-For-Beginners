# テキスト読み上げ - 仮想IoTデバイス

このレッスンでは、音声サービスを使ってテキストを音声に変換するコードを作成します。

## テキストを音声に変換する

前のレッスンで音声をテキストに変換するために使用した音声サービス SDK は、テキストを音声に変換するためにも使用できます。音声をリクエストするときは、さまざまな音声を生成できるため、使用する音声を指定する必要があります。

各言語は複数の音声に対応しており、音声サービス SDK から各言語で利用できる音声の一覧を取得できます。

### タスク - テキストを音声に変換する

1. 次の `smart-timer` プロジェクトを VS Code で開き、ターミナルに仮想環境が読み込まれていることを確認します。

1. 次の `SpeechSynthesizer` を `azure.cognitiveservices.speech` パッケージのインポートに追加します：

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. 次の `say` 関数の上に、音声合成器で使用する音声設定を作成します：

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    これは、認識器で使用したものと同じ API キー、リージョン、言語を使用します。

1. その下に、音声を取得して音声設定に設定するため、次のコードを追加します：

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    これは、利用可能なすべての音声の一覧を取得し、使用中の言語に一致する最初の音声を見つけます。

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. 次の `say` 関数の内容を更新し、応答用の SSML を生成します：

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. その下で音声認識を停止し、SSML を読み上げてから、音声認識を再開します：

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    タイマー開始のアナウンスが検出されて LUIS に送信され、新しいタイマーを設定するリクエストとして解釈される可能性を避けるため、テキストの読み上げ中は音声認識を停止します。

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. アプリを実行し、関数アプリも実行中であることを確認します。いくつかタイマーを設定すると、タイマーが設定されたことを知らせる音声応答が聞こえ、タイマーが完了したときにも別の音声応答が聞こえます。

> このコードは [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) フォルダー内にあります。

😀 タイマープログラムは成功しました！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->