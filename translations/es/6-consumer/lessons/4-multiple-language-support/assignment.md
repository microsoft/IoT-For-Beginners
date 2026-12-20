# Crear un traductor universal

## Instrucciones

Un traductor universal es un dispositivo que puede traducir entre varios idiomas, lo que permite comunicarse a personas que hablan idiomas diferentes. Usa lo que has aprendido en las últimas lecciones para crear un traductor universal con 2 dispositivos IoT.

> Si no tienes 2 dispositivos, sigue los pasos de las lecciones anteriores para configurar un dispositivo IoT virtual como uno de los dispositivos IoT.

Debes configurar un dispositivo para un idioma y el otro para otro idioma. Cada dispositivo debe aceptar voz, convertirla en texto, enviarlo al otro dispositivo mediante IoT Hub y una aplicación de Functions, traducirlo y reproducir el audio traducido.

> 💁 Consejo: Al enviar la voz de un dispositivo a otro, envía también el idioma en el que está para facilitar la traducción. Incluso podrías hacer que cada dispositivo se registre primero mediante IoT Hub y una aplicación de Functions, y que envíe el idioma que admite para almacenarlo en Azure Storage. Luego podrías usar una aplicación de Functions para realizar las traducciones y enviar el texto traducido al dispositivo IoT.

## Rúbrica

| Criterios | Sobresaliente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Crear un traductor universal | Pudo crear un traductor universal que convierte la voz detectada por un dispositivo en voz reproducida por otro dispositivo en un idioma diferente | Pudo hacer funcionar algunos componentes, como capturar voz o traducir, pero no pudo crear una solución integral | No pudo crear ninguna parte de un traductor universal funcional |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->