# Uma análise mais aprofundada da IoT

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-2.324b0580d620c25e.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi lecionada no âmbito da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A lição foi lecionada em 2 vídeos: uma aula de 1 hora e uma sessão de esclarecimento de 1 hora, que aprofunda partes da lição e responde a perguntas.

[![Lição 2: Uma análise mais aprofundada da IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lição 2: Uma análise mais aprofundada da IoT — sessão de esclarecimento](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Clique nas imagens acima para ver os vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introdução

Esta lição aprofunda alguns dos conceitos abordados na lição anterior.

Nesta lição, iremos abordar:

* [Componentes de uma aplicação IoT](#components-of-an-iot-application)
* [Análise mais aprofundada dos microcontroladores](#deeper-dive-into-microcontrollers)
* [Análise mais aprofundada dos computadores de placa única](#deeper-dive-into-single-board-computers)

## Componentes de uma aplicação IoT

Os dois componentes de uma aplicação IoT são a *Internet* e a *coisa*. Vejamos estes dois componentes com um pouco mais de detalhe.

### A coisa

![Um Raspberry Pi 4](../../../../../translated_images/pt-PT/raspberry-pi-4.fd4590d308c3d456.webp)

A parte da **coisa** da IoT refere-se a um dispositivo que pode interagir com o mundo físico. Estes dispositivos são geralmente computadores pequenos e baratos, que funcionam a baixas velocidades e consomem pouca energia — por exemplo, microcontroladores simples com quilobytes de RAM (em vez de gigabytes, como num PC) que funcionam apenas a algumas centenas de megahertz (em vez de gigahertz, como num PC), mas que, por vezes, consomem tão pouca energia que podem funcionar durante semanas, meses ou até anos com pilhas.

Estes dispositivos interagem com o mundo físico, utilizando sensores para recolher dados do ambiente ou controlando saídas ou atuadores para provocar alterações físicas. Um exemplo típico é um termóstato inteligente: um dispositivo com um sensor de temperatura, um meio para definir a temperatura pretendida, como um botão ou um ecrã tátil, e uma ligação a um sistema de aquecimento ou arrefecimento que pode ser ligado quando a temperatura detetada está fora do intervalo pretendido. O sensor de temperatura deteta que a divisão está demasiado fria e um atuador liga o aquecimento.

![Um diagrama que mostra a temperatura e um botão como entradas de um dispositivo IoT, e o controlo de um aquecedor como saída](../../../../../translated_images/pt-PT/basic-thermostat.a923217fd1f37e5a.webp)

Existe uma enorme variedade de dispositivos que podem funcionar como dispositivos IoT, desde hardware dedicado que deteta uma única coisa a dispositivos de uso geral, incluindo o seu smartphone! Um smartphone pode utilizar sensores para detetar o que o rodeia e atuadores para interagir com o mundo — por exemplo, utilizando um sensor GPS para detetar a sua localização e um altifalante para lhe dar indicações de navegação até ao destino.

✅ Pense noutros sistemas à sua volta que leem dados de um sensor e os utilizam para tomar decisões. Um exemplo seria o termóstato de um forno. Consegue encontrar mais?

### A Internet

A vertente da **Internet** de uma aplicação IoT é constituída por aplicações às quais o dispositivo IoT se pode ligar para enviar e receber dados, bem como por outras aplicações que podem processar os dados do dispositivo IoT e ajudar a decidir que comandos enviar aos atuadores dos dispositivos IoT.

Uma configuração típica consistiria num serviço na cloud ao qual o dispositivo IoT se liga. Este serviço trata de aspetos como a segurança, além de receber mensagens do dispositivo IoT e enviar-lhe mensagens. O serviço na cloud ligar-se-ia depois a outras aplicações que podem processar ou armazenar dados dos sensores, ou utilizar esses dados em conjunto com dados de outros sistemas para tomar decisões.

Os dispositivos também não se ligam sempre diretamente à Internet, por Wi-Fi ou por ligações com fios. Alguns dispositivos utilizam redes em malha para comunicar entre si através de tecnologias como o Bluetooth, ligando-se por intermédio de um dispositivo concentrador com ligação à Internet.

No exemplo de um termóstato inteligente, este ligar-se-ia a um serviço na cloud através da rede Wi-Fi doméstica. Enviaria os dados da temperatura para esse serviço e, a partir daí, os dados seriam escritos numa base de dados, permitindo ao proprietário consultar as temperaturas atuais e anteriores através de uma aplicação no telemóvel. Outro serviço na cloud saberia qual a temperatura pretendida pelo proprietário e enviaria mensagens ao dispositivo IoT, através do serviço na cloud, para indicar ao sistema de aquecimento que se ligasse ou desligasse.

![Um diagrama que mostra a temperatura e um botão como entradas de um dispositivo IoT, o dispositivo IoT com comunicação bidirecional com a cloud, que, por sua vez, comunica em ambas as direções com um telemóvel, e o controlo de um aquecedor como saída do dispositivo IoT](../../../../../translated_images/pt-PT/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Uma versão ainda mais inteligente poderia utilizar IA na cloud, com dados de outros sensores ligados a outros dispositivos IoT, como sensores de presença que detetam quais as divisões em utilização, bem como dados meteorológicos e até o seu calendário, para decidir como regular a temperatura de forma inteligente. Por exemplo, poderia desligar o aquecimento se detetasse no calendário que está de férias, ou desligar o aquecimento divisão a divisão, consoante as divisões que utiliza, aprendendo com os dados para se tornar cada vez mais precisa ao longo do tempo.

![Um diagrama que mostra vários sensores de temperatura e um botão como entradas de um dispositivo IoT, o dispositivo IoT com comunicação bidirecional com a cloud, que, por sua vez, comunica em ambas as direções com um telemóvel, um calendário e um serviço meteorológico, e o controlo de um aquecedor como saída do dispositivo IoT](../../../../../translated_images/pt-PT/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Que outros dados poderiam ajudar a tornar mais inteligente um termóstato ligado à Internet?

### IoT na periferia

Embora o I de IoT signifique Internet, estes dispositivos não têm de se ligar à Internet. Em alguns casos, os dispositivos podem ligar-se a dispositivos periféricos — dispositivos de gateway que funcionam na sua rede local, permitindo processar dados sem fazer uma chamada através da Internet. Esta opção pode ser mais rápida quando há muitos dados ou uma ligação lenta à Internet, permite trabalhar sem ligação quando não é possível aceder à Internet, como num navio ou numa zona de catástrofe durante uma resposta a uma crise humanitária, e permite manter os dados privados. Alguns dispositivos incluem código de processamento criado com ferramentas na cloud e executam-no localmente para recolher dados e reagir a eles sem utilizar uma ligação à Internet para tomar decisões.

Um exemplo são dispositivos domésticos inteligentes, como o Apple HomePod, o Amazon Alexa ou o Google Home, que ouvem a sua voz utilizando modelos de IA treinados na cloud, mas executados localmente no dispositivo. Estes dispositivos «acordam» quando é dita determinada palavra ou expressão e só então enviam a sua voz pela Internet para ser processada. O dispositivo deixa de enviar áudio num momento adequado, por exemplo, quando deteta uma pausa na sua fala. Tudo o que disser antes de ativar o dispositivo com a palavra de ativação, e tudo o que disser depois de o dispositivo deixar de ouvir, não será enviado pela Internet ao fornecedor do dispositivo e, por conseguinte, permanecerá privado.

✅ Pense noutros cenários em que a privacidade seja importante e em que seja preferível processar os dados na periferia em vez de na cloud. Uma pista: pense em dispositivos IoT com câmaras ou outros dispositivos de captura de imagem.

### Segurança da IoT

Em qualquer ligação à Internet, a segurança é uma consideração importante. Há uma velha piada que diz que o S de IoT significa Segurança — não existe nenhum «S» em IoT, o que sugere que não é seguro.

Os dispositivos IoT ligam-se a um serviço na cloud e, por isso, são tão seguros quanto esse serviço — se o serviço na cloud permitir que qualquer dispositivo se ligue, podem ser enviados dados maliciosos ou ocorrer ataques de vírus. Isto pode ter consequências muito concretas no mundo real, uma vez que os dispositivos IoT interagem com outros dispositivos e controlam-nos. Por exemplo, o [verme Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipulou válvulas em centrifugadoras para as danificar. Os piratas informáticos também tiraram partido da [falta de segurança para aceder a monitores para bebés](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) e a outros dispositivos de vigilância doméstica.

> 💁 Por vezes, os dispositivos IoT e os dispositivos periféricos funcionam numa rede completamente isolada da Internet para manter os dados privados e seguros. A isto chama-se [isolamento físico da rede](https://wikipedia.org/wiki/Air_gap_(networking)).

## Análise mais aprofundada dos microcontroladores

Na lição anterior, apresentámos os microcontroladores. Vamos agora analisá-los com mais detalhe.

### CPU

A CPU é o «cérebro» do microcontrolador. É o processador que executa o seu código e pode enviar dados para quaisquer dispositivos ligados e receber dados desses dispositivos. As CPU podem ter um ou mais núcleos — essencialmente, uma ou mais CPU que podem trabalhar em conjunto para executar o seu código.

As CPU dependem de um relógio que marca milhões ou milhares de milhões de vezes por segundo. Cada marcação, ou ciclo, sincroniza as ações que a CPU pode executar. A cada marcação, a CPU pode executar uma instrução de um programa, como obter dados de um dispositivo externo ou efetuar um cálculo matemático. Este ciclo regular permite concluir todas as ações antes de processar a instrução seguinte.

Quanto mais rápido for o ciclo do relógio, mais instruções podem ser processadas por segundo e, por conseguinte, mais rápida é a CPU. As velocidades das CPU são medidas em [hertz (Hz)](https://wikipedia.org/wiki/Hertz), uma unidade padrão em que 1 Hz corresponde a um ciclo ou a uma marcação do relógio por segundo.

> 🎓 As velocidades das CPU são muitas vezes indicadas em MHz ou GHz. 1 MHz corresponde a 1 milhão de Hz; 1 GHz corresponde a 1 mil milhão de Hz.

> 💁 As CPU executam programas através do [ciclo de busca, descodificação e execução](https://wikipedia.org/wiki/Instruction_cycle). A cada marcação do relógio, a CPU obtém a instrução seguinte da memória, descodifica-a e, em seguida, executa-a, por exemplo, utilizando uma unidade lógica e aritmética (ALU) para somar 2 números. Algumas execuções demoram várias marcações; nesse caso, o ciclo seguinte só começa na marcação após a conclusão da instrução.

![Os ciclos de busca, descodificação e execução: a busca obtém uma instrução do programa armazenado na RAM; em seguida, a CPU descodifica-a e executa-a](../../../../../translated_images/pt-PT/fetch-decode-execute.2fd6f150f6280392.webp)

Os microcontroladores têm velocidades de relógio muito inferiores às dos computadores de secretária ou portáteis, e até às da maioria dos smartphones. Por exemplo, a CPU do Wio Terminal funciona a 120 MHz, ou seja, a 120 000 000 ciclos por segundo.

✅ Um PC ou Mac médio tem uma CPU com vários núcleos a funcionar a vários gigahertz, o que significa que o relógio marca milhares de milhões de vezes por segundo. Pesquise a velocidade do relógio do seu computador e compare quantas vezes mais rápida é do que a do Wio Terminal.

Cada ciclo do relógio consome energia e gera calor. Quanto mais rápidas forem as marcações, maior será o consumo de energia e mais calor será gerado. Os PC têm dissipadores de calor e ventoinhas para remover o calor; sem eles, sobreaqueceriam e desligar-se-iam em poucos segundos. Os microcontroladores muitas vezes não têm nenhum destes componentes, pois funcionam a temperaturas muito mais baixas e, por isso, a velocidades muito inferiores. Os PC funcionam ligados à corrente elétrica ou com baterias grandes durante algumas horas; os microcontroladores podem funcionar durante dias, meses ou até anos com pilhas pequenas. Os microcontroladores também podem ter núcleos a funcionar a velocidades diferentes, passando para núcleos mais lentos e de baixo consumo quando a carga da CPU é reduzida, para diminuir o consumo de energia.

> 💁 Alguns PC e Mac estão a adotar a mesma combinação de núcleos rápidos e de alto desempenho com núcleos mais lentos e de baixo consumo, alternando entre eles para poupar bateria. Por exemplo, o chip M1 dos portáteis Apple mais recentes pode alternar entre 4 núcleos de desempenho e 4 núcleos de eficiência para otimizar a duração da bateria ou a velocidade, consoante a tarefa em execução.

✅ Pesquise um pouco: leia sobre CPU no [artigo da Wikipedia sobre CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Tarefa

Investigue o Wio Terminal.

Se estiver a utilizar um Wio Terminal nestas lições, tente identificar a CPU. Procure a secção *Descrição geral do hardware* na [página do produto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para ver uma imagem do interior e tente encontrar a CPU através da janela de plástico transparente na parte de trás.

### Memória

Os microcontroladores costumam ter dois tipos de memória: memória de programa e memória de acesso aleatório (RAM).

A memória de programa é não volátil, o que significa que o que lá estiver escrito permanece mesmo quando o dispositivo não tem alimentação. É esta memória que armazena o código do programa.

A RAM é a memória utilizada pelo programa durante a execução; contém as variáveis alocadas pelo programa e os dados recolhidos pelos periféricos. A RAM é volátil: quando falta a alimentação, o conteúdo perde-se, reiniciando efetivamente o programa.

> 🎓 A memória de programa armazena o seu código e mantém-no quando não há alimentação.

> 🎓 A RAM é utilizada para executar o seu programa e é reposta quando não há alimentação.

Tal como acontece com a CPU, a memória de um microcontrolador é várias ordens de grandeza inferior à de um PC ou Mac. Um PC típico poderá ter 8 gigabytes (GB) de RAM, ou 8 000 000 000 bytes, sendo cada byte espaço suficiente para armazenar uma única letra ou um número entre 0 e 255. Um microcontrolador terá apenas quilobytes (KB) de RAM, sendo um quilobyte equivalente a 1 000 bytes. O Wio Terminal mencionado acima tem 192 KB de RAM, ou 192 000 bytes — mais de 40 000 vezes menos do que um PC médio!

O diagrama abaixo mostra a diferença de tamanho relativa entre 192 KB e 8 GB — o pequeno ponto no centro representa 192 KB.

![Uma comparação entre 192 KB e 8 GB — mais de 40 000 vezes maior](../../../../../translated_images/pt-PT/ram-comparison.6beb73541b42ac6f.webp)

O armazenamento de programas também é inferior ao de um PC. Um PC típico poderá ter um disco rígido de 500 GB para armazenar programas, enquanto um microcontrolador poderá ter apenas quilobytes ou talvez alguns megabytes (MB) de armazenamento (1 MB equivale a 1 000 KB, ou 1 000 000 bytes). O Wio Terminal tem 4 MB de armazenamento de programas.

✅ Pesquise um pouco: quanta RAM e espaço de armazenamento tem o computador que está a usar para ler isto? Como se comparam com os de um microcontrolador?

### Entrada/Saída

Os microcontroladores precisam de ligações de entrada e saída (E/S) para ler dados de sensores e enviar sinais de controlo para atuadores. Normalmente, contêm várias ligações de entrada/saída (GPIO) pinos. Estes pinos podem ser configurados por software como entrada (ou seja, recebem um sinal)ou como saída (enviam um sinal).

🧠⬅️ Os pinos de entrada são usados para ler valores de sensores

🧠➡️ Os pinos de saída enviam instruções para os atuadores

✅ Aprenderá mais sobre isto numa lição posterior.

#### Tarefa

Explore o Wio Terminal.

Se estiver a usar um Wio Terminal nestas lições, localize os pinos GPIO. Consulte a secção *Diagrama de pinagem* da [página do produto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para descobrir a função de cada pino. O Wio Terminal inclui um autocolante que pode colocar na parte de trás com os números dos pinos; coloque-o agora, caso ainda não o tenha feito.

### Dimensões físicas

Os microcontroladores são normalmente pequenos; o mais pequeno, um [microcontrolador Freescale Kinetis KL03, é suficientemente pequeno para caber na covinha de uma bola de golfe](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Só a CPU de um PC pode medir 40 mm x 40 mm, sem contar com os dissipadores de calor e as ventoinhas necessários para permitir que a CPU funcione durante mais do que alguns segundos sem sobreaquecer, sendo assim substancialmente maior do que um microcontrolador completo. O kit de desenvolvimento Wio Terminal, com um microcontrolador, caixa, ecrã e vários conectores e componentes, não é muito maior do que uma CPU Intel i9 sem acessórios e é substancialmente mais pequeno do que a CPU com dissipador de calor e ventoinha!

| Dispositivo                          | Dimensões                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| CPU Intel i9, dissipador de calor e ventoinha | 136 mm x 145 mm x 103 mm |

### Plataformas e sistemas operativos

Devido à baixa velocidade e à pouca memória, os microcontroladores não executam um sistema operativo (SO) no sentido em que se usa a palavra nos computadores de secretária. O sistema operativo que faz o computador funcionar (Windows, Linux ou macOS) precisa de muita memória e capacidade de processamento para executar tarefas totalmente desnecessárias num microcontrolador. Lembre-se de que os microcontroladores são normalmente programados para realizar uma ou mais tarefas muito específicas, ao contrário de um computador de uso geral, como um PC ou Mac, que precisa de suportar uma interface de utilizador, reproduzir música ou filmes, disponibilizar ferramentas para escrever documentos ou código, executar jogos ou navegar na Internet.

Para programar um microcontrolador sem um SO, é necessário usar ferramentas que permitam criar código que o microcontrolador consiga executar, recorrendo a APIs que comuniquem com os periféricos. Cada microcontrolador é diferente, pelo que os fabricantes normalmente suportam plataformas padrão que permitem seguir uma «receita» comum para criar código e executá-lo em qualquer microcontrolador compatível com essa plataforma.

É possível programar microcontroladores com um SO — muitas vezes chamado sistema operativo de tempo real (RTOS), concebido para gerir o envio e a receção de dados dos periféricos em tempo real. Estes sistemas operativos são muito leves e disponibilizam funcionalidades como:

* Execução multithread, que permite ao código executar mais do que um bloco de código ao mesmo tempo, quer em vários núcleos, quer alternando entre tarefas num único núcleo
* Ligação em rede para comunicar em segurança através da Internet
* Componentes de interface gráfica do utilizador (GUI) para criar interfaces de utilizador (IU) em dispositivos com ecrãs.

✅ Informe-se sobre alguns RTOS diferentes: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![O logótipo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) é provavelmente a plataforma para microcontroladores mais popular, sobretudo entre estudantes, entusiastas e criadores. Arduino é uma plataforma de eletrónica de código aberto que combina software e hardware. Pode comprar placas compatíveis com Arduino à própria Arduino ou a outros fabricantes e, depois, programá-las usando a plataforma Arduino.

As placas Arduino são programadas em C ou C++. A utilização de C/C++ permite compilar o código num formato muito pequeno e executá-lo rapidamente, algo necessário num dispositivo com recursos limitados, como um microcontrolador. A parte central de uma aplicação Arduino chama-se sketch e é código C/C++ com 2 funções — `setup` e `loop`. Quando a placa é iniciada, o código da plataforma Arduino executa a `setup` função uma vez e, em seguida, executa a `loop` função repetidamente, de forma contínua, até a alimentação ser desligada.

Escreveria o código de configuração na `setup` função, por exemplo, para estabelecer ligação a serviços Wi-Fi e na nuvem ou inicializar pinos de entrada e saída. O código do ciclo conteria então instruções de processamento, como ler dados de um sensor e enviar o valor para a nuvem. Normalmente, incluiria um atraso em cada ciclo. Por exemplo, se quisesse enviar dados do sensor apenas a cada 10 segundos, acrescentaria um atraso de 10 segundos no fim do ciclo para que o microcontrolador pudesse entrar em modo de suspensão, poupando energia, e voltasse a executar o ciclo quando necessário, 10 segundos depois.

![Um sketch Arduino que começa por executar setup e, em seguida, executa loop repetidamente](../../../../../translated_images/pt-PT/arduino-sketch.79590cb837ff7a7c.webp)

✅ Esta arquitetura de programa é conhecida como *ciclo de eventos* ou *ciclo de mensagens*. Muitas aplicações usam esta arquitetura internamente, que é o padrão da maioria das aplicações de computador que executam em sistemas operativos como Windows, macOS ou Linux. O `loop` aguarda mensagens provenientes de componentes da interface de utilizador, como botões, ou de dispositivos, como o teclado, e responde-lhes. Pode ler mais neste [artigo sobre o ciclo de eventos](https://wikipedia.org/wiki/Event_loop).

O Arduino disponibiliza bibliotecas padrão para interagir com microcontroladores e os pinos de E/S, com diferentes implementações internas para funcionar em vários microcontroladores. Por exemplo, a função [`delay` função](https://www.arduino.cc/reference/en/language/functions/time/delay/) coloca o programa em pausa durante um determinado período de tempo; a função [`digitalRead` função](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) lê um valor de `HIGH` ou `LOW` do pino indicado, independentemente da placa em que o código é executado. Estas bibliotecas padrão permitem recompilar código Arduino escrito para uma placa para qualquer outra placa Arduino e executá-lo, desde que os pinos sejam os mesmos e as placas suportem as mesmas funcionalidades.

Existe um vasto ecossistema de bibliotecas Arduino de terceiros que permite acrescentar funcionalidades aos projetos Arduino, como utilizar sensores e atuadores ou estabelecer ligação a serviços de IoT na nuvem.

##### Tarefa

Explore o Wio Terminal.

Se estiver a usar um Wio Terminal nestas lições, volte a ler o código que escreveu na lição anterior. Localize a função `setup` e a função `loop` . Observe a saída da porta série para ver a função loop a ser chamada repetidamente. Experimente acrescentar código à função `setup` para escrever na porta série e observe que este código só é chamado uma vez de cada vez que reinicia. Experimente reiniciar o dispositivo com o interruptor de alimentação lateral para confirmar que a função é chamada sempre que o dispositivo reinicia.

## Análise mais aprofundada dos computadores de placa única

Na lição anterior, apresentámos os computadores de placa única. Vamos agora analisá-los mais a fundo.

### Raspberry Pi

![O logótipo Raspberry Pi](../../../../../translated_images/pt-PT/raspberry-pi-logo.4efaa16605cee054.webp)

A [Raspberry Pi Foundation](https://www.raspberrypi.org) é uma instituição de solidariedade social do Reino Unido, fundada em 2009 para promover o estudo da informática, sobretudo nas escolas. No âmbito desta missão, desenvolveu um computador de placa única chamado Raspberry Pi. Atualmente, estão disponíveis três variantes do Raspberry Pi: uma versão de tamanho normal, a Pi Zero, mais pequena, e um módulo de computação que pode ser integrado no dispositivo IoT final.

![Um Raspberry Pi 4](../../../../../translated_images/pt-PT/raspberry-pi-4.fd4590d308c3d456.webp)

A versão mais recente do Raspberry Pi de tamanho normal é o Raspberry Pi 4B. Tem uma CPU de quatro núcleos (4 núcleos) a 1,5 GHz, 2, 4 ou 8 GB de RAM, Ethernet Gigabit, Wi-Fi, 2 portas HDMI compatíveis com ecrãs 4K, uma porta de saída de áudio e vídeo composto e portas USB (2 USB 2.0, 2 USB 3.0), 40 pinos GPIO, um conector para um módulo de câmara Raspberry Pi e uma ranhura para cartão SD. Tudo isto numa placa com 88 mm x 58 mm x 19,5 mm, alimentada por uma fonte USB-C de 3 A. O preço começa nos EUA em$35, muito menos do que um PC ou Mac.

> 💁 Existe também o Pi400, um computador tudo-em-um com um Pi4 integrado num teclado.

![Um Raspberry Pi Zero](../../../../../translated_images/pt-PT/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

O Pi Zero é muito mais pequeno e consome menos energia. Tem uma CPU de núcleo único a 1 GHz, 512 MB de RAM, Wi-Fi (no modelo Zero W), uma única porta HDMI, uma porta micro-USB, 40 pinos GPIO, um conector para um módulo de câmara Raspberry Pi e uma ranhura para cartão SD. Mede 65 mm x 30 mm x 5 mm e consome muito pouca energia. O preço do Zero é de$5; a versão W com Wi-Fi custa$10.

> 🎓 As CPUs de ambos são processadores ARM, ao contrário dos processadores Intel/AMD x86 ou x64 encontrados na maioria dos PC e Mac. São semelhantes às CPUs encontradas em alguns microcontroladores, bem como em quase todos os telemóveis, no Microsoft Surface X e nos novos computadores Mac da Apple baseados em Apple Silicon.

Todas as variantes do Raspberry Pi executam uma versão do Debian Linux chamada Raspberry Pi OS. Esta está disponível numa versão Lite, sem ambiente de trabalho, ideal para projetos «headless» que não precisam de ecrã, ou numa versão completa com ambiente de trabalho, navegador Web, aplicações de escritório, ferramentas de programação e jogos. Como o SO é uma versão do Debian Linux, pode instalar qualquer aplicação ou ferramenta que execute no Debian e tenha sido criada para o processador ARM do Pi.

#### Tarefa

Explore o Raspberry Pi.

Se estiver a usar um Raspberry Pi nestas lições, leia sobre os diferentes componentes de hardware da placa.

* Pode encontrar informações sobre os processadores utilizados na [página da documentação de hardware do Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Informe-se sobre o processador usado no Pi que está a utilizar.
* Localize os pinos GPIO. Leia mais sobre eles na [documentação GPIO do Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Consulte o [guia de utilização dos pinos GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) para identificar os diferentes pinos do seu Pi.

### Programar computadores de placa única

Os computadores de placa única são computadores completos que executam um SO completo. Isto significa que pode usar uma grande variedade de linguagens de programação, plataformas e ferramentas para os programar, ao contrário dos microcontroladores, que dependem do suporte da placa em plataformas como Arduino. A maioria das linguagens de programação tem bibliotecas que permitem aceder aos pinos GPIO para enviar e receber dados de sensores e atuadores.

✅ Que linguagens de programação conhece? São compatíveis com Linux?

A linguagem de programação mais comum para criar aplicações IoT num Raspberry Pi é Python. Existe um enorme ecossistema de hardware concebido para o Pi e quase todos estes dispositivos incluem o código necessário para os utilizar como bibliotecas Python. Alguns destes ecossistemas baseiam-se em «hats» — assim chamados porque ficam sobre o Pi como um chapéu e ligam-se a uma grande tomada que se conecta aos 40 pinos GPIO. Estes hats oferecem funcionalidades adicionais, como ecrãs, sensores, carros telecomandados ou adaptadores que permitem ligar sensores com cabos normalizados

### Utilização de computadores de placa única em implementações profissionais de IoT

Os computadores de placa única são utilizados em implementações profissionais de IoT, não apenas como kits para programadores. Podem proporcionar uma forma poderosa de controlar hardware e executar tarefas complexas, como executar modelos de aprendizagem automática. Por exemplo, existe um [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) que disponibiliza toda a potência de um Raspberry Pi 4, mas num formato compacto e mais económico, sem a maioria das portas, concebido para ser integrado em hardware personalizado.

---

## 🚀 Desafio

O desafio da última aula era enumerar o maior número possível de dispositivos IoT que existam em tua casa, na tua escola ou no teu local de trabalho. Para cada dispositivo desta lista, achas que é construído com base em microcontroladores ou computadores de placa única, ou até numa combinação de ambos?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Revisão e estudo autónomo

* Lê o [guia de iniciação ao Arduino](https://www.arduino.cc/en/Guide/Introduction) para compreenderes melhor a plataforma Arduino.
* Lê a [introdução ao Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) para saberes mais sobre os Raspberry Pis.
* Sabe mais sobre alguns dos conceitos e siglas no artigo [O que são, afinal, CPUs, MPUs, MCUs e GPUs? da Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Utiliza estes guias, juntamente com os custos apresentados nas ligações do [guia de hardware](../../../hardware.md) para decidires que plataforma de hardware queres utilizar, ou se preferes utilizar um dispositivo virtual.

## Trabalho

[Compara e contrasta microcontroladores e computadores de placa única](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->