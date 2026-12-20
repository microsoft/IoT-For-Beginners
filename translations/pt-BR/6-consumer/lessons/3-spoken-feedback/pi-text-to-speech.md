# Conversão de texto em fala - Raspberry Pi

Nesta parte da lição, você escreverá código para converter texto em fala usando o serviço de fala.

## Converter texto em fala usando o serviço de fala

O texto pode ser enviado ao serviço de fala usando a API REST para obter um arquivo de áudio que pode ser reproduzido no seu dispositivo IoT. Ao solicitar a fala, você precisa informar qual voz usar, pois ela pode ser gerada com várias vozes diferentes.

Cada idioma oferece várias vozes diferentes, e você pode fazer uma solicitação REST ao serviço de fala para obter a lista de vozes disponíveis para cada idioma.

### Tarefa - obter uma voz

1. Abra o `smart-timer` projeto no VS Code.

1. Adicione o código a seguir acima da `say` função para solicitar a lista de vozes de um idioma:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Este código define uma função chamada `get_voice` que usa o serviço de fala para obter uma lista de vozes. Em seguida, encontra a primeira voz correspondente ao idioma que está sendo usado.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tarefa - converter texto em fala

1. Abaixo disso, defina uma constante para o formato de áudio a ser obtido do serviço de fala. Ao solicitar áudio, você pode escolher entre vários formatos diferentes.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    O formato que você pode usar depende do seu hardware. Se você receber `Invalid sample rate` erros ao reproduzir o áudio, altere esse valor para outro. Você encontra a lista de valores compatíveis na [documentação da API REST de conversão de texto em fala no Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Você precisará usar o formato de áudio `riff` e os valores a testar são `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` e `riff-48khz-16bit-mono-pcm`.

1. Abaixo disso, declare uma função chamada `get_speech` que converterá o texto em fala usando a API REST do serviço de fala:

    ```python
    def get_speech(text):
    ```

1. Na `get_speech` função, defina a URL a ser chamada e os cabeçalhos a serem enviados:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Esse código configura os cabeçalhos para usar um token de acesso gerado, define o conteúdo como SSML e especifica o formato de áudio necessário.

1. Abaixo disso, defina o SSML a ser enviado à API REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Esse SSML define o idioma e a voz a serem usados, além do texto a ser convertido.

1. Por fim, adicione código a esta função para fazer a solicitação REST e retornar os dados de áudio binários:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tarefa - reproduzir o áudio

1. Abaixo da `get_speech` função, defina uma nova função para reproduzir o áudio retornado pela chamada à API REST:

    ```python
    def play_speech(speech):
    ```

1. O `speech` passado para esta função será os dados de áudio binários retornados pela API REST. Use o código a seguir para abrir esses dados como um arquivo wave e enviá-los ao PyAudio para reproduzir o áudio:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Este código usa um fluxo do PyAudio, assim como na captura de áudio. A diferença é que aqui o fluxo é definido como fluxo de saída, e os dados são lidos dos dados de áudio e enviados ao fluxo.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Substitua o conteúdo da `say` função pelo seguinte:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Este código converte o texto em dados de áudio binários e reproduz o áudio.

1. Execute o aplicativo e verifique se o aplicativo de função também está em execução. Configure alguns temporizadores; você ouvirá uma resposta falada informando que o temporizador foi configurado e, depois, outra resposta falada quando ele terminar.

    Se ocorrerem `Invalid sample rate` erros, altere o `playback_format` conforme descrito acima.

> 💁 Você encontra este código na pasta [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Seu programa de temporizador foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->