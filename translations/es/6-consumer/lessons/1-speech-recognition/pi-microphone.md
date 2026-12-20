# Configurar el micrófono y los altavoces - Raspberry Pi

En esta parte de la lección, añadirás un micrófono y altavoces a tu Raspberry Pi.

## Hardware

La Raspberry Pi necesita un micrófono.

La Pi no tiene un micrófono integrado, así que tendrás que añadir uno externo. Hay varias formas de hacerlo:

* Micrófono USB
* Auriculares USB con micrófono
* Altavoz manos libres USB todo en uno
* Adaptador de audio USB y micrófono con conector de 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 No todos los micrófonos Bluetooth son compatibles con Raspberry Pi, así que, si tienes un micrófono o unos auriculares Bluetooth, podrías tener problemas al emparejarlos o capturar audio.

Las Raspberry Pi incluyen un conector para auriculares de 3,5 mm. Puedes usarlo para conectar auriculares, unos auriculares con micrófono o un altavoz. También puedes añadir altavoces usando:

* Audio HDMI a través de un monitor o televisor
* Altavoces USB
* Auriculares USB con micrófono
* Altavoz manos libres USB todo en uno
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) con un altavoz conectado, ya sea al conector de 3,5 mm o al puerto JST

## Conectar y configurar el micrófono y los altavoces

Es necesario conectar y configurar el micrófono y los altavoces.

### Tarea: conectar y configurar el micrófono

1. Conecta el micrófono mediante el método adecuado. Por ejemplo, conéctalo a uno de los puertos USB.

1. Si usas el ReSpeaker 2-Mics Pi HAT, puedes retirar la placa base Grove y colocar el ReSpeaker HAT en su lugar.

    ![Una Raspberry Pi con un ReSpeaker HAT](../../../../../translated_images/es/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Más adelante en esta lección necesitarás un botón Grove, pero este HAT ya tiene uno integrado, así que no hace falta la placa base Grove.

    Una vez instalado el HAT, tendrás que instalar algunos controladores. Consulta las [instrucciones de introducción de Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) para obtener instrucciones sobre la instalación de los controladores.

    > ⚠️ Las instrucciones usan `git` para clonar un repositorio. Si no tienes `git` instalado en tu Pi, puedes instalarlo ejecutando el siguiente comando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Ejecuta el siguiente comando en el terminal de la Pi, o conéctate mediante VS Code y una sesión SSH remota, para ver información sobre el micrófono conectado:

    ```sh
    arecord -l
    ```

    Verás una lista de los micrófonos conectados. Será algo parecido a lo siguiente:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Si suponemos que solo tienes un micrófono, deberías ver una sola entrada. La configuración de los micrófonos puede ser complicada en Linux, así que lo más sencillo es usar solo un micrófono y desconectar los demás.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tarea: conectar y configurar el altavoz

1. Conecta los altavoces mediante el método adecuado.

1. Ejecuta el siguiente comando en el terminal de la Pi, o conéctate mediante VS Code y una sesión SSH remota, para ver información sobre los altavoces conectados:

    ```sh
    aplay -l
    ```

    Verás una lista de los altavoces conectados. Será algo parecido a lo siguiente:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Siempre verás `card 0: Headphones` ya que se trata del conector para auriculares integrado. Si has añadido altavoces adicionales, como un altavoz USB, también aparecerán en la lista.

1. Si usas un altavoz adicional en lugar de un altavoz o unos auriculares conectados al conector para auriculares integrado, tendrás que configurarlo como predeterminado. Para ello, ejecuta el siguiente comando:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Esto abrirá un archivo de configuración en `nano`, un editor de texto para el terminal. Desplázate hacia abajo con las teclas de flecha del teclado hasta encontrar la siguiente línea:

    ```output
    defaults.pcm.card 0
    ```

    Cambia el valor de `0` al número de la tarjeta que quieras usar de la lista obtenida al ejecutar `aplay -l`. Por ejemplo, en el resultado anterior hay una segunda tarjeta de sonido llamada `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, que usa la tarjeta 1. Para usarla, actualizaría la línea de esta forma:

    ```output
    defaults.pcm.card 1
    ```

    Establece este valor en el número de tarjeta adecuado. Puedes desplazarte hasta el número con las teclas de flecha del teclado y, a continuación, eliminarlo y escribir el nuevo número como de costumbre al editar archivos de texto.

1. Guarda los cambios y cierra el archivo pulsando `Ctrl+x`. Pulsa `y` para guardar el archivo y, luego, `return` para seleccionar el nombre del archivo.

### Tarea: probar el micrófono y el altavoz

1. Ejecuta el siguiente comando para grabar 5 segundos de audio con el micrófono:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Mientras se ejecuta este comando, haz algún ruido cerca del micrófono, por ejemplo, habla, canta, haz beatbox, toca un instrumento o lo que prefieras.

1. Tras 5 segundos, la grabación se detendrá. Ejecuta el siguiente comando para reproducir el audio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Oirás el audio reproducido por los altavoces. Ajusta el volumen de salida del altavoz según sea necesario.

1. Si necesitas ajustar el volumen del puerto de micrófono integrado o la ganancia del micrófono, puedes usar la utilidad `alsamixer` . Puedes leer más sobre esta utilidad en la [página del manual de alsamixer de Linux](https://linux.die.net/man/1/alsamixer)

1. Si se producen errores al reproducir el audio, comprueba la tarjeta que configuraste como `defaults.pcm.card` en el archivo `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->