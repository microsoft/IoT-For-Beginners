# Predecir el crecimiento de las plantas con IoT

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-5.42b234299279d263.webp)

> Resumen visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en tamaño más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introducción

Las plantas necesitan ciertas cosas para crecer: agua, dióxido de carbono, nutrientes, luz y calor. En esta lección aprenderás a calcular las tasas de crecimiento y maduración de las plantas midiendo la temperatura del aire.

En esta lección veremos:

* [Agricultura digital](#digital-agriculture)
* [¿Por qué es importante la temperatura en la agricultura?](#why-is-temperature-important-when-farming)
* [Medir la temperatura ambiente](#measure-ambient-temperature)
* [Días-grado de crecimiento (DGC)](#growing-degree-days)
* [Calcular los DGC usando datos de sensores de temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricultura digital

La agricultura digital está transformando la forma en que cultivamos, mediante herramientas para recopilar, almacenar y analizar datos agrícolas. Actualmente estamos en un período que el Foro Económico Mundial describe como la «Cuarta Revolución Industrial», y el auge de la agricultura digital se ha denominado la «Cuarta Revolución Agrícola» o «Agricultura 4.0».

> 🎓 El término agricultura digital también incluye toda la «cadena de valor agrícola», es decir, todo el recorrido del campo a la mesa. Incluye el seguimiento de la calidad de los productos durante su transporte y procesamiento, los sistemas de almacén y comercio electrónico, e incluso las aplicaciones para alquilar tractores!

Estos cambios permiten a los agricultores aumentar el rendimiento, usar menos fertilizantes y pesticidas, y aprovechar el agua de manera más eficiente. Aunque se utilizan principalmente en países más ricos, los sensores y otros dispositivos son cada vez más baratos, por lo que están más al alcance de los países en desarrollo.

Algunas técnicas que permite la agricultura digital son:

* Medición de la temperatura: medir la temperatura permite a los agricultores predecir el crecimiento y la maduración de las plantas.
* Riego automatizado: medir la humedad del suelo y activar los sistemas de riego cuando está demasiado seco, en lugar de regar según un horario. El riego programado puede hacer que los cultivos reciban poca agua durante un período caluroso y seco, o demasiada agua cuando llueve. Al regar solo cuando el suelo lo necesita, los agricultores pueden optimizar el uso del agua.
* Control de plagas: los agricultores pueden usar cámaras instaladas en robots automatizados o drones para detectar plagas y luego aplicar pesticidas solo donde sea necesario, reduciendo la cantidad utilizada y la escorrentía de pesticidas hacia los suministros de agua locales.

✅ Investiga un poco. ¿Qué otras técnicas se utilizan para mejorar el rendimiento agrícola?

> 🎓 El término «agricultura de precisión» se utiliza para definir la observación, medición y respuesta a los cultivos por parcela, o incluso en partes de una parcela. Esto incluye medir los niveles de agua, nutrientes y plagas, y responder con precisión, por ejemplo, regando solo una pequeña parte de una parcela.

## ¿Por qué es importante la temperatura en la agricultura?

Al aprender sobre las plantas, a la mayoría de los estudiantes se les enseña que necesitan agua, luz, dióxido de carbono (CO<sub>2</sub>) y nutrientes. Las plantas también necesitan calor para crecer: por eso florecen en primavera, cuando sube la temperatura; por eso las campanillas de invierno o los narcisos pueden brotar temprano tras un breve período cálido; y por eso los viveros y los invernaderos son tan eficaces para hacer crecer las plantas.

> 🎓 Los viveros y los invernaderos cumplen una función similar, pero tienen una diferencia importante. Los viveros se calientan artificialmente y permiten a los agricultores controlar la temperatura con más precisión; los invernaderos dependen del sol para calentarse y, por lo general, el único control consiste en abrir ventanas u otras aberturas para dejar salir el calor.

Las plantas tienen una temperatura base o mínima, una temperatura óptima y una temperatura máxima, todas basadas en las temperaturas medias diarias.

* Temperatura base: es la temperatura media diaria mínima necesaria para que una planta crezca.
* Temperatura óptima: es la mejor temperatura media diaria para obtener el mayor crecimiento.
* Temperatura máxima: es la temperatura máxima que una planta puede soportar. Por encima de esta, la planta detiene su crecimiento en un intento de conservar agua y seguir viva.

> 💁 Son temperaturas medias, calculadas a partir de las temperaturas diurnas y nocturnas. Las plantas también necesitan distintas temperaturas de día y de noche para realizar la fotosíntesis con más eficiencia y ahorrar energía por la noche.

Cada especie de planta tiene valores distintos de temperatura base, óptima y máxima. Por eso algunas plantas prosperan en países cálidos y otras en países más fríos.

✅ Investiga un poco. Averigua si puedes encontrar la temperatura base de las plantas que tengas en tu jardín, escuela o parque local.

![Gráfica que muestra cómo aumenta la tasa de crecimiento a medida que sube la temperatura y luego disminuye cuando la temperatura se vuelve demasiado alta](../../../../../translated_images/es/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

La gráfica anterior muestra un ejemplo de la relación entre la tasa de crecimiento y la temperatura. Por debajo de la temperatura base no hay crecimiento. La tasa de crecimiento aumenta hasta alcanzar la temperatura óptima y luego disminuye. Al llegar a la temperatura máxima, el crecimiento se detiene.

La forma de esta gráfica varía según la especie de planta. En algunas, la caída por encima de la temperatura óptima es más pronunciada; en otras, el aumento desde la temperatura base hasta la óptima es más lento.

> 💁 Para que los cultivos crezcan lo mejor posible, los agricultores deben conocer los tres valores de temperatura y entender la forma de las gráficas correspondientes a las plantas que cultivan.

Si un agricultor puede controlar la temperatura, por ejemplo, en un vivero comercial, puede optimizarla para sus plantas. Por ejemplo, un vivero comercial que cultive tomates mantendrá la temperatura en torno a los 25 °C durante el día y a los 20 °C por la noche para lograr el crecimiento más rápido.

> 🍅 Al combinar estas temperaturas con iluminación artificial, fertilizantes y niveles controlados de CO<sub>2</sub> ₂, los productores comerciales pueden cultivar y cosechar durante todo el año.

## Medir la temperatura ambiente

Los sensores de temperatura se pueden usar con dispositivos IoT para medir la temperatura ambiente.

### Tarea: medir la temperatura

Sigue la guía correspondiente para medir la temperatura con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Computadora de placa única - Raspberry Pi](pi-temp.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-temp.md)

## Días-grado de crecimiento

Los días-grado de crecimiento (también conocidos como unidades de crecimiento) son una forma de medir el crecimiento de las plantas en función de la temperatura. Si suponemos que una planta tiene suficiente agua, nutrientes y CO<sub>2</sub>₂, la temperatura determina la tasa de crecimiento.

Los días-grado de crecimiento, o DGC, se calculan para cada día como la temperatura media en grados Celsius que supera la temperatura base de la planta. Cada planta necesita una cantidad determinada de DGC para crecer, florecer o producir y madurar un cultivo. Cuantos más DGC acumule cada día, más rápido crecerá la planta.

> 🇺🇸 En Estados Unidos, los días-grado de crecimiento también se pueden calcular en grados Fahrenheit. 5 DGC<sup>C</sup> (días-grado de crecimiento en grados Celsius) equivalen a 9 DGC<sup>F</sup> (días-grado de crecimiento en grados Fahrenheit).

La fórmula completa de los DGC es algo complicada, pero a menudo se utiliza una ecuación simplificada como buena aproximación:

![DGC = T máx. + T mín. dividido entre 2, menos T base](../../../../../translated_images/es/gdd-calculation.79b3660f9c5757aa.webp)

* **DGC** : es la cantidad de días-grado de crecimiento
* **T<sub>máx.</sub>** : es la temperatura máxima diaria en grados Celsius
* **T<sub>mín.</sub>** : es la temperatura mínima diaria en grados Celsius
* **T<sub>base</sub>** : es la temperatura base de la planta en grados Celsius

> 💁 Hay variantes que tienen en cuenta valores de T<sub>máx.</sub> por encima de 30 °C o valores de T<sub>mín.</sub> por debajo de T<sub>base</sub>, pero por ahora no las tendremos en cuenta.

### Ejemplo: maíz/Maíz 🌽

Según la variedad, el maíz (o maíz) necesita entre 800 y 2700 DGC para madurar, con una temperatura base de 10 °C.

El primer día en que se superó la temperatura base, se midieron las siguientes temperaturas:

| Medición | Temperatura °C |
| :---------- | :-----: |
| Máxima     | 16      |
| Mínima     | 12      |

Al introducir estos valores en nuestro cálculo:

* T<sub>máx.</sub> = 16
* T<sub>mín.</sub> = 12
* T<sub>base</sub> = 10

El cálculo da como resultado:

![DGC = 16 + 12 dividido entre 2, menos 10, lo que da un resultado de 4](../../../../../translated_images/es/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Ese día, el maíz acumuló 4 DGC. Si suponemos que se trata de una variedad de maíz que necesita 800 DGC para madurar, le faltarán otros 796 DGC para alcanzar la madurez.

✅ Investiga un poco. Averigua si puedes encontrar la cantidad de DGC que necesitan las plantas de tu jardín, escuela o parque local para madurar o producir cultivos.

## Calcular los DGC usando datos de sensores de temperatura

Las plantas no crecen siguiendo fechas fijas; por ejemplo, no se puede plantar una semilla y saber que dará frutos exactamente 100 días después. En cambio, como agricultor, puedes hacerte una idea aproximada de cuánto tarda en crecer una planta y luego comprobar cada día cuándo están listos los cultivos.

Esto tiene un gran impacto en la mano de obra de una explotación agrícola grande y existe el riesgo de que el agricultor pase por alto cultivos que estén listos antes de lo previsto. Al medir las temperaturas, puede calcular los DGC que ha acumulado una planta y comprobarla solo cuando se acerque la fecha prevista de maduración.

Al recopilar datos de temperatura mediante un dispositivo IoT, los agricultores pueden recibir automáticamente una notificación cuando las plantas estén cerca de madurar. Una arquitectura habitual consiste en que los dispositivos IoT midan la temperatura y luego publiquen estos datos de telemetría por Internet mediante algo como MQTT. Después, el código del servidor escucha estos datos y los guarda en algún lugar, como una base de datos. Así, los datos se pueden analizar más adelante, por ejemplo, mediante una tarea nocturna que calcule los DGC del día, sume los DGC acumulados hasta entonces para cada cultivo y envíe una alerta si una planta está cerca de madurar.

![Los datos de telemetría se envían a un servidor y luego se guardan en una base de datos](../../../../../translated_images/es/save-telemetry-database.ddc9c6bea0c5ba39.webp)

El código del servidor también puede ampliar los datos agregando información adicional. Por ejemplo, el dispositivo IoT puede publicar un identificador para indicar de qué dispositivo se trata, y el código del servidor puede usarlo para consultar la ubicación del dispositivo y los cultivos que supervisa. También puede agregar datos básicos, como la hora actual, ya que algunos dispositivos IoT no tienen el hardware necesario para llevar un registro preciso del tiempo o necesitan código adicional para consultar la hora actual por Internet.

✅ ¿Por qué crees que la temperatura puede variar entre distintas parcelas?

### Tarea: publicar información sobre la temperatura

Sigue la guía correspondiente para publicar datos de temperatura mediante MQTT con tu dispositivo IoT, de modo que se puedan analizar más adelante:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-temp-publish.md)

### Tarea: capturar y almacenar la información sobre la temperatura

Una vez que el dispositivo IoT publique telemetría, se puede escribir el código del servidor para suscribirse a estos datos y almacenarlos. En lugar de guardarlos en una base de datos, el código del servidor los guardará en un archivo de valores separados por comas (CSV) . Los archivos CSV almacenan datos en filas de valores de texto, con cada valor separado por una coma y cada registro en una línea nueva. Son una forma práctica, legible para las personas y ampliamente compatible de guardar datos en un archivo.

El archivo CSV tendrá dos columnas: *fecha* y *temperatura*. La columna de *fecha* se establece con la fecha y hora en que el servidor recibió el mensaje; la columna de *temperatura* se obtiene del mensaje de telemetría.

1. Repite los pasos de la lección 4 para crear el código del servidor que se suscribirá a la telemetría. No necesitas agregar código para publicar comandos.

    Los pasos son los siguientes:

    * Configura y activa un entorno virtual de Python

    * Instala el paquete pip paho-mqtt

    * Escribe el código para escuchar los mensajes MQTT publicados en el tema de telemetría

      > ⚠️ Si lo necesitas, puedes consultar [las instrucciones de la lección 4 para crear una aplicación Python que reciba telemetría](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Asigna un nombre a la carpeta de este proyecto `temperature-sensor-server`.

1. Asegúrate de que `client_name` refleje este proyecto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Agrega las siguientes importaciones al principio del archivo, debajo de las importaciones existentes:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Esto importa una biblioteca para leer archivos, una biblioteca para interactuar con archivos CSV y una biblioteca para trabajar con fechas y horas.

1. Agrega el siguiente código antes de la `handle_telemetry` función:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Este código declara algunas constantes para el nombre del archivo en el que se escribirá y los nombres de los encabezados de las columnas del archivo CSV. Tradicionalmente, la primera fila de un archivo CSV contiene los encabezados de las columnas separados por comas.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Añade el siguiente código al final de la `handle_telemetry` función:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Este código abre el archivo CSV y luego añade una nueva fila al final. La fila contiene la fecha y hora actuales en un formato legible, seguidas de la temperatura recibida del dispositivo IoT. Los datos se almacenan en [formato ISO 8601](https://wikipedia.org/wiki/ISO_8601) con la zona horaria, pero sin microsegundos.

1. Ejecuta este código del mismo modo que antes, asegurándote de que tu dispositivo IoT esté enviando datos. Se creará un archivo CSV llamado `temperature.csv` en la misma carpeta. Si lo consultas, verás fechas/y horas, y mediciones de temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Ejecuta este código durante un tiempo para capturar datos. Lo ideal es ejecutarlo durante un día entero para recopilar suficientes datos para calcular los GDD.

    > 💁 Si usas el dispositivo IoT virtual, selecciona la casilla aleatorio y establece un intervalo para evitar obtener siempre la misma temperatura cada vez que se devuelve el valor de temperatura.
    ![Selecciona la casilla aleatorio y establece un intervalo](../../../../../translated_images/es/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Si quieres ejecutar esto durante un día entero, debes asegurarte de que el equipo en el que se ejecuta el código del servidor no entre en suspensión; para ello, cambia la configuración de energía o ejecuta algo como [este script de Python para mantener el sistema activo](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Puedes encontrar este código en la carpeta [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tarea: calcular los GDD usando los datos almacenados

Una vez que el servidor haya capturado los datos de temperatura, se pueden calcular los GDD de una planta.

Los pasos para hacerlo manualmente son:

1. Busca la temperatura base de la planta. Por ejemplo, para las fresas, la temperatura base es de 10 °C.

1. En el archivo `temperature.csv`, busca las temperaturas máximas y mínimas del día

1. Usa el cálculo de GDD explicado anteriormente para calcular los GDD

Por ejemplo, si la temperatura máxima del día es de 25 °C y la mínima es de 12 °C:

![GDD = 25 más 12 dividido entre 2; luego se resta 10 al resultado, lo que da 8,5](../../../../../translated_images/es/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Por lo tanto, las fresas han acumulado **8.5** GDD. Las fresas necesitan unos 250 GDD para dar fruto, así que todavía falta bastante.

---

## 🚀 Desafío

Las plantas necesitan algo más que calor para crecer. ¿Qué otras cosas necesitan?

Averigua si hay sensores que puedan medir estos factores. ¿Y actuadores que puedan controlar sus niveles? ¿Cómo combinarías uno o más dispositivos IoT para optimizar el crecimiento de las plantas?

## Cuestionario posterior a la clase

[Cuestionario posterior a la clase](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Repaso y estudio autónomo

* Lee más sobre agricultura digital en la [página de Agricultura digital de Wikipedia](https://wikipedia.org/wiki/Digital_agriculture). Lee también más sobre agricultura de precisión en la [página de Agricultura de precisión de Wikipedia](https://wikipedia.org/wiki/Precision_agriculture).
* El cálculo completo de los grados-día de crecimiento es más complejo que el simplificado que se presenta aquí. Lee más sobre la ecuación más compleja y cómo tratar las temperaturas por debajo de la línea de base en la [página de Grados-día de crecimiento de Wikipedia](https://wikipedia.org/wiki/Growing_degree-day).
* Es posible que los alimentos escaseen en el futuro aunque sigamos usando los mismos métodos agrícolas. Aprende más sobre técnicas agrícolas de alta tecnología en este [video de YouTube sobre las granjas de alta tecnología del futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Tarea

[Visualizar los datos de GDD con un Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->