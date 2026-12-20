# Conversão de texto em fala - Wio Terminal

Nesta parte da lição, vai converter texto em fala para fornecer feedback falado.

## Conversão de texto em fala

O SDK dos serviços de voz que utilizou na lição anterior para converter fala em texto também pode ser utilizado para converter texto novamente em fala.

## Obter uma lista de vozes

Ao pedir a geração de fala, tem de indicar a voz a utilizar, uma vez que a fala pode ser gerada com várias vozes diferentes. Cada idioma suporta várias vozes e pode obter a lista de vozes suportadas para cada idioma a partir do SDK dos serviços de voz. As limitações dos microcontroladores tornam-se relevantes neste caso: a chamada para obter a lista de vozes suportadas pelos serviços de conversão de texto em fala devolve um documento JSON com mais de 77 KB, demasiado grande para ser processado pelo Wio Terminal. À data da redação, a lista completa contém 215 vozes, cada uma definida por um documento JSON como o seguinte:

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

Este JSON corresponde à voz **Aria** , que tem vários estilos de voz. Para converter texto em fala, só é necessário o shortname, `en-US-AriaNeural`.

Em vez de transferir e descodificar toda esta lista no microcontrolador, terá de escrever mais algum código sem servidor para obter a lista de vozes do idioma que está a utilizar e chamar esse código a partir do Wio Terminal. O seu código pode então escolher uma voz adequada da lista, como a primeira que encontrar.

### Tarefa - criar uma função sem servidor para obter uma lista de vozes

1. Abra o `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual está ativado. Caso contrário, feche o terminal e crie-o novamente.

1. Abra o ficheiro `local.settings.json` e adicione as definições da chave e da localização da API de voz:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Substitua `<key>` pela chave da API do recurso dos serviços de voz. Substitua `<location>` pela localização que utilizou ao criar o recurso dos serviços de voz.

1. Adicione a esta aplicação um novo acionador HTTP chamado `get-voices` utilizando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto da aplicação de funções:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Este comando cria um acionador HTTP chamado `get-voices`.

1. Substitua o conteúdo do ficheiro `__init__.py` na pasta `get-voices` pelo seguinte:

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

    Este código faz um pedido HTTP ao ponto final para obter as vozes. A lista de vozes é um grande bloco de JSON com vozes para todos os idiomas, pelo que são filtradas as vozes do idioma indicado no corpo do pedido e, em seguida, é extraído o shortname e devolvido como uma lista JSON. O shortname é o valor necessário para converter texto em fala, pelo que só este valor é devolvido.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Execute a aplicação de funções localmente. Pode então chamá-la com uma ferramenta como o curl, tal como fez para testar o seu `text-to-timer` acionador HTTP. Certifique-se de que indica o idioma no corpo JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    Substitua `<language>` pelo seu idioma, por exemplo `en-GB`, ou `zh-CN`.

> 💁 Pode encontrar este código na pasta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarefa - obter a voz a partir do Wio Terminal

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. Abra o ficheiro `config.h` de cabeçalho e adicione o URL da aplicação de funções:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pelo URL do acionador HTTP `get-voices` na aplicação de funções. Será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, mas com o nome da função `get-voices` em vez de `text-to-timer`.

1. Crie um novo ficheiro na pasta `src` com o nome `text_to_speech.h`. Este ficheiro será utilizado para definir uma classe que converte texto em fala.

1. Adicione as seguintes diretivas include ao início do novo ficheiro `text_to_speech.h` :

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

1. Adicione o seguinte código abaixo para declarar a classe `TextToSpeech` , juntamente com uma instância que possa ser utilizada no resto da aplicação:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Para chamar a aplicação de funções, tem de declarar um cliente WiFi. Adicione o seguinte à secção `private` da classe:

    ```cpp
    WiFiClient _client;
    ```

1. Na secção `private` , adicione um campo para a voz selecionada:

    ```cpp
    String _voice;
    ```

1. Na secção `public` , adicione uma função `init` que obtenha a primeira voz:

    ```cpp
    void init()
    {
    }
    ```

1. Para obter as vozes, é necessário enviar um documento JSON com o idioma para a aplicação de funções. Adicione o seguinte código à função `init` para criar este documento JSON:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Em seguida, crie um `HTTPClient`e utilize-o para chamar a aplicação de funções e obter as vozes, enviando o documento JSON:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Abaixo, adicione código para verificar o código da resposta e, se for 200 ((êxito)), extraia a lista de vozes e obtenha a primeira voz da lista:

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

1. Depois disso, termine a ligação do cliente HTTP:

    ```cpp
    httpClient.end();
    ```

1. Abra o ficheiro `main.cpp` e adicione a seguinte diretiva include no início para incluir este novo ficheiro de cabeçalho:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Na função `setup` , por baixo da chamada a `speechToText.init();`, adicione o seguinte para inicializar a classe `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Compile este código, carregue-o para o Wio Terminal e teste-o através do monitor série. Certifique-se de que a aplicação de funções está em execução.

    Verá a lista de vozes disponíveis devolvida pela aplicação de funções, juntamente com a voz selecionada.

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

