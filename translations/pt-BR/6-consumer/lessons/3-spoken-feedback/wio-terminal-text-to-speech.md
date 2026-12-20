# Conversão de texto em fala - Wio Terminal

Nesta parte da lição, você converterá texto em fala para fornecer respostas faladas.

## Conversão de texto em fala

O SDK dos serviços de fala que você usou na última lição para converter fala em texto pode ser usado para converter texto de volta em fala.

## Obter uma lista de vozes

Ao solicitar fala, você precisa informar a voz a ser usada, pois a fala pode ser gerada com uma variedade de vozes diferentes. Cada idioma oferece suporte a várias vozes, e você pode obter a lista de vozes compatíveis com cada idioma no SDK dos serviços de fala. As limitações dos microcontroladores entram em cena aqui: a chamada para obter a lista de vozes compatíveis com os serviços de conversão de texto em fala retorna um documento JSON com mais de 77 KB, grande demais para ser processado pelo Wio Terminal. No momento da redação deste texto, a lista completa contém 215 vozes, cada uma definida por um documento JSON como o seguinte:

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

Este JSON é da voz **Aria** , que tem vários estilos de voz. Para converter texto em fala, só é necessário o nome abreviado, `en-US-AriaNeural`.

Em vez de baixar e decodificar toda essa lista no microcontrolador, você precisará escrever mais código sem servidor para recuperar a lista de vozes do idioma que está usando e chamar esse código a partir do Wio Terminal. Seu código poderá então escolher uma voz adequada da lista, como a primeira que encontrar.

### Tarefa - criar uma função sem servidor para obter uma lista de vozes

1. Abra seu `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual esteja ativado. Caso contrário, encerre e recrie o terminal.

1. Abra o arquivo `local.settings.json` e adicione as configurações da chave e da região da API de fala:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Substitua `<key>` pela chave de API do recurso dos serviços de fala. Substitua `<location>` pela região usada ao criar o recurso dos serviços de fala.

1. Adicione um novo gatilho HTTP a este aplicativo chamado `get-voices` usando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto do aplicativo de funções:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Isso criará um gatilho HTTP chamado `get-voices`.

1. Substitua o conteúdo do arquivo `__init__.py` na pasta `get-voices` pelo seguinte:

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

    Este código faz uma solicitação HTTP ao ponto de extremidade para obter as vozes. A lista de vozes é um grande bloco de JSON com vozes para todos os idiomas, então as vozes do idioma informado no corpo da solicitação são filtradas; em seguida, o nome abreviado é extraído e retornado como uma lista JSON. O nome abreviado é o valor necessário para converter texto em fala, por isso somente esse valor é retornado.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Execute o aplicativo de funções localmente. Em seguida, você poderá chamá-lo com uma ferramenta como curl, da mesma forma que testou seu gatilho `text-to-timer` HTTP. Certifique-se de passar o idioma como corpo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Substitua `<language>` pelo seu idioma, como `en-GB`, ou `zh-CN`.

> 💁 Você pode encontrar este código na pasta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarefa - recuperar a voz do Wio Terminal

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. Abra o arquivo `config.h` de cabeçalho e adicione a URL do aplicativo de funções:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pela URL do gatilho `get-voices` HTTP no seu aplicativo de funções. Ela será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, exceto pelo nome da função, que será `get-voices` em vez de `text-to-timer`.

1. Crie um novo arquivo na pasta `src` chamado `text_to_speech.h`. Ele será usado para definir uma classe que converte texto em fala.

1. Adicione as seguintes diretivas include ao início do novo arquivo `text_to_speech.h` :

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

1. Adicione o seguinte código abaixo para declarar a classe `TextToSpeech` , junto com uma instância que possa ser usada no restante do aplicativo:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Para chamar o aplicativo de funções, você precisa declarar um cliente Wi-Fi. Adicione o seguinte à seção `private` da classe:

    ```cpp
    WiFiClient _client;
    ```

1. Na seção `private` , adicione um campo para a voz selecionada:

    ```cpp
    String _voice;
    ```

1. Na seção `public` , adicione uma função `init` que obtenha a primeira voz:

    ```cpp
    void init()
    {
    }
    ```

1. Para obter as vozes, é preciso enviar um documento JSON com o idioma para o aplicativo de funções. Adicione o seguinte código à função `init` para criar esse documento JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Em seguida, crie um `HTTPClient`, e então use-o para chamar o aplicativo de funções e obter as vozes, enviando o documento JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Abaixo disso, adicione código para verificar o código de resposta e, se for 200 (sucesso), extraia a lista de vozes e recupere a primeira voz da lista:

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

1. Depois disso, encerre a conexão do cliente HTTP:

    ```cpp
    httpClient.end();
    ```

1. Abra o arquivo `main.cpp` e adicione a seguinte diretiva include no início para incluir esse novo arquivo de cabeçalho:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Na função `setup` , abaixo da chamada para `speechToText.init();`, adicione o seguinte para inicializar a classe `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Compile este código, carregue-o no Wio Terminal e teste-o pelo monitor serial. Certifique-se de que o aplicativo de funções esteja em execução.

    Você verá a lista de vozes disponíveis retornada pelo aplicativo de funções, junto com a voz selecionada.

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

