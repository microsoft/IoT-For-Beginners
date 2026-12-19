# Raspberry Pi

O [Raspberry Pi](https://raspberrypi.org) é um computador de placa única. Pode adicionar sensores e atuadores utilizando uma vasta gama de dispositivos e ecossistemas e, nestas lições, vamos utilizar um ecossistema de hardware chamado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). Vai programar o Pi e aceder aos sensores Grove utilizando Python.

![Um Raspberry Pi 4](../../../../../translated_images/pt-PT/raspberry-pi-4.fd4590d308c3d456.webp)

## Configuração

Se estiver a utilizar um Raspberry Pi como hardware IoT, tem duas opções: pode seguir todas estas lições e programar diretamente no Pi, ou ligar-se remotamente a um Pi «headless» e programar a partir do seu computador.

Antes de começar, também precisa de ligar o Grove Base Hat ao Pi.

### Tarefa - configuração

Instale o Grove Base Hat no Pi e configure o Pi

1. Ligue o Grove Base Hat ao Pi. O encaixe do Hat ajusta-se a todos os pinos GPIO do Pi; faça-o deslizar até ao fim dos pinos, até ficar bem assente na base. Fica sobre o Pi, cobrindo-o.

    ![Instalar o Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. Decida como pretende programar o Pi e consulte a secção relevante abaixo:

    * [Trabalhar diretamente no Pi](#work-directly-on-your-pi)
    * [Acesso remoto para programar o Pi](#remote-access-to-code-the-pi)

### Trabalhar diretamente no Pi

Se quiser trabalhar diretamente no Pi, pode utilizar a versão de ambiente de trabalho do Raspberry Pi OS e instalar todas as ferramentas de que precisa.

#### Tarefa - trabalhar diretamente no Pi

Configure o Pi para desenvolvimento.

1. Siga as instruções do [guia de configuração do Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) para configurar o Pi, ligá-lo a um teclado,/rato/e monitor, ligá-lo à rede Wi-Fi ou Ethernet e atualizar o software.

Para programar o Pi utilizando os sensores e atuadores Grove, terá de instalar um editor que lhe permita escrever o código do dispositivo, bem como várias bibliotecas e ferramentas que interagem com o hardware Grove.

1. Depois de o Pi reiniciar, abra o Terminal clicando no ícone **Terminal** na barra de menus superior ou selecionando *Menu -> Acessórios -> Terminal*

1. Execute o seguinte comando para garantir que o sistema operativo e o software instalado estão atualizados:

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

    Isto começa por instalar o Git, bem como o Pip, para instalar pacotes Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicie o Pi através do menu ou executando o seguinte comando no Terminal:

    ```sh
    sudo reboot
    ```

1. Depois de o Pi reiniciar, volte a abrir o Terminal e execute o seguinte comando para instalar o [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - o editor que vai utilizar para escrever o código do dispositivo em Python.

    ```sh
    sudo apt install code
    ```

    Depois de instalado, o VS Code estará disponível no menu superior.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Instale o Pylance. Trata-se de uma extensão do VS Code que fornece suporte à linguagem Python. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obter instruções sobre como instalar esta extensão no VS Code.

### Acesso remoto para programar o Pi

Em vez de programar diretamente no Pi, pode executá-lo em modo «headless», ou seja, sem estar ligado a um teclado,/rato/nem monitor, e configurá-lo e programá-lo a partir do seu computador, utilizando o Visual Studio Code.

#### Configurar o Raspberry Pi OS

Para programar remotamente, é necessário instalar o Raspberry Pi OS num cartão SD.

##### Tarefa - configurar o Raspberry Pi OS

Configure o Raspberry Pi OS sem monitor e teclado.

1. Transfira o **Raspberry Pi Imager** a partir da [página de software do Raspberry Pi OS](https://www.raspberrypi.org/software/) e instale-o

1. Insira um cartão SD no computador, utilizando um adaptador se necessário

1. Abra o Raspberry Pi Imager

1. No Raspberry Pi Imager, selecione o botão **CHOOSE OS** e, em seguida, selecione *Raspberry Pi OS (Other)*, seguido de *Raspberry Pi OS Lite (32-bit)*

    ![O Raspberry Pi Imager com o Raspberry Pi OS Lite selecionado](../../../../../translated_images/pt-PT/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 O Raspberry Pi OS Lite é uma versão do Raspberry Pi OS que não inclui a interface gráfica do ambiente de trabalho nem ferramentas com interface gráfica. Estas não são necessárias num Pi sem monitor e teclado, e a instalação é menor e o arranque mais rápido.

1. Selecione o botão **CHOOSE STORAGE** e, em seguida, selecione o cartão SD

1. Abra as **Opções avançadas** premindo `Ctrl+Shift+X`. Estas opções permitem pré-configurar o Raspberry Pi OS antes de o gravar no cartão SD.

    1. Assinale a caixa de verificação **Enable SSH** e defina uma palavra-passe para o `pi` utilizador. Esta é a palavra-passe que utilizará mais tarde para iniciar sessão no Pi.

    1. Se tenciona ligar-se ao Pi através de Wi-Fi, assinale a caixa de verificação **Configure WiFi** e introduza o SSID e a palavra-passe da rede Wi-Fi, além de selecionar o país da rede Wi-Fi. Não precisa de o fazer se utilizar um cabo Ethernet. Certifique-se de que se liga à mesma rede que o computador.

    1. Assinale a caixa de verificação **Set locale settings** e defina o país e o fuso horário

    1. Selecione o botão **SAVE** button

1. Selecione o botão **WRITE** para gravar o sistema operativo no cartão SD. Se estiver a utilizar o macOS, ser-lhe-á pedido que introduza a palavra-passe, uma vez que a ferramenta subjacente que grava imagens de disco necessita de acesso privilegiado.

O sistema operativo será gravado no cartão SD e, quando o processo estiver concluído, o sistema operativo irá ejetar o cartão e notificá-lo. Retire o cartão SD do computador, insira-o no Pi, ligue o Pi e aguarde cerca de 2 minutos para que arranque corretamente.

#### Ligar-se ao Pi

O passo seguinte é aceder remotamente ao Pi. Pode fazê-lo utilizando o `ssh`, que está disponível no macOS, Linux e versões recentes do Windows.

##### Tarefa - ligar-se ao Pi

Aceda remotamente ao Pi.

1. Abra um Terminal ou a Linha de Comandos e introduza o seguinte comando para se ligar ao Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    Se estiver a utilizar uma versão antiga do Windows que não tenha o `ssh` instalado, pode utilizar o OpenSSH. As instruções de instalação encontram-se na [documentação de instalação do OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. Isto deverá estabelecer ligação ao Pi e pedir-lhe a palavra-passe.

    A possibilidade de encontrar computadores na rede através de `<hostname>.local` é uma funcionalidade relativamente recente do Linux e do Windows. Se estiver a utilizar Linux ou Windows e receber erros a indicar que o nome do anfitrião não foi encontrado, terá de instalar software adicional para ativar a rede ZeroConf (também conhecida pela Apple como Bonjour):

    1. Se estiver a utilizar Linux, instale o Avahi com o seguinte comando:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Se estiver a utilizar Windows, a forma mais fácil de ativar o ZeroConf é instalar o [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). Também pode instalar o [iTunes for Windows](https://www.apple.com/itunes/download/) para obter uma versão mais recente do utilitário (que não está disponível isoladamente).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Introduza a palavra-passe que definiu nas Opções avançadas do Raspberry Pi Imager

#### Configurar o software no Pi

Depois de se ligar ao Pi, tem de garantir que o sistema operativo está atualizado e instalar várias bibliotecas e ferramentas que interagem com o hardware Grove.

##### Tarefa - configurar o software no Pi

Configure o software instalado no Pi e instale as bibliotecas Grove.

1. Na sua sessão `ssh` , execute o seguinte comando para atualizar e, em seguida, reiniciar o Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    O Pi será atualizado e reiniciado. A sessão `ssh` terminará quando o Pi reiniciar. Aguarde cerca de 30 segundos e volte a ligar-se.

1. Na sessão `ssh` restabelecida, execute os seguintes comandos para instalar todas as bibliotecas necessárias para o hardware Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    Isto começa por instalar o Git, bem como o Pip, para instalar pacotes Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. Reinicie o Pi executando o seguinte comando:

    ```sh
    sudo reboot
    ```

    A sessão `ssh` terminará quando o Pi reiniciar. Não é necessário voltar a ligar-se.

#### Configurar o VS Code para acesso remoto

Depois de configurar o Pi, pode ligar-se a ele a partir do seu computador utilizando o Visual Studio Code (VS Code) - um editor de texto gratuito para programadores que utilizará para escrever o código do dispositivo em Python.

##### Tarefa - configurar o VS Code para acesso remoto

Instale o software necessário e ligue-se remotamente ao Pi.

1. Instale o VS Code no computador seguindo a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. Siga as instruções da [documentação do VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) para instalar os componentes necessários

1. Seguindo as mesmas instruções, ligue o VS Code ao Pi

1. Depois de se ligar, siga as instruções de [gestão de extensões](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) para instalar a extensão [Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) remotamente no Pi

## Olá, mundo

É tradição, quando se começa a aprender uma nova linguagem de programação ou tecnologia, criar uma aplicação «Olá, mundo» - uma pequena aplicação que apresenta algo como o texto `"Hello World"` para mostrar que todas as ferramentas estão corretamente configuradas.

A aplicação Olá, mundo para o Pi permitirá confirmar que o Python e o Visual Studio Code estão corretamente instalados.

Esta aplicação ficará numa pasta chamada `nightlight`, que será reutilizada com código diferente nas secções seguintes desta tarefa para criar a aplicação de luz noturna.

### Tarefa - Olá, mundo

Crie a aplicação Olá, mundo.

1. Abra o VS Code, diretamente no Pi ou no seu computador, e ligue-se ao Pi utilizando a extensão Remote SSH

1. Inicie o Terminal do VS Code selecionando *Terminal -> Novo Terminal ou premindo `` CTRL+` ``. Abre-se no `pi` diretório pessoal do utilizador.

1. Execute os seguintes comandos para criar um diretório para o seu código e um ficheiro Python chamado `app.py` dentro desse diretório:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. Abra esta pasta no VS Code selecionando *Ficheiro -> Abrir...* e selecionando a pasta *nightlight* , e depois selecione **OK**

    ![A janela de abertura do VS Code a mostrar a pasta nightlight](../../../../../translated_images/pt-PT/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. Abra o ficheiro `app.py` no explorador do VS Code e adicione o seguinte código:

    ```python
    print('Hello World!')
    ```

    A função `print` apresenta na consola o que lhe for passado.

1. No Terminal do VS Code, execute o seguinte comando para executar a sua aplicação Python:

    ```sh
    python app.py
    ```

    > Poderá ter de chamar explicitamente `python3` para executar este código se tiver o Python 2 instalado além do Python 3 (a versão mais recente). Se tiver o Python 2 instalado, chamar `python` irá usar o Python 2 em vez do Python 3. Por predefinição, as versões mais recentes do Raspberry Pi OS têm apenas o Python 3 instalado.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> Pode encontrar este código na pasta [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 O seu programa 'Hello World' foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->