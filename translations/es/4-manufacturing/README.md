# Fabricación y procesamiento: uso del IoT para mejorar el procesamiento de alimentos

Una vez que los alimentos llegan a un centro logístico o una planta de procesamiento, no siempre se envían directamente a los supermercados. Muchas veces, los alimentos pasan por una serie de etapas de procesamiento, como la clasificación por calidad. Antes, este proceso se hacía manualmente: empezaba en el campo, donde los recolectores solo cosechaban la fruta madura; luego, en la fábrica, la fruta avanzaba por una cinta transportadora y los empleados retiraban manualmente cualquier fruta magullada o podrida. Como trabajé cosechando y clasificando fresas durante un empleo de verano en la escuela, puedo asegurar que no es un trabajo divertido.

Los sistemas más modernos se basan en el IoT para clasificar. Algunos de los primeros dispositivos, como las clasificadoras de [Weco](https://wecotek.com) usan sensores ópticos para detectar la calidad de los productos agrícolas y, por ejemplo, rechazar los tomates verdes. Estos dispositivos pueden instalarse en las cosechadoras de la propia granja o en plantas de procesamiento.

A medida que avanzan la inteligencia artificial (IA) y el aprendizaje automático (ML), estas máquinas pueden volverse más avanzadas y usar modelos de ML entrenados para distinguir entre frutas y objetos extraños, como piedras, tierra o insectos. Estos modelos también pueden entrenarse para detectar la calidad de la fruta, no solo si está magullada, sino también para detectar de forma temprana enfermedades u otros problemas de los cultivos.

> 🎓 El término *modelo de ML* se refiere al resultado de entrenar un software de aprendizaje automático con un conjunto de datos. Por ejemplo, puedes entrenar un modelo de ML para distinguir entre tomates maduros e inmaduros y luego usarlo con imágenes nuevas para determinar si los tomates están maduros o no.

En estas 4 lecciones aprenderás a entrenar modelos de IA basados en imágenes para detectar la calidad de la fruta, a usarlos desde un dispositivo IoT y a ejecutarlos en el borde, es decir, en un dispositivo IoT en lugar de en la nube.

> 💁 En estas lecciones se usarán algunos recursos en la nube. Si no completas todas las lecciones de este proyecto, asegúrate de [limpiar tu proyecto](../clean-up.md).

## Temas

1. [Entrenar un detector de calidad de frutas](./lessons/1-train-fruit-detector/README.md)
1. [Comprobar la calidad de la fruta desde un dispositivo IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Ejecutar el detector de frutas en el borde](./lessons/3-run-fruit-detector-edge/README.md)
1. [Activar la detección de la calidad de la fruta desde un sensor](./lessons/4-trigger-fruit-detector/README.md)

## Créditos

Todas las lecciones fueron escritas con ♥️ por [Jen Fox](https://github.com/jenfoxbot) y [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->