## Converter texto em fala

Depois de escolher uma voz, você poderá usá-la para converter texto em fala. As mesmas limitações de memória relacionadas às vozes também se aplicam à conversão de fala em texto, então você precisará gravar a fala em um cartão SD para reproduzi-la pelo ReSpeaker.

> 💁 Em lições anteriores deste projeto, você usou a memória flash para armazenar a fala capturada pelo microfone. Nesta lição, usamos um cartão SD, pois é mais fácil reproduzir áudio a partir dele usando as bibliotecas de áudio da Seeed.

Há também outra limitação a considerar: os dados de áudio disponíveis no serviço de fala e os formatos compatíveis com o Wio Terminal. Ao contrário dos computadores convencionais, as bibliotecas de áudio para microcontroladores podem ter suporte bastante limitado a formatos de áudio. Por exemplo, a biblioteca Seeed Arduino Audio, que reproduz som pelo ReSpeaker, só é compatível com áudio com taxa de amostragem de 44,1 kHz. Os serviços de fala do Azure podem fornecer áudio em vários formatos, mas nenhum deles usa essa taxa de amostragem: eles oferecem apenas 8 kHz, 16 kHz, 24 kHz e 48 kHz. Isso significa que o áudio precisa ser reamostrado para 44,1 kHz, algo que exigiria mais recursos do que o Wio Terminal tem, especialmente memória.

Quando é necessário manipular dados dessa forma, geralmente é melhor usar código sem servidor, principalmente se os dados forem obtidos por meio de uma chamada web. O Wio Terminal pode chamar uma função sem servidor, passando o texto a ser convertido, e a função sem servidor pode chamar o serviço de fala para converter texto em fala e também reamostrar o áudio para a taxa de amostragem necessária. Em seguida, ela pode retornar o áudio no formato necessário para que o Wio Terminal o armazene no cartão SD e o reproduza pelo ReSpeaker.

### Tarefa - criar uma função sem servidor para converter texto em fala

