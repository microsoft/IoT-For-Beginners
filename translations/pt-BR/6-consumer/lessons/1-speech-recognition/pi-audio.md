# Capturar áudio - Raspberry Pi

Nesta parte da lição, você escreverá código para capturar áudio no Raspberry Pi. A captura de áudio será controlada por um botão.

## Hardware

O Raspberry Pi precisa de um botão para controlar a captura de áudio.

O botão que você usará é um botão Grove. Trata-se de um sensor digital que liga ou desliga um sinal. Esses botões podem ser configurados para enviar um sinal alto quando pressionados e baixo quando não estão pressionados, ou baixo quando pressionados e alto quando não estão pressionados.

Se você estiver usando um ReSpeaker 2-Mics Pi HAT como microfone, não será necessário conectar um botão, pois esse HAT já tem um integrado. Pule para a próxima seção.

### Conectar o botão

O botão pode ser conectado ao Grove Base Hat.

#### Tarefa - conectar o botão

![Um botão Grove](../../../../../translated_images/pt-BR/grove-button.a70cfbb809a85636.webp)

1. Insira uma extremidade de um cabo Grove no conector do módulo do botão. Ele só encaixa em uma posição.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao conector digital identificado como **D5** no Grove Base Hat conectado ao Pi. Esse conector é o segundo a partir da esquerda, na fileira de conectores ao lado dos pinos GPIO.

![O botão Grove conectado ao conector D5](../../../../../translated_images/pt-BR/pi-button.c7a1a4f55943341c.webp)

## Capturar áudio

Você pode capturar áudio do microfone usando código Python.

### Tarefa - capturar áudio

1. Ligue o Pi e aguarde a inicialização

1. Inicie o VS Code diretamente no Pi ou conecte-se por meio da extensão Remote SSH.

1. O pacote Pip PyAudio tem funções para gravar e reproduzir áudio. Esse pacote depende de algumas bibliotecas de áudio que precisam ser instaladas primeiro. Execute os comandos a seguir no terminal para instalá-las:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Instale o pacote Pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Crie uma nova pasta chamada `smart-timer` e adicione um arquivo chamado `app.py` a esta pasta.

1. Adicione as seguintes importações no início deste arquivo:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Isso importa o módulo `pyaudio` , alguns módulos padrão do Python para manipular arquivos wave e o módulo `grove.factory` para importar um `Factory` e criar uma classe para o botão.

1. Abaixo disso, adicione o código para criar um botão Grove.

    Se estiver usando o ReSpeaker 2-Mics Pi HAT, use o seguinte código:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Isso cria um botão na porta **D17**, , a porta à qual o botão do ReSpeaker 2-Mics Pi HAT está conectado. Esse botão está configurado para enviar um sinal baixo quando pressionado.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Isso cria um botão na porta **D5** , configurado para enviar um sinal alto quando pressionado.

1. Abaixo disso, crie uma instância da classe PyAudio para lidar com o áudio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Declare o número da placa de hardware do microfone e do alto-falante. Esse será o número da placa que você encontrou ao executar `arecord -l` e `aplay -l` anteriormente nesta lição.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Substitua `<microphone card number>` pelo número da placa dos seus microfones.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Abaixo disso, declare a taxa de amostragem a ser usada na captura e na reprodução de áudio. Talvez seja necessário alterá-la, dependendo do hardware que você estiver usando.

    ```python
    rate = 48000 #48KHz
    ```

    Se ocorrerem erros de taxa de amostragem ao executar este código mais tarde, altere esse valor para `44100` ou `16000`. Quanto maior o valor, melhor a qualidade do som.

1. Abaixo disso, crie uma nova função chamada `capture_audio`. Ela será chamada para capturar áudio do microfone:

    ```python
    def capture_audio():
    ```

1. Dentro dessa função, adicione o seguinte para capturar o áudio:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Este código abre um fluxo de entrada de áudio usando o objeto PyAudio. Esse fluxo captura áudio do microfone a 16 KHz, em blocos de 4096 bytes.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Adicione o seguinte ao final desta função:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Este código cria um buffer binário e grava nele todo o áudio capturado como um arquivo [WAV](https://wikipedia.org/wiki/WAV). Essa é uma forma padrão de gravar áudio não compactado em um arquivo. Em seguida, esse buffer é retornado.

1. Adicione a seguinte `play_audio` função para reproduzir o buffer de áudio:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Essa função abre outro fluxo de áudio, desta vez de saída, para reproduzir o áudio. Ela usa as mesmas configurações do fluxo de entrada. Em seguida, o buffer é aberto como um arquivo wave e gravado no fluxo de saída em blocos de 4096 bytes, reproduzindo o áudio. Depois, o fluxo é fechado.

1. Adicione o código a seguir abaixo da função `capture_audio` para repetir o processo até que o botão seja pressionado. Quando o botão for pressionado, o áudio será capturado e, em seguida, reproduzido.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Execute o código. Pressione o botão e fale no microfone. Solte o botão quando terminar e você ouvirá a gravação.

    Talvez ocorram alguns erros ALSA quando a instância PyAudio for criada. Isso se deve à configuração de dispositivos de áudio no Pi que você não tem. Você pode ignorar esses erros.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Se ocorrer o seguinte erro:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    altere o valor de `rate` para 44100 ou 16000.

> 💁 Você pode encontrar este código na pasta [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Seu programa de gravação de áudio foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->