# Capturar audio - Raspberry Pi

En esta parte de la lección, escribirás código para capturar audio en tu Raspberry Pi. La captura de audio se controlará con un botón.

## Hardware

La Raspberry Pi necesita un botón para controlar la captura de audio.

El botón que usarás es un botón Grove. Se trata de un sensor digital que activa o desactiva una señal. Estos botones se pueden configurar para enviar una señal alta cuando se pulsa el botón y baja cuando no se pulsa, o baja cuando se pulsa y alta cuando no se pulsa.

Si usas un ReSpeaker 2-Mics Pi HAT como micrófono, no es necesario conectar un botón, ya que este HAT ya tiene uno integrado. Ve a la siguiente sección.

### Conectar el botón

El botón se puede conectar a la placa base Grove.

#### Tarea: conectar el botón

![Un botón Grove](../../../../../translated_images/es/grove-button.a70cfbb809a85636.webp)

1. Inserta un extremo de un cable Grove en el conector del módulo del botón. Solo se puede insertar en una orientación.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove al conector digital marcado como **D5** en la placa base Grove conectada a la Pi. Este conector es el segundo desde la izquierda, en la fila de conectores junto a los pines GPIO.

![El botón Grove conectado al conector D5](../../../../../translated_images/es/pi-button.c7a1a4f55943341c.webp)

## Capturar audio

Puedes capturar audio desde el micrófono usando código Python.

### Tarea: capturar audio

1. Enciende la Pi y espera a que arranque

1. Abre VS Code directamente en la Pi o conéctate mediante la extensión Remote SSH.

1. El paquete Pip PyAudio incluye funciones para grabar y reproducir audio. Este paquete depende de algunas bibliotecas de audio que primero se deben instalar. Ejecuta los siguientes comandos en la terminal para instalarlas:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Instala el paquete Pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Crea una carpeta nueva llamada `smart-timer` y agrega un archivo llamado `app.py` a esta carpeta.

1. Agrega las siguientes importaciones al principio de este archivo:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Esto importa el `pyaudio` módulo, algunos módulos estándar de Python para manejar archivos wave y el `grove.factory` módulo para importar un `Factory` y crear una clase para el botón.

1. Debajo, agrega código para crear un botón Grove.

    Si usas el ReSpeaker 2-Mics Pi HAT, utiliza el siguiente código:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Esto crea un botón en el puerto **D17**, el puerto al que está conectado el botón del ReSpeaker 2-Mics Pi HAT. Este botón está configurado para enviar una señal baja cuando se pulsa.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Esto crea un botón en el puerto **D5** que está configurado para enviar una señal alta cuando se pulsa.

1. Debajo, crea una instancia de la clase PyAudio para gestionar el audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Declara el número de la tarjeta de hardware para el micrófono y el altavoz. Será el número de la tarjeta que encontraste al ejecutar `arecord -l` y `aplay -l` anteriormente en esta lección.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Reemplaza `<microphone card number>` por el número de la tarjeta de tus micrófonos.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Debajo, declara la frecuencia de muestreo que se usará para capturar y reproducir audio. Es posible que tengas que cambiarla según el hardware que estés usando.

    ```python
    rate = 48000 #48KHz
    ```

    Si más adelante aparecen errores de frecuencia de muestreo al ejecutar este código, cambia este valor a `44100` o `16000`. Cuanto mayor sea el valor, mejor será la calidad del sonido.

1. Debajo, crea una función nueva llamada `capture_audio`. Se llamará para capturar audio desde el micrófono:

    ```python
    def capture_audio():
    ```

1. Dentro de esta función, agrega lo siguiente para capturar el audio:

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

    Este código abre un flujo de entrada de audio usando el objeto PyAudio. El flujo capturará audio del micrófono a 16 KHz, en búferes de 4096 bytes.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Agrega lo siguiente al final de esta función:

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

    Este código crea un búfer binario y escribe en él todo el audio capturado como un archivo [WAV](https://wikipedia.org/wiki/WAV). Esta es una forma estándar de escribir audio sin comprimir en un archivo. Luego se devuelve este búfer.

1. Agrega la siguiente `play_audio` función para reproducir el búfer de audio:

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

    Esta función abre otro flujo de audio, esta vez de salida, para reproducir el audio. Utiliza la misma configuración que el flujo de entrada. Luego, el búfer se abre como un archivo wave y se escribe en el flujo de salida en bloques de 4096 bytes para reproducir el audio. Después, se cierra el flujo.

1. Agrega el siguiente código debajo de la función `capture_audio` para crear un bucle que se repita hasta que se pulse el botón. Cuando se pulse, se capturará el audio y luego se reproducirá.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Ejecuta el código. Pulsa el botón y habla por el micrófono. Suelta el botón cuando hayas terminado y escucharás la grabación.

    Es posible que aparezcan algunos errores de ALSA al crear la instancia PyAudio. Esto se debe a la configuración de los dispositivos de audio de la Pi, que no tienes. Puedes ignorar estos errores.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Si aparece el siguiente error:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    cambia entonces `rate` a 44100 o 16000.

> 💁 Puedes encontrar este código en la carpeta [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 El programa para grabar audio funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->