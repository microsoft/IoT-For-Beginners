# Virtual single-board computer

Instead make you buy IoT device, sensors and actuators, you fit use your computer simulate IoT hardware. The [CounterFit project](https://github.com/CounterFit-IoT/CounterFit) dey allow you run app for your computer wey go simulate IoT hardware like sensors and actuators, and access the sensors and actuators from local Python code wey dem write the same way as code wey you go write for Raspberry Pi with real hardware.

## Setup

To use CounterFit, you go need install some free software for your computer.

### Task

Install the software wey you need.

1. Install Python. Check the [Python downloads page](https://www.python.org/downloads/) for instruction on how to install the latest version of Python.

1. Install Visual Studio Code (VS Code). Na this editor you go use write the code for your virtual device with Python. Check the [VS Code documentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instruction on how to install VS Code.

    > 💁 You fit use any Python IDE or editor for these lessons if you get tool wey you prefer, but the lessons go give instruction based on using VS Code.

1. Install the VS Code Pylance extension. Na extension for VS Code wey dey provide support for Python language. Check the [Pylance extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instruction on how to install this extension for VS Code.

Dem go give you instruction to install and configure the CounterFit app for the right time inside the assignment instructions, because dem dey install am separately for each project.

## Hello world

E be normal when you start to use new programming language or technology to create 'Hello World' application - small application wey go show something like this text `"Hello World"` to show say dem configure all the tools well.

The Hello World app for virtual IoT hardware go make sure say dem install Python and Visual Studio Code well. E go also connect to CounterFit for virtual IoT sensors and actuators. E no go use any hardware; e go just connect to prove say everything dey work.

This app go dey inside folder wey dem call `nightlight`, and dem go use am again with different code for later parts of this assignment to build the nightlight application.

### Configure Python virtual environment

One powerful feature of Python na say you fit install [Pip packages](https://pypi.org) - na packages of code wey other people write and publish for the Internet. You fit install Pip package for your computer with one command, then use the package for your code. You go use Pip install package wey go connect to CounterFit.

By default, when you install package, you fit use am anywhere for your computer, and this fit cause wahala with package versions - for example, one application fit depend on one version of package wey go stop to work when you install new version for another application. To solve this problem, you fit use [Python virtual environment](https://docs.python.org/3/library/venv.html), wey be like copy of Python for one special folder, and when you install Pip packages, dem go install only inside that folder.

> 💁 If you dey use Raspberry Pi, you no set up virtual environment for that device to manage Pip packages. Instead, you dey use global packages, because the installer script install the Grove packages globally.

#### Task - configure Python virtual environment

Configure Python virtual environment and install the Pip packages for CounterFit.

1. For your terminal or command line, run this for any location wey you choose to create and enter new directory:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Now run this to create virtual environment inside the `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 You need to call `python3` directly to create the virtual environment, just in case say you install Python 2 join Python 3 (the latest version). If you install Python2, calling `python` go use Python 2 instead of Python 3

1. Activate the virtual environment:

    * For Windows:
        * If you dey use Command Prompt, or Command Prompt through Windows Terminal, run:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * If you dey use PowerShell, run:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > If you see error wey talk say dem disable running scripts for this system, you go need allow scripts to run by setting the correct execution policy. You fit do this by open PowerShell as administrator, then run this command:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Enter `Y` when e ask you to confirm. Then open PowerShell again and try one more time.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 You need run these commands from the same place wey you run the command to create virtual environment. You no go ever need enter the `.venv` folder; you suppose always run the activate command, and any command to install packages or run code, from the folder wey you dey when you create the virtual environment.

1. Once you activate the virtual environment, the default `python` command go run the Python version wey dem use create the virtual environment. Run this to check the version:

    ```sh
    python --version
    ```

    The output suppose get this:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Your Python version fit different - as long as na version 3.6 or higher, you dey okay. If e no be so, delete this folder, install newer version of Python and try again.

1. Run these commands to install the Pip packages for CounterFit. These packages include the main CounterFit app and shims for Grove hardware. These shims allow you write code as if you dey program with real sensors and actuators from Grove ecosystem, but connected to virtual IoT devices.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Dem go install these pip packages only inside the virtual environment, and you no go fit use dem outside am.

### Write the code

Once the Python virtual environment don ready, you fit write the code for the 'Hello World' application

#### Task - write the code

Create Python application wey go print `"Hello World"` for console.

1. For your terminal or command line, run this inside the virtual environment to create Python file wey dem call `app.py`:

    * For Windows run:

        ```cmd
        type nul > app.py
        ```

    * For macOS or Linux, run:

        ```cmd
        touch app.py
        ```

1. Open the current folder for VS Code:

    ```sh
    code .
    ```

    > 💁 If your terminal show `command not found` for macOS, e mean say dem never add VS Code to your PATH. You fit add VS Code to your PATH by following the instruction for the [Launching from the command line section of the VS Code documentation](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) then run the command. For Windows and Linux, dem add VS Code to your PATH by default.

1. When VS Code start, e go activate the Python virtual environment. The virtual environment wey dem select go show for the status bar for bottom:

    ![VS Code wey dey show the virtual environment dem select](../../../../../translated_images/pcm/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. If VS Code Terminal don dey run when VS Code start, e no go get virtual environment wey dem activate. The easiest thing na to stop the terminal with the **Kill the active terminal instance** button:

    ![VS Code Kill the active terminal instance button](../../../../../translated_images/pcm/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    You fit know whether the terminal don activate the virtual environment because the environment name go show before the terminal prompt. For example, e fit be:

    ```sh
    (.venv) ➜  nightlight
    ```

    If you no see `.venv` before the prompt, the terminal no activate the virtual environment.

1. Open new VS Code Terminal by selecting *Terminal -> New Terminal, or press `` CTRL+` ``. The new terminal go load the virtual environment, and the command to activate am go show for the terminal. The prompt go also show the name of the virtual environment (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Open the `app.py` file from the VS Code explorer and add this code:

    ```python
    print('Hello World!')
    ```

    The `print` function dey print anything wey dem pass give am to the console.

1. From the VS Code terminal, run this to run your Python app:

    ```sh
    python app.py
    ```

    The output go show this:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Your 'Hello World' program don work well!

### Connect the 'hardware'

As second 'Hello World' step, you go run the CounterFit app and connect your code to am. This na the virtual version of plugging IoT hardware into dev kit.

#### Task - connect the 'hardware'

1. From the VS Code terminal, start the CounterFit app with this command:

    ```sh
    counterfit
    ```

    The app go start and open for your web browser:

    ![The Counter Fit app running in a browser](../../../../../translated_images/pcm/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Add this code for the top of `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    This code dey import the `CounterFitConnection` class from the `counterfit_connection` module, wey come from the `counterfit-connection` pip package wey you install before. E go then start connection to the CounterFit app wey dey run for `127.0.0.1`, wey be IP address wey you fit always use to access your local computer (wey people dey often call *localhost*), for port 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. You go need open new VS Code terminal by selecting the **Create a new integrated terminal** button. Na because the CounterFit app dey run for the current terminal.

    ![VS Code Create a new integrated terminal button](../../../../../translated_images/pcm/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. For this new terminal, run the `app.py` file like before. The CounterFit status go change to **Connected** and the LED go light up.

    ![Counter Fit wey dey show say e don connect](../../../../../translated_images/pcm/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 You fit find this code inside the [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) folder.

😀 Your connection to the hardware don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->