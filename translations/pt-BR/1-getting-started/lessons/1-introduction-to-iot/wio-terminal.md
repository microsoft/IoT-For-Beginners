# Wio Terminal

O [Wio Terminal da Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) é um microcontrolador compatível com Arduino, com Wi-Fi e alguns sensores e atuadores integrados, além de portas para adicionar mais sensores e atuadores, usando um ecossistema de hardware chamado [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Um Wio Terminal da Seeed Studios](../../../../../translated_images/pt-BR/wio-terminal.b8299ee16587db9a.webp)

## Configuração

Para usar o Wio Terminal, você precisará instalar alguns softwares gratuitos no computador. Também será necessário atualizar o firmware do Wio Terminal antes de conectá-lo ao Wi-Fi.

### Tarefa - configuração

Instale os softwares necessários e atualize o firmware.

1. Instale o Visual Studio Code (VS Code). Este é o editor que você usará para escrever o código do dispositivo em C/C++. Consulte a [documentação do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) para ver instruções sobre como instalar o VS Code.

    > 💁 Outro IDE popular para desenvolvimento com Arduino é o [Arduino IDE](https://www.arduino.cc/en/software). Se você já conhece essa ferramenta, pode usá-la em vez do VS Code e do PlatformIO, mas as instruções das aulas serão baseadas no uso do VS Code.

1. Instale a extensão PlatformIO do VS Code. Essa extensão para o VS Code oferece suporte à programação de microcontroladores em C/C++. Consulte a [documentação da extensão PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) para ver instruções sobre como instalar essa extensão no VS Code. Essa extensão depende da extensão Microsoft C/C++ para funcionar com código C e C++, e a extensão C/C++ é instalada automaticamente quando você instala o PlatformIO.

1. Conecte o Wio Terminal ao computador. O Wio Terminal tem uma porta USB-C na parte inferior, que precisa ser conectada a uma porta USB do computador. O Wio Terminal vem com um cabo USB-C para USB-A, mas, se o computador tiver apenas portas USB-C, você precisará de um cabo USB-C ou de um adaptador USB-A para USB-C.

1. Siga as instruções da [documentação WiFi Overview da Wiki do Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) para configurar o Wio Terminal e atualizar o firmware.

## Olá, mundo

É tradição, ao começar a aprender uma nova linguagem de programação ou tecnologia, criar um aplicativo 'Hello World' — um pequeno aplicativo que exibe algo como o texto `"Hello World"` para mostrar que todas as ferramentas estão configuradas corretamente.

O aplicativo Hello World para o Wio Terminal garantirá que o Visual Studio Code esteja instalado corretamente com o PlatformIO e configurado para o desenvolvimento de microcontroladores.

### Criar um projeto PlatformIO

A primeira etapa é criar um novo projeto usando o PlatformIO configurado para o Wio Terminal.

#### Tarefa - criar um projeto PlatformIO

Crie o projeto PlatformIO.

1. Conecte o Wio Terminal ao computador

1. Inicie o VS Code

1. O ícone do PlatformIO estará na barra lateral do menu:

    ![A opção de menu PlatformIO](../../../../../translated_images/pt-BR/vscode-platformio-menu.297be26b9733e5c4.webp)

    Selecione esse item do menu e, em seguida, selecione *PIO Home -> Abrir*

    ![A opção Abrir do PlatformIO](../../../../../translated_images/pt-BR/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Na tela de boas-vindas, selecione o botão **+ Novo projeto** button

    ![O botão de novo projeto](../../../../../translated_images/pt-BR/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configure o projeto no *Assistente de projetos*:

    1. Dê um nome ao projeto `nightlight`

    1. No menu suspenso *Placa* , digite `WIO` para filtrar as placas e selecione *Seeeduino Wio Terminal*

    1. Mantenha a opção *Framework* como *Arduino*

    1. Deixe a caixa de seleção *Usar local padrão* marcada ou desmarque-a e selecione um local para o projeto

    1. Selecione o botão **Concluir** button

    ![O assistente de projetos concluído](../../../../../translated_images/pt-BR/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    O PlatformIO baixará os componentes necessários para compilar código para o Wio Terminal e criará o projeto. Isso pode levar alguns minutos.

### Explore o projeto PlatformIO

O explorador do VS Code mostrará vários arquivos e pastas criados pelo assistente do PlatformIO.

#### Pastas

* `.pio` - esta pasta contém dados temporários necessários ao PlatformIO, como bibliotecas ou código compilado. Ela é recriada automaticamente se for excluída, e não é necessário adicioná-la ao controle de código-fonte se você compartilhar o projeto em sites como o GitHub.
* `.vscode` - esta pasta contém a configuração usada pelo PlatformIO e pelo VS Code. Ela é recriada automaticamente se for excluída, e não é necessário adicioná-la ao controle de código-fonte se você compartilhar o projeto em sites como o GitHub.
* `include` - esta pasta é usada para arquivos de cabeçalho externos necessários ao adicionar bibliotecas ao código. Você não usará essa pasta em nenhuma destas aulas.
* `lib` - esta pasta é usada para bibliotecas externas que você queira chamar no código. Você não usará essa pasta em nenhuma destas aulas.
* `src` - esta pasta contém o código-fonte principal do aplicativo. Inicialmente, ela conterá um único arquivo - `main.cpp`.
* `test` - esta pasta é onde você colocaria testes de unidade para o código

#### Arquivos

* `main.cpp` - este arquivo na pasta `src` contém o ponto de entrada do aplicativo. Abra este arquivo; ele conterá o seguinte código:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Quando o dispositivo iniciar, o framework Arduino executará a função `setup` uma vez e, em seguida, executará a função `loop` repetidamente até o dispositivo ser desligado.

* `.gitignore` - este arquivo lista os arquivos e diretórios que devem ser ignorados ao adicionar o código ao controle de código-fonte do git, como ao enviar o código para um repositório no GitHub.

* `platformio.ini` - este arquivo contém a configuração do dispositivo e do aplicativo. Abra este arquivo; ele conterá o seguinte código:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    A seção `[env:seeed_wio_terminal]` contém a configuração do Wio Terminal. Você pode ter várias seções `env` para que seu código possa ser compilado para várias placas.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` define o hardware usado pelo Wio Terminal (um microcontrolador baseado no ATSAMD51)
  * `board = seeed_wio_terminal` define o tipo de placa de microcontrolador (o Wio Terminal)
  * `framework = arduino` define que este projeto está usando o framework Arduino.

### Escreva o aplicativo Hello World

Agora você está pronto para escrever o aplicativo Hello World.

#### Tarefa - escrever o aplicativo Hello World

Escreva o aplicativo Hello World.

1. Abra o arquivo `main.cpp` no VS Code

1. Altere o código para que corresponda ao seguinte:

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

    A função `setup` inicializa uma conexão com a porta serial — neste caso, a porta USB usada para conectar o Wio Terminal ao computador. O parâmetro `9600` é a [taxa de transmissão](https://wikipedia.org/wiki/Symbol_rate) (também conhecida como taxa de símbolos), ou a velocidade com que os dados serão enviados pela porta serial, em bits por segundo. Essa configuração significa que 9.600 bits (0s e 1s) de dados são enviados a cada segundo. Em seguida, o programa aguarda que a porta serial esteja pronta.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Coloque o Wio Terminal no modo de upload. Você precisará fazer isso sempre que enviar novo código para o dispositivo:

    1. Puxe o interruptor de alimentação para baixo duas vezes rapidamente — ele voltará à posição ligada a cada vez.

    1. Verifique o LED azul de status à direita da porta USB. Ele deve estar pulsando.
    
    [![Um vídeo que mostra como colocar o Wio Terminal no modo de upload](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Clique na imagem acima para ver um vídeo que mostra como fazer isso.

1. Compile e envie o código para o Wio Terminal

    1. Abra a paleta de comandos do VS Code

    1. Digite `PlatformIO Upload` para pesquisar a opção de upload e selecione *PlatformIO: Upload*

        ![A opção de upload do PlatformIO na paleta de comandos](../../../../../translated_images/pt-BR/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        O PlatformIO compilará automaticamente o código, se necessário, antes de enviá-lo.

    1. O código será compilado e enviado para o Wio Terminal

        > 💁 Se você estiver usando o macOS, aparecerá uma notificação sobre *DISCO NÃO EJETADO CORRETAMENTE* . Isso acontece porque o Wio Terminal é montado como uma unidade durante o processo de gravação do firmware e é desconectado quando o código compilado é gravado no dispositivo. Você pode ignorar essa notificação.

    ⚠️ Se ocorrerem erros informando que a porta de upload não está disponível, primeiro confira se o Wio Terminal está conectado ao computador, ligado usando o interruptor à esquerda da tela e no modo de upload. A luz verde na parte inferior deve estar acesa, e a luz azul deve estar pulsando. Se o erro persistir, puxe o interruptor de ligar/desligar para baixo duas vezes rapidamente, mais uma vez, para forçar o Wio Terminal a entrar no modo de upload e tente enviar o código novamente.

O PlatformIO tem um Monitor Serial que pode monitorar os dados enviados pelo cabo USB a partir do Wio Terminal. Isso permite monitorar os dados enviados pelo comando `Serial.println("Hello World");` .

1. Abra a paleta de comandos do VS Code

1. Digite `PlatformIO Serial` para pesquisar a opção Monitor Serial e selecione *PlatformIO: Serial Monitor*

    ![A opção Monitor Serial do PlatformIO na paleta de comandos](../../../../../translated_images/pt-BR/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Um novo terminal será aberto, e os dados enviados pela porta serial serão exibidos nesse terminal:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` será exibido no monitor serial a cada 5 segundos.

> 💁 Você encontra esse código na pasta [de código/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Seu programa 'Hello World' foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->