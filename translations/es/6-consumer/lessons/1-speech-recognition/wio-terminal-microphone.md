# Configurar el micrófono y los altavoces - Wio Terminal

En esta parte de la lección, añadirás altavoces a tu Wio Terminal. El Wio Terminal ya tiene un micrófono integrado, que se puede usar para capturar voz.

## Hardware

El Wio Terminal ya tiene un micrófono integrado, que se puede usar para capturar audio para el reconocimiento de voz.

![El micrófono del Wio Terminal](../../../../../translated_images/es/wio-mic.3f8c843dbe8ad917.webp)

Para añadir un altavoz, puedes usar el [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Esta es una placa externa que contiene 2 micrófonos MEMS, además de un conector para altavoces y una toma para auriculares.

![El ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/es/respeaker.f5d19d1c6b14ab16.webp)

Tendrás que añadir auriculares, un altavoz con conector de 3,5 mm o un altavoz con conexión JST, como el [Altavoz mono cerrado - 2 W y 6 ohmios](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Para conectar el ReSpeaker 2-Mics Pi Hat, necesitarás 40 cables puente de pin a pin (también denominados macho a macho) cables puente.

> 💁 Si tienes experiencia soldando, puedes usar la [Placa adaptadora de 40 pines para Raspberry Pi Hat para Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) para conectar el ReSpeaker.

También necesitarás una tarjeta SD para descargar y reproducir audio. El Wio Terminal solo admite tarjetas SD de hasta 16 GB, que deben estar formateadas como FAT32 o exFAT.

### Tarea: conectar el ReSpeaker Pi Hat

1. Con el Wio Terminal apagado, conecta el ReSpeaker 2-Mics Pi Hat al Wio Terminal usando los cables puente y los conectores GPIO de la parte posterior del Wio Terminal:

    Los pines deben conectarse de esta manera:

    ![Un diagrama de pines](../../../../../translated_images/es/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Coloca el ReSpeaker y el Wio Terminal con los conectores GPIO hacia arriba y en el lado izquierdo.

1. Empieza por el conector de la parte superior izquierda del conector GPIO del ReSpeaker. Conecta un cable puente de pin a pin desde el conector superior izquierdo del ReSpeaker hasta el conector superior izquierdo del Wio Terminal.

1. Repite este proceso hasta llegar al final de los conectores GPIO del lado izquierdo. Asegúrate de que los pines queden bien insertados.

    ![Un ReSpeaker con los pines del lado izquierdo conectados a los pines del lado izquierdo del Wio Terminal](../../../../../translated_images/es/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Un ReSpeaker con los pines del lado izquierdo conectados a los pines del lado izquierdo del Wio Terminal](../../../../../translated_images/es/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Si los cables puente están unidos en una cinta, mantenlos juntos: así será más fácil asegurarte de que los has conectado todos en orden.

1. Repite el proceso con los conectores GPIO del lado derecho del ReSpeaker y del Wio Terminal. Estos cables deben pasar alrededor de los cables que ya están colocados.

    ![Un ReSpeaker con los pines del lado derecho conectados a los pines del lado derecho del Wio Terminal](../../../../../translated_images/es/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Un ReSpeaker con los pines del lado derecho conectados a los pines del lado derecho del Wio Terminal](../../../../../translated_images/es/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Si los cables puente están unidos en cintas, sepáralos en dos cintas. Pasa una por cada lado de los cables existentes.

    > 💁 Puedes usar cinta adhesiva para sujetar los pines juntos y evitar que alguno se salga mientras los conectas todos.
    >
    > ![Los pines sujetos con cinta](../../../../../translated_images/es/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Tendrás que añadir un altavoz.

    * Si usas un altavoz con cable JST, conéctalo al puerto JST del ReSpeaker.

      ![Un altavoz conectado al ReSpeaker con un cable JST](../../../../../translated_images/es/respeaker-jst-speaker.a441d177809df945.webp)

    * Si usas un altavoz con conector de 3,5 mm o unos auriculares, conéctalos a la toma de 3,5 mm.

      ![Un altavoz conectado al ReSpeaker mediante la toma de 3,5 mm](../../../../../translated_images/es/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tarea: preparar la tarjeta SD

1. Conecta la tarjeta SD a tu computadora; si no tiene una ranura para tarjetas SD, usa un lector externo.

1. Formatea la tarjeta SD con la herramienta adecuada de tu computadora y asegúrate de usar un sistema de archivos FAT32 o exFAT.

1. Inserta la tarjeta SD en la ranura para tarjetas SD del lado izquierdo del Wio Terminal, justo debajo del botón de encendido. Asegúrate de que la tarjeta quede completamente insertada y encaje con un clic; quizá necesites una herramienta fina u otra tarjeta SD para empujarla hasta el fondo.

    ![Inserción de la tarjeta SD en la ranura para tarjetas SD situada debajo del interruptor de encendido](../../../../../translated_images/es/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Para expulsar la tarjeta SD, presiónala un poco hacia dentro y saldrá. Necesitarás una herramienta fina para hacerlo, como un destornillador de punta plana u otra tarjeta SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->