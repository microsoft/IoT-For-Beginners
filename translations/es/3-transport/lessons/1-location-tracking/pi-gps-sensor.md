# Leer datos del GPS - Raspberry Pi

En esta parte de la lección, añadirás un sensor GPS a tu Raspberry Pi y leerás los valores que proporciona.

## Hardware

La Raspberry Pi necesita un sensor GPS.

El sensor que usarás es un [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Este sensor puede conectarse a varios sistemas GPS para obtener una posición rápidamente y con precisión. El sensor consta de 2 partes: la electrónica principal del sensor y una antena externa conectada mediante un cable fino para captar las ondas de radio de los satélites.

Este es un sensor UART, por lo que envía datos GPS a través de UART.

## Conectar el sensor GPS

El sensor GPS Grove se puede conectar a la Raspberry Pi.

### Tarea: conectar el sensor GPS

Conecta el sensor GPS.

![Un sensor GPS Grove](../../../../../translated_images/es/grove-gps-sensor.247943bf69b03f0d.webp)

1. Inserta un extremo de un cable Grove en el conector del sensor GPS. Solo encaja en una posición.

1. Con la Raspberry Pi apagada, conecta el otro extremo del cable Grove al conector UART marcado como **UART** en el Grove Base Hat conectado a la Pi. Este conector está en la fila del medio, en el lado más cercano a la ranura de la tarjeta SD, en el extremo opuesto a los puertos USB y al conector Ethernet.

    ![El sensor GPS Grove conectado al conector UART](../../../../../translated_images/es/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Coloca el sensor GPS de modo que la antena conectada tenga visibilidad del cielo; lo ideal es ponerlo junto a una ventana abierta o en el exterior. Es más fácil obtener una señal nítida si no hay nada que obstruya la antena.

## Programar el sensor GPS

Ahora se puede programar la Raspberry Pi para usar el sensor GPS conectado.

### Tarea: programar el sensor GPS

Programa el dispositivo.

1. Enciende la Pi y espera a que arranque.

1. El sensor GPS tiene 2 LED: uno azul que parpadea cuando se transmiten datos y uno verde que parpadea cada segundo cuando recibe datos de los satélites. Asegúrate de que el LED azul parpadee al encender la Pi. Al cabo de unos minutos, el LED verde parpadeará; si no lo hace, quizá tengas que cambiar la posición de la antena.

1. Abre VS Code, directamente en la Pi o mediante la extensión Remote SSH.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para configurar y abrir VS Code en la lección 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. En las versiones más recientes de la Raspberry Pi compatibles con Bluetooth, hay un conflicto entre el puerto serie utilizado por Bluetooth y el que utiliza el puerto UART Grove. Para solucionarlo, sigue estos pasos:

    1. Desde la terminal de VS Code, edita el archivo `/boot/config.txt` con `nano`, un editor de texto integrado en la terminal. Usa el siguiente comando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Este archivo no se puede editar con VS Code, ya que debes editarlo con `sudo` permisos elevados. VS Code no se ejecuta con estos permisos.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Puedes pegar el texto con los atajos de teclado habituales de tu dispositivo (`Ctrl+v` en Windows, Linux o Raspberry Pi OS, `Cmd+v` en macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Este archivo contiene varios pares de clave/valor/correspondientes a la clave `console`. Probablemente tengan un aspecto parecido a este:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Puedes desplazarte hasta estas entradas con las teclas de dirección y luego eliminarlas con las teclas habituales `del` o `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        La nueva versión será:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Sigue los pasos anteriores para guardar este archivo y salir de nano.

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Desde la terminal, crea una carpeta nueva en el directorio `pi` personal del usuario llamada `gps-sensor`. Crea un archivo en esta carpeta llamado `app.py`.

1. Abre esta carpeta en VS Code.

1. El módulo GPS envía datos UART a través de un puerto serie. Instala el paquete `pyserial` Pip para comunicarte con el puerto serie desde tu código Python:

    ```sh
    pip3 install pyserial
    ```

1. Añade el siguiente código a tu archivo `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Este código importa el módulo `serial` del paquete `pyserial` Pip. Luego se conecta al puerto `/dev/ttyAMA0` serie; esta es la dirección del puerto serie que Grove Pi Base Hat usa para su puerto UART. A continuación, borra los datos que haya en esta conexión serie.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Ejecuta este código. Verás la salida sin procesar del sensor GPS, algo parecido a lo siguiente:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Si al detener y reiniciar el código aparece alguno de los siguientes errores, añade un bloque `try - except` a tu bucle while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Puedes encontrar este código en la carpeta [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 El programa del sensor GPS se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->