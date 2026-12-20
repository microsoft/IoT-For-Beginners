# Computadora virtual de placa única

En lugar de comprar un dispositivo IoT junto con sensores y actuadores, puedes usar tu computadora para simular hardware IoT. El [proyecto CounterFit](https://github.com/CounterFit-IoT/CounterFit) te permite ejecutar localmente una aplicación que simula hardware IoT, como sensores y actuadores, y acceder a los sensores y actuadores desde código Python local, escrito de la misma manera que escribirías el código para una Raspberry Pi con hardware físico.

## Configuración

Para usar CounterFit, tendrás que instalar software gratuito en tu computadora.

### Tarea

Instala el software necesario.

1. Instala Python. Consulta la [página de descargas de Python](https://www.python.org/downloads/) para obtener instrucciones sobre cómo instalar la versión más reciente de Python.

1. Instala Visual Studio Code (VS Code). Este es el editor que usarás para escribir el código de tu dispositivo virtual en Python. Consulta la [documentación de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obtener instrucciones sobre cómo instalar VS Code.

    > 💁 Puedes usar cualquier IDE o editor de Python que prefieras para estas lecciones, pero las instrucciones se basarán en el uso de VS Code.

1. Instala la extensión Pylance de VS Code. Esta extensión para VS Code proporciona compatibilidad con el lenguaje Python. Consulta la [documentación de la extensión Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obtener instrucciones sobre cómo instalar esta extensión en VS Code.

Las instrucciones para instalar y configurar la aplicación CounterFit se proporcionarán en el momento adecuado en las instrucciones de la tarea, ya que se instala por proyecto.

## Hola, mundo

Al empezar a aprender un nuevo lenguaje de programación o una nueva tecnología, es tradicional crear una aplicación «Hola, mundo»: una aplicación pequeña que muestra algo como el texto `"Hello World"` para demostrar que todas las herramientas están configuradas correctamente.

La aplicación Hola, mundo para el hardware IoT virtual comprobará que Python y Visual Studio Code estén instalados correctamente. También se conectará a CounterFit para usar los sensores y actuadores IoT virtuales. No usará ningún hardware; solo se conectará para demostrar que todo funciona.

Esta aplicación estará en una carpeta llamada `nightlight`, y se volverá a usar con código diferente en secciones posteriores de esta tarea para crear la aplicación de luz nocturna.

### Configurar un entorno virtual de Python

Una de las características más potentes de Python es la posibilidad de instalar [paquetes de Pip](https://pypi.org) : son paquetes de código escritos por otras personas y publicados en Internet. Puedes instalar un paquete de Pip en tu computadora con un solo comando y luego usarlo en tu código. Usarás Pip para instalar un paquete que permita comunicarse con CounterFit.

De forma predeterminada, cuando instalas un paquete, está disponible en toda la computadora, lo que puede provocar problemas con las versiones de los paquetes; por ejemplo, una aplicación puede depender de una versión que deja de funcionar cuando instalas una versión nueva para otra aplicación. Para solucionar este problema, puedes usar un [entorno virtual de Python](https://docs.python.org/3/library/venv.html), que es básicamente una copia de Python en una carpeta específica. Al instalar paquetes de Pip, estos se instalan únicamente en esa carpeta.

> 💁 Si usas una Raspberry Pi, no configuraste un entorno virtual en ese dispositivo para administrar los paquetes de Pip. En su lugar, usas paquetes globales, ya que el script de instalación instala globalmente los paquetes de Grove.

#### Tarea: configurar un entorno virtual de Python

Configura un entorno virtual de Python e instala los paquetes de Pip para CounterFit.

1. Desde la terminal o la línea de comandos, ejecuta lo siguiente en la ubicación que elijas para crear un directorio nuevo y acceder a él:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Ahora ejecuta lo siguiente para crear un entorno virtual en la carpeta `.venv` carpeta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Debes llamar explícitamente a `python3` para crear el entorno virtual, por si tienes Python 2 instalado además de Python 3 (la versión más reciente). Si tienes Python 2 instalado, al llamar a `python` se usará Python 2 en lugar de Python 3

1. Activa el entorno virtual:

    * En Windows:
        * Si usas el símbolo del sistema, ya sea directamente o desde Windows Terminal, ejecuta:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Si usas PowerShell, ejecuta:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Si aparece un error que indica que la ejecución de scripts está deshabilitada en este sistema, tendrás que habilitarla configurando una directiva de ejecución adecuada. Para ello, puedes iniciar PowerShell como administrador y ejecutar el siguiente comando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Escribe `Y` cuando se te pida confirmar. Luego vuelve a iniciar PowerShell e inténtalo de nuevo.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Estos comandos deben ejecutarse desde la misma ubicación en la que ejecutaste el comando para crear el entorno virtual. Nunca tendrás que acceder a la carpeta `.venv` ; siempre debes ejecutar el comando de activación y cualquier comando para instalar paquetes o ejecutar código desde la carpeta en la que estabas cuando creaste el entorno virtual.

1. Una vez activado el entorno virtual, el comando `python` predeterminado ejecutará la versión de Python que se usó para crear el entorno virtual. Ejecuta lo siguiente para obtener la versión:

    ```sh
    python --version
    ```

    El resultado debería incluir lo siguiente:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Tu versión de Python puede ser diferente; siempre que sea la versión 3.6 o superior, todo está bien. Si no es así, elimina esta carpeta, instala una versión más reciente de Python e inténtalo de nuevo.

1. Ejecuta los siguientes comandos para instalar los paquetes de Pip para CounterFit. Estos paquetes incluyen la aplicación principal de CounterFit y los adaptadores para el hardware Grove. Estos adaptadores te permiten escribir código como si estuvieras programando con sensores y actuadores físicos del ecosistema Grove, pero conectados a dispositivos IoT virtuales.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Estos paquetes de Pip solo se instalarán en el entorno virtual y no estarán disponibles fuera de él.

### Escribir el código

Una vez que el entorno virtual de Python esté listo, puedes escribir el código de la aplicación «Hola, mundo».

#### Tarea: escribir el código

Crea una aplicación Python que imprima `"Hello World"` en la consola.

1. Desde la terminal o la línea de comandos, ejecuta lo siguiente dentro del entorno virtual para crear un archivo Python llamado `app.py`:

    * En Windows, ejecuta:

        ```cmd
        type nul > app.py
        ```

    * En macOS o Linux, ejecuta:

        ```cmd
        touch app.py
        ```

1. Abre la carpeta actual en VS Code:

    ```sh
    code .
    ```

    > 💁 Si la terminal devuelve `command not found` en macOS, significa que VS Code no se ha agregado a tu PATH. Puedes agregar VS Code a tu PATH siguiendo las instrucciones de la [sección «Inicio desde la línea de comandos» de la documentación de VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) y luego ejecutar el comando. En Windows y Linux, VS Code se agrega a tu PATH de forma predeterminada.

1. Cuando se inicie VS Code, se activará el entorno virtual de Python. El entorno virtual seleccionado aparecerá en la barra de estado inferior:

    ![VS Code mostrando el entorno virtual seleccionado](../../../../../translated_images/es/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Si el terminal de VS Code ya está en ejecución cuando se inicia VS Code, el entorno virtual no estará activado allí. Lo más sencillo es cerrar el terminal con el botón **Cerrar la instancia activa del terminal** :

    ![Botón «Cerrar la instancia activa del terminal» de VS Code](../../../../../translated_images/es/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Puedes saber si el entorno virtual está activado en el terminal porque su nombre aparecerá como prefijo en la línea de comandos. Por ejemplo, podría ser:

    ```sh
    (.venv) ➜  nightlight
    ```

    Si no aparece `.venv` como prefijo en la línea de comandos, el entorno virtual no está activo en el terminal.

1. Abre un nuevo terminal de VS Code seleccionando *Terminal -> Nuevo terminal o pulsando `` CTRL+` ``. El nuevo terminal cargará el entorno virtual y el comando para activarlo aparecerá en el terminal. La línea de comandos también incluirá el nombre del entorno virtual (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abre el archivo `app.py` desde el explorador de VS Code y agrega el siguiente código:

    ```python
    print('Hello World!')
    ```

    La función `print` imprime en la consola lo que se le pase.

1. Desde el terminal de VS Code, ejecuta lo siguiente para iniciar la aplicación Python:

    ```sh
    python app.py
    ```

    El resultado incluirá lo siguiente:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 El programa «Hola, mundo» se ejecutó correctamente!

### Conectar el «hardware»

En este segundo paso de «Hola, mundo», ejecutarás la aplicación CounterFit y conectarás tu código a ella. Esto equivale a conectar hardware IoT a un kit de desarrollo.

#### Tarea: conectar el «hardware»

1. Desde el terminal de VS Code, inicia la aplicación CounterFit con el siguiente comando:

    ```sh
    counterfit
    ```

    La aplicación se iniciará y se abrirá en el navegador web:

    ![The Counter Fit app running in a browser](../../../../../translated_images/es/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Agrega el siguiente código al principio de `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Este código importa la clase `CounterFitConnection` del módulo `counterfit_connection` , que proviene del paquete de Pip `counterfit-connection` que instalaste antes. Luego inicializa una conexión con la aplicación CounterFit que se ejecuta en `127.0.0.1`, una dirección IP que siempre puedes usar para acceder a tu computadora local (a menudo llamada *localhost*), en el puerto 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Tendrás que abrir un nuevo terminal de VS Code seleccionando el botón **Crear un nuevo terminal integrado** . Esto se debe a que la aplicación CounterFit se está ejecutando en el terminal actual.

    ![Botón «Crear un nuevo terminal integrado» de VS Code](../../../../../translated_images/es/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. En este nuevo terminal, ejecuta el archivo `app.py` como antes. El estado de CounterFit cambiará a **Conectado** y el LED se encenderá.

    ![CounterFit aparece como conectado](../../../../../translated_images/es/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Puedes encontrar este código en la carpeta [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 La conexión con el hardware se realizó correctamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->