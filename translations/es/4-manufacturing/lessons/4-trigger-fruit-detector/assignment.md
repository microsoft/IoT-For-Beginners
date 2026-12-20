# Crear un detector de calidad de frutas

## Instrucciones

Crear el detector de calidad de frutas!

Usa todo lo que has aprendido hasta ahora y crea el prototipo del detector de calidad de frutas. Activa la clasificación de imágenes en función de la proximidad mediante un modelo de IA que se ejecute en el dispositivo perimetral, almacena los resultados de la clasificación y controla un LED según el grado de madurez de la fruta.

Deberías poder armarlo usando el código que escribiste anteriormente en todas las lecciones hasta ahora.

## Criterios de evaluación

| Criterios | Excelente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Configurar todos los servicios | Pudo configurar un IoT Hub, una aplicación de Azure Functions y Azure Storage | Pudo configurar el IoT Hub, pero no la aplicación de Azure Functions ni Azure Storage | No pudo configurar ningún servicio de IoT en Internet |
| Supervisar la proximidad y enviar los datos a IoT Hub si un objeto está más cerca que una distancia predefinida, y activar la cámara mediante un comando | Pudo medir la distancia y enviar un mensaje a IoT Hub cuando un objeto estaba lo suficientemente cerca, y enviar un comando para activar la cámara | Pudo medir la proximidad y enviar los datos a IoT Hub, pero no pudo enviar un comando a la cámara | No pudo medir la distancia y enviar un mensaje a IoT Hub ni activar un comando  |
| Capturar una imagen, clasificarla y enviar los resultados a IoT Hub | Pudo capturar una imagen, clasificarla usando un dispositivo perimetral y enviar los resultados a IoT Hub | Pudo clasificar la imagen, pero no usando un dispositivo perimetral, o no pudo enviar los resultados a IoT Hub | No pudo clasificar una imagen |
| Encender o apagar el LED según los resultados de la clasificación, usando un comando enviado a un dispositivo | Pudo encender un LED mediante un comando si la fruta no estaba madura | Pudo enviar el comando al dispositivo, pero no controlar el LED | No pudo enviar un comando para controlar el LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->