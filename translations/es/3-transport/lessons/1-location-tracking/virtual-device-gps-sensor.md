# Leer datos GPS - Hardware IoT virtual

En esta parte de la lección, añadirás un sensor GPS a tu dispositivo IoT virtual y leerás sus valores.

## Hardware virtual

El dispositivo IoT virtual utilizará un sensor GPS simulado al que se accede mediante UART a través de un puerto serie.

Un sensor GPS físico tendrá una antena para captar las ondas de radio de los satélites GPS y convertir las señales GPS en datos GPS. La versión virtual lo simula permitiéndote establecer una latitud y una longitud, enviar frases NMEA sin procesar o cargar un archivo GPX con varias ubicaciones que se pueden devolver secuencialmente.

> 🎓 Las frases NMEA se explicarán más adelante en esta lección

### Añadir el sensor a CounterFit

Para usar un sensor GPS virtual, debes añadir uno a la aplicación CounterFit

#### Tarea: añadir el sensor a CounterFit

Añade el sensor GPS a la aplicación CounterFit.

1. Crea una nueva aplicación de Python en tu computadora, en una carpeta llamada `gps-sensor` con un único archivo llamado `app.py` y un entorno virtual de Python, y añade los paquetes Pip de CounterFit.

    > ⚠️ Puedes consultar [las instrucciones para crear y configurar un proyecto Python de CounterFit en la lección 1, si lo necesitas](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instala un paquete Pip adicional para instalar un shim de CounterFit que pueda comunicarse con sensores basados en UART a través de una conexión serie. Asegúrate de instalarlo desde un terminal con el entorno virtual activado.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Asegúrate de que la aplicación web CounterFit esté en ejecución

1. Crea un sensor GPS:

    1. En el cuadro *Crear sensor* del panel *Sensores* despliega el cuadro *Tipo de sensor* y selecciona *UART GPS*.

    1. Deja el *Puerto* establecido en */dev/ttyAMA0*

    1. Selecciona el botón **Añadir** para crear el sensor GPS en el puerto `/dev/ttyAMA0`

    ![Configuración del sensor GPS](../../../../../translated_images/es/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Se creará el sensor GPS y aparecerá en la lista de sensores.

    ![El sensor GPS creado](../../../../../translated_images/es/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programar el sensor GPS

Ahora se puede programar el dispositivo IoT virtual para que utilice el sensor GPS virtual.

### Tarea: programar el sensor GPS

Programa la aplicación del sensor GPS.

1. Asegúrate de que la aplicación `gps-sensor` esté abierta en VS Code

1. Abre el archivo `app.py` archivo

1. Añade el siguiente código al principio de `app.py` para conectar la aplicación con CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Añade el siguiente código debajo para importar algunas bibliotecas necesarias, incluida la biblioteca para el puerto serie de CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Este código importa el módulo `serial` del paquete Pip `counterfit_shims_serial` . Luego se conecta al puerto `/dev/ttyAMA0` serie: esta es la dirección del puerto serie que el sensor GPS virtual utiliza para su puerto UART.

1. Añade el siguiente código debajo para leer desde el puerto serie e imprimir los valores en la consola:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Se define una función llamada `print_gps_data` que imprime en la consola la línea que se le pasa.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Ejecuta este código asegurándote de utilizar un terminal distinto de aquel en el que se está ejecutando la aplicación CounterFit, para que la aplicación CounterFit siga en ejecución.

1. En la aplicación CounterFit, cambia el valor del sensor GPS. Puedes hacerlo de una de estas maneras:

    * Establece **Origen** en `Lat/Lon`, y establece explícitamente la latitud, la longitud y el número de satélites utilizados para obtener la posición GPS. Este valor se enviará una sola vez, así que marca la casilla **Repetir** para que los datos se repitan cada segundo.

      ![El sensor GPS con latitud y longitud seleccionadas](../../../../../translated_images/es/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Establece **Origen** en `NMEA` y añade algunas frases NMEA en el cuadro de texto. Se enviarán todos estos valores, con un segundo de espera antes de cada nueva frase GGA de (fijación de posición) que se pueda leer.

      ![El sensor GPS con frases NMEA configuradas](../../../../../translated_images/es/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Puedes usar una herramienta como [nmeagen.org](https://www.nmeagen.org) para generar estas frases dibujando sobre un mapa. Estos valores se enviarán una sola vez, así que marca la casilla **Repetir** para que los datos se repitan un segundo después de haberse enviado por completo.

    * Establece **Origen** en Archivo GPX y carga un archivo GPX con ubicaciones de una ruta. Puedes descargar archivos GPX de varios sitios populares de mapas y senderismo, como [AllTrails](https://www.alltrails.com/). Estos archivos contienen varias ubicaciones GPS como una ruta, y el sensor GPS devolverá cada nueva ubicación a intervalos de 1 segundo.

      ![El sensor GPS con un archivo GPX configurado](../../../../../translated_images/es/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Estos valores se enviarán una sola vez, así que marca la casilla **Repetir** para que los datos se repitan un segundo después de haberse enviado por completo.

    Una vez que hayas configurado los ajustes del GPS, selecciona el botón **Establecer** para guardar estos valores en el sensor.

1. Verás la salida sin procesar del sensor GPS, algo parecido a lo siguiente:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Puedes encontrar este código en la carpeta [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 El programa del sensor GPS se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->