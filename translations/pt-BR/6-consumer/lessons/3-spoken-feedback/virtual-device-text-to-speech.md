# Conversão de texto em fala - Dispositivo IoT virtual

Nesta parte da aula, você escreverá código para converter texto em fala usando o serviço de fala.

## Converter texto em fala

O SDK dos serviços de fala que você usou na aula anterior para converter fala em texto também pode ser usado para converter texto em fala. Ao solicitar a fala, você precisa informar qual voz usar, pois a fala pode ser gerada com várias vozes diferentes.

Cada idioma oferece várias vozes diferentes, e você pode obter a lista de vozes compatíveis com cada idioma usando o SDK dos serviços de fala.

### Tarefa - converter texto em fala

1. Abra o `smart-timer` projeto no VS Code e certifique-se de que o ambiente virtual esteja carregado no terminal.

1. Importe o `SpeechSynthesizer` do pacote `azure.cognitiveservices.speech` adicionando-o às importações existentes:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Acima da `say` função, crie uma configuração de fala para usar com o sintetizador de fala:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Isso usa a mesma chave de API, localização e idioma usados pelo reconhecedor.

1. Abaixo disso, adicione o código a seguir para obter uma voz e defini-la na configuração de fala:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Isso recupera uma lista de todas as vozes disponíveis e, em seguida, encontra a primeira voz correspondente ao idioma usado.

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

1. Abaixo disso, interrompa o reconhecimento de fala, reproduza o SSML e, em seguida, reinicie o reconhecimento:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    O reconhecimento é interrompido enquanto o texto é falado para evitar que o anúncio do início do temporizador seja detectado, enviado ao LUIS e possivelmente interpretado como uma solicitação para definir um novo temporizador.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Execute o aplicativo e certifique-se de que o aplicativo de função também esteja em execução. Defina alguns temporizadores: você ouvirá uma resposta falada dizendo que o temporizador foi definido e, depois, outra resposta falada quando ele terminar.

> 💁 Você pode encontrar este código na pasta [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Seu programa de temporizador foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->