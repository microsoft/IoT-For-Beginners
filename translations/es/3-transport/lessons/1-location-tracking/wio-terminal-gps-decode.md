# Decodificar datos GPS - Wio Terminal

En esta parte de la lección, decodificarás los mensajes NMEA leídos del sensor GPS por Wio Terminal y extraerás la latitud y la longitud.

## Decodificar datos GPS

Una vez leídos los datos NMEA sin procesar del puerto serie, se pueden decodificar usando una biblioteca NMEA de código abierto.

### Tarea: decodificar datos GPS

Programa el dispositivo para decodificar los datos GPS.

1. Abre el `gps-sensor` proyecto de la aplicación si aún no está abierto

1. Añade una dependencia de biblioteca para la [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) biblioteca al archivo `platformio.ini` del proyecto. Esta biblioteca contiene código para decodificar datos NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. En `main.cpp`, añade una directiva include para la biblioteca TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Debajo de la declaración de `Serial3`, declara un objeto TinyGPSPlus para procesar las sentencias NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Cambia el contenido de la `printGPSData` función por lo siguiente:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Este código lee el siguiente carácter del puerto serie UART en el `gps` decodificador NMEA. Después de cada carácter, comprobará si el decodificador ha leído una sentencia válida y, a continuación, comprobará si ha leído una ubicación válida. Si la ubicación es válida, la enviará al monitor serie junto con el número de satélites que contribuyeron a esta posición.

1. Compila el código y cárgalo en Wio Terminal.

1. Una vez cargado, puedes supervisar los datos de ubicación GPS usando el monitor serie.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Puedes encontrar este código en la carpeta [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 El programa del sensor GPS con decodificación de datos funcionó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->