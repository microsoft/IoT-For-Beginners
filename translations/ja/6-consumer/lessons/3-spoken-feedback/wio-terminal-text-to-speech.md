# テキスト読み上げ - Wio Terminal

このレッスンでは、テキストを音声に変換して、音声によるフィードバックを提供します。

## テキスト読み上げ

前のレッスンで音声をテキストに変換するために使用した Speech サービス SDK は、テキストを音声に変換するためにも使用できます。

## 音声の一覧を取得する

音声を要求するときは、使用する音声を指定する必要があります。さまざまな音声を使って音声を生成できるためです。各言語では複数の音声がサポートされており、Speech サービス SDK から各言語でサポートされている音声の一覧を取得できます。ここでマイクロコントローラーの制約が問題になります。テキスト読み上げサービスでサポートされている音声の一覧を取得する呼び出しでは、サイズが 77 KB を超える JSON ドキュメントが返されるため、Wio Terminal で処理するには大きすぎます。執筆時点では、完全な一覧には 215 個の音声が含まれており、それぞれ次のような JSON ドキュメントで定義されています。

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

この JSON は **Aria** 音声のもので、複数の音声スタイルがあります。テキストを音声に変換するときに必要なのは短縮名 `en-US-AriaNeural`.

この一覧全体をマイクロコントローラーにダウンロードしてデコードするのではなく、使用する言語の音声一覧を取得するサーバーレスコードを追加で記述し、Wio Terminal からこれを呼び出す必要があります。その後、コードで一覧から適切な音声を選択できます。たとえば、最初に見つかった音声を選択できます。

### タスク - 音声一覧を取得するサーバーレス関数を作成する

1. VS Code で `smart-timer-trigger` プロジェクトを開き、仮想環境が有効になっていることを確認してターミナルを開きます。有効になっていない場合は、ターミナルを終了して作り直します。

1. 「 `local.settings.json` ファイルを開き、Speech API キーとリージョンの設定を追加します。

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    「 `<key>` を Speech サービス リソースの API キーに置き換えます。「 `<location>` を、Speech サービス リソースの作成時に使用したリージョンに置き換えます。

1. このアプリに `get-voices` という名前の新しい HTTP トリガーを追加します。VS Code のターミナルで、Functions アプリ プロジェクトのルートフォルダーから次のコマンドを実行します。

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    これにより、 `get-voices`.

1. ファイルの内容を置き換えます。 `__init__.py` フォルダーにある `get-voices` ファイルを次の内容で置き換えます。

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    このコードはエンドポイントに HTTP 要求を送信して音声一覧を取得します。この音声一覧は全言語の音声を含む大きな JSON データなので、要求本文で渡された言語の音声だけを抽出し、短縮名を取り出して JSON リストとして返します。短縮名はテキストを音声に変換するために必要な値なので、この値だけを返します。

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. 関数アプリをローカルで実行します。その後、 `text-to-timer` HTTP トリガーをテストしたときと同様に、curl などのツールを使って呼び出せます。JSON 本文として言語を渡してください。

    ```json
    {
        "language":"<language>"
    }
    ```

    「 `<language>` を、たとえば `en-GB`などの言語に置き換えます。または `zh-CN`.

> 💁 このコードは [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) フォルダーにあります。

### タスク - Wio Terminal から音声を取得する

1. まだ開いていない場合は、VS Code で `smart-timer` プロジェクトを開きます。

1. 「 `config.h` ヘッダー ファイルを開き、関数アプリの URL を追加します。

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    「 `<URL>` を、関数アプリの `get-voices` HTTP トリガーの URL に置き換えます。これは `TEXT_TO_TIMER_FUNCTION_URL`の値と同じですが、関数名が `get-voices` ではなく `text-to-timer`.

1. フォルダーに新しいファイルを作成し、 `src` という名前を付けます。 `text_to_speech.h`このファイルで、テキストを音声に変換するクラスを定義します。

1. 新しい `text_to_speech.h` ファイルの先頭に、次の include ディレクティブを追加します。

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. その下に次のコードを追加して、 `TextToSpeech` クラスと、アプリケーションのほかの部分で使用できるインスタンスを宣言します。

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Functions アプリを呼び出すには、WiFi クライアントを宣言する必要があります。 `private` クラスのセクションに次のコードを追加します。

    ```cpp
    WiFiClient _client;
    ```

1. 「 `private` セクションに、選択した音声のフィールドを追加します。

    ```cpp
    String _voice;
    ```

