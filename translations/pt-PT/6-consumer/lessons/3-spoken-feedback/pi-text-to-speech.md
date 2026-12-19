# Texto para voz - Raspberry Pi

Nesta parte da lição, irá escrever código para converter texto em voz utilizando o serviço de voz.

## Converter texto em voz utilizando o serviço de voz

O texto pode ser enviado para o serviço de voz através da API REST, para obter um ficheiro de áudio que pode ser reproduzido no seu dispositivo IoT. Ao pedir a geração de voz, tem de indicar a voz a utilizar, uma vez que a voz pode ser gerada com várias vozes diferentes.

Cada idioma suporta várias vozes diferentes, e pode fazer um pedido REST ao serviço de voz para obter a lista de vozes suportadas para cada idioma.

### Tarefa - obter uma voz

1. Abra o `smart-timer` projeto no VS Code.

1. Adicione o seguinte código acima da `say` função para pedir a lista de vozes de um idioma:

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

    Este código define uma função chamada `get_voice` que utiliza o serviço de voz para obter uma lista de vozes. Em seguida, encontra a primeira voz correspondente ao idioma utilizado.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tarefa - converter texto em voz

1. Abaixo, defina uma constante para o formato de áudio a obter dos serviços de voz. Pode pedir áudio em vários formatos diferentes.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    O formato que pode utilizar depende do seu hardware. Se obtiver `Invalid sample rate` erros ao reproduzir o áudio, altere este valor para outro. Pode encontrar a lista de valores suportados na [documentação da API REST de conversão de texto em voz no Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Terá de utilizar o `riff` formato de áudio, e os valores a experimentar são `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` e `riff-48khz-16bit-mono-pcm`.

1. Abaixo, declare uma função chamada `get_speech` que irá converter o texto em voz utilizando a API REST do serviço de voz:

    ```python
    def get_speech(text):
    ```

1. Na função `get_speech` , defina o URL a chamar e os cabeçalhos a transmitir:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Este código define os cabeçalhos a utilizar para configurar um token de acesso gerado, definir o conteúdo como SSML e especificar o formato de áudio pretendido.

1. Abaixo, defina o SSML a enviar para a API REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Este SSML define o idioma e a voz a utilizar, bem como o texto a converter.

1. Por fim, adicione código a esta função para fazer o pedido REST e devolver os dados de áudio binários:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tarefa - reproduzir o áudio

1. Abaixo da função `get_speech` , defina uma nova função para reproduzir o áudio devolvido pela chamada à API REST:

    ```python
    def play_speech(speech):
    ```

1. O `speech` transmitido a esta função será os dados de áudio binários devolvidos pela API REST. Utilize o seguinte código para abrir estes dados como um ficheiro wave e transmiti-los ao PyAudio para reproduzir o áudio:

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

    Este código utiliza um fluxo PyAudio, tal como na captura de áudio. A diferença é que, neste caso, o fluxo é definido como um fluxo de saída, e os dados são lidos dos dados de áudio e enviados para o fluxo.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Substitua o conteúdo da função `say` pelo seguinte:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Este código converte o texto em dados de áudio binários e reproduz o áudio.

1. Execute a aplicação e certifique-se de que a aplicação de funções também está em execução. Configure alguns temporizadores e ouvirá uma resposta falada a indicar que o temporizador foi definido, seguida de outra resposta falada quando o temporizador terminar.

    Se obtiver `Invalid sample rate` erros, altere o `playback_format` conforme descrito acima.

> 💁 Pode encontrar este código na pasta [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 O seu programa de temporizadores foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->