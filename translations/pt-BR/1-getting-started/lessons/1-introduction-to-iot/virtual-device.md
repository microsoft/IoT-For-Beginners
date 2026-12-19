# Computador virtual de placa única

Em vez de comprar um dispositivo IoT, junto com sensores e atuadores, você pode usar seu computador para simular o hardware de IoT. O [projeto CounterFit](https://github.com/CounterFit-IoT/CounterFit) permite executar localmente um aplicativo que simula hardware de IoT, como sensores e atuadores, e acessar os sensores e atuadores a partir de código Python local, escrito da mesma forma que o código que você escreveria em um Raspberry Pi usando hardware físico.

## Configuração

Para usar o CounterFit, você precisará instalar alguns softwares gratuitos no computador.

### Tarefa

Instale os softwares necessários.

1. Instale o Python. Consulte a [página de downloads do Python](https://www.python.org/downloads/) para ver as instruções de instalação da versão mais recente do Python.

1. Instale o Visual Studio Code (VS Code). Este é o editor que você usará para escrever o código do dispositivo virtual em Python. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para ver as instruções de instalação do VS Code.

    > 💁 Você pode usar qualquer IDE ou editor de Python que preferir nestas lições, mas as instruções serão baseadas no uso do VS Code.

1. Instale a extensão Pylance do VS Code. Essa extensão do VS Code oferece suporte à linguagem Python. Consulte a [documentação da extensão Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) para ver as instruções de instalação dessa extensão no VS Code.

As instruções para instalar e configurar o aplicativo CounterFit serão fornecidas no momento apropriado nas instruções da tarefa, pois ele é instalado individualmente para cada projeto.

## Olá, mundo

É tradicional, ao começar a usar uma nova linguagem ou tecnologia de programação, criar um aplicativo 'Olá, mundo' — um pequeno aplicativo que exibe algo como o texto `"Hello World"` para mostrar que todas as ferramentas estão configuradas corretamente.

O aplicativo Olá, mundo para o hardware virtual de IoT garantirá que o Python e o Visual Studio Code estejam instalados corretamente. Ele também se conectará ao CounterFit para usar os sensores e atuadores virtuais de IoT. Não usará nenhum hardware; apenas se conectará para comprovar que tudo está funcionando.

Este aplicativo ficará em uma pasta chamada `nightlight`, e será reutilizado com códigos diferentes nas próximas partes desta tarefa para criar o aplicativo de luz noturna.

### Configurar um ambiente virtual do Python

Um dos recursos poderosos do Python é a capacidade de instalar [pacotes Pip](https://pypi.org) — são pacotes de código escritos por outras pessoas e publicados na Internet. Você pode instalar um pacote Pip no computador com um único comando e, em seguida, usá-lo no seu código. Você usará o Pip para instalar um pacote que permite se comunicar com o CounterFit.

Por padrão, quando você instala um pacote, ele fica disponível em todo o computador, o que pode causar problemas com as versões dos pacotes — por exemplo, quando um aplicativo depende de uma versão que deixa de funcionar após a instalação de uma nova versão para outro aplicativo. Para contornar esse problema, você pode usar um [ambiente virtual do Python](https://docs.python.org/3/library/venv.html), que é essencialmente uma cópia do Python em uma pasta dedicada. Quando você instala pacotes Pip, eles são instalados apenas nessa pasta.

> 💁 Se você estiver usando um Raspberry Pi, não terá configurado um ambiente virtual nesse dispositivo para gerenciar os pacotes Pip. Em vez disso, estará usando pacotes globais, pois os pacotes Grove são instalados globalmente pelo script de instalação.

#### Tarefa - configurar um ambiente virtual do Python

Configure um ambiente virtual do Python e instale os pacotes Pip do CounterFit.

1. No terminal ou na linha de comando, execute o seguinte em um local de sua escolha para criar e acessar um novo diretório:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Agora execute o seguinte para criar um ambiente virtual na `.venv` pasta

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Você precisa chamar explicitamente `python3` para criar o ambiente virtual, caso tenha o Python 2 instalado além do Python 3 (versão mais recente). Se você tiver o Python2 instalado, chamar `python` usará o Python 2 em vez do Python 3

1. Ative o ambiente virtual:

    * No Windows:
        * Se estiver usando o Prompt de Comando ou o Prompt de Comando no Windows Terminal, execute:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se estiver usando o PowerShell, execute:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Se receber um erro informando que a execução de scripts está desabilitada neste sistema, será necessário habilitá-la definindo uma política de execução apropriada. Para isso, abra o PowerShell como administrador e execute o seguinte comando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Digite `Y` quando solicitado a confirmar. Em seguida, abra o PowerShell novamente e tente mais uma vez.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Esses comandos devem ser executados no mesmo local em que você executou o comando para criar o ambiente virtual. Você nunca precisará acessar a `.venv` pasta; sempre execute o comando de ativação e quaisquer comandos para instalar pacotes ou executar código a partir da pasta em que você estava ao criar o ambiente virtual.

1. Depois que o ambiente virtual for ativado, o comando padrão `python` executará a versão do Python usada para criar o ambiente virtual. Execute o seguinte para obter a versão:

    ```sh
    python --version
    ```

    A saída deve conter o seguinte:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Sua versão do Python pode ser diferente — desde que seja a versão 3.6 ou superior, está tudo certo. Caso contrário, exclua esta pasta, instale uma versão mais recente do Python e tente novamente.

1. Execute os seguintes comandos para instalar os pacotes Pip do CounterFit. Esses pacotes incluem o aplicativo CounterFit principal e também os shims para o hardware Grove. Esses shims permitem escrever código como se você estivesse programando com sensores e atuadores físicos do ecossistema Grove, mas conectados a dispositivos virtuais de IoT.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Esses pacotes pip serão instalados apenas no ambiente virtual e não estarão disponíveis fora dele.

### Escrever o código

Quando o ambiente virtual do Python estiver pronto, você poderá escrever o código do aplicativo 'Olá, mundo'

#### Tarefa - escrever o código

Crie um aplicativo Python que imprima `"Hello World"` no console.

1. No terminal ou na linha de comando, execute o seguinte dentro do ambiente virtual para criar um arquivo Python chamado `app.py`:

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

    > 💁 Se o terminal retornar `command not found` no macOS, isso significa que o VS Code não foi adicionado ao PATH. Você pode adicioná-lo ao PATH seguindo as instruções na [seção Iniciando pela linha de comando da documentação do VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) e executando o comando em seguida. No Windows e no Linux, o VS Code é adicionado ao PATH por padrão.

1. Quando o VS Code iniciar, ele ativará o ambiente virtual do Python. O ambiente virtual selecionado aparecerá na barra de status inferior:

    ![VS Code exibindo o ambiente virtual selecionado](../../../../../translated_images/pt-BR/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se o Terminal do VS Code já estiver em execução quando o VS Code iniciar, ele não terá o ambiente virtual ativado. A maneira mais fácil é encerrar o terminal usando o botão **Encerrar a instância de terminal ativa** :

    ![Botão Encerrar a instância de terminal ativa do VS Code](../../../../../translated_images/pt-BR/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Você pode saber se o ambiente virtual está ativado no terminal porque o nome dele aparecerá como prefixo no prompt do terminal. Por exemplo, pode ser:

    ```sh
    (.venv) ➜  nightlight
    ```

    Se você não tiver `.venv` como prefixo no prompt, o ambiente virtual não está ativo no terminal.

1. Abra um novo Terminal do VS Code selecionando *Terminal -> Novo Terminal, ou pressionando `` CTRL+` ``. O novo terminal carregará o ambiente virtual, e o comando para ativá-lo aparecerá no terminal. O nome do ambiente virtual também aparecerá no prompt (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Abra o arquivo `app.py` no explorador do VS Code e adicione o seguinte código:

    ```python
    print('Hello World!')
    ```

    A função `print` imprime no console tudo o que é passado para ela.

1. No terminal do VS Code, execute o seguinte para executar seu aplicativo Python:

    ```sh
    python app.py
    ```

    O seguinte aparecerá na saída:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Seu programa 'Olá, mundo' foi executado com sucesso!

### Conectar o 'hardware'

Como uma segunda etapa do 'Olá, mundo', você executará o aplicativo CounterFit e conectará seu código a ele. Isso equivale, no ambiente virtual, a conectar hardware de IoT a um kit de desenvolvimento.

#### Tarefa - conectar o 'hardware'

1. No terminal do VS Code, inicie o aplicativo CounterFit com o seguinte comando:

    ```sh
    counterfit
    ```

    O aplicativo começará a ser executado e será aberto no navegador:

    ![The Counter Fit app running in a browser](../../../../../translated_images/pt-BR/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Adicione o seguinte código ao início de `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Este código importa a classe `CounterFitConnection` do módulo `counterfit_connection` , que vem do pacote `counterfit-connection` pip instalado anteriormente. Em seguida, ele inicializa uma conexão com o aplicativo CounterFit em execução em `127.0.0.1`, que é um endereço IP que você sempre pode usar para acessar seu computador local (frequentemente chamado de *localhost*), na porta 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Será necessário abrir um novo terminal do VS Code selecionando o botão **Criar um novo terminal integrado** . Isso porque o aplicativo CounterFit está sendo executado no terminal atual.

    ![Botão Criar um novo terminal integrado do VS Code](../../../../../translated_images/pt-BR/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. Neste novo terminal, execute o arquivo `app.py` como antes. O status do CounterFit mudará para **Conectado** e o LED acenderá.

    ![CounterFit indicando que está conectado](../../../../../translated_images/pt-BR/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Você pode encontrar este código na pasta [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 Sua conexão com o hardware foi bem-sucedida!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->