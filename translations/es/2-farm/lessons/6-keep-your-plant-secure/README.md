# Mantén tu planta segura

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-10.829c86b80b9403bb.webp)

> Apuntes visuales de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para ver una versión más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introducción

En las últimas lecciones, creaste un dispositivo IoT para monitorear el suelo y lo conectaste a la nube. Pero ¿qué pasaría si unos hackers que trabajan para un agricultor rival lograran tomar el control de tus dispositivos IoT? ¿Y si enviaran lecturas altas de humedad del suelo para que nunca se regaran tus plantas, o activaran el sistema de riego para que funcionara todo el tiempo, matando tus plantas por exceso de riego y costándote una pequeña fortuna en agua?

En esta lección aprenderás a proteger los dispositivos IoT. Como esta es la última lección del proyecto, también aprenderás a limpiar tus recursos en la nube para reducir posibles costos.

En esta lección veremos:

* [¿Por qué hay que proteger los dispositivos IoT?](#why-do-you-need-to-secure-iot-devices)
* [Criptografía](#cryptography)
* [Protege tus dispositivos IoT](#secure-your-iot-devices)
* [Genera y usa un certificado X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Esta es la última lección de este proyecto, así que, después de completar esta lección y la tarea, no olvides limpiar tus servicios en la nube. Necesitarás los servicios para completar la tarea, así que asegúrate de hacerlo primero.
>
> Consulta [la guía para limpiar tu proyecto](../../../clean-up.md) si necesitas instrucciones sobre cómo hacerlo.

## ¿Por qué hay que proteger los dispositivos IoT?

La seguridad de IoT consiste en garantizar que solo los dispositivos previstos puedan conectarse a tu servicio IoT en la nube y enviarle telemetría, y que solo tu servicio en la nube pueda enviar comandos a tus dispositivos. Los datos de IoT también pueden ser personales, incluidos datos médicos o íntimos, por lo que debes tener en cuenta la seguridad en toda tu aplicación para evitar que estos datos se filtren.

Si tu aplicación IoT no es segura, existen varios riesgos:

* Un dispositivo falso podría enviar datos incorrectos y hacer que tu aplicación responda de manera incorrecta. Por ejemplo, podría enviar lecturas constantemente altas de humedad del suelo, lo que impediría que se activara el sistema de riego y haría que tus plantas murieran por falta de agua
* Los usuarios no autorizados podrían leer datos de los dispositivos IoT, incluidos datos personales o de importancia crítica para una empresa
* Los hackers podrían enviar comandos para controlar un dispositivo de una manera que causara daños al dispositivo o al hardware conectado
* Al conectarse a un dispositivo IoT, los hackers pueden usarlo para acceder a otras redes y entrar en sistemas privados
* Los usuarios malintencionados podrían acceder a datos personales y usarlos para chantajear

Estos casos ocurren en el mundo real y suceden todo el tiempo. En lecciones anteriores se dieron algunos ejemplos, pero aquí hay algunos más:

* En 2018, los hackers usaron un punto de acceso WiFi abierto en el termostato de una pecera para acceder a la red de un casino y robar datos. [The Hacker News: piratean un casino a través del termómetro de una pecera conectado a Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* En 2016, la botnet Mirai lanzó un ataque de denegación de servicio contra Dyn, un proveedor de servicios de Internet, y dejó fuera de servicio gran parte de Internet. Esta botnet usó malware para conectarse a dispositivos IoT, como DVR y cámaras que usaban nombres de usuario y contraseñas predeterminados, y desde allí lanzó el ataque. [The Guardian: expertos afirman que el ataque DDoS que interrumpió Internet fue el más grande de la historia](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys tenía una base de datos de usuarios de sus juguetes conectados CloudPets disponible públicamente en Internet. [Troy Hunt: se filtraron y extorsionaron datos de los ositos CloudPets conectados, exponiendo mensajes de voz de niños](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava identificó a los corredores por los que pasabas y mostró sus rutas, lo que permitía que desconocidos averiguaran dónde vivías. [Kim Komndo: una aplicación de actividad física podría llevar a un desconocido hasta tu casa: cambia esta configuración](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Investiga un poco: busca más ejemplos de hackeos de IoT y filtraciones de datos de IoT, especialmente relacionados con objetos personales como cepillos de dientes o básculas conectados a Internet. Piensa en el impacto que estos hackeos podrían tener en las víctimas o los clientes.

> 💁 La seguridad es un tema enorme, y esta lección solo abordará algunos de los aspectos básicos de la conexión de tu dispositivo a la nube. No se tratarán otros temas, como el monitoreo de cambios en los datos durante la transmisión, el hackeo directo de dispositivos o los cambios en las configuraciones de los dispositivos. El hackeo de IoT es una amenaza tal que se han desarrollado herramientas como [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Estas herramientas son similares a los antivirus y otras herramientas de seguridad que podrías tener en tu computadora, pero están diseñadas para dispositivos IoT pequeños y de baja potencia.

## Criptografía

Cuando un dispositivo se conecta a un servicio IoT, usa un ID para identificarse. El problema es que este ID se puede clonar: un hacker podría configurar un dispositivo malintencionado que use el mismo ID que un dispositivo real, pero que envíe datos falsos.

![Tanto los dispositivos legítimos como los malintencionados podrían usar el mismo ID para enviar telemetría](../../../../../translated_images/es/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Una solución es convertir los datos que se envían a un formato ilegible, usando algún tipo de valor que solo conozcan el dispositivo y la nube para transformarlos. Este proceso se llama *cifrado*, y el valor que se usa para cifrar los datos se llama *clave de cifrado*.

![Si se usa el cifrado, solo se aceptarán los mensajes cifrados; los demás se rechazarán](../../../../../translated_images/es/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Luego, el servicio en la nube puede volver a convertir los datos a un formato legible mediante un proceso llamado *descifrado*, que usa la misma clave de cifrado o una *clave de descifrado*. Si no se puede descifrar el mensaje cifrado con la clave, significa que el dispositivo ha sido hackeado y se rechaza el mensaje.

La técnica que permite cifrar y descifrar se llama *criptografía*.

### Criptografía antigua

Los primeros tipos de criptografía fueron los cifrados por sustitución, que se remontan a 3500 años atrás. Los cifrados por sustitución consisten en reemplazar una letra por otra. Por ejemplo, el [cifrado César](https://wikipedia.org/wiki/Caesar_cipher) consiste en desplazar el alfabeto una cantidad determinada de posiciones; solo quien envía el mensaje cifrado y quien debe recibirlo saben cuántas letras hay que desplazar.

El [cifrado de Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) fue un paso más allá al usar palabras para cifrar texto, de modo que cada letra del texto original se desplazaba una cantidad diferente, en lugar de desplazar siempre el mismo número de letras.

La criptografía se usaba para muchos propósitos distintos, como proteger la receta del esmalte de alfarería en la antigua Mesopotamia, escribir notas de amor secretas en India o mantener en secreto los antiguos hechizos mágicos egipcios.

### Criptografía moderna

La criptografía moderna es mucho más avanzada, por lo que resulta más difícil de descifrar que los métodos antiguos. Usa matemáticas complejas para cifrar datos con tantas claves posibles que los ataques de fuerza bruta se vuelven inviables.

La criptografía se usa de muchas maneras para proteger las comunicaciones. Si estás leyendo esta página en GitHub, quizá notes que la dirección del sitio web comienza con *HTTPS*, lo que significa que la comunicación entre tu navegador y los servidores web de GitHub está cifrada. Si alguien pudiera leer el tráfico de Internet que circula entre tu navegador y GitHub, no podría leer los datos porque están cifrados. Incluso es posible que tu computadora cifre todos los datos de tu disco duro, de modo que, si alguien lo roba, no pueda leer ninguno de tus datos sin tu contraseña.

> 🎓 HTTPS son las siglas de HyperText Transfer Protocol **Secure**

Por desgracia, no todo es seguro. Algunos dispositivos no tienen seguridad; otros están protegidos con claves fáciles de descifrar, y a veces todos los dispositivos del mismo tipo usan la misma clave. Se han conocido casos de dispositivos IoT muy personales que comparten la misma contraseña para conectarse a ellos por WiFi o Bluetooth. Si puedes conectarte a tu propio dispositivo, también puedes conectarte al de otra persona. Una vez conectado, podrías acceder a datos muy privados o controlar su dispositivo.

> 💁 A pesar de la complejidad de la criptografía moderna y de las afirmaciones de que descifrar el cifrado podría llevar miles de millones de años, el auge de la computación cuántica ha hecho posible que se descifre todo el cifrado conocido en muy poco tiempo!

### Claves simétricas y asimétricas

Hay dos tipos de cifrado: simétrico y asimétrico.

**El cifrado simétrico** usa la misma clave para cifrar y descifrar los datos. Tanto quien envía como quien recibe deben conocer la misma clave. Es el tipo menos seguro, porque la clave debe compartirse de alguna manera. Para enviar un mensaje cifrado a un destinatario, es posible que primero quien lo envía tenga que mandarle la clave.

![El cifrado con clave simétrica usa la misma clave para cifrar y descifrar un mensaje](../../../../../translated_images/es/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Si roban la clave durante la transmisión, o si hackean a quien envía o recibe el mensaje y encuentran la clave, se puede descifrar el mensaje.

![El cifrado con clave simétrica solo es seguro si un hacker no obtiene la clave; de lo contrario, puede interceptar y descifrar el mensaje](../../../../../translated_images/es/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**El cifrado asimétrico** usa 2 claves: una clave de cifrado y una clave de descifrado, que se conocen como una clave pública y una/clave privada, que forman un par. La clave pública se usa para cifrar el mensaje, pero no se puede usar para descifrarlo; la clave privada se usa para descifrarlo, pero no se puede usar para cifrarlo.

![El cifrado asimétrico usa una clave distinta para cifrar y descifrar. La clave de cifrado se envía a quienes mandan mensajes para que puedan cifrarlos antes de enviarlos al destinatario que posee las claves](../../../../../translated_images/es/send-message-asymmetric.7abe327c62615b8c.webp)

El destinatario comparte su clave pública y quien envía el mensaje la usa para cifrarlo. Una vez enviado el mensaje, el destinatario lo descifra con su clave privada. El cifrado asimétrico es más seguro porque el destinatario mantiene privada la clave privada y nunca la comparte. Cualquiera puede tener la clave pública, ya que solo se puede usar para cifrar mensajes.

El cifrado simétrico es más rápido que el asimétrico, pero el asimétrico es más seguro. Algunos sistemas usan ambos: utilizan el cifrado asimétrico para cifrar y compartir la clave simétrica, y luego usan la clave simétrica para cifrar todos los datos. Esto permite compartir la clave simétrica de forma más segura entre quien envía y quien recibe, y cifrar y descifrar los datos con mayor rapidez.

## Protege tus dispositivos IoT

Los dispositivos IoT se pueden proteger mediante cifrado simétrico o asimétrico. El cifrado simétrico es más sencillo, pero menos seguro.

### Claves simétricas

Cuando configuraste tu dispositivo IoT para interactuar con IoT Hub, usaste una cadena de conexión. Este es un ejemplo de cadena de conexión:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Esta cadena de conexión consta de tres partes separadas por punto y coma; cada parte es una clave y un valor:

| Clave | Valor | Descripción |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | La URL de IoT Hub |
| DeviceId | `soil-moisture-sensor` | El ID único del dispositivo |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Una clave simétrica que conocen el dispositivo y IoT Hub |

La última parte de esta cadena de conexión, `SharedAccessKey`, es la clave simétrica que conocen tanto el dispositivo como IoT Hub. Esta clave nunca se envía del dispositivo a la nube ni de la nube al dispositivo. En cambio, se usa para cifrar los datos que se envían o se reciben.

✅ Haz un experimento. ¿Qué crees que pasará si cambias la parte `SharedAccessKey` de la cadena de conexión al conectar tu dispositivo IoT? Pruébalo.

Cuando el dispositivo intenta conectarse por primera vez, envía un token de firma de acceso compartido (SAS) que consta de la URL de IoT Hub, una marca de tiempo que indica cuándo caducará la firma de acceso (normalmente, 1 día después de la hora actual)y una firma. Esta firma consta de la URL y la hora de vencimiento cifradas con la clave de acceso compartido de la cadena de conexión.

IoT Hub descifra esta firma con la clave de acceso compartido y, si el valor descifrado coincide con la URL y la hora de vencimiento, permite que el dispositivo se conecte. También verifica que la hora actual sea anterior a la hora de vencimiento, para evitar que un dispositivo malintencionado capture el token SAS de un dispositivo real y lo use.

Esta es una forma elegante de verificar que quien envía los datos es el dispositivo correcto. Al enviar algunos datos conocidos tanto en formato descifrado como cifrado, el servidor puede verificar el dispositivo y comprobar que, al descifrar los datos cifrados, el resultado coincide con la versión descifrada que se envió. Si coinciden, significa que tanto quien envía como quien recibe tienen la misma clave de cifrado simétrica.

> 💁 Debido a la hora de vencimiento, tu dispositivo IoT necesita conocer la hora exacta, que normalmente obtiene de un servidor [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Si la hora no es exacta, la conexión fallará.

Después de conectarse, todos los datos que se envíen desde el dispositivo a IoT Hub o desde IoT Hub al dispositivo se cifrarán con la clave de acceso compartido.

✅ ¿Qué crees que pasará si varios dispositivos comparten la misma cadena de conexión?

> 💁 Es una mala práctica de seguridad almacenar esta clave en el código. Si un hacker obtiene tu código fuente, también puede obtener tu clave. Además, es más difícil publicar el código, ya que tendrías que volver a compilarlo con una clave actualizada para cada dispositivo. Es mejor cargar esta clave desde un módulo de seguridad de hardware: un chip del dispositivo IoT que almacena valores cifrados que el código puede leer.
>
> Al aprender sobre IoT, a menudo es más fácil incluir la clave en el código, como hiciste en una lección anterior, pero debes asegurarte de no incluirla en el sistema público de control de código fuente.

Los dispositivos tienen 2 claves y 2 cadenas de conexión correspondientes. Esto permite rotar las claves, es decir, cambiar de una clave a otra si la primera queda comprometida y volver a generar la primera clave.

### Certificados X.509

Cuando se utiliza cifrado asimétrico con un par de claves pública/y privada, debes proporcionar tu clave pública a cualquiera que quiera enviarte datos. El problema es: ¿cómo puede estar seguro quien recibe tu clave de que realmente es tu clave pública y no la de otra persona que finge ser tú? En lugar de proporcionar una clave, puedes proporcionar tu clave pública dentro de un certificado verificado por un tercero de confianza, llamado certificado X.509.

Los certificados X.509 son documentos digitales que contienen la parte de clave pública del par de claves pública/privada. Por lo general, los emite una de varias organizaciones de confianza llamadas [autoridades de certificación](https://wikipedia.org/wiki/Certificate_authority) (AC), y la AC los firma digitalmente para indicar que la clave es válida y que te pertenece. Confías en el certificado y en que la clave pública pertenece a quien indica el certificado porque confías en la AC, de forma similar a como confiarías en un pasaporte o permiso de conducir porque confías en el país que lo expide. Los certificados cuestan dinero, así que también puedes «autofirmar» un certificado, es decir, crear uno tú mismo y firmarlo, con fines de prueba.

> 💁 Nunca debes usar un certificado autofirmado en una versión de producción.

Estos certificados contienen varios campos, entre ellos quién es el propietario de la clave pública, los datos de la AC que lo emitió, durante cuánto tiempo es válido y la propia clave pública. Antes de usar un certificado, es recomendable verificarlo comprobando que lo haya firmado la AC original.

✅ Puedes consultar la lista completa de campos del certificado en el [tutorial de Microsoft sobre los certificados de clave pública X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Al usar certificados X.509, tanto el emisor como el destinatario tienen sus propias claves públicas y privadas, y ambos tienen certificados X.509 que contienen la clave pública. Luego intercambian certificados X.509 de alguna manera y utilizan las claves públicas de los demás para cifrar los datos que envían, y su propia clave privada para descifrar los datos que reciben.

![En lugar de compartir una clave pública, puedes compartir un certificado. Quien lo use puede verificar que proviene de ti consultando a la autoridad de certificación que lo firmó.](../../../../../translated_images/es/send-message-certificate.9cc576ac1e46b76e.webp)

Una gran ventaja de usar certificados X.509 es que se pueden compartir entre dispositivos. Puedes crear un certificado, cargarlo en IoT Hub y usarlo en todos tus dispositivos. Entonces, cada dispositivo solo necesita conocer la clave privada para descifrar los mensajes que recibe de IoT Hub.

Microsoft publica el certificado que usa tu dispositivo para cifrar los mensajes que envía a IoT Hub. Es el mismo certificado que usan muchos servicios de Azure y, en ocasiones, está integrado en los SDK

> 💁 Recuerda que una clave pública es precisamente eso: pública. La clave pública de Azure solo se puede usar para cifrar los datos que se envían a Azure, no para descifrarlos, por lo que se puede compartir en cualquier lugar, incluso en el código fuente. Por ejemplo, puedes verla en el [código fuente del SDK de Azure IoT para C](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Hay muchos términos técnicos relacionados con los certificados X.509. Puedes consultar las definiciones de algunos de los términos con los que podrías encontrarte en [la guía para principiantes sobre la terminología de los certificados X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generar y usar un certificado X.509

Los pasos para generar un certificado X.509 son:

1. Crear un par de claves pública/privada. Uno de los algoritmos más utilizados para generar un par de claves pública/privada se llama [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Enviar la clave pública con los datos asociados para que la firme una AC o autofirmarla

La CLI de Azure tiene comandos para crear una nueva identidad de dispositivo en IoT Hub y generar automáticamente el par de claves pública/privada, además de crear un certificado autofirmado.

> 💁 Si quieres ver los pasos detallados en lugar de usar la CLI de Azure, puedes encontrarlos en el [tutorial sobre cómo usar OpenSSL para crear certificados autofirmados, en la documentación de Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tarea: crear una identidad de dispositivo con un certificado X.509

1. Ejecuta el siguiente comando para registrar la nueva identidad del dispositivo y generar automáticamente las claves y los certificados:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Sustituye `<hub_name>` por el nombre que usaste para tu IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tarea: usar el certificado X.509 en el código del dispositivo

Sigue la guía correspondiente para conectar tu dispositivo IoT a la nube usando el certificado X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-x509.md)

---

## 🚀 Desafío

Hay varias maneras de crear, administrar y eliminar servicios de Azure, como grupos de recursos e IoT Hubs. Una de ellas es el [Portal de Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) : una interfaz basada en web que ofrece una interfaz gráfica para administrar tus servicios de Azure.

Ve a [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) e investiga el portal. Intenta crear un IoT Hub con el portal y luego eliminarlo.

**Consejo** : al crear servicios desde el portal, no necesitas crear un grupo de recursos de antemano; puedes crearlo al crear el servicio. Asegúrate de eliminarlo cuando termines!

Puedes encontrar abundante documentación, tutoriales y guías sobre el Portal de Azure en la [documentación del Portal de Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Repaso y estudio autónomo

* Lee sobre la historia de la criptografía en la [página sobre la historia de la criptografía en Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Lee sobre los certificados X.509 en la [página de X.509 en Wikipedia](https://wikipedia.org/wiki/X.509).

## Tarea

[Crear un nuevo dispositivo IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->