Depois de escolher uma voz, pode utilizá-la para converter texto em fala. As mesmas limitações de memória que se aplicam às vozes também se aplicam à conversão de fala em texto, pelo que terá de escrever a fala num cartão SD, pronta a ser reproduzida através do ReSpeaker.

> 💁 Nas lições anteriores deste projeto, utilizou memória flash para armazenar a fala captada pelo microfone. Nesta lição, utiliza-se um cartão SD, uma vez que é mais fácil reproduzir áudio a partir dele com as bibliotecas de áudio Seeed.

Há também outra limitação a considerar: os dados de áudio disponíveis no serviço de voz e os formatos suportados pelo Wio Terminal. Ao contrário dos computadores convencionais, as bibliotecas de áudio para microcontroladores podem ter um suporte muito limitado para formatos de áudio. Por exemplo, a biblioteca Seeed Arduino Audio, que pode reproduzir som através do ReSpeaker, só suporta áudio com uma frequência de amostragem de 44,1 kHz. Os serviços de voz do Azure podem fornecer áudio em vários formatos, mas nenhum deles utiliza esta frequência de amostragem: apenas fornecem 8 kHz, 16 kHz, 24 kHz e 48 kHz. Isto significa que o áudio tem de ser reamostrado para 44,1 kHz, uma operação que exigiria mais recursos do que aqueles de que o Wio Terminal dispõe, sobretudo memória.

Quando é necessário manipular dados desta forma, é muitas vezes preferível utilizar código sem servidor, especialmente se os dados forem obtidos através de uma chamada Web. O Wio Terminal pode chamar uma função sem servidor, transmitindo o texto a converter, e essa função pode chamar o serviço de voz para converter o texto em fala e também reamostrar o áudio para a frequência de amostragem necessária. Em seguida, pode devolver o áudio no formato de que o Wio Terminal precisa para o guardar no cartão SD e reproduzi-lo através do ReSpeaker.

### Tarefa - criar uma função sem servidor para converter texto em fala

1. Abra o `smart-timer-trigger` projeto no VS Code e abra o terminal, certificando-se de que o ambiente virtual está ativado. Caso contrário, feche o terminal e crie-o novamente.

1. Adicione a esta aplicação um novo acionador HTTP chamado `text-to-speech` utilizando o seguinte comando no terminal do VS Code, dentro da pasta raiz do projeto da aplicação de funções:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Este comando cria um acionador HTTP chamado `text-to-speech`.

