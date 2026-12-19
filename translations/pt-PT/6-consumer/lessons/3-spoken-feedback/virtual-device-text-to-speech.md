# Conversão de texto em fala - dispositivo IoT virtual

Nesta parte da aula, vai escrever código para converter texto em fala utilizando o serviço de voz.

## Converter texto em fala

O SDK dos serviços de voz que utilizou na aula anterior para converter fala em texto também pode ser utilizado para converter texto em fala. Ao solicitar fala, tem de indicar a voz a utilizar, uma vez que a fala pode ser gerada com várias vozes diferentes.

Cada idioma suporta várias vozes diferentes e pode obter a lista das vozes suportadas para cada idioma através do SDK dos serviços de voz.

### Tarefa - converter texto em fala

1. Abra o `smart-timer` projeto no VS Code e certifique-se de que o ambiente virtual está carregado no terminal.

1. Importe o `SpeechSynthesizer` do `azure.cognitiveservices.speech` pacote, adicionando-o às importações existentes:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Acima da `say` função, crie uma configuração de voz para utilizar com o sintetizador de voz:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Esta configuração utiliza a mesma chave da API, localização e idioma que foram utilizados pelo reconhecedor.

1. Abaixo, adicione o seguinte código para obter uma voz e defini-la na configuração de voz:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Este código obtém uma lista de todas as vozes disponíveis e, em seguida, encontra a primeira voz que corresponde ao idioma utilizado.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Atualize o conteúdo da `say` função para gerar SSML para a resposta:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Abaixo, pare o reconhecimento de voz, reproduza o SSML e, em seguida, reinicie o reconhecimento:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    O reconhecimento é interrompido enquanto o texto é reproduzido, para evitar que o anúncio do início do temporizador seja detetado, enviado para o LUIS e possivelmente interpretado como um pedido para definir um novo temporizador.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Execute a aplicação e certifique-se de que a aplicação de funções também está em execução. Defina alguns temporizadores: ouvirá uma resposta falada a dizer que o temporizador foi definido e, depois, outra resposta falada quando o temporizador terminar.

> 💁 Pode encontrar este código na pasta [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 O seu programa de temporizador foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->