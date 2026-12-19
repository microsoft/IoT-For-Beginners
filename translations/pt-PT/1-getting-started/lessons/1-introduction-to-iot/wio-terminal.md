# Wio Terminal

O [Wio Terminal da Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) é um microcontrolador compatível com Arduino, com Wi-Fi e alguns sensores e atuadores integrados, bem como portas para adicionar mais sensores e atuadores, utilizando um ecossistema de hardware denominado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Um Wio Terminal da Seeed Studios](../../../../../translated_images/pt-PT/wio-terminal.b8299ee16587db9a.webp)

## Configuração

Para utilizar o seu Wio Terminal, terá de instalar algum software gratuito no seu computador. Também terá de atualizar o firmware do Wio Terminal antes de o poder ligar ao Wi-Fi.

### Tarefa — configuração

Instale o software necessário e atualize o firmware.

1. Instale o Visual Studio Code (VS Code). Este é o editor que irá utilizar para escrever o código do dispositivo em C/C++. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para obter instruções sobre como instalar o VS Code.

    > 💁 Outro IDE popular para o desenvolvimento Arduino é o [Arduino IDE](https://www.arduino.cc/en/software). Se já estiver familiarizado com esta ferramenta, pode utilizá-la em vez do VS Code e do PlatformIO, mas as lições apresentarão instruções baseadas na utilização do VS Code.

1. Instale a extensão PlatformIO do VS Code. Trata-se de uma extensão para o VS Code que permite programar microcontroladores em C/C++. Consulte a [documentação da extensão PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) para obter instruções sobre como instalar esta extensão no VS Code. Esta extensão depende da extensão C da Microsoft/C++ para funcionar com código C e C++, e a extensão C/C++ é instalada automaticamente quando instala o PlatformIO.

1. Ligue o Wio Terminal ao computador. O Wio Terminal tem uma porta USB-C na parte inferior, que tem de ser ligada a uma porta USB do computador. O Wio Terminal é fornecido com um cabo USB-C para USB-A, mas, se o computador tiver apenas portas USB-C, precisará de um cabo USB-C ou de um adaptador USB-A para USB-C.

1. Siga as instruções da [documentação Wio Terminal Wiki WiFi Overview](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) para configurar o Wio Terminal e atualizar o firmware.

## Olá, mundo

É tradição, ao começar a trabalhar com uma nova linguagem de programação ou tecnologia, criar uma aplicação «Olá, mundo» — uma pequena aplicação que apresenta algo como o texto `"Hello World"` para demonstrar que todas as ferramentas estão corretamente configuradas.

A aplicação Olá, mundo para o Wio Terminal irá garantir que instalou corretamente o Visual Studio Code com o PlatformIO e que o configurou para o desenvolvimento de microcontroladores.

### Criar um projeto PlatformIO

O primeiro passo é criar um novo projeto utilizando o PlatformIO configurado para o Wio Terminal.

#### Tarefa — criar um projeto PlatformIO

Crie o projeto PlatformIO.

1. Ligue o Wio Terminal ao computador

1. Inicie o VS Code

1. O ícone do PlatformIO estará na barra lateral do menu:

    ![A opção de menu PlatformIO](../../../../../translated_images/pt-PT/vscode-platformio-menu.297be26b9733e5c4.webp)

    Selecione este item do menu e, em seguida, selecione *PIO Home -> Open*

    ![A opção para abrir o PlatformIO](../../../../../translated_images/pt-PT/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. No ecrã de boas-vindas, selecione o botão **+ New Project** do

    ![Botão para criar um novo projeto](../../../../../translated_images/pt-PT/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configure o projeto no *Project Wizard*:

    1. Dê um nome ao projeto `nightlight`

    1. No menu pendente *Board* , escreva `WIO` para filtrar as placas e selecione *Seeeduino Wio Terminal*

    1. Mantenha o *Framework* como *Arduino*

    1. Deixe a caixa de verificação *Use default location* selecionada ou desmarque-a e escolha uma localização para o projeto

    1. Selecione o botão **Finish** .

    ![O assistente de projetos concluído](../../../../../translated_images/pt-PT/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    O PlatformIO irá transferir os componentes necessários para compilar código para o Wio Terminal e criar o projeto. Isto poderá demorar alguns minutos.

### Explorar o projeto PlatformIO

O explorador do VS Code apresentará vários ficheiros e pastas criados pelo assistente do PlatformIO.

#### Pastas

* `.pio` — esta pasta contém dados temporários necessários ao PlatformIO, como bibliotecas ou código compilado. É recriada automaticamente se for eliminada e não precisa de a adicionar ao controlo de versões do código-fonte se estiver a partilhar o projeto em sites como o GitHub.
* `.vscode` — esta pasta contém a configuração utilizada pelo PlatformIO e pelo VS Code. É recriada automaticamente se for eliminada e não precisa de a adicionar ao controlo de versões do código-fonte se estiver a partilhar o projeto em sites como o GitHub.
* `include` — esta pasta destina-se a ficheiros de cabeçalho externos necessários ao adicionar bibliotecas adicionais ao código. Não irá utilizar esta pasta em nenhuma destas lições.
* `lib` — esta pasta destina-se a bibliotecas externas que pretende chamar a partir do código. Não irá utilizar esta pasta em nenhuma destas lições.
* `src` — esta pasta contém o código-fonte principal da aplicação. Inicialmente, conterá um único ficheiro — `main.cpp`.
* `test` — esta pasta é onde colocaria quaisquer testes unitários para o código

#### Ficheiros

* `main.cpp` — este ficheiro na pasta `src` contém o ponto de entrada da aplicação. Abra este ficheiro; encontrará o seguinte código:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Quando o dispositivo é iniciado, a estrutura Arduino executa a função `setup` uma vez e, em seguida, executa repetidamente a função `loop` até o dispositivo ser desligado.

* `.gitignore` — este ficheiro lista os ficheiros e diretórios a ignorar ao adicionar o código ao controlo de versões do código-fonte do git, por exemplo, ao carregá-lo para um repositório no GitHub.

* `platformio.ini` — este ficheiro contém a configuração do dispositivo e da aplicação. Abra este ficheiro; encontrará o seguinte código:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    A secção `[env:seeed_wio_terminal]` contém a configuração do Wio Terminal. Pode ter várias secções `env` para que o código possa ser compilado para várias placas.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` define o hardware utilizado pelo Wio Terminal (um microcontrolador baseado em ATSAMD51)
  * `board = seeed_wio_terminal` define o tipo de placa de microcontrolador (o Wio Terminal)
  * `framework = arduino` define que este projeto utiliza a estrutura Arduino.

### Escrever a aplicação Olá, mundo

Agora está pronto para escrever a aplicação Olá, mundo.

#### Tarefa — escrever a aplicação Olá, mundo

Escreva a aplicação Olá, mundo.

1. Abra o ficheiro `main.cpp` no VS Code

1. Altere o código para corresponder ao seguinte:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    A função `setup` inicializa uma ligação à porta série — neste caso, a porta USB utilizada para ligar o Wio Terminal ao computador. O parâmetro `9600` é a [velocidade de transmissão](https://wikipedia.org/wiki/Symbol_rate) (também conhecida como taxa de símbolos), ou seja, a velocidade a que os dados serão enviados pela porta série, em bits por segundo. Esta definição significa que são enviados 9 600 bits (0s e 1s) de dados por segundo. Em seguida, aguarda que a porta série esteja pronta.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Coloque o Wio Terminal no modo de carregamento. Terá de o fazer sempre que carregar código novo para o dispositivo:

    1. Puxe rapidamente o interruptor de alimentação para baixo duas vezes — este regressa à posição ligada de cada vez.

    1. Verifique o LED de estado azul à direita da porta USB. Deverá estar a pulsar.
    
    [![Um vídeo que mostra como colocar o Wio Terminal no modo de carregamento](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Clique na imagem acima para ver um vídeo que mostra como o fazer.

1. Compile e carregue o código para o Wio Terminal

    1. Abra a paleta de comandos do VS Code

    1. Escreva `PlatformIO Upload` para procurar a opção de carregamento e selecione *PlatformIO: Upload*

        ![A opção de carregamento do PlatformIO na paleta de comandos](../../../../../translated_images/pt-PT/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        O PlatformIO compilará automaticamente o código, se necessário, antes de o carregar.

    1. O código será compilado e carregado para o Wio Terminal

        > 💁 Se estiver a utilizar o macOS, será apresentada uma notificação sobre um *DISK NOT EJECTED PROPERLY* . Isto acontece porque o Wio Terminal é montado como uma unidade durante o processo de gravação e é desligado quando o código compilado é escrito no dispositivo. Pode ignorar esta notificação.

    ⚠️ Se receber erros a indicar que a porta de carregamento não está disponível, certifique-se primeiro de que o Wio Terminal está ligado ao computador, ligado através do interruptor do lado esquerdo do ecrã e no modo de carregamento. A luz verde na parte inferior deverá estar acesa e a luz azul deverá estar a pulsar. Se o erro persistir, puxe novamente para baixo o interruptor de ligar//desligar duas vezes seguidas para forçar o Wio Terminal a entrar no modo de carregamento e tente carregar novamente.

O PlatformIO inclui um Monitor Série que pode monitorizar os dados enviados pelo cabo USB a partir do Wio Terminal. Isto permite-lhe monitorizar os dados enviados pelo comando `Serial.println("Hello World");` .

1. Abra a paleta de comandos do VS Code

1. Escreva `PlatformIO Serial` para procurar a opção Monitor Série e selecione *PlatformIO: Serial Monitor*

    ![A opção Monitor Série do PlatformIO na paleta de comandos](../../../../../translated_images/pt-PT/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Será aberto um novo terminal e os dados enviados pela porta série serão apresentados nesse terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` será apresentado no monitor série a cada 5 segundos.

> 💁 Pode encontrar este código na pasta [de código/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 O seu programa «Olá, mundo» foi bem-sucedido!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->