1. 「 `public` セクションに `init` 関数を追加して、最初の音声を取得します。

    ```cpp
    void init()
    {
    }
    ```

1. 音声を取得するには、言語を含む JSON ドキュメントを Functions アプリに送信する必要があります。 `init` 関数に次のコードを追加して、この JSON ドキュメントを作成します。

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. 次に、 `HTTPClient`を作成し、それを使って JSON ドキュメントを POST し、Functions アプリを呼び出して音声を取得します。

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. その次に、応答コードを確認するコードを追加し、200 の場合は (成功)、音声の一覧を取り出して、その中から最初の音声を取得します。

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. その後、HTTP クライアント接続を終了します。

    ```cpp
    httpClient.end();
    ```

1. 「 `main.cpp` ファイルを開き、この新しいヘッダー ファイルをインクルードするために、先頭に次の include ディレクティブを追加します。

    ```cpp
    #include "text_to_speech.h"
    ```

1. 「 `setup` 関数内で、 `speechToText.init();`の呼び出しの下に次のコードを追加して、 `TextToSpeech` クラスを初期化します。

    ```cpp
    textToSpeech.init();
    ```

1. このコードをビルドして Wio Terminal にアップロードし、シリアルモニターで動作をテストします。関数アプリが実行されていることを確認してください。

    関数アプリから返された利用可能な音声の一覧と、選択された音声が表示されます。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## テキストを音声に変換する

使用する音声を決めたら、それを使ってテキストを音声に変換できます。音声をテキストに変換する場合と同様、音声データにもメモリの制約があるため、ReSpeaker で再生できるように、音声を SD カードに書き込む必要があります。

> 💁 このプロジェクトの前のレッスンでは、マイクで録音した音声を保存するためにフラッシュメモリを使用しました。このレッスンでは、Seeed のオーディオライブラリを使って音声を再生しやすいため、SD カードを使用します。

さらに、Speech サービスから利用できる音声データと、Wio Terminal がサポートする形式についても制約があります。一般的なコンピューターとは異なり、マイクロコントローラー用のオーディオライブラリでサポートされる音声形式は非常に限られています。たとえば、ReSpeaker で音声を再生できる Seeed Arduino Audio ライブラリは、サンプルレート 44.1 KHz の音声のみをサポートしています。Azure Speech サービスでは複数の形式の音声を提供できますが、いずれもこのサンプルレートではなく、8 KHz、16 KHz、24 KHz、48 KHz のみです。そのため、音声を 44.1 KHz にリサンプリングする必要がありますが、これには Wio Terminal が備えている以上のリソース、特にメモリが必要です。

このようなデータを操作する必要がある場合、特にデータを Web 呼び出しで取得する場合は、サーバーレスコードを使う方が適していることがよくあります。Wio Terminal からサーバーレス関数を呼び出して変換するテキストを渡し、サーバーレス関数で Speech サービスを呼び出してテキストを音声に変換するとともに、音声を必要なサンプルレートにリサンプリングできます。その後、Wio Terminal が SD カードに保存し、ReSpeaker で再生するために必要な形式で音声を返すことができます。

### タスク - テキストを音声に変換するサーバーレス関数を作成する

1. VS Code で `smart-timer-trigger` プロジェクトを開き、仮想環境が有効になっていることを確認してターミナルを開きます。有効になっていない場合は、ターミナルを終了して作り直します。

1. このアプリに `text-to-speech` という名前の新しい HTTP トリガーを追加します。VS Code のターミナルで、Functions アプリ プロジェクトのルートフォルダーから次のコマンドを実行します。

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    これにより、 `text-to-speech`.

