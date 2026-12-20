# Raspberry Pi

La [Raspberry Pi](https://raspberrypi.org) es una computadora de placa única. Puedes añadir sensores y actuadores mediante una amplia variedad de dispositivos y ecosistemas; para estas lecciones, utilizaremos un ecosistema de hardware llamado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Programarás tu Pi y accederás a los sensores Grove usando Python.

![Una Raspberry Pi 4](../../../../../translated_images/es/raspberry-pi-4.fd4590d308c3d456.webp)

## Configuración

Si vas a usar una Raspberry Pi como hardware de IoT, tienes dos opciones: puedes seguir todas estas lecciones y programar directamente en la Pi, o puedes conectarte de forma remota a una Pi «sin monitor» y programarla desde tu computadora.

Antes de empezar, también debes conectar el Grove Base Hat a tu Pi.

### Tarea: configuración

Instala el Grove Base Hat en tu Pi y configúrala

1. Conecta el Grove Base Hat a tu Pi. El conector del hat encaja sobre todos los pines GPIO de la Pi; deslízalo hasta el fondo para que quede bien asentado en la base. Se coloca sobre la Pi, cubriéndola.

    ![Colocación del Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Decide cómo quieres programar tu Pi y ve a la sección correspondiente a continuación:

    * [Trabajar directamente en la Pi](#work-directly-on-your-pi)
    * [Acceso remoto para programar la Pi](#remote-access-to-code-the-pi)

### Trabajar directamente en la Pi

Si quieres trabajar directamente en tu Pi, puedes usar la versión de escritorio de Raspberry Pi OS e instalar todas las herramientas que necesitas.

#### Tarea: trabajar directamente en la Pi

Configura tu Pi para el desarrollo.

1. Sigue las instrucciones de la [guía de configuración de Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) para configurar tu Pi y conectarla a un teclado,/un ratón/y un monitor; conéctala a tu red Wi-Fi o Ethernet y actualiza el software.

Para programar la Pi usando los sensores y actuadores Grove, tendrás que instalar un editor que te permita escribir el código del dispositivo, además de varias bibliotecas y herramientas que interactúan con el hardware Grove.

1. Cuando la Pi se haya reiniciado, abre la Terminal haciendo clic en el icono de **Terminal** de la barra de menú superior, o elige *Menú -> Accesorios -> Terminal*

1. Ejecuta el siguiente comando para asegurarte de que el sistema operativo y el software instalado estén actualizados:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Ejecuta los siguientes comandos para instalar todas las bibliotecas necesarias para el hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Esto comienza instalando Git y Pip para instalar paquetes de Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicia la Pi desde el menú o ejecutando el siguiente comando en la Terminal:

    ```sh
    sudo reboot
    ```

1. Cuando la Pi se haya reiniciado, vuelve a abrir la Terminal y ejecuta el siguiente comando para instalar [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ; este es el editor que usarás para escribir el código del dispositivo en Python.

    ```sh
    sudo apt install code
    ```

    Una vez instalado, VS Code estará disponible en el menú superior.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Instala Pylance. Es una extensión para VS Code que ofrece compatibilidad con el lenguaje Python. Consulta la [documentación de la extensión Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obtener instrucciones sobre cómo instalar esta extensión en VS Code.

### Acceso remoto para programar la Pi

En lugar de programar directamente en la Pi, puedes ejecutarla «sin monitor», es decir, sin conectarla a un teclado,/un ratón/ni un monitor, y configurarla y programarla desde tu computadora usando Visual Studio Code.

#### Configurar Pi OS

Para programar de forma remota, hay que instalar Pi OS en una tarjeta SD.

##### Tarea: configurar Pi OS

Configura Pi OS sin monitor.

1. Descarga **Raspberry Pi Imager** desde la [página de software de Raspberry Pi OS](https://www.raspberrypi.org/software/) e instálalo

1. Inserta una tarjeta SD en tu computadora; usa un adaptador si es necesario

1. Abre Raspberry Pi Imager

1. En Raspberry Pi Imager, selecciona el botón **ELEGIR SO** y, a continuación, selecciona *Raspberry Pi OS (Otro)*, y luego *Raspberry Pi OS Lite (de 32 bits)*

    ![Raspberry Pi Imager con Raspberry Pi OS Lite seleccionado](../../../../../translated_images/es/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite es una versión de Raspberry Pi OS que no incluye la interfaz de escritorio ni herramientas basadas en ella. No son necesarias en una Pi sin monitor, y su ausencia reduce el tamaño de la instalación y acelera el arranque.

1. Selecciona el botón **ELEGIR ALMACENAMIENTO** y luego selecciona tu tarjeta SD

1. Abre **Opciones avanzadas** pulsando `Ctrl+Shift+X`. Estas opciones permiten preconfigurar Raspberry Pi OS antes de grabarlo en la tarjeta SD.

    1. Marca la casilla **Habilitar SSH** y establece una contraseña para el `pi` usuario. Esta es la contraseña que usarás más tarde para iniciar sesión en la Pi.

    1. Si tienes previsto conectarte a la Pi por Wi-Fi, marca la casilla **Configurar Wi-Fi** e introduce el SSID y la contraseña de tu red Wi-Fi, además de seleccionar el país correspondiente. No es necesario hacerlo si vas a usar un cable Ethernet. Asegúrate de conectarte a la misma red que usa tu computadora.

    1. Marca la casilla **Configurar ajustes regionales** y establece tu país y zona horaria

    1. Selecciona el botón **GUARDAR** Selecciona el botón

1. Selecciona el botón **ESCRIBIR** para grabar el sistema operativo en la tarjeta SD. Si usas macOS, se te pedirá que introduzcas tu contraseña, ya que la herramienta subyacente que graba imágenes de disco necesita acceso privilegiado.

El sistema operativo se grabará en la tarjeta SD. Cuando termine, el sistema operativo expulsará la tarjeta y te lo notificará. Retira la tarjeta SD de la computadora, insértala en la Pi, enciéndela y espera unos 2 minutos para que arranque correctamente.

#### Conectarse a la Pi

El siguiente paso es acceder a la Pi de forma remota. Puedes hacerlo mediante `ssh`, disponible en macOS, Linux y las versiones recientes de Windows.

##### Tarea: conectarse a la Pi

Accede a la Pi de forma remota.

1. Abre una Terminal o el Símbolo del sistema e introduce el siguiente comando para conectarte a la Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Si usas una versión antigua de Windows que no incluye `ssh` instalado, puedes usar OpenSSH. Encontrarás las instrucciones de instalación en la [documentación de instalación de OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Esto debería conectarte a la Pi y pedirte la contraseña.

    La posibilidad de encontrar computadoras en tu red usando `<hostname>.local` es una incorporación relativamente reciente a Linux y Windows. Si usas Linux o Windows y aparece algún error indicando que no se encuentra el nombre del host, tendrás que instalar software adicional para habilitar la red ZeroConf (también conocida por Apple como Bonjour):

    1. Si usas Linux, instala Avahi con el siguiente comando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Si usas Windows, la forma más sencilla de habilitar ZeroConf es instalar [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). También puedes instalar [iTunes for Windows](https://www.apple.com/itunes/download/) para obtener una versión más reciente de la utilidad (que no está disponible de forma independiente).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Introduce la contraseña que estableciste en las opciones avanzadas de Raspberry Pi Imager

#### Configurar el software en la Pi

Una vez conectado a la Pi, debes asegurarte de que el sistema operativo esté actualizado e instalar varias bibliotecas y herramientas que interactúan con el hardware Grove.

##### Tarea: configurar el software en la Pi

Configura el software instalado en la Pi e instala las bibliotecas Grove.

1. Desde tu sesión de `ssh` , ejecuta el siguiente comando para actualizar y reiniciar la Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    La Pi se actualizará y se reiniciará. La `ssh` sesión finalizará cuando se reinicie la Pi, así que espera unos 30 segundos y vuelve a conectarte.

1. Desde la sesión de `ssh` ya reconectada, ejecuta los siguientes comandos para instalar todas las bibliotecas necesarias para el hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Esto comienza instalando Git y Pip para instalar paquetes de Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicia la Pi ejecutando el siguiente comando:

    ```sh
    sudo reboot
    ```

    La `ssh` sesión finalizará cuando se reinicie la Pi. No es necesario volver a conectarse.

#### Configurar VS Code para el acceso remoto

Una vez configurada la Pi, puedes conectarte a ella desde tu computadora usando Visual Studio Code (VS Code) , un editor de texto gratuito para desarrolladores que usarás para escribir el código del dispositivo en Python.

##### Tarea: configurar VS Code para el acceso remoto

Instala el software necesario y conéctate de forma remota a tu Pi.

1. Instala VS Code en tu computadora siguiendo la [documentación de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Sigue las instrucciones de la [documentación sobre desarrollo remoto con SSH en VS Code](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) para instalar los componentes necesarios

1. Siguiendo las mismas instrucciones, conecta VS Code a la Pi

1. Una vez conectado, sigue las instrucciones para [administrar extensiones](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) e instalar la [extensión Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) de forma remota en la Pi

## Hola, mundo

Al comenzar a aprender un nuevo lenguaje de programación o una nueva tecnología, es tradicional crear una aplicación «Hola, mundo»: una aplicación pequeña que muestra algo como el texto `"Hello World"` para demostrar que todas las herramientas están configuradas correctamente.

La aplicación Hola, mundo para la Pi te permitirá comprobar que Python y Visual Studio Code están instalados correctamente.

Esta aplicación estará en una carpeta llamada `nightlight`y se reutilizará con distintos códigos en las siguientes partes de esta tarea para crear la aplicación de luz nocturna.

### Tarea: Hola, mundo

Crea la aplicación Hola, mundo.

1. Abre VS Code, directamente en la Pi o en tu computadora conectada a la Pi mediante la extensión Remote SSH

1. Inicia la terminal de VS Code seleccionando *Terminal -> Nuevo terminal o pulsando `` CTRL+` ``. Se abrirá en el directorio `pi` personal del usuario.

1. Ejecuta los siguientes comandos para crear un directorio para tu código y un archivo Python llamado `app.py` dentro de ese directorio:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Abre esta carpeta en VS Code seleccionando *Archivo -> Abrir...* y seleccionando la carpeta *nightlight* , y luego selecciona **Aceptar**

    ![El cuadro de diálogo de apertura de VS Code que muestra la carpeta nightlight](../../../../../translated_images/es/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Abre el archivo `app.py` desde el explorador de VS Code y añade el siguiente código:

    ```python
    print('Hello World!')
    ```

    La función `print` imprime en la consola lo que se le pase.

1. Desde la terminal de VS Code, ejecuta lo siguiente para ejecutar tu aplicación Python:

    ```sh
    python app.py
    ```

    > 💁 Es posible que tengas que llamar explícitamente a `python3` para ejecutar este código si tienes Python 2 instalado además de Python 3 (la versión más reciente). Si tienes Python2 instalado, llamar a `python` usará Python 2 en lugar de Python 3. De forma predeterminada, las versiones más recientes de Raspberry Pi OS solo tienen Python 3 instalado.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Puedes encontrar este código en la carpeta [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Tu programa «Hello World» se ejecutó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->