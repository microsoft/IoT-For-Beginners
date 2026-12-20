# Conversão de fala em texto - Raspberry Pi

Nesta parte da lição, você escreverá código para converter em texto a fala do áudio capturado usando o serviço de fala.

## Enviar o áudio para o serviço de fala

O áudio pode ser enviado ao serviço de fala usando a API REST. Para usar o serviço de fala, primeiro você precisa solicitar um token de acesso e, em seguida, usá-lo para acessar a API REST. Esses tokens de acesso expiram após 10 minutos, então seu código deve solicitá-los regularmente para garantir que estejam sempre atualizados.

### Tarefa - obter um token de acesso

1. Abra o `smart-timer` projeto no seu Pi.

1. Remova a `play_audio` função. Ela não é mais necessária, pois você não quer que um temporizador inteligente repita o que você disse.

1. Adicione a seguinte importação ao início do `app.py` arquivo:

    ```python
    import requests
    ```

1. Adicione o seguinte código acima do `while True` loop para declarar algumas configurações do serviço de fala:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Substitua `<key>` pela chave de API do recurso do serviço de fala. Substitua `<location>` pelo local usado ao criar o recurso do serviço de fala.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Abaixo disso, adicione a seguinte função para obter um token de acesso:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Essa função chama um endpoint de emissão de tokens, passando a chave de API como cabeçalho. Essa chamada retorna um token de acesso que pode ser usado para chamar os serviços de fala.

1. Abaixo disso, declare uma função para converter em texto a fala do áudio capturado usando a API REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Dentro dessa função, configure a URL e os cabeçalhos da API REST:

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

    Isso cria uma URL usando a localização do recurso dos serviços de fala. Em seguida, preenche os cabeçalhos com o token de acesso da função `get_access_token` , além da taxa de amostragem usada para capturar o áudio. Por fim, define alguns parâmetros a serem passados com a URL, contendo o idioma do áudio.

1. Abaixo disso, adicione o seguinte código para chamar a API REST e obter o texto:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Isso chama a URL e decodifica o valor JSON recebido na resposta. O valor `RecognitionStatus` na resposta indica se a chamada conseguiu converter a fala em texto com sucesso e, se esse valor for `Success` , o texto será retornado pela função; caso contrário, será retornada uma string vazia.

1. Acima do `while True:` loop, defina uma função para processar o texto retornado pelo serviço de conversão de fala em texto. Por enquanto, essa função apenas imprimirá o texto no console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Por fim, substitua a chamada para `play_audio` no `while True` loop por uma chamada para a função `convert_speech_to_text` , passando o texto para a função `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Execute o código. Pressione o botão e fale no microfone. Solte o botão quando terminar, e o áudio será convertido em texto e impresso no console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Experimente diferentes tipos de frases, incluindo frases com palavras que soam iguais, mas têm significados diferentes. Por exemplo, se você estiver falando em inglês, diga 'I want to buy two bananas and an apple too' e observe como o sistema usará corretamente to, two e too com base no contexto das palavras, e não apenas no som delas.

> 💁 Você pode encontrar este código na pasta [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Seu programa de conversão de fala em texto funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->