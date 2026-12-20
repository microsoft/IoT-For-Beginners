# Visualiza datos de GDD usando un cuaderno de Jupyter

## Instrucciones

En esta lección recopilaste datos de GDD usando un sensor IoT. Para obtener buenos datos de GDD, necesitas recopilar datos durante varios días. Para ayudar a visualizar los datos de temperatura y calcular GDD, puedes usar herramientas como [Cuadernos de Jupyter](https://jupyter.org) para analizar los datos.

Empieza recopilando datos durante unos días. Deberás asegurarte de que el código de tu servidor se ejecute mientras tu dispositivo IoT esté en funcionamiento, ya sea ajustando la configuración de administración de energía o ejecutando algo como [este script de Python que mantiene el sistema activo](https://github.com/jaqsparow/keep-system-active).

Una vez que tengas datos de temperatura, puedes usar el cuaderno de Jupyter de este repositorio para visualizarlos y calcular GDD. Los cuadernos de Jupyter combinan código e instrucciones en bloques llamados *celdas*, que suelen contener código en Python. Puedes leer las instrucciones y luego ejecutar cada bloque de código, uno por uno. También puedes editar el código. Por ejemplo, en este cuaderno puedes editar la temperatura base que se usa para calcular el GDD de tu planta.

1. Crea una carpeta llamada `gdd-calculation`

1. Descarga el archivo [gdd.ipynb](./code-notebook/gdd.ipynb) y cópialo en la carpeta `gdd-calculation` .

1. Copia el archivo `temperature.csv` creado por el servidor MQTT

1. Crea un nuevo entorno virtual de Python en la carpeta `gdd-calculation` .

1. Instala algunos paquetes de pip para los cuadernos de Jupyter, junto con las bibliotecas necesarias para gestionar y representar los datos:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Ejecuta el cuaderno en Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter se iniciará y abrirá el cuaderno en tu navegador. Sigue las instrucciones del cuaderno para visualizar las temperaturas medidas y calcular los días grado de crecimiento.

    ![The jupyter notebook](../../../../../translated_images/es/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rúbrica

| Criterios | Sobresaliente | Adecuado | Necesita mejorar |
| -------- | --------- | -------- | ----------------- |
| Captura de datos | Captura al menos 2 días completos de datos | Captura al menos 1 día completo de datos | Captura algunos datos |
| Cálculo de GDD | Ejecuta correctamente el cuaderno y calcula GDD | Ejecuta correctamente el cuaderno | No puede ejecutar el cuaderno |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->