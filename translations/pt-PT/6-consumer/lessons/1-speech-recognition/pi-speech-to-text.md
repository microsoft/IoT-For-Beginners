# Conversão de voz em texto - Raspberry Pi

Nesta parte da lição, vai escrever código para converter em texto a voz do áudio captado, utilizando o serviço de voz.

## Enviar o áudio para o serviço de voz

O áudio pode ser enviado para o serviço de voz através da API REST. Para utilizar o serviço de voz, primeiro tem de pedir um token de acesso e, em seguida, utilizar esse token para aceder à API REST. Estes tokens de acesso expiram após 10 minutos, pelo que o código deve pedi-los regularmente para garantir que estão sempre atualizados.

### Tarefa - obter um token de acesso

1. Abra o `smart-timer` projeto no seu Pi.

1. Remova a `play_audio` função. Esta já não é necessária, uma vez que não pretende que um temporizador inteligente repita o que disse.

1. Adicione a seguinte importação no início do `app.py` ficheiro:

    ```python
    import requests
    ```

1. Adicione o seguinte código acima do `while True` ciclo para declarar algumas definições do serviço de voz:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Substitua `<key>` pela chave da API do recurso do serviço de voz. Substitua `<location>` pela localização que utilizou quando criou o recurso do serviço de voz.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Abaixo, adicione a seguinte função para obter um token de acesso:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Esta função chama um ponto final de emissão de tokens, enviando a chave da API num cabeçalho. Esta chamada devolve um token de acesso que pode ser utilizado para chamar os serviços de voz.

1. Abaixo, declare uma função para converter em texto a voz do áudio captado através da API REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Dentro desta função, configure o URL e os cabeçalhos da API REST:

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

    Esta função cria um URL utilizando a localização do recurso dos serviços de voz. Em seguida, preenche os cabeçalhos com o token de acesso da função `get_access_token` e com a frequência de amostragem utilizada para captar o áudio. Por fim, define alguns parâmetros a enviar com o URL, que incluem o idioma do áudio.

1. Abaixo, adicione o seguinte código para chamar a API REST e obter o texto:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Esta função chama o URL e descodifica o valor JSON recebido na resposta. O valor `RecognitionStatus` na resposta indica se a chamada conseguiu extrair a fala para texto com êxito e, se isso `Success` acontecer, o texto é devolvido pela função; caso contrário, é devolvida uma cadeia vazia.

1. Acima do `while True:` ciclo, defina uma função para processar o texto devolvido pelo serviço de conversão de voz em texto. Por agora, esta função limita-se a imprimir o texto na consola.

    ```python
    def process_text(text):
        print(text)
    ```

1. Por fim, substitua a chamada a `play_audio` no `while True` ciclo por uma chamada à função `convert_speech_to_text` e passe o texto à função `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Execute o código. Prima o botão e fale para o microfone. Solte o botão quando terminar; o áudio será convertido em texto e apresentado na consola.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Experimente diferentes tipos de frases, incluindo frases em que as palavras têm o mesmo som, mas significados diferentes. Por exemplo, se falar inglês, diga «I want to buy two bananas and an apple too» e repare como o sistema escolhe corretamente «to», «two» e «too» com base no contexto das palavras, e não apenas no respetivo som.

> 💁 Pode encontrar este código na pasta [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 O seu programa de conversão de voz em texto foi executado com êxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->