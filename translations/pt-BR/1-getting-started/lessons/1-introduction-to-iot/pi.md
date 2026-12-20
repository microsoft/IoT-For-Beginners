# Raspberry Pi

O [Raspberry Pi](https://raspberrypi.org) é um computador de placa única. Você pode adicionar sensores e atuadores usando uma ampla variedade de dispositivos e ecossistemas e, nestas lições, usando um ecossistema de hardware chamado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Você programará seu Pi e acessará os sensores Grove usando Python.

![Um Raspberry Pi 4](../../../../../translated_images/pt-BR/raspberry-pi-4.fd4590d308c3d456.webp)

## Configuração

Se você estiver usando um Raspberry Pi como hardware de IoT, terá duas opções: fazer todas estas lições e programar diretamente no Pi ou conectar-se remotamente a um Pi “headless” e programar usando seu computador.

Antes de começar, você também precisa conectar o Grove Base Hat ao seu Pi.

### Tarefa - configuração

Instale o Grove base hat no seu Pi e configure o Pi

1. Conecte o Grove base hat ao seu Pi. O soquete do hat se encaixa sobre todos os pinos GPIO do Pi; deslize-o totalmente pelos pinos até que fique bem firme na base. Ele fica sobre o Pi, cobrindo-o.

    ![Encaixando o grove hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Decida como você quer programar seu Pi e acesse a seção correspondente abaixo:

    * [Trabalhar diretamente no Pi](#work-directly-on-your-pi)
    * [Acesso remoto para programar o Pi](#remote-access-to-code-the-pi)

### Trabalhar diretamente no Pi

Se quiser trabalhar diretamente no Pi, você pode usar a versão para desktop do Raspberry Pi OS e instalar todas as ferramentas necessárias.

#### Tarefa - trabalhar diretamente no Pi

Configure seu Pi para desenvolvimento.

1. Siga as instruções no [guia de configuração do Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) para configurar seu Pi, conectá-lo a um teclado/mouse/monitor, conectá-lo à sua rede Wi-Fi ou Ethernet e atualizar o software.

Para programar o Pi usando os sensores e atuadores Grove, você precisará instalar um editor para escrever o código do dispositivo e diversas bibliotecas e ferramentas que interagem com o hardware Grove.

1. Depois que o Pi reiniciar, abra o Terminal clicando no ícone **Terminal** na barra de menu superior ou escolhendo *Menu -> Acessórios -> Terminal*

1. Execute o seguinte comando para garantir que o sistema operacional e o software instalado estejam atualizados:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. Execute os seguintes comandos para instalar todas as bibliotecas necessárias para o hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Isso começa instalando o Git, junto com o Pip para instalar pacotes Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicie o Pi pelo menu ou executando o seguinte comando no Terminal:

    ```sh
    sudo reboot
    ```

1. Depois que o Pi reiniciar, abra o Terminal novamente e execute o seguinte comando para instalar o [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - este é o editor que você usará para escrever o código do dispositivo em Python.

    ```sh
    sudo apt install code
    ```

    Depois de instalado, o VS Code estará disponível no menu superior.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Instale o Pylance. Esta é uma extensão do VS Code que oferece suporte à linguagem Python. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obter instruções sobre como instalar esta extensão no VS Code.

### Acesso remoto para programar o Pi

Em vez de programar diretamente no Pi, ele pode funcionar em modo “headless”, ou seja, sem estar conectado a um teclado/mouse/monitor; nesse caso, você pode configurá-lo e programá-lo no seu computador usando o Visual Studio Code.

#### Configurar o Pi OS

Para programar remotamente, o Pi OS precisa ser instalado em um cartão SD.

##### Tarefa - configurar o Pi OS

Configure o Pi OS headless.

1. Baixe o **Raspberry Pi Imager** na [página do software Raspberry Pi OS](https://www.raspberrypi.org/software/) e instale-o

1. Insira um cartão SD no computador, usando um adaptador se necessário

1. Abra o Raspberry Pi Imager

1. No Raspberry Pi Imager, selecione o botão **CHOOSE OS** e depois selecione *Raspberry Pi OS (Other)*, e, em seguida, *Raspberry Pi OS Lite (32-bit)*

    ![O Raspberry Pi Imager com o Raspberry Pi OS Lite selecionado](../../../../../translated_images/pt-BR/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite é uma versão do Raspberry Pi OS que não inclui a interface gráfica nem ferramentas baseadas nela. Elas não são necessárias em um Pi headless; sua ausência torna a instalação menor e acelera a inicialização.

1. Selecione o botão **CHOOSE STORAGE** e depois selecione seu cartão SD

1. Abra as **Opções avançadas** pressionando `Ctrl+Shift+X`. Essas opções permitem pré-configurar o Raspberry Pi OS antes de gravá-lo no cartão SD.

    1. Marque a caixa de seleção **Enable SSH** e defina uma senha para o `pi` usuário. Essa é a senha que você usará mais tarde para entrar no Pi.

    1. Se pretende se conectar ao Pi por Wi-Fi, marque a caixa de seleção **Configure WiFi** e informe o SSID e a senha da sua rede Wi-Fi, além de selecionar o país. Você não precisa fazer isso se for usar um cabo Ethernet. Certifique-se de que a rede à qual você se conecta seja a mesma usada pelo computador.

    1. Marque a caixa de seleção **Set locale settings** e defina seu país e fuso horário

    1. Selecione o botão **SAVE** botão

1. Selecione o botão **WRITE** para gravar o sistema operacional no cartão SD. Se estiver usando macOS, será solicitado que você informe sua senha, pois a ferramenta subjacente que grava imagens de disco precisa de acesso privilegiado.

O sistema operacional será gravado no cartão SD e, quando o processo terminar, o sistema ejetará o cartão e exibirá uma notificação. Remova o cartão SD do computador, insira-o no Pi, ligue o Pi e aguarde cerca de 2 minutos para que ele inicialize corretamente.

#### Conectar-se ao Pi

A próxima etapa é acessar o Pi remotamente. Você pode fazer isso usando `ssh`, que está disponível no macOS, Linux e versões recentes do Windows.

##### Tarefa - conectar-se ao Pi

Acesse o Pi remotamente.

1. Abra um Terminal ou Prompt de Comando e digite o seguinte comando para se conectar ao Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Se você estiver usando uma versão antiga do Windows que não tenha o `ssh` instalado, poderá usar o OpenSSH. Você encontra as instruções de instalação na [documentação de instalação do OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Isso deverá conectar você ao Pi e solicitar a senha.

    Encontrar computadores na sua rede usando `<hostname>.local` é um recurso relativamente recente no Linux e no Windows. Se estiver usando Linux ou Windows e receber erros informando que o nome do host não foi encontrado, será necessário instalar software adicional para habilitar a rede ZeroConf (também chamada de Bonjour pela Apple):

    1. Se estiver usando Linux, instale o Avahi com o seguinte comando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Se estiver usando Windows, a maneira mais fácil de habilitar o ZeroConf é instalar o [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Você também pode instalar o [iTunes for Windows](https://www.apple.com/itunes/download/) para obter uma versão mais recente do utilitário (que não está disponível de forma independente).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Digite a senha definida nas Opções avançadas do Raspberry Pi Imager

#### Configurar o software no Pi

Depois de se conectar ao Pi, você precisa garantir que o sistema operacional esteja atualizado e instalar diversas bibliotecas e ferramentas que interagem com o hardware Grove.

##### Tarefa - configurar o software no Pi

Configure o software instalado no Pi e instale as bibliotecas Grove.

1. Na sua sessão de `ssh` , execute o seguinte comando para atualizar e depois reiniciar o Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    O Pi será atualizado e reiniciado. A sessão de `ssh` será encerrada quando o Pi reiniciar. Portanto, aguarde cerca de 30 segundos e conecte-se novamente.

1. Na sessão de `ssh` reconectada, execute os seguintes comandos para instalar todas as bibliotecas necessárias para o hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Isso começa instalando o Git, junto com o Pip para instalar pacotes Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicie o Pi executando o seguinte comando:

    ```sh
    sudo reboot
    ```

    A sessão de `ssh` será encerrada quando o Pi reiniciar. Não é necessário se conectar novamente.

#### Configurar o VS Code para acesso remoto

Depois de configurar o Pi, você poderá se conectar a ele usando o Visual Studio Code (VS Code) no seu computador — este é um editor de texto gratuito para desenvolvimento que você usará para escrever o código do dispositivo em Python.

##### Tarefa - configurar o VS Code para acesso remoto

Instale o software necessário e conecte-se remotamente ao Pi.

1. Instale o VS Code no seu computador seguindo a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Siga as instruções na [documentação do VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) para instalar os componentes necessários

1. Seguindo as mesmas instruções, conecte o VS Code ao Pi

1. Depois de se conectar, siga as instruções de [gerenciamento de extensões](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) para instalar a [extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) remotamente no Pi

## Olá, mundo

É tradição, ao começar a aprender uma nova linguagem de programação ou tecnologia, criar um aplicativo “Hello World” — um pequeno aplicativo que exibe algo como o texto `"Hello World"` para mostrar que todas as ferramentas estão configuradas corretamente.

O aplicativo Hello World para o Pi garantirá que o Python e o Visual Studio Code estejam instalados corretamente.

Este aplicativo ficará em uma pasta chamada `nightlight`, e será reutilizado com códigos diferentes em etapas posteriores deste trabalho para criar o aplicativo de luz noturna.

### Tarefa - olá, mundo

Crie o aplicativo Hello World.

1. Abra o VS Code diretamente no Pi ou no seu computador, conectado ao Pi usando a extensão Remote SSH

1. Abra o Terminal do VS Code selecionando *Terminal -> Novo Terminal ou pressionando `` CTRL+` ``. Ele será aberto no `pi` diretório inicial do usuário.

1. Execute os comandos a seguir para criar um diretório para seu código e um arquivo Python chamado `app.py` dentro desse diretório:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Abra esta pasta no VS Code selecionando *Arquivo -> Abrir...* e selecionando a pasta *nightlight* , depois selecione **OK**

    ![A janela de abertura do VS Code mostrando a pasta nightlight](../../../../../translated_images/pt-BR/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Abra o arquivo `app.py` no explorador do VS Code e adicione o seguinte código:

    ```python
    print('Hello World!')
    ```

    A função `print` imprime no console tudo o que é passado para ela.

1. No Terminal do VS Code, execute o seguinte comando para iniciar seu aplicativo Python:

    ```sh
    python app.py
    ```

    > 💁 Talvez seja necessário chamar explicitamente `python3` para executar este código se você tiver o Python 2 instalado além do Python 3 (a versão mais recente). Se você tiver o Python 2 instalado, chamar `python` usará o Python 2 em vez do Python 3. Por padrão, as versões mais recentes do Raspberry Pi OS têm apenas o Python 3 instalado.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 Você pode encontrar este código na pasta [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 Seu programa 'Hello World' foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->