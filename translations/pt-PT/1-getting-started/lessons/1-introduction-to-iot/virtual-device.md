# Computador de placa única virtual

Em vez de comprar um dispositivo IoT, juntamente com sensores e atuadores, pode utilizar o seu computador para simular hardware IoT. O [projeto CounterFit](https://github.com/CounterFit-IoT/CounterFit) permite executar localmente uma aplicação que simula hardware IoT, como sensores e atuadores, e aceder aos sensores e atuadores a partir de código Python local, escrito da mesma forma que o código que escreveria num Raspberry Pi com hardware físico.

## Configuração

Para utilizar o CounterFit, terá de instalar algum software gratuito no seu computador.

### Tarefa

Instale o software necessário.

1. Instale o Python. Consulte a [página de transferências do Python](https://www.python.org/downloads/) para obter instruções sobre como instalar a versão mais recente do Python.

1. Instale o Visual Studio Code (VS Code). Este é o editor que irá utilizar para escrever o código do seu dispositivo virtual em Python. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obter instruções sobre como instalar o VS Code.

    > 💁 Pode utilizar qualquer IDE ou editor de Python que prefira nestas lições, mas as instruções baseiam-se na utilização do VS Code.

1. Instale a extensão Pylance do VS Code. Esta extensão fornece suporte para a linguagem Python no VS Code. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para obter instruções sobre como instalar esta extensão no VS Code.

As instruções para instalar e configurar a aplicação CounterFit serão fornecidas no momento adequado, nas instruções da tarefa, uma vez que a instalação é feita por projeto.

## Olá, mundo

É tradição, ao começar a utilizar uma nova linguagem de programação ou tecnologia, criar uma aplicação «Hello World» — uma aplicação pequena que apresenta algo como o texto `"Hello World"` para mostrar que todas as ferramentas estão corretamente configuradas.

A aplicação Hello World para o hardware IoT virtual irá garantir que o Python e o Visual Studio Code estão corretamente instalados. Também irá estabelecer ligação ao CounterFit para utilizar os sensores e atuadores IoT virtuais. Não utilizará hardware; apenas estabelecerá a ligação para confirmar que tudo está a funcionar.

Esta aplicação ficará numa pasta chamada `nightlight`, e será reutilizada com código diferente nas partes seguintes desta tarefa para criar a aplicação de luz noturna.

### Configurar um ambiente virtual Python

Uma das funcionalidades mais poderosas do Python é a possibilidade de instalar [pacotes Pip](https://pypi.org) — pacotes de código escritos por outras pessoas e publicados na Internet. Pode instalar um pacote Pip no seu computador com um único comando e, em seguida, utilizá-lo no seu código. Irá utilizar o Pip para instalar um pacote que permite comunicar com o CounterFit.

Por predefinição, quando instala um pacote, este fica disponível em todo o computador, o que pode causar problemas com as versões dos pacotes — por exemplo, uma aplicação pode depender de uma versão de um pacote que deixa de funcionar quando instala uma versão mais recente para outra aplicação. Para contornar este problema, pode utilizar um [ambiente virtual Python](https://docs.python.org/3/library/venv.html), essencialmente uma cópia do Python numa pasta dedicada. Quando instala pacotes Pip, estes são instalados apenas nessa pasta.

> 💁 Se estiver a utilizar um Raspberry Pi, não configurou um ambiente virtual nesse dispositivo para gerir os pacotes Pip. Em vez disso, está a utilizar pacotes globais, uma vez que os pacotes Grove são instalados globalmente pelo script de instalação.

#### Tarefa — configurar um ambiente virtual Python

Configure um ambiente virtual Python e instale os pacotes Pip do CounterFit.

1. No terminal ou na linha de comandos, execute o seguinte comando numa localização à sua escolha para criar e aceder a um novo diretório:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Em seguida, execute o seguinte para criar um ambiente virtual na pasta `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Tem de invocar explicitamente `python3` para criar o ambiente virtual, caso tenha o Python 2 instalado juntamente com o Python 3 (a versão mais recente). Se tiver o Python 2 instalado, invocar `python` irá utilizar o Python 2 em vez do Python 3

1. Ative o ambiente virtual:

    * No Windows:
        * Se estiver a utilizar a Linha de Comandos, ou a Linha de Comandos através do Windows Terminal, execute:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se estiver a utilizar o PowerShell, execute:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Se receber um erro a indicar que a execução de scripts está desativada neste sistema, terá de ativar a execução de scripts definindo uma política de execução adequada. Para tal, inicie o PowerShell como administrador e execute o seguinte comando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Introduza `Y` quando lhe for pedido que confirme. Em seguida, reinicie o PowerShell e tente novamente.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Estes comandos devem ser executados a partir da mesma localização onde executou o comando para criar o ambiente virtual. Nunca terá de aceder à pasta `.venv` ; deve executar sempre o comando de ativação e quaisquer comandos para instalar pacotes ou executar código a partir da pasta onde criou o ambiente virtual.

1. Depois de ativar o ambiente virtual, o comando `python` predefinido executará a versão do Python utilizada para criar o ambiente virtual. Execute o seguinte para obter a versão:

    ```sh
    python --version
    ```

    O resultado deverá incluir o seguinte:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 A sua versão do Python poderá ser diferente — desde que seja a versão 3.6 ou posterior, está tudo bem. Caso contrário, elimine esta pasta, instale uma versão mais recente do Python e tente novamente.

1. Execute os seguintes comandos para instalar os pacotes Pip do CounterFit. Estes pacotes incluem a aplicação CounterFit principal, bem como adaptadores para o hardware Grove. Estes adaptadores permitem escrever código como se estivesse a programar com sensores e atuadores físicos do ecossistema Grove, mas ligados a dispositivos IoT virtuais.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Estes pacotes Pip só serão instalados no ambiente virtual e não estarão disponíveis fora dele.

### Escrever o código

Quando o ambiente virtual Python estiver pronto, pode escrever o código da aplicação «Hello World».

#### Tarefa — escrever o código

Crie uma aplicação Python que apresente `"Hello World"` na consola.

1. No terminal ou na linha de comandos, execute o seguinte dentro do ambiente virtual para criar um ficheiro Python chamado `app.py`:

    * No Windows, execute:

        ```cmd
        type nul > app.py
        ```

    * No macOS ou Linux, execute:

        ```cmd
        touch app.py
        ```

1. Abra a pasta atual no VS Code:

    ```sh
    code .
    ```

    > 💁 Se o terminal apresentar `command not found` no macOS, isso significa que o VS Code não foi adicionado ao PATH. Pode adicionar o VS Code ao PATH seguindo as instruções da [secção sobre iniciar a partir da linha de comandos da documentação do VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) e executar o comando em seguida. No Windows e no Linux, o VS Code é adicionado ao PATH por predefinição.

1. Quando o VS Code iniciar, ativará o ambiente virtual Python. O ambiente virtual selecionado será apresentado na barra de estado inferior:

    ![VS Code a mostrar o ambiente virtual selecionado](../../../../../translated_images/pt-PT/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se o Terminal do VS Code já estiver em execução quando o VS Code iniciar, o ambiente virtual não estará ativado. A forma mais fácil de resolver isto é terminar o terminal através do botão **Terminar a instância do terminal ativa** :

    ![Botão Terminar a instância do terminal ativa do VS Code](../../../../../translated_images/pt-PT/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Pode verificar se o ambiente virtual está ativado no terminal porque o nome do ambiente virtual aparece como prefixo na linha de comandos do terminal. Por exemplo, poderá ser:

    ```sh
    (.venv) ➜  nightlight
    ```

    Se não tiver `.venv` como prefixo na linha de comandos, o ambiente virtual não está ativo no terminal.

1. Inicie um novo Terminal do VS Code selecionando *Terminal -> Novo Terminal, ou premindo `` CTRL+` ``. O novo terminal carregará o ambiente virtual e a chamada para o ativar será apresentada no terminal. O nome do ambiente virtual também aparecerá na linha de comandos (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abra o ficheiro `app.py` no Explorador do VS Code e adicione o seguinte código:

    ```python
    print('Hello World!')
    ```

    A função `print` imprime na consola tudo o que lhe for transmitido.

1. No terminal do VS Code, execute o seguinte para executar a aplicação Python:

    ```sh
    python app.py
    ```

    O resultado será o seguinte:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 O seu programa «Hello World» foi executado com sucesso!

### Ligar o «hardware»

Como segundo passo de «Hello World», irá executar a aplicação CounterFit e ligar-lhe o seu código. Este é o equivalente virtual de ligar hardware IoT a um kit de desenvolvimento.

#### Tarefa — ligar o «hardware»

1. No terminal do VS Code, inicie a aplicação CounterFit com o seguinte comando:

    ```sh
    counterfit
    ```

    A aplicação começará a ser executada e abrir-se-á no navegador:

    ![The Counter Fit app running in a browser](../../../../../translated_images/pt-PT/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Adicione o seguinte código no início de `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Este código importa a classe `CounterFitConnection` do módulo `counterfit_connection` , que faz parte do pacote Pip `counterfit-connection` que instalou anteriormente. Em seguida, inicializa uma ligação à aplicação CounterFit em execução em `127.0.0.1`, um endereço IP que pode utilizar sempre para aceder ao seu computador local (frequentemente designado por *localhost*), na porta 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Terá de iniciar um novo terminal do VS Code, selecionando o botão **Criar um novo terminal integrado** . Isto deve-se ao facto de a aplicação CounterFit estar a ser executada no terminal atual.

    ![Botão Criar um novo terminal integrado do VS Code](../../../../../translated_images/pt-PT/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Neste novo terminal, execute o ficheiro `app.py` como anteriormente. O estado do CounterFit mudará para **Ligado** e o LED acender-se-á.

    ![Counter Fit a indicar que está ligado](../../../../../translated_images/pt-PT/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Pode encontrar este código na pasta [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 A ligação ao hardware foi estabelecida com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->