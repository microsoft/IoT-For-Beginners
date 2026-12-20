# Construye un ciclo de riego más eficiente

## Instrucciones

En esta lección se explicó cómo controlar un relé mediante datos de sensores, y cómo ese relé podía controlar a su vez una bomba para un sistema de riego. Para una cantidad determinada de suelo, hacer funcionar una bomba durante un tiempo fijo debería tener siempre el mismo efecto en la humedad del suelo. Esto significa que puedes calcular cuántos segundos de riego corresponden a cierta disminución en la lectura de humedad del suelo. Con estos datos, puedes construir un sistema de riego más controlado.

En esta tarea, calcularás durante cuánto tiempo debe funcionar la bomba para lograr un aumento específico de la humedad del suelo.

> ⚠️ Si utilizas hardware IoT virtual, puedes seguir este proceso, pero simula los resultados aumentando manualmente la lectura de humedad del suelo en una cantidad fija por cada segundo que el relé esté encendido.

1. Empieza con tierra seca. Mide la humedad del suelo.

1. Añade una cantidad fija de agua, ya sea haciendo funcionar la bomba durante 1 segundo o vertiendo una cantidad fija.

    > La bomba siempre debe funcionar a un ritmo constante, por lo que cada segundo que funcione debe suministrar la misma cantidad de agua.

1. Espera hasta que el nivel de humedad del suelo se estabilice y toma una lectura.

1. Repite esto varias veces y crea una tabla con los resultados. A continuación se muestra un ejemplo de esta tabla.

    | Tiempo total de funcionamiento de la bomba | Humedad del suelo | Disminución |
    | --- | --: | -: |
    | Seco | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Calcula el aumento promedio de la humedad del suelo por segundo de riego. En el ejemplo anterior, cada segundo de riego disminuye la lectura en un promedio de 20,3.

1. Usa estos datos para mejorar la eficiencia del código del servidor y hacer funcionar la bomba durante el tiempo necesario para que la humedad del suelo alcance el nivel requerido.

## Rúbrica

| Criterios | Sobresaliente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Registrar datos de humedad del suelo | Puede registrar varias lecturas después de añadir cantidades fijas de agua | Puede registrar algunas lecturas con cantidades fijas de agua | Solo puede registrar una o dos lecturas, o no puede usar cantidades fijas de agua |
| Calibrar el código del servidor | Puede calcular una disminución promedio de la lectura de humedad del suelo y actualizar el código del servidor para utilizarla | Puede calcular una disminución promedio, pero no puede actualizar el código del servidor; o no puede calcular correctamente un promedio, pero utiliza este valor para actualizar correctamente el código del servidor | No puede calcular un promedio ni actualizar el código del servidor |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->