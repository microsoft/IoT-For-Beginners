# Uma análise mais aprofundada da IoT

![Uma visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-2.324b0580d620c25e.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta aula foi ministrada como parte da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A aula foi apresentada em 2 vídeos: uma aula de 1 hora e uma sessão de perguntas e respostas de 1 hora, que explora partes da aula com mais detalhes e responde a perguntas.

[![Aula 2: Uma análise mais aprofundada da IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Aula 2: Uma análise mais aprofundada da IoT — sessão de perguntas e respostas](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Clique nas imagens acima para assistir aos vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introdução

Esta aula explora com mais profundidade alguns dos conceitos abordados na aula anterior.

Nesta aula, vamos abordar:

* [Componentes de um aplicativo de IoT](#components-of-an-iot-application)
* [Uma análise mais aprofundada dos microcontroladores](#deeper-dive-into-microcontrollers)
* [Uma análise mais aprofundada dos computadores de placa única](#deeper-dive-into-single-board-computers)

## Componentes de um aplicativo de IoT

Os dois componentes de um aplicativo de IoT são a *Internet* e a *coisa*. Vamos analisar esses dois componentes com um pouco mais de detalhes.

### A coisa

![Um Raspberry Pi 4](../../../../../translated_images/pt-BR/raspberry-pi-4.fd4590d308c3d456.webp)

A parte da **coisa** IoT refere-se a um dispositivo capaz de interagir com o mundo físico. Esses dispositivos geralmente são computadores pequenos e baratos, que funcionam em baixa velocidade e consomem pouca energia — por exemplo, microcontroladores simples com kilobytes de RAM (em vez de gigabytes, como em um PC) que funcionam a apenas algumas centenas de megahertz (em vez de gigahertz, como em um PC), mas às vezes consomem tão pouca energia que podem funcionar por semanas, meses ou até anos com baterias.

Esses dispositivos interagem com o mundo físico usando sensores para coletar dados do ambiente ou controlando saídas ou atuadores para provocar mudanças físicas. Um exemplo típico é um termostato inteligente: um dispositivo com um sensor de temperatura, uma forma de definir a temperatura desejada, como um botão ou uma tela sensível ao toque, e uma conexão com um sistema de aquecimento ou resfriamento que pode ser ligado quando a temperatura detectada está fora do intervalo desejado. O sensor de temperatura detecta que o cômodo está frio demais e um atuador liga o aquecimento.

![Um diagrama mostrando a temperatura e um botão como entradas de um dispositivo de IoT, e o controle de um aquecedor como saída](../../../../../translated_images/pt-BR/basic-thermostat.a923217fd1f37e5a.webp)

Há uma enorme variedade de coisas que podem funcionar como dispositivos de IoT, desde hardware dedicado que detecta uma única coisa até dispositivos de uso geral, inclusive seu smartphone! Um smartphone pode usar sensores para detectar o ambiente ao redor e atuadores para interagir com ele — por exemplo, usando um sensor GPS para detectar sua localização e um alto-falante para fornecer instruções de navegação até um destino.

✅ Pense em outros sistemas ao seu redor que leem dados de um sensor e os usam para tomar decisões. Um exemplo seria o termostato de um forno. Você consegue encontrar outros?

### A Internet

O lado da **Internet** de um aplicativo de IoT consiste em aplicativos aos quais o dispositivo de IoT pode se conectar para enviar e receber dados, além de outros aplicativos que podem processar os dados do dispositivo de IoT e ajudar a decidir quais comandos enviar aos atuadores do dispositivo.

Uma configuração típica teria algum tipo de serviço de nuvem ao qual o dispositivo de IoT se conecta. Esse serviço de nuvem cuida de aspectos como segurança, além de receber mensagens do dispositivo e enviar mensagens de volta para ele. Em seguida, esse serviço se conecta a outros aplicativos que podem processar ou armazenar dados dos sensores, ou usar esses dados junto com informações de outros sistemas para tomar decisões.

Os dispositivos nem sempre se conectam diretamente à Internet por Wi-Fi ou por conexões com fio. Alguns usam redes em malha para se comunicar entre si por tecnologias como Bluetooth, conectando-se por meio de um dispositivo hub que tem conexão com a Internet.

No exemplo de um termostato inteligente, ele se conectaria a um serviço de nuvem usando o Wi-Fi doméstico. Enviaria os dados de temperatura para esse serviço, que então os gravaria em algum tipo de banco de dados, permitindo que o morador consultasse as temperaturas atuais e anteriores por meio de um aplicativo no celular. Outro serviço na nuvem saberia qual temperatura o morador deseja e enviaria mensagens de volta ao dispositivo de IoT, por meio do serviço de nuvem, para informar ao sistema de aquecimento que deve ligar ou desligar.

![Um diagrama mostrando a temperatura e um botão como entradas de um dispositivo de IoT, o dispositivo com comunicação bidirecional com a nuvem, que por sua vez se comunica em ambas as direções com um telefone, e o controle de um aquecedor como saída do dispositivo de IoT](../../../../../translated_images/pt-BR/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Uma versão ainda mais inteligente poderia usar IA na nuvem com dados de outros sensores conectados a outros dispositivos de IoT, como sensores de ocupação que detectam quais cômodos estão sendo usados, além de dados como o clima e até mesmo sua agenda, para decidir como ajustar a temperatura de maneira inteligente. Por exemplo, poderia desligar o aquecimento se detectasse na sua agenda que você está de férias, ou desligar o aquecimento cômodo por cômodo, dependendo de quais cômodos você usa, aprendendo com os dados para se tornar cada vez mais preciso ao longo do tempo.

![Um diagrama mostrando vários sensores de temperatura e um botão como entradas de um dispositivo de IoT, o dispositivo com comunicação bidirecional com a nuvem, que por sua vez se comunica em ambas as direções com um telefone, uma agenda e um serviço de previsão do tempo, e o controle de um aquecedor como saída do dispositivo de IoT](../../../../../translated_images/pt-BR/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Que outros dados poderiam ajudar a tornar mais inteligente um termostato conectado à Internet?

### IoT na borda

Embora o I de IoT signifique Internet, esses dispositivos não precisam se conectar à Internet. Em alguns casos, eles podem se conectar a dispositivos de borda — dispositivos de gateway que funcionam na sua rede local, permitindo processar dados sem fazer uma solicitação pela Internet. Isso pode ser mais rápido quando há muitos dados ou uma conexão lenta com a Internet, permite trabalhar offline quando não é possível ter conexão com a Internet, como em um navio ou em uma área atingida por um desastre durante uma resposta a uma crise humanitária, e permite manter os dados privados. Alguns dispositivos incluem código de processamento criado com ferramentas de nuvem e o executam localmente para coletar dados e responder a eles sem usar uma conexão com a Internet para tomar decisões.

Um exemplo disso é um dispositivo doméstico inteligente, como Apple HomePod, Amazon Alexa ou Google Home, que ouve sua voz usando modelos de IA treinados na nuvem, mas executados localmente no dispositivo. Esses dispositivos são ativados quando uma determinada palavra ou frase é dita e só então enviam sua fala pela Internet para ser processada. O dispositivo para de enviar a fala em um momento adequado, como quando detecta uma pausa. Tudo o que você diz antes de ativar o dispositivo com a palavra de ativação e tudo o que diz depois que ele para de ouvir não é enviado pela Internet ao fornecedor do dispositivo e, portanto, permanece privado.

✅ Pense em outros cenários em que a privacidade é importante e, por isso, seria melhor processar os dados na borda em vez de na nuvem. Uma dica: pense em dispositivos de IoT com câmeras ou outros dispositivos de imagem.

### Segurança da IoT

Em qualquer conexão com a Internet, a segurança é uma consideração importante. Há uma velha piada que diz que o S de IoT significa Segurança — mas não há S em IoT, o que sugere que ela não é segura.

Os dispositivos de IoT se conectam a um serviço de nuvem e, portanto, sua segurança depende da segurança desse serviço. Se o serviço de nuvem permitir que qualquer dispositivo se conecte, dados maliciosos poderão ser enviados ou ataques de vírus poderão ocorrer. Isso pode ter consequências muito reais, pois os dispositivos de IoT interagem com outros dispositivos e os controlam. Por exemplo, o [worm Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipulou válvulas em centrífugas para danificá-las. Hackers também aproveitaram [a segurança precária para acessar babás eletrônicas](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) e outros dispositivos de vigilância doméstica.

> 💁 Às vezes, dispositivos de IoT e dispositivos de borda funcionam em uma rede completamente isolada da Internet para manter os dados privados e seguros. Isso é conhecido como [isolamento físico de rede](https://wikipedia.org/wiki/Air_gap_(networking)).

## Uma análise mais aprofundada dos microcontroladores

Na aula anterior, apresentamos os microcontroladores. Agora, vamos analisá-los com mais detalhes.

### CPU

A CPU é o “cérebro” do microcontrolador. É o processador que executa seu código e pode enviar dados a qualquer dispositivo conectado e receber dados dele. As CPUs podem ter um ou mais núcleos — essencialmente, uma ou mais CPUs que podem trabalhar juntas para executar seu código.

As CPUs dependem de um clock que gera milhões ou bilhões de pulsos por segundo. Cada pulso, ou ciclo, sincroniza as ações que a CPU pode executar. A cada pulso, a CPU pode executar uma instrução de um programa, como recuperar dados de um dispositivo externo ou realizar um cálculo matemático. Esse ciclo regular permite concluir todas as ações antes de processar a próxima instrução.

Quanto mais rápido o ciclo do clock, mais instruções podem ser processadas por segundo e, portanto, mais rápida é a CPU. A velocidade das CPUs é medida em [hertz (Hz)](https://wikipedia.org/wiki/Hertz), uma unidade padrão em que 1 Hz significa um ciclo ou pulso de clock por segundo.

> 🎓 As velocidades das CPUs costumam ser indicadas em MHz ou GHz. 1 MHz equivale a 1 milhão de Hz; 1 GHz equivale a 1 bilhão de Hz.

> 💁 As CPUs executam programas usando o [ciclo busca-decodificação-execução](https://wikipedia.org/wiki/Instruction_cycle). A cada pulso de clock, a CPU busca a próxima instrução na memória, decodifica-a e, em seguida, executa-a, por exemplo, usando uma unidade lógica e aritmética (ULA) para somar 2 números. Algumas instruções levam vários pulsos para serem executadas, então o próximo ciclo ocorre no pulso seguinte à conclusão da instrução.

![Os ciclos de busca, decodificação e execução mostrando a busca de uma instrução no programa armazenado na RAM, seguida de sua decodificação e execução em uma CPU](../../../../../translated_images/pt-BR/fetch-decode-execute.2fd6f150f6280392.webp)

Os microcontroladores têm velocidades de clock muito menores que as de computadores de mesa ou laptops, ou até mesmo da maioria dos smartphones. O Wio Terminal, por exemplo, tem uma CPU que funciona a 120 MHz, ou 120.000.000 ciclos por segundo.

✅ Um PC ou Mac comum tem uma CPU com vários núcleos funcionando a vários gigahertz, o que significa que o clock gera bilhões de pulsos por segundo. Pesquise a velocidade do clock do seu computador e compare quantas vezes ela é maior que a do Wio Terminal.

Cada ciclo de clock consome energia e gera calor. Quanto mais rápidos os pulsos, maior o consumo de energia e a geração de calor. Os PCs têm dissipadores de calor e ventoinhas para removê-lo; sem eles, superaqueceriam e desligariam em poucos segundos. Os microcontroladores geralmente não têm nenhum dos dois, pois funcionam muito mais frios e, portanto, muito mais devagar. Os PCs funcionam ligados à rede elétrica ou com baterias grandes por algumas horas; os microcontroladores podem funcionar por dias, meses ou até anos com baterias pequenas. Os microcontroladores também podem ter núcleos que funcionam em velocidades diferentes, alternando para núcleos mais lentos e de baixo consumo quando a demanda sobre a CPU é pequena, para reduzir o consumo de energia.

> 💁 Alguns PCs e Macs estão adotando a mesma combinação de núcleos rápidos e de alto desempenho com núcleos mais lentos e de baixo consumo, alternando entre eles para economizar bateria. Por exemplo, o chip M1 dos laptops Apple mais recentes pode alternar entre 4 núcleos de desempenho e 4 núcleos de eficiência para otimizar a duração da bateria ou a velocidade, dependendo da tarefa em execução.

✅ Faça uma pequena pesquisa: leia sobre CPUs no artigo da [Wikipedia sobre CPUs](https://wikipedia.org/wiki/Central_processing_unit)

#### Tarefa

Investigue o Wio Terminal.

Se estiver usando um Wio Terminal nestas aulas, tente encontrar a CPU. Procure a seção *Visão geral do hardware* na [página do produto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para ver uma imagem dos componentes internos e tente localizar a CPU através da janela de plástico transparente na parte de trás.

### Memória

Os microcontroladores geralmente têm dois tipos de memória: memória de programa e memória de acesso aleatório (RAM).

A memória de programa é não volátil, o que significa que tudo o que é gravado nela permanece mesmo quando o dispositivo fica sem energia. Essa memória armazena o código do seu programa.

A RAM é a memória usada pelo programa durante a execução e contém variáveis alocadas pelo programa e dados coletados de periféricos. A RAM é volátil: quando acaba a energia, seu conteúdo é perdido, o que efetivamente reinicia o programa.

> 🎓 A memória de programa armazena seu código e o mantém mesmo quando não há energia.

> 🎓 A RAM é usada para executar seu programa e é apagada quando não há energia.

Assim como acontece com a CPU, a memória de um microcontrolador é muitas ordens de grandeza menor que a de um PC ou Mac. Um PC típico pode ter 8 gigabytes (GB) de RAM, ou 8.000.000.000 bytes, sendo que cada byte tem espaço suficiente para armazenar uma única letra ou um número de 0 a 255. Um microcontrolador teria apenas quilobytes (KB) de RAM, sendo que um quilobyte equivale a 1.000 bytes. O terminal Wio mencionado acima tem 192 KB de RAM, ou 192.000 bytes — mais de 40.000 vezes menos que um PC médio!

O diagrama abaixo mostra a diferença relativa de tamanho entre 192 KB e 8 GB — o pequeno ponto no centro representa 192 KB.

![Uma comparação entre 192 KB e 8 GB — mais de 40.000 vezes maior](../../../../../translated_images/pt-BR/ram-comparison.6beb73541b42ac6f.webp)

O armazenamento de programas também é menor que o de um PC. Um PC típico pode ter um disco rígido de 500 GB para armazenar programas, enquanto um microcontrolador pode ter apenas alguns quilobytes ou talvez alguns megabytes (MB) de armazenamento (1 MB equivale a 1.000 KB, ou 1.000.000 bytes). O terminal Wio tem 4 MB de armazenamento para programas.

✅ Pesquise um pouco: quanta RAM e armazenamento tem o computador que você está usando para ler isto? Como isso se compara a um microcontrolador?

### Entrada/Saída

Microcontroladores precisam de conexões de entrada e saída (E/S) para ler dados de sensores e enviar sinais de controle para atuadores. Eles geralmente contêm várias conexões de entrada/saída (GPIO) pinos. Esses pinos podem ser configurados por software como entrada (ou seja, recebem um sinal), ou como saída (enviam um sinal).

🧠⬅️ Os pinos de entrada são usados para ler valores de sensores

🧠➡️ Os pinos de saída enviam instruções aos atuadores

✅ Você aprenderá mais sobre isso em uma aula posterior.

#### Tarefa

Investigue o Wio Terminal.

Se você estiver usando um Wio Terminal nestas aulas, localize os pinos GPIO. Encontre a seção *Diagrama de pinagem* na [página do produto Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) para descobrir quais são os pinos. O Wio Terminal vem com um adesivo que pode ser colocado na parte de trás para mostrar os números dos pinos; coloque-o agora, caso ainda não tenha feito isso.

### Tamanho físico

Os microcontroladores geralmente são pequenos. O menor deles, o [MCU Freescale Kinetis KL03 é pequeno o suficiente para caber na cavidade de uma bola de golfe](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Só a CPU de um PC pode medir 40 mm x 40 mm, sem contar os dissipadores de calor e as ventoinhas necessários para que ela funcione por mais de alguns segundos sem superaquecer — tamanho substancialmente maior que o de um microcontrolador completo. O kit de desenvolvimento Wio Terminal, com microcontrolador, gabinete, tela e vários conectores e componentes, não é muito maior que uma CPU Intel i9 sem acessórios e é consideravelmente menor que a CPU com dissipador de calor e ventoinha!

| Dispositivo                          | Tamanho                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| CPU Intel i9, dissipador de calor e ventoinha | 136 mm x 145 mm x 103 mm |

### Frameworks e sistemas operacionais

Devido à baixa velocidade e à pouca memória, os microcontroladores não executam um sistema operacional (SO) no sentido que a palavra tem em computadores desktop. O sistema operacional que faz seu computador funcionar (Windows, Linux ou macOS) precisa de muita memória e capacidade de processamento para executar tarefas completamente desnecessárias para um microcontrolador. Lembre-se de que os microcontroladores geralmente são programados para realizar uma ou mais tarefas muito específicas, ao contrário de um computador de uso geral, como um PC ou Mac, que precisa oferecer suporte a uma interface de usuário, reproduzir músicas ou filmes, fornecer ferramentas para escrever documentos ou código, executar jogos ou navegar na Internet.

Para programar um microcontrolador sem um SO, você precisa de ferramentas que permitam compilar seu código de uma forma que o microcontrolador consiga executar, usando APIs que se comuniquem com os periféricos. Cada microcontrolador é diferente, então os fabricantes normalmente oferecem suporte a frameworks padrão, que permitem seguir uma “receita” padrão para compilar seu código e executá-lo em qualquer microcontrolador compatível com esse framework.

Você pode programar microcontroladores usando um SO — geralmente chamado de sistema operacional de tempo real (RTOS), pois esses sistemas são projetados para lidar com o envio e o recebimento de dados dos periféricos em tempo real. Esses sistemas operacionais são muito leves e oferecem recursos como:

* Multithreading, que permite que seu código execute mais de um bloco de código ao mesmo tempo, seja em vários núcleos ou alternando entre eles em um único núcleo
* Rede para permitir a comunicação segura pela Internet
* Componentes de interface gráfica do usuário (GUI) para criar interfaces de usuário (IU) em dispositivos com telas.

✅ Pesquise sobre alguns RTOS diferentes: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![O logotipo do Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) provavelmente é o framework de microcontroladores mais popular, especialmente entre estudantes, entusiastas e makers. Arduino é uma plataforma de eletrônica de código aberto que combina software e hardware. Você pode comprar placas compatíveis com Arduino da própria Arduino ou de outros fabricantes e, em seguida, programá-las usando o framework Arduino.

As placas Arduino são programadas em C ou C++. Usar C/C++ permite compilar seu código em um tamanho bem pequeno e executá-lo rapidamente, algo necessário em um dispositivo com recursos limitados, como um microcontrolador. O núcleo de um aplicativo Arduino é chamado de sketch e consiste em código C/código C++ com 2 funções — `setup` e `loop`. Quando a placa é inicializada, o código do framework Arduino executa a `setup` função uma vez; em seguida, executa a `loop` função repetidamente, sem parar, até que a alimentação seja desligada.

Você escreveria o código de configuração na `setup` função, por exemplo, para se conectar ao Wi-Fi e a serviços de nuvem ou inicializar os pinos de entrada e saída. O código do loop conteria então o processamento, como ler um sensor e enviar o valor para a nuvem. Normalmente, você incluiria um atraso em cada loop. Por exemplo, se quisesse enviar os dados do sensor a cada 10 segundos, adicionaria um atraso de 10 segundos ao final do loop para que o microcontrolador pudesse entrar em repouso, economizando energia, e executar o loop novamente quando necessário, 10 segundos depois.

![Um sketch do Arduino executando setup primeiro e, em seguida, executando loop repetidamente](../../../../../translated_images/pt-BR/arduino-sketch.79590cb837ff7a7c.webp)

✅ Essa arquitetura de programa é conhecida como *loop de eventos* ou *loop de mensagens*. Muitos aplicativos usam isso internamente, e esse é o padrão da maioria dos aplicativos desktop executados em sistemas operacionais como Windows, macOS ou Linux. O `loop` fica à escuta de mensagens de componentes da interface do usuário, como botões, ou de dispositivos como o teclado, e responde a elas. Você pode ler mais neste [artigo sobre o loop de eventos](https://wikipedia.org/wiki/Event_loop).

O Arduino fornece bibliotecas padrão para interagir com microcontroladores e os pinos de E/S, com diferentes implementações internas para funcionar em diferentes microcontroladores. Por exemplo, a [`delay` função](https://www.arduino.cc/reference/en/language/functions/time/delay/) pausará o programa por um período determinado; a [`digitalRead` função](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) lerá um valor de `HIGH` ou `LOW` do pino indicado, independentemente da placa em que o código for executado. Essas bibliotecas padrão permitem recompilar o código Arduino escrito para uma placa em qualquer outra placa Arduino e executá-lo, desde que os pinos sejam os mesmos e as placas ofereçam suporte aos mesmos recursos.

Há um grande ecossistema de bibliotecas Arduino de terceiros que permite adicionar recursos extras aos seus projetos, como usar sensores e atuadores ou conectar-se a serviços de IoT na nuvem.

##### Tarefa

Investigue o Wio Terminal.

Se você estiver usando um Wio Terminal nestas aulas, releia o código que escreveu na aula anterior. Encontre a `setup` e a `loop` função. Observe a saída serial para ver a função loop ser chamada repetidamente. Tente adicionar código à `setup` função para escrever na porta serial e observe que esse código é chamado apenas uma vez a cada reinicialização. Tente reiniciar o dispositivo usando o interruptor lateral para confirmar que essa função é chamada sempre que o dispositivo é reiniciado.

## Aprofundamento em computadores de placa única

Na aula anterior, apresentamos os computadores de placa única. Agora vamos conhecê-los melhor.

### Raspberry Pi

![O logotipo do Raspberry Pi](../../../../../translated_images/pt-BR/raspberry-pi-logo.4efaa16605cee054.webp)

A [Raspberry Pi Foundation](https://www.raspberrypi.org) é uma instituição beneficente do Reino Unido, fundada em 2009 para promover o estudo da ciência da computação, especialmente nas escolas. Como parte dessa missão, desenvolveu um computador de placa única chamado Raspberry Pi. Atualmente, há três variantes do Raspberry Pi: uma versão de tamanho normal, a menor Pi Zero e um módulo de computação que pode ser incorporado ao seu dispositivo IoT final.

![Um Raspberry Pi 4](../../../../../translated_images/pt-BR/raspberry-pi-4.fd4590d308c3d456.webp)

A versão mais recente do Raspberry Pi de tamanho normal é o Raspberry Pi 4B. Ele tem uma CPU quad-core (4 núcleos) operando a 1,5 GHz, 2, 4 ou 8 GB de RAM, Ethernet gigabit, Wi-Fi, 2 portas HDMI compatíveis com telas 4K, uma porta de saída de áudio e vídeo composto e portas USB (2 USB 2.0, 2 USB 3.0), 40 pinos GPIO, um conector de câmera para um módulo de câmera Raspberry Pi e um slot para cartão SD. Tudo isso em uma placa de 88 mm x 58 mm x 19,5 mm, alimentada por uma fonte USB-C de 3 A. Os preços começam em US$35, muito mais barato que um PC ou Mac.

> 💁 Também há o Pi400, um computador tudo-em-um com um Pi4 integrado ao teclado.

![Um Raspberry Pi Zero](../../../../../translated_images/pt-BR/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

O Pi Zero é bem menor e consome menos energia. Ele tem uma CPU de núcleo único de 1 GHz, 512 MB de RAM, Wi-Fi (no modelo Zero W), uma única porta HDMI, uma porta micro-USB, 40 pinos GPIO, um conector de câmera para um módulo de câmera Raspberry Pi e um slot para cartão SD. Mede 65 mm x 30 mm x 5 mm e consome muito pouca energia. O Zero custa US$5; a versão W com Wi-Fi custa US$10.

> 🎓 As CPUs desses dois dispositivos são processadores ARM, ao contrário dos processadores Intel/AMD x86 ou x64 encontrados na maioria dos PCs e Macs. Eles são semelhantes às CPUs encontradas em alguns microcontroladores, assim como em quase todos os celulares, no Microsoft Surface X e nos novos Macs da Apple baseados no Apple Silicon.

Todas as variantes do Raspberry Pi executam uma versão do Debian Linux chamada Raspberry Pi OS. Há uma versão lite sem ambiente desktop, ideal para projetos “headless” que não precisam de tela, e uma versão completa com ambiente desktop, navegador, aplicativos de escritório, ferramentas de programação e jogos. Como o SO é uma versão do Debian Linux, você pode instalar qualquer aplicativo ou ferramenta que funcione no Debian e tenha sido desenvolvido para o processador ARM dentro do Pi.

#### Tarefa

Investigue o Raspberry Pi.

Se você estiver usando um Raspberry Pi nestas aulas, pesquise sobre os diferentes componentes de hardware da placa.

* Você encontra detalhes sobre os processadores usados na [página de documentação de hardware do Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Pesquise sobre o processador usado no Pi que você está utilizando.
* Localize os pinos GPIO. Saiba mais sobre eles na [documentação de GPIO do Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Use o [guia de uso dos pinos GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) para identificar os diferentes pinos do seu Pi.

### Programação de computadores de placa única

Computadores de placa única são computadores completos, que executam um SO completo. Isso significa que há uma grande variedade de linguagens de programação, frameworks e ferramentas que você pode usar para programá-los, ao contrário dos microcontroladores, que dependem do suporte à placa em frameworks como o Arduino. A maioria das linguagens de programação tem bibliotecas capazes de acessar os pinos GPIO para enviar e receber dados de sensores e atuadores.

✅ Quais linguagens de programação você conhece? Elas são compatíveis com Linux?

A linguagem de programação mais comum para criar aplicativos de IoT em um Raspberry Pi é Python. Há um enorme ecossistema de hardware projetado para o Pi, e quase todos esses componentes incluem o código necessário para usá-los como bibliotecas Python. Alguns desses ecossistemas são baseados em “hats” — chamados assim porque ficam sobre o Pi como um chapéu e se conectam a um grande soquete ligado aos 40 pinos GPIO. Esses hats oferecem recursos adicionais, como telas, sensores, carros controlados remotamente ou adaptadores que permitem conectar sensores usando cabos padronizados

### Uso de computadores de placa única em implantações profissionais de IoT

Computadores de placa única são usados em implantações profissionais de IoT, não apenas como kits para desenvolvedores. Eles podem oferecer uma maneira poderosa de controlar hardware e executar tarefas complexas, como rodar modelos de aprendizado de máquina. Por exemplo, há um [módulo de computação Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) que oferece toda a potência de um Raspberry Pi 4, mas em um formato compacto e mais barato, sem a maioria das portas, projetado para ser instalado em hardware personalizado.

---

## 🚀 Desafio

O desafio da última aula era listar o máximo possível de dispositivos IoT que você tem em casa, na escola ou no trabalho. Para cada dispositivo dessa lista, você acha que ele é baseado em microcontroladores ou em computadores de placa única, ou até mesmo em uma combinação dos dois?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Revisão e estudo individual

* Leia o [guia de introdução ao Arduino](https://www.arduino.cc/en/Guide/Introduction) para entender melhor a plataforma Arduino.
* Leia a [introdução ao Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) para saber mais sobre os Raspberry Pis.
* Saiba mais sobre alguns conceitos e siglas no artigo [O que são CPUs, MPUs, MCUs e GPUs?](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Use estes guias, junto com os custos mostrados nos links do [guia de hardware](../../../hardware.md) para decidir qual plataforma de hardware você quer usar ou se prefere usar um dispositivo virtual.

## Tarefa

[Compare e contraste microcontroladores e computadores de placa única](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->