1. Abra seu `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual esteja ativado. Caso contrário, encerre e recrie o terminal.

1. Adicione um novo gatilho HTTP a este aplicativo chamado `text-to-speech` usando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto do aplicativo de funções:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Isso criará um gatilho HTTP chamado `text-to-speech`.

1. O pacote [librosa](https://librosa.org) do Pip tem funções para reamostrar áudio, então adicione-o ao arquivo `requirements.txt` :

    ```sh
    librosa
    ```

    Depois de adicionar isso, instale os pacotes do Pip usando o seguinte comando no terminal do VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Se você estiver usando Linux, incluindo o Raspberry Pi OS, talvez seja necessário instalar `libsndfile` com o seguinte comando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Para converter texto em fala, não é possível usar diretamente a chave da API de fala. Em vez disso, você precisa solicitar um token de acesso, usando a chave da API para autenticar a solicitação desse token. Abra o arquivo `__init__.py` na pasta `text-to-speech` e substitua todo o código nele pelo seguinte:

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

    Isso define constantes para a região e a chave de fala, que serão lidas das configurações. Em seguida, define a função `get_access_token` que recuperará um token de acesso para o serviço de fala.

1. Abaixo deste código, adicione o seguinte:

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

    Isso define o gatilho HTTP que converte texto em fala. Ele extrai do corpo JSON da solicitação o texto a converter, o idioma e a voz, cria SSML para solicitar a fala e, em seguida, chama a API REST correspondente, autenticando-se com o token de acesso. Essa chamada à API REST retorna o áudio codificado como um arquivo WAV mono de 16 bits e 48 kHz, definido pelo valor de `playback_format`, enviado na chamada à API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Execute o aplicativo de funções localmente ou implante-o na nuvem. Em seguida, você poderá chamá-lo com uma ferramenta como curl, da mesma forma que testou seu gatilho `text-to-timer` HTTP. Certifique-se de passar o idioma, a voz e o texto como corpo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Substitua `<language>` pelo seu idioma, como `en-GB`, ou `zh-CN`. Substitua `<voice>` pela voz que deseja usar. Substitua `<text>` pelo texto que deseja converter em fala. Você pode salvar a saída em um arquivo e reproduzi-lo com qualquer reprodutor de áudio compatível com arquivos WAV.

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

    Isso salvará o áudio em `hello.wav` no diretório atual.

> 💁 Você pode encontrar este código na pasta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarefa - recuperar a fala do Wio Terminal

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. Abra o arquivo `config.h` de cabeçalho e adicione a URL do aplicativo de funções:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pela URL do gatilho `text-to-speech` HTTP no seu aplicativo de funções. Ela será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, exceto pelo nome da função, que será `text-to-speech` em vez de `text-to-timer`.

1. Abra o arquivo `text_to_speech.h` de cabeçalho e adicione o seguinte método à seção `public` da classe `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. No método `convertTextToSpeech` , adicione o seguinte código para criar o JSON a ser enviado ao aplicativo de funções:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Isso grava o idioma, a voz e o texto no documento JSON e, em seguida, o serializa em uma string.

1. Abaixo disso, adicione o seguinte código para chamar o aplicativo de funções:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Isso cria um HTTPClient e, em seguida, faz uma solicitação POST usando o documento JSON para o gatilho HTTP de conversão de texto em fala.

1. Se a chamada funcionar, os dados binários brutos retornados pelo aplicativo de funções poderão ser transmitidos para um arquivo no cartão SD. Adicione o seguinte código para fazer isso:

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

    Este código verifica a resposta e, se for 200 (sucesso), os dados binários são transmitidos para um arquivo na raiz do cartão SD chamado `SPEECH.WAV`.

1. No final deste método, encerre a conexão HTTP:

    ```cpp
    httpClient.end();
    ```

1. O texto a ser falado agora pode ser convertido em áudio. No `main.cpp` arquivo, adicione a seguinte linha ao final da `say` função para converter em áudio o texto a ser dito:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tarefa - reproduzir áudio no seu Wio Terminal

**Em breve**

## Implantando seu app de funções na nuvem

O motivo para executar o app de funções localmente é que o `librosa` pacote Pip no Linux depende de uma biblioteca que não é instalada por padrão e precisa ser instalada antes que o app de funções possa ser executado. Apps de funções não têm servidor: não há servidores que você possa gerenciar, então não há como instalar essa biblioteca antecipadamente.

Em vez disso, implante seu app de funções usando um contêiner Docker. Esse contêiner é implantado pela nuvem sempre que ela precisa iniciar uma nova instância do seu app de funções (por exemplo, quando a demanda excede os recursos disponíveis ou quando o app de funções fica sem uso por um tempo e é encerrado).

Você encontra as instruções para configurar um app de funções e implantá-lo por meio do Docker na [documentação sobre como criar uma função no Linux usando um contêiner personalizado no Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Depois que isso for implantado, você poderá adaptar o código do seu Wio Terminal para acessar essa função:

1. Adicione o certificado do Azure Functions a `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Altere todas as inclusões de `<WiFiClient.h>` para `<WiFiClientSecure.h>`.

1. Altere todos os campos `WiFiClient` para `WiFiClientSecure`.

1. Em toda classe que tenha um `WiFiClientSecure` campo, adicione um construtor e defina o certificado nesse construtor:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->