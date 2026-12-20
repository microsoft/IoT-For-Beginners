# 音声を翻訳する - Raspberry Pi

このレッスンでは、翻訳サービスを使ってテキストを翻訳するコードを作成します。

## 翻訳サービスを使ってテキストを音声に変換する

音声サービスのREST APIは直接の翻訳をサポートしていません。代わりに、Translatorサービスを使って、音声テキスト変換サービスで生成されたテキストや、読み上げる応答のテキストを翻訳できます。このサービスには、テキストの翻訳に使えるREST APIがあります。

### タスク - Translatorリソースを使ってテキストを翻訳する

1. スマートタイマーには2つの言語を設定します。1つは、LUISのトレーニングに使用したサーバーの言語 (ユーザーに読み上げるメッセージの作成にも同じ言語を使用します)、もう1つはユーザーが話す言語です。次の変数を更新して、 `language` ユーザーが話す言語に設定し、LUISのトレーニングに使用した言語用の新しい変数 `server_language` を追加します。

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    を `<user language>` 話す言語のロケール名に置き換えます。たとえば、 `fr-FR` フランス語の場合は `zn-HK` 、広東語の場合です。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ja/bing-translate.348aa796d6efe2a9.webp)

1. Translator APIキーを `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    を置き換え、 `<key>` TranslatorサービスのリソースのAPIキーを指定します。

1. の上に `say` 関数を定義し、 `translate_text` サーバーの言語からユーザーの言語へテキストを翻訳する関数を作成します。

    ```python
    def translate_text(text, from_language, to_language):
    ```

    送信元言語と送信先言語はこの関数に渡されます。音声を認識するときはユーザーの言語からサーバーの言語に変換し、音声で応答するときはサーバーの言語からユーザーの言語に変換する必要があります。

1. この関数の中で、REST API呼び出し用のURLとヘッダーを定義します。

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    このAPIのURLは場所によって異なるものではなく、場所はヘッダーとして渡されます。APIキーを直接使用するため、音声サービスとは異なり、トークン発行APIからアクセストークンを取得する必要はありません。

1. この下に、呼び出し用のパラメーターと本文を定義します。

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    この `params` では、API呼び出しに渡すパラメーターを定義し、送信元言語と送信先言語を渡します。この呼び出しでは、テキストを `from` 言語から `to` 言語へ翻訳します。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST APIを呼び出し、応答を取得します。

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    返される応答はJSON配列で、翻訳を含む項目が1つあります。この項目には、本文で渡したすべての項目の翻訳を格納する配列があります。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. 配列内の最初の項目にある最初の翻訳から `test` プロパティを返します。

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. を更新し、 `while True` ループで呼び出しからのテキストを `convert_speech_to_text` ユーザーの言語からサーバーの言語へ翻訳します。

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    このコードは、テキストの原文と翻訳文もコンソールに出力します。

1. を更新し、 `say` 関数で読み上げるテキストをサーバーの言語からユーザーの言語へ翻訳します。

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    このコードは、テキストの原文と翻訳文もコンソールに出力します。

1. コードを実行します。関数アプリが実行中であることを確認し、ユーザーの言語でタイマーをリクエストします。自分でその言語を話すか、翻訳アプリを使ってください。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 言語によって表現の仕方が異なるため、LUISに指定した例とは少し異なる翻訳になることがあります。その場合は、LUISに例を追加し、再トレーニングしてからモデルを再公開してください。

> 💁 このコードは [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) フォルダーにあります。

😀 多言語タイマープログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->