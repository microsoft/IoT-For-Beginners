# Capturar áudio — Raspberry Pi

Nesta parte da lição, vai escrever código para capturar áudio no seu Raspberry Pi. A captura de áudio será controlada por um botão.

## Hardware

O Raspberry Pi precisa de um botão para controlar a captura de áudio.

O botão que vai utilizar é um botão Grove. Trata-se de um sensor digital que liga ou desliga um sinal. Estes botões podem ser configurados para emitir um sinal alto quando o botão é premido e baixo quando não é, ou baixo quando é premido e alto quando não é.

Se estiver a utilizar um ReSpeaker 2-Mics Pi HAT como microfone, não é necessário ligar um botão, pois este HAT já tem um. Avance para a secção seguinte.

### Ligar o botão

O botão pode ser ligado ao Grove base hat.

#### Tarefa - ligar o botão

![Um botão Grove](../../../../../translated_images/pt-PT/grove-button.a70cfbb809a85636.webp)

1. Insira uma extremidade de um cabo Grove na tomada do módulo do botão. Só encaixa numa orientação.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada digital assinalada **D5** no Grove Base Hat ligado ao Pi. Esta tomada é a segunda a contar da esquerda, na fila de tomadas junto aos pinos GPIO.

![O botão Grove ligado à tomada D5](../../../../../translated_images/pt-PT/pi-button.c7a1a4f55943341c.webp)

## Capturar áudio

Pode capturar áudio do microfone utilizando código Python.

### Tarefa - capturar áudio

1. Ligue o Pi e aguarde que arranque

1. Inicie o VS Code, diretamente no Pi ou através da extensão Remote SSH.

1. O pacote Pip PyAudio inclui funções para gravar e reproduzir áudio. Este pacote depende de algumas bibliotecas de áudio que têm de ser instaladas primeiro. Execute os seguintes comandos no terminal para as instalar:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Instale o pacote Pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Crie uma nova pasta chamada `smart-timer` e adicione um ficheiro chamado `app.py` a esta pasta.

1. Adicione as seguintes instruções de importação no início deste ficheiro:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Isto importa o `pyaudio` módulo, alguns módulos Python padrão para processar ficheiros wave e o módulo `grove.factory` para importar um `Factory` para criar uma classe de botão.

1. Abaixo deste código, adicione código para criar um botão Grove.

    Se estiver a utilizar o ReSpeaker 2-Mics Pi HAT, utilize o seguinte código:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Isto cria um botão na porta **D17**, a porta à qual está ligado o botão do ReSpeaker 2-Mics Pi HAT. Este botão está configurado para emitir um sinal baixo quando é premido.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Isto cria um botão na porta **D5** que está configurado para emitir um sinal alto quando é premido.

1. Abaixo deste código, crie uma instância da classe PyAudio para processar áudio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Declare o número da placa de hardware do microfone e do altifalante. Este será o número da placa que encontrou ao executar `arecord -l` e `aplay -l` anteriormente nesta lição.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Substitua `<microphone card number>` pelo número da placa dos seus microfones.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Abaixo deste código, declare a frequência de amostragem a utilizar para a captura e reprodução de áudio. Poderá ter de a alterar consoante o hardware que estiver a utilizar.

    ```python
    rate = 48000 #48KHz
    ```

    Se receber erros relativos à frequência de amostragem ao executar este código mais tarde, altere este valor para `44100` ou `16000`. Quanto maior for o valor, melhor será a qualidade do som.

1. Abaixo deste código, crie uma nova função chamada `capture_audio`. Esta função será chamada para capturar áudio do microfone:

    ```python
    def capture_audio():
    ```

1. Dentro desta função, adicione o seguinte código para capturar o áudio:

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

    Este código abre um fluxo de entrada de áudio utilizando o objeto PyAudio. Este fluxo captura áudio do microfone a 16 kHz, guardando-o em buffers com 4096 bytes cada.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Adicione o seguinte código no fim desta função:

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

    Este código cria um buffer binário e escreve todo o áudio capturado como um [ficheiro WAV](https://wikipedia.org/wiki/WAV). Esta é uma forma padrão de gravar áudio não comprimido num ficheiro. Este buffer é depois devolvido.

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

    Esta função abre outro fluxo de áudio, desta vez de saída, para reproduzir o áudio. Utiliza as mesmas definições que o fluxo de entrada. O buffer é depois aberto como um ficheiro wave e escrito no fluxo de saída em blocos de 4096 bytes, reproduzindo o áudio. O fluxo é então fechado.

1. Adicione o seguinte código abaixo da função `capture_audio` para repetir até que o botão seja premido. Quando o botão for premido, o áudio é capturado e, em seguida, reproduzido.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Execute o código. Prima o botão e fale para o microfone. Solte o botão quando terminar e ouvirá a gravação.

    Poderá receber alguns erros ALSA quando a instância PyAudio for criada. Isto deve-se à configuração dos dispositivos de áudio no Pi, que inclui dispositivos que não tem. Pode ignorar estes erros.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Se receber o seguinte erro:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    altere o `rate` para 44100 ou 16000.

> 💁 Pode encontrar este código na [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) pasta.

😀 O seu programa de gravação de áudio foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->