# Conversão de voz em texto - Dispositivo IoT virtual

Nesta parte da lição, vai escrever código para converter em texto a fala captada pelo microfone, utilizando o serviço de voz.

## Converter voz em texto

No Windows, Linux e macOS, pode utilizar o SDK Python dos serviços de voz para ouvir o microfone e converter em texto qualquer fala detetada. O SDK ouve continuamente, deteta os níveis de áudio e envia a fala para conversão em texto quando o nível de áudio baixa, por exemplo, no fim de um bloco de fala.

### Tarefa - converter voz em texto

1. Crie uma nova aplicação Python no seu computador, numa pasta com o nome `smart-timer` com um único ficheiro com o nome `app.py` e um ambiente virtual Python.

1. Instale o pacote Pip dos serviços de voz. Certifique-se de que o instala a partir de um terminal com o ambiente virtual ativado.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Se obtiver o seguinte erro:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Terá de atualizar o Pip. Para isso, execute o seguinte comando e, em seguida, tente instalar novamente o pacote
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adicione as seguintes instruções de importação ao ficheiro `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Isto importa algumas classes utilizadas para reconhecer a fala.

1. Adicione o seguinte código para declarar alguma configuração:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Substitua `<key>` pela chave de API do seu serviço de voz. Substitua `<location>` pela localização que utilizou quando criou o recurso do serviço de voz.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Adicione o seguinte código para criar um reconhecedor de voz:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. O reconhecedor de voz é executado num thread em segundo plano, ouvindo o áudio e convertendo em texto qualquer fala nele contida. Pode obter o texto através de uma função de retorno de chamada (callback) — uma função que define e passa ao reconhecedor. Sempre que é detetada fala, a função de retorno de chamada é invocada. Adicione o seguinte código para definir uma função de retorno de chamada e passá-la ao reconhecedor, bem como para definir uma função que processe o texto, escrevendo-o na consola:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. O reconhecedor só começa a ouvir quando o inicia explicitamente. Adicione o seguinte código para iniciar o reconhecimento. Este é executado em segundo plano, pelo que a aplicação também precisará de um ciclo infinito que aguarde para a manter em execução.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Execute esta aplicação. Fale para o microfone e o áudio convertido em texto será apresentado na consola.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Experimente diferentes tipos de frases, incluindo frases em que as palavras têm o mesmo som, mas significados diferentes. Por exemplo, se estiver a falar em inglês, diga «I want to buy two bananas and an apple too» e repare como, com base no contexto da palavra e não apenas no seu som, será utilizado o termo correto entre to, two e too.

> 💁 Pode encontrar este código na pasta [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 O seu programa de conversão de voz em texto foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->