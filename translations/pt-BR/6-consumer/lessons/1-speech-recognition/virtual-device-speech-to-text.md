# Fala para texto - dispositivo IoT virtual

Nesta parte da aula, você escreverá código para converter em texto a fala capturada pelo microfone usando o serviço de fala.

## Converter fala em texto

No Windows, Linux e macOS, o SDK do Python dos serviços de fala pode ser usado para ouvir o microfone e converter em texto qualquer fala detectada. Ele ouvirá continuamente, detectando os níveis de áudio e enviando a fala para conversão em texto quando o nível de áudio diminuir, como no fim de um trecho de fala.

### Tarefa - converter fala em texto

1. Crie um novo aplicativo Python no computador, em uma pasta chamada `smart-timer` com um único arquivo chamado `app.py` e um ambiente virtual do Python.

1. Instale o pacote Pip dos serviços de fala. Certifique-se de fazer a instalação em um terminal com o ambiente virtual ativado.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Se você receber o seguinte erro:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Será necessário atualizar o Pip. Faça isso com o seguinte comando e tente instalar o pacote novamente
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adicione as seguintes importações ao `app.py` arquivo:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Isso importa algumas classes usadas para reconhecer a fala.

1. Adicione o seguinte código para declarar algumas configurações:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Substitua `<key>` pela chave de API do serviço de fala. Substitua `<location>` pelo local usado ao criar o recurso do serviço de fala.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Adicione o seguinte código para criar um reconhecedor de fala:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. O reconhecedor de fala é executado em uma thread em segundo plano, ouvindo o áudio e convertendo em texto qualquer fala nele. Você pode obter o texto usando uma função de retorno de chamada — uma função que você define e passa ao reconhecedor. Sempre que uma fala é detectada, a função de retorno de chamada é chamada. Adicione o seguinte código para definir uma função de retorno de chamada e passá-la ao reconhecedor, além de definir uma função para processar o texto e escrevê-lo no console:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. O reconhecedor só começa a ouvir quando você o inicia explicitamente. Adicione o seguinte código para iniciar o reconhecimento. Ele é executado em segundo plano, portanto, seu aplicativo também precisará de um loop infinito que aguarde para mantê-lo em execução.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Execute este aplicativo. Fale no microfone e o áudio convertido em texto será exibido no console.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Experimente diferentes tipos de frases, incluindo frases com palavras que soam iguais, mas têm significados diferentes. Por exemplo, se você estiver falando em inglês, diga 'I want to buy two bananas and an apple too' e observe como o sistema usará corretamente to, two e too com base no contexto das palavras, e não apenas em seus sons.

> 💁 Você pode encontrar este código na pasta [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Seu programa de fala para texto funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->