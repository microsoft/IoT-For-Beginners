# Riego automatizado de plantas

![Descripción general de esta lección en forma de sketchnote](../../../../../translated_images/es/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla en un tamaño mayor.

Esta lección se impartió como parte de la serie [Proyecto 2 de IoT para principiantes: agricultura digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Riego automatizado de plantas con IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introducción

En la lección anterior, aprendiste a monitorizar la humedad del suelo. En esta lección aprenderás a crear los componentes principales de un sistema de riego automatizado que responde a la humedad del suelo. También aprenderás sobre los tiempos: cuánto pueden tardar los sensores en responder a los cambios y cuánto pueden tardar los actuadores en modificar las propiedades que miden los sensores.

En esta lección veremos:

* [Controlar dispositivos de alta potencia desde un dispositivo IoT de baja potencia](#control-high-power-devices-from-a-low-power-iot-device)
* [Controlar un relé](#control-a-relay)
* [Controlar la planta a través de MQTT](#control-a-relay)
* [Tiempos de sensores y actuadores](#sensor-and-actuator-timing)
* [Añadir tiempos al servidor de control de la planta](#add-timing-to-your-plant-control-server)

## Controlar dispositivos de alta potencia desde un dispositivo IoT de baja potencia

Los dispositivos IoT usan baja tensión. Aunque es suficiente para sensores y actuadores de baja potencia, como los LED, es demasiado baja para controlar hardware más grande, como una bomba de agua utilizada para el riego. Incluso las bombas pequeñas que podrías usar para las plantas de interior consumen demasiada corriente para un kit de desarrollo IoT y quemarían la placa.

> 🎓 La corriente, medida en amperios (A), es la cantidad de electricidad que circula por un circuito. La tensión proporciona el impulso; la corriente es la cantidad que se impulsa. Puedes leer más sobre la corriente en la página de [corriente eléctrica de Wikipedia](https://wikipedia.org/wiki/Electric_current).

La solución es conectar la bomba a una fuente de alimentación externa y usar un actuador para encenderla, de forma similar a como encenderías una luz. Hace falta muy poca energía (en forma de energía de tu cuerpo) para que tu dedo accione un interruptor, y así se conecta la luz a la electricidad de la red, que funciona a 110 V/240 V.

![Un interruptor enciende la luz](../../../../../translated_images/es/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [La electricidad de la red](https://wikipedia.org/wiki/Mains_electricity) se refiere a la electricidad que se suministra a hogares y empresas a través de la infraestructura nacional en muchas partes del mundo.

✅ Los dispositivos IoT normalmente pueden suministrar 3,3 V o 5 V, con una corriente inferior a 1 amperio (1 A) de corriente. Compáralo con la electricidad de la red, que suele tener 230 V (120 V en Norteamérica y 100 V en Japón), y puede suministrar energía a dispositivos que consumen 30 A.

Hay varios actuadores que pueden hacerlo, incluidos dispositivos mecánicos que se acoplan a interruptores existentes y los accionan como si un dedo los encendiera. El más popular es el relé.

### Relés

Un relé es un interruptor electromecánico que convierte una señal eléctrica en un movimiento mecánico que acciona un interruptor. El componente principal de un relé es un electroimán.

> 🎓 [Los electroimanes](https://wikipedia.org/wiki/Electromagnet) son imanes que se crean al hacer pasar electricidad por una bobina de alambre. Cuando se activa la corriente, la bobina se magnetiza. Cuando se interrumpe la corriente, la bobina pierde su magnetismo.

![Cuando está activado, el electroimán crea un campo magnético que acciona el interruptor del circuito de salida](../../../../../translated_images/es/relay-on.4db16a0fd6b66926.webp)

En un relé, un circuito de control alimenta el electroimán. Cuando el electroimán está activado, tira de una palanca que mueve un interruptor, cierra un par de contactos y completa un circuito de salida.

![Cuando está desactivado, el electroimán no crea un campo magnético y apaga el interruptor del circuito de salida](../../../../../translated_images/es/relay-off.c34a178a2960fecd.webp)

Cuando el circuito de control está apagado, el electroimán se desactiva, libera la palanca y abre los contactos, apagando el circuito de salida. Los relés son actuadores digitales: una señal alta los activa y una señal baja los desactiva.

El circuito de salida puede utilizarse para alimentar hardware adicional, como un sistema de riego. El dispositivo IoT puede activar el relé, completar el circuito de salida que alimenta el sistema de riego y regar las plantas. Después, el dispositivo IoT puede desactivar el relé, cortar la alimentación del sistema de riego y detener el flujo de agua.

![Un relé que se activa y enciende una bomba que envía agua a una planta](../../../../../images/strawberry-pump.gif)

En el video de arriba, se activa un relé. Se enciende un LED del relé para indicar que está activado (algunas placas de relé tienen LED que indican si el relé está activado o desactivado), y se envía energía a la bomba, que se enciende y bombea agua hacia una planta.

> 💁 Los relés también pueden utilizarse para alternar entre dos circuitos de salida, en lugar de encender y apagar uno solo. Al moverse, la palanca cambia el interruptor de un circuito de salida a otro, que suelen compartir una conexión de alimentación o una conexión a tierra común.

✅ Investiga: Hay varios tipos de relés, que se diferencian, por ejemplo, en si el circuito de control los activa o desactiva al recibir alimentación, o en si tienen varios circuitos de salida. Averigua cuáles son estos tipos.

Cuando la palanca se mueve, normalmente se oye cómo hace contacto con el electroimán con un clic bien definido.

> 💁 Un relé se puede conectar de modo que establecer la conexión interrumpa la alimentación del propio relé y lo desactive; entonces vuelve a suministrarle energía, se activa de nuevo y así sucesivamente. Esto hace que el relé haga clic muy rápidamente y produzca un zumbido. Así funcionaban algunos de los primeros zumbadores de los timbres eléctricos.

### Alimentación del relé

El electroimán no necesita mucha energía para activarse y tirar de la palanca; se puede controlar usando la salida de 3,3 V o 5 V de un kit de desarrollo IoT. El circuito de salida puede transportar mucha más potencia, según el relé, incluso la tensión de la red o niveles de potencia aún mayores para uso industrial. De esta manera, un kit de desarrollo IoT puede controlar un sistema de riego, desde una bomba pequeña para una sola planta hasta un enorme sistema industrial para una granja comercial entera.

![Un relé Grove con las etiquetas del circuito de control, el circuito de salida y el relé](../../../../../translated_images/es/grove-relay-labelled.293e068f5c3c2a19.webp)

La imagen de arriba muestra un relé Grove. El circuito de control se conecta a un dispositivo IoT y activa o desactiva el relé usando 3,3 V o 5 V. El circuito de salida tiene dos terminales; cualquiera de ellos puede ser de alimentación o de tierra. El circuito de salida puede soportar hasta 250 V a 10 A, suficiente para varios dispositivos alimentados por la red eléctrica. Puedes conseguir relés que soportan niveles de potencia aún mayores.

![Una bomba conectada a través de un relé](../../../../../translated_images/es/pump-wired-to-relay.66c5cfc0d8918990.webp)

En la imagen de arriba, se suministra energía a una bomba a través de un relé. Un cable rojo conecta el terminal de +5 V de una fuente de alimentación USB a uno de los terminales del circuito de salida del relé, y otro cable rojo conecta el otro terminal del circuito de salida a la bomba. Un cable negro conecta la bomba a la tierra de la fuente de alimentación USB. Cuando el relé se activa, completa el circuito y envía 5 V a la bomba, que se enciende.

## Controlar un relé

Puedes controlar un relé desde tu kit de desarrollo IoT.

### Tarea: controlar un relé

Sigue la guía correspondiente para controlar un relé con tu dispositivo IoT:

* [Arduino: Wio Terminal](wio-terminal-relay.md)
* [Computadora de placa única: Raspberry Pi](pi-relay.md)
* [Computadora de placa única: dispositivo virtual](virtual-device-relay.md)

## Controlar la planta a través de MQTT

Hasta ahora, el relé se controla directamente desde el dispositivo IoT y se basa en una sola lectura de humedad del suelo. En un sistema de riego comercial, la lógica de control se centraliza, lo que permite tomar decisiones sobre el riego usando datos de varios sensores y cambiar cualquier configuración desde un único lugar. Para simular esto, puedes controlar el relé a través de MQTT.

### Tarea: controlar el relé a través de MQTT

1. Añade las bibliotecas MQTT correspondientes, los/paquetes pip y el código a tu `soil-moisture-sensor` proyecto para conectarte a MQTT. Asigna al ID de cliente el valor `soilmoisturesensor_client` con tu ID como prefijo.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para conectarte a MQTT en el proyecto 1, lección 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Añade el código correspondiente al dispositivo para enviar telemetría con la configuración de humedad del suelo. Para el mensaje de telemetría, asigna a la propiedad el nombre `soil_moisture`.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para enviar telemetría a MQTT en el proyecto 1, lección 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Crea código para el servidor local que se suscriba a la telemetría y envíe un comando para controlar el relé, dentro de una carpeta llamada `soil-moisture-sensor-server`. Asigna este nombre a la propiedad del mensaje de comando `relay_on`y establece el ID de cliente como `soilmoisturesensor_server` con tu ID como prefijo. Mantén la misma estructura que el código del servidor que escribiste para el proyecto 1, lección 4, ya que más adelante en esta lección ampliarás ese código.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para enviar telemetría a MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) y [enviar comandos a través de MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) en el proyecto 1, lección 4.

1. Añade el código correspondiente al dispositivo para controlar el relé mediante los comandos recibidos, usando la propiedad `relay_on` del mensaje. Envía true si `relay_on` es `soil_moisture` mayor que 450; de lo contrario, envía false, igual que en la lógica que añadiste anteriormente para el dispositivo IoT.

    > ⚠️ Si lo necesitas, puedes consultar [las instrucciones para responder a comandos de MQTT en el proyecto 1, lección 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Puedes encontrar este código en la carpeta [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Asegúrate de que el código se esté ejecutando en tu dispositivo y en el servidor local, y pruébalo cambiando los niveles de humedad del suelo: puedes cambiar los valores enviados por el sensor virtual o modificar la humedad del suelo añadiendo agua o sacando el sensor de la tierra.

## Tiempos de sensores y actuadores

En la lección 3 creaste una luz nocturna: un LED que se enciende en cuanto un sensor de luz detecta un nivel bajo de luz. El sensor de luz detectaba de inmediato cualquier cambio en los niveles de luz y el dispositivo podía responder rápidamente; lo único que lo limitaba era la duración del retardo en la `loop` función o el `while True:` bucle. Como desarrollador de IoT, no siempre puedes contar con un ciclo de respuesta tan rápido.

### Tiempos de la humedad del suelo

Si hiciste la lección anterior sobre la humedad del suelo con un sensor físico, habrás notado que la lectura de humedad tardó unos segundos en bajar después de regar la planta. No es porque el sensor sea lento, sino porque el agua tarda en filtrarse por el suelo.

> 💁 Si regaste demasiado cerca del sensor, quizá viste que la lectura bajaba rápidamente y luego volvía a subir. Esto se debe a que el agua cerca del sensor se dispersa por el resto del suelo y reduce la humedad junto al sensor.

![Una medición de humedad del suelo de 658 no cambia durante el riego; solo baja a 320 después de que el agua se haya filtrado por el suelo](../../../../../translated_images/es/soil-moisture-travel.a0e31af222cf1438.webp)

En el diagrama de arriba, la lectura de humedad del suelo es 658. Se riega la planta, pero la lectura no cambia de inmediato porque el agua aún no ha llegado al sensor. Incluso es posible que el riego termine antes de que el agua llegue al sensor y el valor baje para reflejar el nuevo nivel de humedad.

Si escribieras código para controlar un sistema de riego mediante un relé en función de los niveles de humedad del suelo, tendrías que tener en cuenta este retraso e incorporar una lógica de tiempos más inteligente en tu dispositivo IoT.

✅ Tómate un momento para pensar cómo podrías hacerlo.

### Controlar los tiempos de los sensores y actuadores

Imagina que te han encargado crear un sistema de riego para una granja. Según el tipo de suelo, se ha determinado que el nivel ideal de humedad del suelo para los cultivos corresponde a una lectura de tensión analógica de 400-450.

Podrías programar el dispositivo igual que la luz nocturna: siempre que el sensor lea un valor superior a 450, activar un relé para encender una bomba. El problema es que el agua tarda en llegar desde la bomba, atravesar el suelo y alcanzar el sensor. El sensor detendrá el flujo cuando detecte un nivel de 450, pero el nivel de humedad seguirá bajando a medida que el agua bombeada continúe filtrándose por el suelo. El resultado es un desperdicio de agua y el riesgo de dañar las raíces.

✅ Recuerda: demasiada agua puede ser tan perjudicial para las plantas como muy poca, y además se desperdicia un recurso precioso.

La mejor solución es entender que hay un retraso entre el momento en que se activa el actuador y el momento en que cambia la propiedad que mide el sensor. Esto significa que el sensor no solo debe esperar un tiempo antes de volver a medir el valor, sino que también hay que apagar el actuador durante un tiempo antes de tomar la siguiente medición del sensor.

¿Cuánto tiempo debe estar encendido el relé cada vez? Es mejor pecar de precavido y encender el relé solo durante un breve periodo; después, esperar a que el agua se filtre y volver a comprobar los niveles de humedad. Al fin y al cabo, siempre puedes volver a encenderlo para añadir más agua, pero no puedes quitar agua de la tierra.

> 💁 Este tipo de control temporal es muy específico del dispositivo IoT que estás creando, de la propiedad que estás midiendo y de los sensores y actuadores que utilizas.

![Una planta de fresa conectada al agua mediante una bomba, con la bomba conectada a un relé. Tanto el relé como un sensor de humedad del suelo situado en la planta están conectados a una Raspberry Pi](../../../../../translated_images/es/strawberry-with-pump.b410fc72ac6aabad.webp)

Por ejemplo, tengo una planta de fresa con un sensor de humedad del suelo y una bomba controlada por un relé. He observado que, cuando añado agua, la lectura de humedad del suelo tarda unos 20 segundos en estabilizarse. Esto significa que tengo que apagar el relé y esperar 20 segundos antes de comprobar los niveles de humedad. Prefiero que haya muy poca agua a que haya demasiada: siempre puedo volver a encender la bomba, pero no puedo quitarle agua a la planta.

![Paso 1: tomar una medición. Paso 2: añadir agua. Paso 3: esperar a que el agua se filtre por la tierra. Paso 4: volver a tomar una medición](../../../../../translated_images/es/soil-moisture-delay.865f3fae206db01d.webp)

Esto significa que el mejor proceso sería un ciclo de riego parecido a este:

* Encender la bomba durante 5 segundos
* Esperar 20 segundos
* Comprobar la humedad del suelo
* Si el nivel sigue por encima del valor necesario, repetir los pasos anteriores

Cinco segundos podrían ser demasiado tiempo para la bomba, sobre todo si los niveles de humedad solo superan ligeramente el nivel necesario. La mejor manera de saber qué intervalo usar es probarlo y luego ajustarlo cuando tengas datos del sensor, mediante un ciclo continuo de retroalimentación. Esto incluso puede llevar a usar intervalos más precisos, como encender la bomba durante 1 s por cada 100 unidades por encima del nivel de humedad del suelo necesario, en lugar de usar siempre 5 segundos.

✅ Investiga un poco: ¿hay otras consideraciones relacionadas con los tiempos? ¿Se puede regar la planta siempre que la humedad del suelo sea demasiado baja o hay momentos del día mejores y peores para regar las plantas?

> 💁 También se pueden tener en cuenta las previsiones meteorológicas al controlar sistemas de riego automatizados para cultivos al aire libre. Si se espera lluvia, se puede posponer el riego hasta que termine. Para entonces, puede que la tierra tenga suficiente humedad y no necesite riego, lo cual es mucho más eficiente que desperdiciar agua regando justo antes de que llueva.

## Añade control temporal al servidor de control de la planta

Se puede modificar el código del servidor para controlar la duración del ciclo de riego y esperar a que cambien los niveles de humedad del suelo. La lógica del servidor para controlar la duración del relé es la siguiente:

1. Se recibe un mensaje de telemetría
1. Comprobar el nivel de humedad del suelo
1. Si es correcto, no hacer nada. Si la lectura es demasiado alta (es decir, si la humedad del suelo es demasiado baja) entonces:
    1. Enviar un comando para encender el relé
    1. Esperar 5 segundos
    1. Enviar un comando para apagar el relé
    1. Esperar 20 segundos a que se estabilicen los niveles de humedad del suelo

El ciclo de riego, desde que se recibe el mensaje de telemetría hasta que se está listo para volver a procesar los niveles de humedad del suelo, dura unos 25 segundos. Enviamos los niveles de humedad del suelo cada 10 segundos, así que se produce una superposición: se recibe un mensaje mientras el servidor espera a que se estabilicen los niveles de humedad del suelo, lo que podría iniciar otro ciclo de riego.

Hay dos opciones para solucionar este problema:

* Cambiar el código del dispositivo IoT para que solo envíe telemetría cada minuto; así, el ciclo de riego terminará antes de que se envíe el siguiente mensaje
* Cancelar la suscripción a la telemetría durante el ciclo de riego

La primera opción no siempre es una buena solución para las granjas grandes. Por ejemplo, el agricultor podría querer registrar los niveles de humedad del suelo mientras se riega para analizarlos más adelante, por ejemplo, para conocer el flujo de agua en distintas zonas de la granja y así orientar el riego con mayor precisión. La segunda opción es mejor: el código simplemente ignora la telemetría cuando no puede utilizarla, pero esta sigue estando disponible para otros servicios que se hayan suscrito a ella.

> 💁 Los datos de IoT no se envían desde un solo dispositivo a un solo servicio; en cambio, muchos dispositivos pueden enviar datos a un agente y muchos servicios pueden recibir los datos de ese agente. Por ejemplo, un servicio podría recibir datos de humedad del suelo y almacenarlos en una base de datos para analizarlos más adelante. Otro servicio también puede recibir la misma telemetría para controlar un sistema de riego.

### Tarea: añade control temporal al servidor de control de la planta

Actualiza el código del servidor para que el relé funcione durante 5 segundos y luego espere 20 segundos.

1. Abre la `soil-moisture-sensor-server` carpeta en VS Code si aún no está abierta. Asegúrate de que el entorno virtual esté activado.

1. Abre el `app.py` archivo

1. Añade el siguiente código al `app.py` archivo, debajo de las importaciones existentes:

    ```python
    import threading
    ```

    Esta instrucción importa `threading` de las bibliotecas de Python; threading permite que Python ejecute otro código mientras espera.

1. Añade el siguiente código antes de la `handle_telemetry` función que gestiona los mensajes de telemetría que recibe el código del servidor:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Esto define cuánto tiempo debe funcionar el relé (`water_time`), y cuánto tiempo hay que esperar después para comprobar la humedad del suelo (`wait_time`).

1. Debajo de este código, añade lo siguiente:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Este código define una función llamada `send_relay_command` que envía un comando mediante MQTT para controlar el relé. La telemetría se crea como un diccionario y luego se convierte en una cadena JSON. El valor que se pasa a `state` determina si el relé debe estar encendido o apagado.

1. Después de la función `send_relay_code` añade el siguiente código:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Esto define una función para controlar el relé según los tiempos necesarios. Empieza por cancelar la suscripción a la telemetría para que no se procesen los mensajes de humedad del suelo mientras se realiza el riego. Luego envía un comando para encender el relé. Después espera el `water_time` antes de enviar un comando para apagar el relé. Por último, espera a que se estabilicen los niveles de humedad del suelo durante `wait_time` segundos. Después vuelve a suscribirse a la telemetría.

1. Cambia la función `handle_telemetry` por la siguiente:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Este código comprueba el nivel de humedad del suelo. Si es superior a 450, hay que regar la tierra, así que llama a la función `control_relay` . Esta función se ejecuta en un hilo aparte, en segundo plano.

1. Asegúrate de que el dispositivo IoT esté funcionando y luego ejecuta este código. Cambia los niveles de humedad del suelo y observa qué ocurre con el relé: debería encenderse durante 5 segundos y luego permanecer apagado al menos 20 segundos; solo volverá a encenderse si los niveles de humedad del suelo son insuficientes.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Una buena manera de probar esto en un sistema de riego simulado es usar tierra seca y luego echar agua manualmente mientras el relé está encendido, dejando de echarla cuando el relé se apague.

> 💁 Puedes encontrar este código en la carpeta [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Si quieres usar una bomba para crear un sistema de riego real, puedes usar una [bomba de agua de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) con una [fuente de alimentación USB con terminales](https://www.adafruit.com/product/3628). Asegúrate de que la alimentación hacia la bomba o desde ella esté conectada a través del relé.

---

## 🚀 Reto

¿Se te ocurren otros dispositivos IoT u otros dispositivos eléctricos que tengan un problema parecido, en el que los resultados del actuador tarden un tiempo en llegar al sensor? Probablemente tengas un par en casa o en la escuela.

* ¿Qué propiedades miden?
* ¿Cuánto tarda en cambiar la propiedad después de usar un actuador?
* ¿Está bien que la propiedad cambie y sobrepase el valor necesario?
* Si es necesario, ¿cómo se puede devolver al valor necesario?

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Repaso y estudio autónomo

* Lee más sobre los relés, incluido su uso histórico en las centrales telefónicas, en la [página de Wikipedia sobre los relés](https://wikipedia.org/wiki/Relay).

## Tarea

[Crea un ciclo de riego más eficiente](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->