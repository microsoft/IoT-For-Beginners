# Decodificar datos GPS - Hardware IoT virtual y Raspberry Pi

En esta parte de la lección, decodificarás los mensajes NMEA leídos del sensor GPS por la Raspberry Pi o el dispositivo IoT virtual, y extraerás la latitud y la longitud.

## Decodificar datos GPS

Una vez que se hayan leído los datos NMEA sin procesar del puerto serie, se pueden decodificar mediante una biblioteca NMEA de código abierto.

### Tarea: decodificar datos GPS

Programa el dispositivo para decodificar los datos GPS.

1. Abre el `gps-sensor` proyecto de la aplicación si aún no está abierto

1. Instala el `pynmea2` paquete Pip. Este paquete contiene código para decodificar mensajes NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Añade el siguiente código a las importaciones del `app.py` archivo para importar el `pynmea2` módulo:

    ```python
    import pynmea2
    ```

1. Reemplaza el contenido de la `print_gps_data` función con lo siguiente:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Este código usará la `pynmea2` biblioteca para analizar la línea leída del puerto serie UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Ejecuta el código. Si estás usando un dispositivo IoT virtual, asegúrate de que la aplicación CounterFit esté en ejecución y de que se estén enviando los datos GPS.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puedes encontrar este código en la carpeta [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) , o en la carpeta [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 ¡El programa del sensor GPS con decodificación de datos funcionó correctamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->