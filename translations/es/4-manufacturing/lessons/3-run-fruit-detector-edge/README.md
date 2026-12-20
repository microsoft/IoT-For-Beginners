# Ejecuta tu detector de frutas en el borde

![Resumen visual de esta lección](../../../../../translated_images/es/lesson-17.bc333c3c35ba8e42.webp)

> Apunte visual de [Nitya Narasimhan](https://github.com/nitya). Haz clic en la imagen para verla más grande.

Este video ofrece una descripción general de cómo ejecutar clasificadores de imágenes en dispositivos IoT, el tema que se aborda en esta lección.

[![Custom Vision AI en Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Cuestionario previo a la lección

[Cuestionario previo a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introducción

En la última lección usaste tu clasificador de imágenes para clasificar frutas maduras e inmaduras y enviaste por Internet a un servicio en la nube una imagen capturada por la cámara de tu dispositivo IoT. Estas llamadas llevan tiempo, cuestan dinero y, según el tipo de datos de imagen que uses, podrían tener implicaciones para la privacidad.

En esta lección aprenderás a ejecutar modelos de aprendizaje automático (AA) en el borde: en dispositivos IoT que se ejecutan en tu propia red, en lugar de en la nube. Aprenderás las ventajas y desventajas de la computación en el borde frente a la computación en la nube, cómo implementar tu modelo de IA en el borde y cómo acceder a él desde tu dispositivo IoT.

En esta lección veremos:

* [Computación en el borde](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrar un dispositivo IoT Edge](#register-an-iot-edge-device)
* [Configurar un dispositivo IoT Edge](#set-up-an-iot-edge-device)
* [Exportar tu modelo](#export-your-model)
* [Preparar el contenedor para su implementación](#prepare-your-container-for-deployment)
* [Implementar el contenedor](#deploy-your-container)
* [Usar tu dispositivo IoT Edge](#use-your-iot-edge-device)

## Computación en el borde

La computación en el borde consiste en tener equipos que procesen los datos de IoT lo más cerca posible del lugar donde se generan. En lugar de realizar este procesamiento en la nube, se traslada al borde de la nube: tu red interna.

![Diagrama de arquitectura que muestra servicios de Internet en la nube y dispositivos IoT en una red local](../../../../../translated_images/es/cloud-without-edge.b4da641f6022c95e.webp)

En las lecciones anteriores, los dispositivos recopilaban datos y los enviaban a la nube para analizarlos, ejecutar funciones sin servidor o ejecutar modelos de IA.

![Diagrama de arquitectura que muestra dispositivos IoT en una red local conectados a dispositivos de borde, y estos dispositivos de borde conectados a la nube](../../../../../translated_images/es/cloud-with-edge.1e26462c62c126fe.webp)

La computación en el borde consiste en trasladar algunos servicios de la nube a equipos que se ejecutan en la misma red que los dispositivos IoT y que solo se comunican con la nube si es necesario. Por ejemplo, puedes ejecutar modelos de IA en dispositivos de borde para analizar si las frutas están maduras y enviar a la nube únicamente los análisis, como la cantidad de frutas maduras frente a las inmaduras.

✅ Piensa en las aplicaciones de IoT que has creado hasta ahora. ¿Qué partes podrían trasladarse al borde?

### Ventajas

Las ventajas de la computación en el borde son:

1. **Velocidad** : la computación en el borde es ideal para los datos que requieren una respuesta oportuna, ya que las acciones se realizan en la misma red que el dispositivo, en lugar de hacer llamadas a través de Internet. Esto permite alcanzar velocidades mayores, ya que las redes internas pueden ser considerablemente más rápidas que las conexiones a Internet y los datos recorren distancias mucho más cortas.

    > 💁 Aunque se utilicen cables ópticos para las conexiones a Internet, lo que permite que los datos viajen a la velocidad de la luz, estos pueden tardar en llegar a los proveedores de servicios en la nube de todo el mundo. Por ejemplo, si envías datos desde Europa a servicios en la nube de EE. UU., los datos tardan al menos 28 ms en cruzar el Atlántico por un cable óptico; esto no tiene en cuenta el tiempo que tardan en llegar al cable transatlántico, convertirse de señales eléctricas a señales luminosas y viceversa en el otro extremo, y luego pasar del cable óptico al proveedor de servicios en la nube.

    La computación en el borde también requiere menos tráfico de red, lo que reduce el riesgo de que tus datos se ralenticen debido a la congestión del ancho de banda limitado disponible para una conexión a Internet.

1. **Accesibilidad remota** : la computación en el borde funciona cuando tienes conectividad limitada o nula, o cuando resulta demasiado costoso mantenerla continuamente. Por ejemplo, al trabajar en zonas afectadas por desastres humanitarios donde la infraestructura es limitada, o en países en desarrollo.

1. **Menores costos** : recopilar, almacenar y analizar datos, así como activar acciones, en un dispositivo de borde reduce el uso de servicios en la nube, lo que puede disminuir el costo total de tu aplicación de IoT. Recientemente han aumentado los dispositivos diseñados para la computación en el borde, como las placas aceleradoras de IA, por ejemplo, la [Jetson Nano de NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), que puede ejecutar cargas de trabajo de IA con hardware basado en GPU en dispositivos que cuestan menos de 100 USD.$100.

1. **Privacidad y seguridad** : con la computación en el borde, los datos permanecen en tu red y no se cargan en la nube. Esto suele ser preferible para la información confidencial y de identificación personal, especialmente porque no es necesario almacenar los datos después de analizarlos, lo que reduce considerablemente el riesgo de filtraciones. Algunos ejemplos son los datos médicos y las imágenes de cámaras de seguridad.

1. **Gestión de dispositivos no seguros** : si tienes dispositivos con vulnerabilidades de seguridad conocidas que no quieres conectar directamente a tu red o a Internet, puedes conectarlos a una red independiente junto con un dispositivo IoT Edge que actúe como puerta de enlace. Este dispositivo de borde también puede conectarse a tu red más amplia o a Internet y gestionar los flujos de datos en ambas direcciones.

1. **Compatibilidad con dispositivos incompatibles** : si tienes dispositivos que no pueden conectarse a IoT Hub, por ejemplo, dispositivos que solo pueden conectarse mediante HTTP o que solo tienen Bluetooth para conectarse, puedes usar un dispositivo de borde IoT como puerta de enlace y reenviar mensajes a IoT Hub.

✅ Investiga un poco: ¿Qué otras ventajas podría tener la computación en el borde?

### Desventajas

La computación en el borde tiene desventajas, por lo que en algunos casos podría ser preferible la nube:

1. **Escalabilidad y flexibilidad** : la computación en la nube puede adaptarse en tiempo real a las necesidades de la red y los datos mediante la incorporación o reducción de servidores y otros recursos. Para añadir más equipos de borde, hay que agregar dispositivos manualmente.

1. **Fiabilidad y resiliencia** : la computación en la nube proporciona varios servidores, a menudo en distintas ubicaciones, para ofrecer redundancia y recuperación ante desastres. Alcanzar el mismo nivel de redundancia en el borde requiere grandes inversiones y mucho trabajo de configuración.

1. **Mantenimiento** : los proveedores de servicios en la nube se encargan del mantenimiento y las actualizaciones del sistema.

✅ Investiga un poco: ¿Qué otras desventajas podría tener la computación en el borde?

Las desventajas son, en realidad, lo contrario de las ventajas de usar la nube: tienes que crear y gestionar estos dispositivos por tu cuenta, en lugar de depender de la experiencia y la escala de los proveedores de servicios en la nube.

La propia naturaleza de la computación en el borde mitiga algunos de los riesgos. Por ejemplo, si tienes un dispositivo de borde en una fábrica que recopila datos de la maquinaria, no necesitas tener en cuenta ciertos escenarios de recuperación ante desastres. Si se corta la electricidad en la fábrica, no necesitas un dispositivo de borde de respaldo, porque las máquinas que generan los datos procesados por el dispositivo de borde también se quedarán sin electricidad.

En los sistemas de IoT, a menudo querrás combinar la computación en la nube y en el borde, aprovechando cada servicio según las necesidades del sistema, sus clientes y quienes lo mantienen.

## Azure IoT Edge

![Logotipo de Azure IoT Edge](../../../../../translated_images/es/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge es un servicio que puede ayudarte a trasladar cargas de trabajo de la nube al borde. Configuras un dispositivo como dispositivo de borde y, desde la nube, puedes implementar código en él. Esto te permite combinar las capacidades de la nube y del borde.

> 🎓 *Cargas de trabajo* es un término que designa cualquier servicio que realiza algún tipo de trabajo, como modelos de IA, aplicaciones o funciones sin servidor.

Por ejemplo, puedes entrenar un clasificador de imágenes en la nube y, luego, implementarlo desde la nube en un dispositivo de borde. Tu dispositivo IoT enviará las imágenes al dispositivo de borde para clasificarlas, en lugar de enviarlas por Internet. Si necesitas implementar una nueva versión del modelo, puedes entrenarla en la nube y usar IoT Edge para actualizar el modelo en el dispositivo de borde con esa nueva versión.

> 🎓 El software que se implementa en IoT Edge se conoce como *módulos*. De forma predeterminada, IoT Edge ejecuta módulos que se comunican con IoT Hub, como `edgeAgent` y `edgeHub` módulos. Al implementar un clasificador de imágenes, este se implementa como un módulo adicional.

IoT Edge está integrado en IoT Hub, por lo que puedes administrar dispositivos de borde con el mismo servicio que usarías para administrar dispositivos IoT y con el mismo nivel de seguridad.

IoT Edge ejecuta código en *contenedores* : aplicaciones independientes que se ejecutan de forma aislada del resto de las aplicaciones de tu equipo. Cuando ejecutas un contenedor, se comporta como un equipo independiente que funciona dentro de tu equipo, con su propio software, servicios y aplicaciones. Por lo general, los contenedores no pueden acceder a nada de tu equipo, a menos que decidas compartir elementos, como una carpeta, con el contenedor. Luego, el contenedor expone servicios a través de un puerto abierto al que puedes conectarte o que puedes exponer a tu red.

![Una solicitud web redirigida a un contenedor](../../../../../translated_images/es/container-web-browser.4ee81dd4f0d8838c.webp)

Por ejemplo, puedes tener un contenedor con un sitio web que se ejecuta en el puerto 80, el puerto HTTP predeterminado, y exponerlo también desde tu equipo en el puerto 80.

✅ Investiga un poco: infórmate sobre los contenedores y servicios como Docker o Moby.

Puedes usar Custom Vision para descargar clasificadores de imágenes e implementarlos como contenedores, ya sea ejecutándolos directamente en un dispositivo o implementándolos mediante IoT Edge. Una vez que se ejecutan en un contenedor, se puede acceder a ellos mediante la misma API REST que en la versión en la nube, pero con el punto de conexión dirigido al dispositivo de borde que ejecuta el contenedor.

## Registrar un dispositivo IoT Edge

Para usar un dispositivo IoT Edge, es necesario registrarlo en IoT Hub.

### Tarea: registrar un dispositivo IoT Edge

1. Crea un IoT Hub en el grupo de recursos `fruit-quality-detector` . Asígnale un nombre único basado en `fruit-quality-detector`.

1. Registra en tu IoT Hub un dispositivo IoT Edge llamado `fruit-quality-detector-edge` . El comando para hacerlo es similar al que se usa para registrar un dispositivo que no es de borde, salvo que se pasa la opción `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Sustituye `<hub_name>` por el nombre de tu IoT Hub.

1. Obtén la cadena de conexión de tu dispositivo con el siguiente comando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Sustituye `<hub_name>` por el nombre de tu IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Configurar un dispositivo IoT Edge

Una vez que hayas creado el registro del dispositivo de borde en tu IoT Hub, puedes configurar el dispositivo de borde.

### Tarea: instalar e iniciar IoT Edge Runtime

**IoT Edge Runtime solo ejecuta contenedores Linux.** Se puede ejecutar en Linux o en Windows mediante máquinas virtuales Linux.

* Si usas una Raspberry Pi como dispositivo IoT, esta ejecuta una versión compatible de Linux y puede alojar IoT Edge Runtime. Sigue la guía [para instalar Azure IoT Edge para Linux en Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar IoT Edge y configurar la cadena de conexión.

    > 💁 Recuerda: Raspberry Pi OS es una variante de Debian Linux.

* Si no usas una Raspberry Pi, pero tienes un equipo Linux, puedes ejecutar IoT Edge Runtime. Sigue la guía [para instalar Azure IoT Edge para Linux en Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar IoT Edge y configurar la cadena de conexión.

* Si usas Windows, puedes instalar IoT Edge Runtime en una máquina virtual Linux siguiendo la sección [Instalar e iniciar IoT Edge Runtime de la guía de inicio rápido sobre cómo implementar el primer módulo de IoT Edge en un dispositivo Windows, en Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Puedes detenerte cuando llegues a la sección *Implementar un módulo* .

* Si usas macOS, puedes crear una máquina virtual (MV) en la nube para usarla como dispositivo IoT Edge. Se trata de equipos que puedes crear en la nube y a los que puedes acceder por Internet. Puedes crear una MV Linux que tenga IoT Edge instalado. Sigue la guía [para crear una máquina virtual que ejecute IoT Edge](vm-iotedge.md) y consulta las instrucciones para hacerlo.

## Exportar tu modelo

Para ejecutar el clasificador en el borde, hay que exportarlo desde Custom Vision. Custom Vision puede generar dos tipos de modelos: modelos estándar y modelos compactos. Los modelos compactos usan varias técnicas para reducir el tamaño del modelo y hacerlo lo suficientemente pequeño como para descargarlo e implementarlo en dispositivos IoT.

Cuando creaste el clasificador de imágenes, usaste el dominio *Food* , una versión del modelo optimizada para entrenarse con imágenes de alimentos. En Custom Vision, puedes cambiar el dominio de tu proyecto y usar los datos de entrenamiento para entrenar un nuevo modelo con el nuevo dominio. Todos los dominios compatibles con Custom Vision están disponibles como modelos estándar y compactos.

### Tarea: entrena tu modelo con el dominio Food (compacto) de

1. Abre el portal de Custom Vision en [CustomVision.ai](https://customvision.ai) e inicia sesión si aún no lo has hecho. Luego, abre tu `fruit-quality-detector` proyecto.

1. Selecciona el botón **Configuración** (el icono (⚙)

1. ). En la lista *Dominios* , selecciona *Food (compacto.)*

1. En *Capacidades de exportación*, asegúrate de que *Plataformas básicas (Tensorflow, CoreML, ONNX, ...)* esté seleccionado.

1. En la parte inferior de la página Configuración, selecciona **Guardar cambios**.

1. Vuelve a entrenar el modelo con el botón **Entrenar** y selecciona *Entrenamiento rápido*.

### Tarea: exportar el modelo

Una vez entrenado el modelo, hay que exportarlo como contenedor.

1. Selecciona la pestaña **Rendimiento** y busca la iteración más reciente que se haya entrenado con el dominio compacto.

1. Selecciona el botón **Exportar** de la parte superior.

1. Selecciona **DockerFile**, y elige una versión que coincida con tu dispositivo perimetral:

    * Si ejecutas IoT Edge en un equipo Linux, un equipo Windows o una máquina virtual, selecciona la versión de *Linux* .
    * Si ejecutas IoT Edge en una Raspberry Pi, selecciona la versión de *ARM (Raspberry Pi 3)* .

    > 🎓 Docker es una de las herramientas más populares para administrar contenedores, y un DockerFile es un conjunto de instrucciones para configurar el contenedor.

1. Selecciona **Exportar** para que Custom Vision cree los archivos necesarios y, después, **Descargar** para descargarlos en un archivo zip.

1. Guarda los archivos en tu equipo y descomprime la carpeta.

## Preparar el contenedor para la implementación

![Los contenedores se compilan y se envían a un registro de contenedores; después, se implementan desde el registro en un dispositivo perimetral mediante IoT Edge](../../../../../translated_images/es/container-edge-flow.c246050dd60ceefd.webp)

Una vez descargado el modelo, hay que compilarlo en un contenedor y enviarlo a un registro de contenedores, una ubicación en línea donde puedes almacenar contenedores. A continuación, IoT Edge puede descargar el contenedor del registro y enviarlo a tu dispositivo.

![Logotipo de Azure Container Registry](../../../../../translated_images/es/azure-container-registry-logo.09494206991d4b29.webp)

El registro de contenedores que usarás en esta lección es Azure Container Registry. No es un servicio gratuito, así que, para ahorrar dinero, asegúrate de [limpiar tu proyecto](../../../clean-up.md) cuando termines.

> 💁 Puedes consultar los costos de usar Azure Container Registry en la [página de precios de Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tarea: instalar Docker

Para compilar e implementar el clasificador, es posible que tengas que instalar [Docker](https://www.docker.com/).

Solo tendrás que hacerlo si piensas compilar el contenedor desde un dispositivo distinto de aquel en el que instalaste IoT Edge. Al instalar IoT Edge, Docker se instala automáticamente.

1. Si compilas el contenedor de Docker en un dispositivo distinto del dispositivo IoT Edge, sigue las instrucciones de instalación de Docker que encontrarás en la [página de instalación de Docker](https://www.docker.com/products/docker-desktop) para instalar Docker Desktop o el motor de Docker. Asegúrate de que se esté ejecutando después de la instalación.

### Tarea: crear un recurso de registro de contenedores

1. Ejecuta el siguiente comando desde el terminal o el símbolo del sistema para crear un recurso de Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Sustituye `<Container registry name>` por un nombre único para tu registro de contenedores, que use solo letras y números. Basa el nombre en `fruitqualitydetector`. Este nombre formará parte de la URL para acceder al registro de contenedores, así que debe ser único a nivel mundial.

1. Inicia sesión en Azure Container Registry con el siguiente comando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Sustituye `<Container registry name>` por el nombre que usaste para tu registro de contenedores.

1. Establece el registro de contenedores en modo de administrador para poder generar una contraseña con el siguiente comando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Sustituye `<Container registry name>` por el nombre que usaste para tu registro de contenedores.

1. Genera contraseñas para tu registro de contenedores con el siguiente comando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Sustituye `<Container registry name>` por el nombre que usaste para tu registro de contenedores.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tarea: compilar el contenedor

Lo que descargaste de Custom Vision fue un DockerFile con instrucciones sobre cómo compilar el contenedor, junto con el código de la aplicación que se ejecutará dentro de él para alojar el modelo de Custom Vision y una API REST para invocarlo. Puedes usar Docker para compilar un contenedor etiquetado a partir del DockerFile y, después, enviarlo a tu registro de contenedores.

> 🎓 Los contenedores tienen una etiqueta que define su nombre y versión. Cuando necesites actualizar un contenedor, puedes compilarlo con la misma etiqueta, pero con una versión más reciente.

1. Abre el terminal o el símbolo del sistema y ve a la carpeta descomprimida del modelo que descargaste de Custom Vision.

1. Ejecuta el siguiente comando para compilar y etiquetar la imagen:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Sustituye `<platform>` por la plataforma en la que se ejecutará este contenedor. Si ejecutas IoT Edge en una Raspberry Pi, establece este valor en `linux/armhf`; de lo contrario, establécelo en `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Tarea: enviar el contenedor a tu registro de contenedores

1. Usa el siguiente comando para enviar el contenedor a tu registro de contenedores:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Sustituye `<Container registry name>` por el nombre que usaste para tu registro de contenedores.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Para comprobar que se ha enviado, puedes enumerar los contenedores de tu registro con el siguiente comando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Sustituye `<Container registry name>` por el nombre que usaste para tu registro de contenedores.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Verás el clasificador en la salida.

## Implementar el contenedor

Ahora puedes implementar el contenedor en tu dispositivo IoT Edge. Para ello, debes definir un manifiesto de implementación: un documento JSON que enumera los módulos que se implementarán en el dispositivo perimetral.

### Tarea: crear el manifiesto de implementación

1. Crea un archivo nuevo llamado `deployment.json` en algún lugar de tu equipo.

1. Añade lo siguiente a este archivo:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Puedes encontrar este archivo en la carpeta [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Desde la carpeta que contiene el manifiesto de implementación, ejecuta el siguiente comando:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Sustituye `<hub_name>` por el nombre de tu IoT Hub.

    The image classifier module will be deployed to your edge device.

### Tarea: comprobar que el clasificador se está ejecutando

1. Conéctate al dispositivo IoT Edge:

    * Si usas una Raspberry Pi para ejecutar IoT Edge, conéctate mediante SSH desde el terminal o mediante una sesión SSH remota en VS Code.
    * Si ejecutas IoT Edge en un contenedor de Linux en Windows, sigue los pasos de la guía [para comprobar que la configuración se realizó correctamente](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) y conectarte al dispositivo IoT Edge.
    * Si ejecutas IoT Edge en una máquina virtual, puedes conectarte a ella mediante SSH usando `adminUsername` y `password` que configuraste al crear la máquina virtual, junto con la dirección IP o el nombre DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        O bien:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Cuando se te solicite, introduce tu contraseña

1. Una vez conectado, ejecuta el siguiente comando para obtener la lista de módulos de IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Es posible que tengas que ejecutar este comando con `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Comprueba los registros del módulo de clasificación de imágenes con el siguiente comando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Es posible que tengas que ejecutar este comando con `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Tarea: probar el clasificador de imágenes

1. Puedes usar CURL para probar el clasificador de imágenes con la dirección IP o el nombre de host del equipo que ejecuta el agente de IoT Edge. Busca la dirección IP:

    * Si estás en el mismo equipo en el que se ejecuta IoT Edge, puedes usar `localhost` como nombre de host.
    * Si usas una máquina virtual, puedes usar su dirección IP o su nombre DNS
    * De lo contrario, puedes obtener la dirección IP del equipo que ejecuta IoT Edge:
      * En Windows 10, sigue la guía [para encontrar tu dirección IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * En macOS, sigue la guía [para saber cómo encontrar tu dirección IP en un Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * En Linux, sigue la sección sobre cómo encontrar tu dirección IP privada de la guía [para encontrar tu dirección IP en Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Puedes probar el contenedor con un archivo local ejecutando el siguiente comando curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Sustituye `<IP address or name>` por la dirección IP o el nombre de host del equipo que ejecuta IoT Edge. Sustituye `<file_Name>` por el nombre del archivo que quieres probar.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 No hace falta proporcionar una clave de predicción, ya que esto no usa un recurso de Azure. En su lugar, la seguridad se configuraría en la red interna según sus necesidades de seguridad, en vez de depender de un punto de conexión público y una clave de API.

## Usar tu dispositivo IoT Edge

Ahora que el clasificador de imágenes se ha implementado en un dispositivo IoT Edge, puedes usarlo desde tu dispositivo IoT.

### Tarea: usar tu dispositivo IoT Edge

Sigue la guía correspondiente para clasificar imágenes con el clasificador de IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Ordenador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer.md)

### Reentrenamiento del modelo

Una de las desventajas de ejecutar clasificadores de imágenes en IoT Edge es que no están conectados a tu proyecto de Custom Vision. Si consultas la pestaña **Predicciones** en Custom Vision, no verás las imágenes clasificadas con el clasificador basado en Edge.

Este es el comportamiento esperado: las imágenes no se envían a la nube para su clasificación, por lo que no estarán disponibles en ella. Una de las ventajas de usar IoT Edge es la privacidad, ya que las imágenes no salen de tu red. Otra ventaja es poder trabajar sin conexión, sin depender de subir imágenes cuando el dispositivo no tiene conexión a Internet. La desventaja es la mejora del modelo: tendrías que implementar otra forma de almacenar las imágenes para poder volver a clasificarlas manualmente y mejorar y reentrenar el clasificador de imágenes.

✅ Piensa en maneras de subir imágenes para reentrenar el clasificador.

---

## 🚀 Reto

La ejecución de modelos de IA en dispositivos perimetrales puede ser más rápida que en la nube, ya que el salto de red es menor. También puede ser más lenta, porque el hardware que ejecuta el modelo quizá no sea tan potente como el de la nube.

Mide los tiempos y compara si la llamada a tu dispositivo perimetral es más rápida o más lenta que la llamada a la nube. Piensa en razones que expliquen la diferencia o la falta de ella. Investiga maneras de ejecutar modelos de IA más rápido en el perímetro mediante hardware especializado.

## Cuestionario posterior a la lección

[Cuestionario posterior a la lección](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Repaso y estudio autónomo

* Lee más sobre los contenedores en la [página de virtualización a nivel de sistema operativo de Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Lee más sobre la informática perimetral, en particular sobre cómo el 5G puede contribuir a expandirla, en el artículo [¿Qué es la informática perimetral y por qué es importante? de NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Obtén más información sobre cómo ejecutar servicios de IA en IoT Edge viendo el episodio [Aprende a usar Azure IoT Edge con un servicio de IA precompilado en Edge para detectar idiomas, de Learn Live en Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Tarea

[Ejecutar otros servicios en el perímetro](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->