1. 「 [librosa](https://librosa.org) Pip パッケージには音声をリサンプリングする関数があるため、これを `requirements.txt` ファイルに追加します。

    ```sh
    librosa
    ```

    追加したら、VS Code のターミナルで次のコマンドを実行して Pip パッケージをインストールします。

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS を含む Linux を使用している場合は、 `libsndfile` を次のコマンドでインストールする必要がある場合があります。
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. テキストを音声に変換するには、Speech API キーを直接使用できません。代わりに、API キーを使ってアクセス トークンの要求を認証し、アクセス トークンを取得する必要があります。 `__init__.py` フォルダーにある `text-to-speech` ファイルを開き、コード全体を次の内容で置き換えます。

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    これにより、設定から読み込まれるリージョンと Speech キーの定数が定義されます。次に、Speech サービスのアクセス トークンを取得する `get_access_token` 関数を定義します。

1. このコードの下に次のコードを追加します。

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    これにより、テキストを音声に変換する HTTP トリガーが定義されます。要求に設定された JSON 本文から変換するテキスト、言語、音声を取り出し、音声を要求する SSML を作成してから、アクセス トークンを使って認証し、該当する REST API を呼び出します。この REST API 呼び出しは、16 ビット、48 KHz、モノラルの WAV ファイルとしてエンコードされた音声を返します。これは `playback_format`の値で定義され、REST API 呼び出しに送信されます。

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. 関数アプリをローカルで実行するか、クラウドにデプロイします。その後、 `text-to-timer` HTTP トリガーをテストしたときと同様に、curl などのツールを使って呼び出せます。JSON 本文として言語、音声、テキストを渡してください。

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    「 `<language>` を、たとえば `en-GB`などの言語に置き換えます。 `zh-CN`を `<voice>` に置き換えます。使用する音声を指定してください。「 `<text>` を、音声に変換するテキストに置き換えます。出力をファイルに保存し、WAV ファイルを再生できる任意のオーディオプレーヤーで再生できます。

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    これにより、音声が `hello.wav` 現在のディレクトリに保存されます。

> 💁 このコードは [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) フォルダーにあります。

### タスク - Wio Terminal から音声を取得する

1. まだ開いていない場合は、VS Code で `smart-timer` プロジェクトを開きます。

1. 「 `config.h` ヘッダー ファイルを開き、関数アプリの URL を追加します。

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    「 `<URL>` を、関数アプリの `text-to-speech` HTTP トリガーの URL に置き換えます。これは `TEXT_TO_TIMER_FUNCTION_URL`の値と同じですが、関数名が `text-to-speech` ではなく `text-to-timer`.

1. 「 `text_to_speech.h` ヘッダー ファイルを開き、 `public` のセクションに次のメソッドを追加します。 `TextToSpeech` クラスの

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. 「 `convertTextToSpeech` メソッドに、関数アプリに送信する JSON を作成する次のコードを追加します。

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    これにより、言語、音声、テキストが JSON ドキュメントに書き込まれ、文字列にシリアライズされます。

1. その下に、関数アプリを呼び出す次のコードを追加します。

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    これにより HTTPClient が作成され、JSON ドキュメントを使ってテキスト読み上げ HTTP トリガーに POST 要求が送信されます。

1. 呼び出しが成功した場合、関数アプリから返された生のバイナリデータを SD カード上のファイルにストリーミングできます。そのために次のコードを追加します。

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    このコードは応答を確認し、200 の場合は (成功)、バイナリデータを SD カードのルートにある「 `SPEECH.WAV`.

1. 」という名前のファイルにストリーミングします。このメソッドの最後に、HTTP 接続を閉じます。

    ```cpp
    httpClient.end();
    ```

1. 読み上げるテキストを音声に変換できるようになりました。 `main.cpp` ファイルで、次の行を `say` 関数の末尾に追加して、読み上げるテキストを音声に変換します：

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### タスク - Wio Terminalで音声を再生する

<strong>近日公開</strong>

## 関数アプリをクラウドにデプロイする

関数アプリをローカルで実行する理由は、 `librosa` Linux上のPipパッケージが、デフォルトではインストールされていないライブラリに依存しており、関数アプリを実行する前にそのライブラリをインストールする必要があるためです。関数アプリはサーバーレスです。自分で管理できるサーバーがないため、このライブラリを事前にインストールする方法がありません。

その代わりに、Dockerコンテナーを使って関数アプリをデプロイします。このコンテナーは、関数アプリの新しいインスタンスを起動する必要が生じるたびに、クラウドによってデプロイされます (（たとえば、需要が利用可能なリソースを超えた場合や、関数アプリがしばらく使用されずに終了された場合など）。).

関数アプリを設定し、Docker経由でデプロイする手順は、 [Microsoft Docsの「カスタムコンテナーを使用してLinux上に関数を作成する」ドキュメントで確認できます](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

デプロイが完了したら、Wio Terminalのコードを変更して、この関数にアクセスできます。

1. Azure Functionsの証明書を `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. すべての `<WiFiClient.h>` を `<WiFiClientSecure.h>`.

1. すべての `WiFiClient` フィールドを `WiFiClientSecure`.

1. 次の `WiFiClientSecure` フィールドを持つ各クラスで、コンストラクターを追加し、そのコンストラクター内で証明書を設定します：

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->