1. O pacote Pip [librosa](https://librosa.org) tem funções para reamostrar áudio, por isso adicione-o ao ficheiro `requirements.txt` :

    ```sh
    librosa
    ```

    Depois de o adicionar, instale os pacotes Pip com o seguinte comando no terminal do VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Se estiver a utilizar Linux, incluindo o Raspberry Pi OS, poderá ter de instalar `libsndfile` com o seguinte comando:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Para converter texto em fala, não pode utilizar diretamente a chave da API de voz; em vez disso, tem de pedir um token de acesso, utilizando a chave da API para autenticar o pedido do token de acesso. Abra o ficheiro `__init__.py` da pasta `text-to-speech` e substitua todo o respetivo código pelo seguinte:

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

    Isto define constantes para a localização e a chave de voz, que serão lidas a partir das definições. Em seguida, define a função `get_access_token` que obtém um token de acesso para o serviço de voz.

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

    Isto define o acionador HTTP que converte o texto em fala. Extrai do corpo JSON do pedido o texto a converter, o idioma e a voz, cria SSML para pedir a geração de fala e, em seguida, chama a API REST relevante, autenticando-se com o token de acesso. Esta chamada à API REST devolve o áudio codificado num ficheiro WAV mono de 16 bits e 48 kHz, especificado pelo valor de `playback_format`, que é enviado na chamada à API REST.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Execute a aplicação de funções localmente ou implemente-a na nuvem. Pode então chamá-la com uma ferramenta como o curl, tal como fez para testar o seu `text-to-timer` acionador HTTP. Certifique-se de que indica o idioma, a voz e o texto no corpo JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Substitua `<language>` pelo seu idioma, por exemplo `en-GB`, ou `zh-CN`. Substitua `<voice>` pela voz que pretende utilizar. Substitua `<text>` pelo texto que pretende converter em fala. Pode guardar o resultado num ficheiro e reproduzi-lo com qualquer leitor de áudio que consiga reproduzir ficheiros WAV.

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

    Isto guardará o áudio em `hello.wav` na pasta atual.

> 💁 Pode encontrar este código na pasta [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Tarefa - obter a fala a partir do Wio Terminal

1. Abra o `smart-timer` projeto no VS Code, caso ainda não esteja aberto.

1. Abra o ficheiro `config.h` de cabeçalho e adicione o URL da aplicação de funções:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Substitua `<URL>` pelo URL do acionador HTTP `text-to-speech` na aplicação de funções. Será igual ao valor de `TEXT_TO_TIMER_FUNCTION_URL`, mas com o nome da função `text-to-speech` em vez de `text-to-timer`.

1. Abra o ficheiro `text_to_speech.h` de cabeçalho e adicione o seguinte método à secção `public` da classe `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. No método `convertTextToSpeech` , adicione o seguinte código para criar o JSON a enviar à aplicação de funções:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Isto escreve o idioma, a voz e o texto no documento JSON e, em seguida, serializa-o numa cadeia de caracteres.

1. Abaixo deste código, adicione o seguinte para chamar a aplicação de funções:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Isto cria um HTTPClient e, em seguida, faz um pedido POST utilizando o documento JSON para o acionador HTTP de conversão de texto em fala.

1. Se a chamada for bem-sucedida, os dados binários em bruto devolvidos pela aplicação de funções podem ser transmitidos para um ficheiro no cartão SD. Adicione o seguinte código para o fazer:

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

    Este código verifica a resposta e, se for 200 ((êxito)), os dados binários são transmitidos para um ficheiro na raiz do cartão SD com o nome `SPEECH.WAV`.

1. No final deste método, feche a ligação HTTP:

    ```cpp
    httpClient.end();
    ```

1. O texto a ser pronunciado pode agora ser convertido em áudio. No `main.cpp` ficheiro, adicione a seguinte linha no fim da `say` função para converter o texto a dizer em áudio:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Tarefa - reproduzir áudio no seu Wio Terminal

**Em breve**

## Implementar a aplicação de funções na cloud

A razão para executar localmente a aplicação de funções deve-se ao facto de o `librosa` pacote Pip no Linux depender de uma biblioteca que não está instalada por predefinição e que terá de ser instalada antes de a aplicação de funções poder ser executada. As aplicações de funções são sem servidor: não há servidores que possa gerir, pelo que não há forma de instalar esta biblioteca antecipadamente.

Em vez disso, implemente a aplicação de funções através de um contentor Docker. A cloud implementa este contentor sempre que precisa de iniciar uma nova instância da aplicação de funções (por exemplo, quando a procura excede os recursos disponíveis ou quando a aplicação de funções não é utilizada há algum tempo e é encerrada).

Pode encontrar as instruções para configurar uma aplicação de funções e implementá-la através do Docker na [documentação sobre como criar uma função no Linux com um contentor personalizado no Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Depois de a implementar, pode adaptar o código do Wio Terminal para aceder a esta função:

1. Adicione o certificado do Azure Functions ao ficheiro `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Altere todas as inclusões de `<WiFiClient.h>` para `<WiFiClientSecure.h>`.

1. Altere todos os `WiFiClient` campos para `WiFiClientSecure`.

1. Em todas as classes que tenham um `WiFiClientSecure` campo, adicione um construtor e defina o certificado nesse construtor:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->