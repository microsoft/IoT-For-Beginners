# 音声を翻訳する - 仮想 IoT デバイス

このレッスンでは、音声サービスを使って音声をテキストに変換する際に音声を翻訳するコードを作成し、その後、Translator サービスでテキストを翻訳してから、音声による応答を生成します。

## 音声サービスを使って音声を翻訳する

音声サービスでは、音声を同じ言語のテキストに変換するだけでなく、出力をほかの言語に翻訳することもできます。

### タスク - 音声サービスを使って音声を翻訳する

1. 次の `smart-timer` プロジェクトを VS Code で開き、ターミナルで仮想環境が読み込まれていることを確認します。

1. 既存のインポート文の下に、次のインポート文を追加します。

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    これにより、音声翻訳に使用するクラスと、 `requests` このレッスンの後半で Translator サービスを呼び出すために使用するライブラリがインポートされます。

1. スマートタイマーには、2 つの言語が設定されます。LUIS のトレーニングに使用したサーバーの言語 (この言語は、ユーザーに読み上げるメッセージの作成にも使用されます)と、ユーザーが話す言語です。 `language` 変数をユーザーが話す言語に設定し、新しい変数を追加して `server_language` LUIS のトレーニングに使用した言語を指定します。

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    置き換えます `<user language>` 話す言語のロケール名に置き換えます。たとえば、 `fr-FR` フランス語の場合は `zn-HK` 広東語の場合です。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ja/bing-translate.348aa796d6efe2a9.webp)

1. 次のように `recognizer_config` および `recognizer` の宣言を置き換えます。

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    これにより、ユーザーの言語で音声を認識し、ユーザーの言語とサーバーの言語で翻訳を作成するための翻訳構成が作成されます。次に、この構成を使用して翻訳認識器を作成します。これは、音声認識の出力を複数の言語に翻訳できる音声認識器です。

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. を更新し、 `recognized` 関数の内容全体を次の内容に置き換えます。

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    このコードは、認識されたイベントが音声の翻訳によって発生したかどうかを確認します (このイベントは、音声が認識されたものの翻訳されなかった場合など、ほかのタイミングでも発生することがあります)。音声が翻訳されていた場合は、 `args.result.translations` 辞書からサーバーの言語に一致する翻訳を見つけます。

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. このコードを実行して翻訳をテストします。関数アプリが実行中であることを確認し、自分でユーザーの言語を話すか、翻訳アプリを使って、その言語でタイマーをリクエストします。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator サービスを使ってテキストを翻訳する

音声サービスでは、テキストを音声に戻す際の翻訳はサポートされていません。代わりに Translator サービスを使ってテキストを翻訳できます。このサービスには、テキストの翻訳に使用できる REST API があります。

### タスク - Translator リソースを使ってテキストを翻訳する

1. Translator API キーを次の下に追加します。 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    置き換えます `<key>` Translator サービス リソースの API キーに置き換えます。

1. の上に、 `say` 関数を定義し、 `translate_text` サーバーの言語からユーザーの言語にテキストを翻訳するようにします。

    ```python
    def translate_text(text):
    ```

1. この関数内で、REST API 呼び出しの URL とヘッダーを定義します。

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    この API の URL は場所に依存しません。場所はヘッダーとして渡されます。API キーは直接使用されるため、音声サービスとは異なり、トークン発行 API からアクセストークンを取得する必要はありません。

1. その下に、呼び出しのパラメーターと本文を定義します。

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    これは `params` API 呼び出しに渡すパラメーターを定義し、翻訳元と翻訳先の言語を渡します。この呼び出しでは、 `from` 言語のテキストを `to` 言語に翻訳します。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API を呼び出し、応答を取得します。

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    返される応答は JSON 配列で、翻訳を含む項目が 1 つあります。この項目には、本文で渡されたすべての項目の翻訳を格納する配列があります。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. 次を返します。 `test` 配列の最初の項目にある最初の翻訳のプロパティ。

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. を更新し、 `say` SSML を生成する前に、読み上げるテキストを翻訳するようにします。

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    このコードは、元のテキストと翻訳後のテキストもコンソールに出力します。

1. コードを実行します。関数アプリが実行中であることを確認し、自分でユーザーの言語を話すか、翻訳アプリを使って、その言語でタイマーをリクエストします。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 言語によって表現方法が異なるため、LUIS に指定した例とは少し異なる翻訳になることがあります。その場合は、LUIS に例を追加し、モデルを再トレーニングしてから再公開してください。

> 💁 このコードは [コード/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) フォルダー内にあります。

😀 多言語タイマープログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->