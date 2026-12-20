# Configurar un temporizador y proporcionar comentarios hablados

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-23.f38483e1d4df4828.webp)

> Esquema visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para ver una versión más grande.

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introducción

Los asistentes inteligentes no son dispositivos de comunicación unidireccionales. Les hablas y te responden:

«Alexa, configura un temporizador de 3 minutos»

«De acuerdo, el temporizador está configurado para 3 minutos»

En las últimas 2 lecciones aprendiste a tomar voz y convertirla en texto, y luego a extraer de ese texto una solicitud para configurar un temporizador. En esta lección aprenderás a configurar el temporizador en el dispositivo IoT, responder al usuario con palabras habladas que confirmen la duración del temporizador y avisarle cuando haya terminado.

En esta lección veremos:

* [Texto a voz](#text-to-speech)
* [Configurar el temporizador](#set-the-timer)
* [Convertir texto a voz](#convert-text-to-speech)

## Texto a voz

El texto a voz, como su nombre indica, es el proceso de convertir texto en audio que contiene ese texto pronunciado. El principio básico consiste en dividir las palabras del texto en los sonidos que las componen, (conocidos como fonemas), y unir el audio de esos sonidos, ya sea usando audio pregrabado o audio generado por modelos de IA.

![Las tres etapas de los sistemas habituales de conversión de texto a voz](../../../../../translated_images/es/tts-overview.193843cf3f5ee09f.webp)

Los sistemas de texto a voz suelen tener 3 etapas:

* Análisis del texto
* Análisis lingüístico
* Generación de la forma de onda

### Análisis del texto

El análisis del texto consiste en tomar el texto proporcionado y convertirlo en palabras que se puedan usar para generar voz. Por ejemplo, si conviertes «Hola mundo», no hace falta analizar el texto: las dos palabras se pueden convertir directamente en voz. Sin embargo, si tienes «1234», quizá haya que convertirlo en «mil doscientos treinta y cuatro» o en «uno, dos, tres, cuatro», según el contexto. En «Tengo 1234 manzanas», sería «mil doscientos treinta y cuatro», pero en «El niño contó 1234», sería «uno, dos, tres, cuatro».

Las palabras que se generan varían no solo según el idioma, sino también según la variante regional de ese idioma. Por ejemplo, en inglés estadounidense, 120 se dice «One hundred twenty», mientras que en inglés británico se dice «One hundred and twenty», con la palabra «and» después de las centenas.

✅ Algunos otros ejemplos que requieren análisis del texto son «in» como abreviatura de «inch» y «st» como abreviatura de «saint» y «street». ¿Se te ocurren otros ejemplos en tu idioma de palabras ambiguas sin contexto?

Una vez definidas las palabras, se envían para su análisis lingüístico.

### Análisis lingüístico

El análisis lingüístico divide las palabras en fonemas. Los fonemas dependen no solo de las letras utilizadas, sino también de las demás letras de la palabra. Por ejemplo, en inglés, el sonido de la «a» en «car» es distinto del de «care». El inglés tiene 44 fonemas diferentes para las 26 letras del alfabeto; algunos fonemas corresponden a letras distintas, como el mismo fonema al principio de «circle» y «serpent».

✅ Investiga: ¿Cuáles son los fonemas de tu idioma?

Una vez convertidas las palabras en fonemas, estos necesitan datos adicionales para expresar la entonación y ajustar el tono o la duración según el contexto. Por ejemplo, en inglés se puede subir el tono para convertir una frase en pregunta; elevar el tono en la última palabra indica que se trata de una pregunta.

Por ejemplo, la frase «You have an apple» es una afirmación que dice que tienes una manzana. Si el tono sube al final, elevándose en la palabra «apple», se convierte en la pregunta «You have an apple?», que pregunta si tienes una manzana. El análisis lingüístico debe usar el signo de interrogación final para decidir que hay que subir el tono.

Una vez generados los fonemas, se pueden enviar para generar la forma de onda y producir la salida de audio.

### Generación de la forma de onda

Los primeros sistemas electrónicos de conversión de texto a voz usaban grabaciones de audio individuales para cada fonema, lo que producía voces muy monótonas y robóticas. El análisis lingüístico generaba los fonemas, que se cargaban desde una base de datos de sonidos y se unían para crear el audio.

✅ Investiga: Busca algunas grabaciones de audio de los primeros sistemas de síntesis de voz. Compáralas con la síntesis de voz moderna, como la que usan los asistentes inteligentes.

La generación moderna de formas de onda usa modelos de aprendizaje automático creados mediante aprendizaje profundo, (redes neuronales muy grandes que funcionan de manera similar a las neuronas del cerebro,) para producir voces más naturales que pueden ser indistinguibles de las humanas.

> 💁 Algunos de estos modelos de aprendizaje automático se pueden volver a entrenar mediante transferencia de aprendizaje para que suenen como personas reales. Esto significa que usar la voz como sistema de seguridad —algo que los bancos intentan hacer cada vez más— ya no es una buena idea, pues cualquiera que tenga una grabación de unos minutos de tu voz puede suplantarte.

Estos grandes modelos de aprendizaje automático se están entrenando para combinar los tres pasos en sintetizadores de voz integrales.

## Configurar el temporizador

Para configurar el temporizador, tu dispositivo IoT debe llamar al endpoint REST que creaste con código sin servidor y, luego, usar el número de segundos resultante para configurar un temporizador.

### Tarea: llamar a la función sin servidor para obtener la duración del temporizador

Sigue la guía correspondiente para llamar al endpoint REST desde tu dispositivo IoT y configurar un temporizador para el tiempo requerido:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Computadora de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-set-timer.md)

## Convertir texto a voz

El mismo servicio de voz que usaste para convertir voz en texto se puede usar para convertir texto de nuevo en voz, que luego se puede reproducir por un altavoz de tu dispositivo IoT. El texto que se va a convertir se envía al servicio de voz junto con el tipo de audio requerido, (como la frecuencia de muestreo,)y se devuelve información binaria que contiene el audio.

Al enviar esta solicitud, usas *el lenguaje de marcado para síntesis de voz* (SSML), un lenguaje de marcado basado en XML para aplicaciones de síntesis de voz. Este define no solo el texto que se va a convertir, sino también el idioma del texto y la voz que se usará; incluso puede servir para definir la velocidad, el volumen y el tono de algunas o todas las palabras del texto.

Por ejemplo, este SSML define una solicitud para convertir en voz el texto «Your 3 minute 5 second time has been set» usando una voz británica en inglés llamada `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 La mayoría de los sistemas de texto a voz tienen varias voces para distintos idiomas, con acentos pertinentes, como una voz británica en inglés con acento inglés y una voz neozelandesa en inglés con acento neozelandés.

### Tarea: convertir texto a voz

Sigue la guía correspondiente para convertir texto a voz con tu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Computadora de placa única - Raspberry Pi](pi-text-to-speech.md)
* [Computadora de placa única - dispositivo virtual](virtual-device-text-to-speech.md)

---

## 🚀 Desafío

SSML ofrece maneras de cambiar cómo se pronuncian las palabras, por ejemplo, enfatizando ciertas palabras, agregando pausas o cambiando el tono. Prueba algunas de estas opciones: envía distintos SSML desde tu dispositivo IoT y compara los resultados. Puedes leer más sobre SSML, incluido cómo cambiar la forma en que se pronuncian las palabras, en la [especificación del lenguaje de marcado para síntesis de voz (SSML) versión 1.1 del consorcio World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Repaso y estudio autónomo

* Lee más sobre la síntesis de voz en la [página de síntesis de voz de Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Lee más sobre cómo los delincuentes usan la síntesis de voz para robar en la noticia de BBC sobre [las voces falsas que ayudan a los ciberdelincuentes a robar dinero](https://www.bbc.com/news/technology-48908736)
* Descubre más sobre los riesgos que las versiones sintetizadas de sus voces representan para los actores de voz en el artículo de [Vice sobre cómo esta demanda de TikTok pone de relieve que la IA está perjudicando a los actores de voz](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Tarea

[Cancelar el temporizador](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->