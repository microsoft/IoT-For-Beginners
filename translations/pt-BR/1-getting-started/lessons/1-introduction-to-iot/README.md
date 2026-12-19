# Introdução à IoT

![Uma visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-1.2606670fa61ee904.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para vê-la em tamanho maior.

Esta aula foi ministrada como parte da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A aula foi ministrada em 2 vídeos: uma aula de 1 hora e uma sessão de perguntas e respostas de 1 hora, que aprofunda partes da aula e responde a perguntas.

[![Aula 1: Introdução à IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Aula 1: Introdução à IoT — sessão de perguntas e respostas](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Clique nas imagens acima para assistir aos vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introdução

Esta aula aborda alguns tópicos introdutórios sobre a Internet das Coisas e ajuda você a começar a configurar seu hardware.

Nesta aula, vamos abordar:

* [O que é a “Internet das Coisas”?](#what-is-the-internet-of-things)
* [Dispositivos de IoT](#iot-devices)
* [Configure seu dispositivo](#set-up-your-device)
* [Aplicações de IoT](#applications-of-iot)
* [Exemplos de dispositivos de IoT que você pode ter por perto](#examples-of-iot-devices-you-may-have-around-you)

## O que é a “Internet das Coisas”?

O termo “Internet das Coisas” foi cunhado por [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) em 1999, para se referir à conexão da Internet com o mundo físico por meio de sensores. Desde então, o termo tem sido usado para descrever qualquer dispositivo que interaja com o mundo físico ao seu redor, seja coletando dados de sensores, seja proporcionando interações com o mundo real por meio de atuadores (dispositivos que fazem algo, como ligar um interruptor ou acender um LED), geralmente conectados a outros dispositivos ou à Internet.

> **Sensores** coletam informações do mundo, como velocidade, temperatura ou localização.
>
> **Atuadores** convertem sinais elétricos em interações com o mundo real, como acionar um interruptor, acender luzes, produzir sons ou enviar sinais de controle para outro hardware — por exemplo, para ligar uma tomada.

A IoT como área tecnológica vai além dos dispositivos: inclui serviços baseados na nuvem que podem processar os dados dos sensores ou enviar solicitações a atuadores conectados a dispositivos de IoT. Também inclui dispositivos que não têm ou não precisam de conectividade com a Internet, muitas vezes chamados de dispositivos de borda. Esses dispositivos podem processar dados de sensores e responder a eles por conta própria, geralmente usando modelos de IA treinados na nuvem.

A IoT é um campo tecnológico em rápido crescimento. Estima-se que, até o final de 2020, 30 bilhões de dispositivos de IoT estariam implantados e conectados à Internet. Olhando para o futuro, estima-se que, até 2025, os dispositivos de IoT coletarão quase 80 zettabytes de dados, ou 80 trilhões de gigabytes. É muita coisa!

![Um gráfico mostra os dispositivos de IoT ativos ao longo do tempo, com uma tendência crescente: de menos de 5 bilhões em 2015 para mais de 30 bilhões em 2025](../../../../../images/connected-iot-devices.svg)

✅ Pesquise um pouco: quanto dos dados gerados por dispositivos de IoT é realmente usado e quanto é desperdiçado? Por que tantos dados são ignorados?

Esses dados são fundamentais para o sucesso da IoT. Para ter sucesso como desenvolvedor de IoT, você precisa entender quais dados coletar, como coletá-los, como tomar decisões com base neles e como usar essas decisões para interagir com o mundo físico, se necessário.

## Dispositivos de IoT

O **T** em IoT significa **Things** — dispositivos que interagem com o mundo físico ao seu redor, seja coletando dados de sensores, seja proporcionando interações com o mundo real por meio de atuadores.

Dispositivos para uso em produção ou comercial, como rastreadores de atividades físicos para consumidores ou controladores de máquinas industriais, geralmente são feitos sob medida. Eles usam placas de circuito personalizadas e, às vezes, até processadores personalizados, projetados para atender às necessidades de uma tarefa específica — seja serem pequenos o suficiente para caber em um pulso, seja serem robustos o bastante para funcionar em um ambiente fabril com alta temperatura, pressão ou vibração.

Seja você um desenvolvedor que está aprendendo sobre IoT ou criando um protótipo de dispositivo, precisará começar com um kit de desenvolvimento. Esses são dispositivos de IoT de uso geral, projetados para desenvolvedores, muitas vezes com recursos que não estariam presentes em um dispositivo de produção, como um conjunto de pinos externos para conectar sensores ou atuadores, hardware para depuração ou recursos adicionais que aumentariam desnecessariamente o custo de uma produção em larga escala.

Esses kits de desenvolvimento geralmente se dividem em duas categorias: microcontroladores e computadores de placa única. Vamos apresentá-los aqui e entrar em mais detalhes na próxima aula.

> 💁 Seu telefone também pode ser considerado um dispositivo de IoT de uso geral, com sensores e atuadores integrados. Diferentes aplicativos usam esses sensores e atuadores de maneiras diferentes, com diferentes serviços de nuvem. Você pode até encontrar tutoriais de IoT que usam um aplicativo de celular como dispositivo de IoT.

### Microcontroladores

Um microcontrolador (também chamado de MCU, sigla de microcontroller unit) é um pequeno computador composto por:

🧠 Uma ou mais unidades centrais de processamento (CPUs) — o “cérebro” do microcontrolador, que executa seu programa

💾 Memória (RAM e memória de programa) — onde seu programa, dados e variáveis são armazenados

🔌 Entrada/programável (I/O) — conexões para se comunicar com periféricos externos (dispositivos conectados) como sensores e atuadores

Microcontroladores geralmente são dispositivos de computação de baixo custo; o preço médio dos usados em hardware personalizado caiu para cerca de US$0.50, e alguns dispositivos custam apenas US$4; o custo aumenta conforme você adiciona mais recursos. O$Wio Terminal [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), um kit de desenvolvimento com microcontrolador da [Seeed studios](https://www.seeedstudio.com) que tem sensores, atuadores, Wi-Fi e uma tela custa cerca de US$30.

![Um Wio Terminal](../../../../../translated_images/pt-BR/wio-terminal.b8299ee16587db9a.webp)

> 💁 Ao pesquisar microcontroladores na Internet, tenha cuidado ao buscar o termo **MCU** , pois isso trará muitos resultados sobre o Universo Cinematográfico Marvel, e não sobre microcontroladores.

Os microcontroladores são projetados para serem programados para executar um número limitado de tarefas muito específicas, em vez de serem computadores de uso geral, como PCs ou Macs. Com exceção de cenários muito específicos, não é possível conectar um monitor, teclado e mouse e usá-los para tarefas gerais.

Os kits de desenvolvimento com microcontroladores geralmente vêm com sensores e atuadores adicionais integrados. A maioria das placas tem um ou mais LEDs que podem ser programados, além de outros dispositivos, como conectores padrão para adicionar mais sensores ou atuadores usando os ecossistemas de vários fabricantes, ou sensores integrados (geralmente os mais populares, como sensores de temperatura). Alguns microcontroladores têm conectividade sem fio integrada, como Bluetooth ou Wi-Fi, ou possuem microcontroladores adicionais na placa para oferecer essa conectividade.

> 💁 Microcontroladores geralmente são programados em C/C++.

### Computadores de placa única

Um computador de placa única é um pequeno dispositivo de computação que reúne todos os componentes de um computador completo em uma única placa pequena. Esses dispositivos têm especificações próximas às de um PC ou Mac de mesa ou laptop e executam um sistema operacional completo, mas são menores, consomem menos energia e custam bem menos.

![Um Raspberry Pi 4](../../../../../translated_images/pt-BR/raspberry-pi-4.fd4590d308c3d456.webp)

O Raspberry Pi é um dos computadores de placa única mais populares.

Assim como um microcontrolador, um computador de placa única tem CPU, memória e pinos de entrada/e saída, mas também tem recursos adicionais, como um chip gráfico que permite conectar monitores, saídas de áudio e portas USB para conectar teclados, mouses e outros dispositivos USB padrão, como webcams ou unidades de armazenamento externas. Os programas são armazenados em cartões SD ou discos rígidos junto com um sistema operacional, em vez de em um chip de memória integrado à placa.

> 🎓 Você pode pensar em um computador de placa única como uma versão menor e mais barata do PC ou Mac em que está lendo isto, com a adição de pinos GPIO de (entrada de uso geral/e saída) para interagir com sensores e atuadores.

Computadores de placa única são computadores completos e podem ser programados em qualquer linguagem. Dispositivos de IoT geralmente são programados em Python.

### Opções de hardware para as próximas aulas

Todas as aulas seguintes incluem atividades que usam um dispositivo de IoT para interagir com o mundo físico e se comunicar com a nuvem. Cada aula oferece 3 opções de dispositivo: Arduino (usando um Wio Terminal da Seeed Studios), ou um computador de placa única, que pode ser um dispositivo físico (um Raspberry Pi 4) ou um computador de placa única virtual em execução no seu PC ou Mac.

Você pode consultar o hardware necessário para concluir todas as atividades no [guia de hardware](../../../hardware.md).

> 💁 Não é necessário comprar nenhum hardware de IoT para concluir as atividades; você pode fazer tudo usando um computador de placa única virtual.

A escolha do hardware é sua: depende do que você tem disponível em casa ou na escola e da linguagem de programação que conhece ou pretende aprender. As duas opções de hardware usarão o mesmo ecossistema de sensores; portanto, se começar por um caminho, poderá mudar para o outro sem precisar substituir a maior parte do kit. O computador de placa única virtual equivale a aprender usando um Raspberry Pi, e a maior parte do código poderá ser transferida para o Pi caso você adquira um dispositivo e sensores no futuro.

### Kit de desenvolvimento Arduino

Se você tem interesse em aprender a desenvolver para microcontroladores, pode concluir as atividades usando um dispositivo Arduino. Você precisará ter conhecimentos básicos de programação em C/e C++; as aulas ensinarão apenas o código relevante para o framework Arduino, os sensores e atuadores usados e as bibliotecas que se comunicam com a nuvem.

As atividades usarão o [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) com a [extensão PlatformIO para desenvolvimento de microcontroladores](https://platformio.org). Você também pode usar a Arduino IDE se já tiver experiência com essa ferramenta, pois não serão fornecidas instruções.

### Kit de desenvolvimento com computador de placa única

Se você tem interesse em aprender a desenvolver para IoT usando computadores de placa única, pode concluir as atividades usando um Raspberry Pi ou um dispositivo virtual em execução no seu PC ou Mac.

Você precisará ter conhecimentos básicos de programação em Python, pois as aulas ensinarão apenas o código relevante para os sensores e atuadores usados e as bibliotecas que se comunicam com a nuvem.

> 💁 Se quiser aprender a programar em Python, confira estas duas séries de vídeos:
>
> * [Python para iniciantes](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mais Python para iniciantes](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

As atividades usarão o [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Se estiver usando um Raspberry Pi, você pode executá-lo com a versão completa para desktop do Raspberry Pi OS e programar diretamente nele usando [a versão do VS Code para Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), ou executar o Pi como um dispositivo sem monitor e programar no seu PC ou Mac usando o VS Code com a [extensão Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) que permite conectar-se ao Pi e editar, depurar e executar código como se estivesse programando diretamente nele.

Se você optar pelo dispositivo virtual, programará diretamente no seu computador. Em vez de acessar sensores e atuadores, você usará uma ferramenta para simular esse hardware, fornecendo valores de sensores que poderá definir e exibindo na tela os resultados dos atuadores.

## Configure seu dispositivo

Antes de começar a programar seu dispositivo de IoT, você precisará fazer uma pequena configuração. Siga as instruções relevantes abaixo, de acordo com o dispositivo que usará.

> 💁 Se ainda não tiver um dispositivo, consulte o [guia de hardware](../../../hardware.md) para ajudar a decidir qual dispositivo usar e quais componentes adicionais comprar. Não é necessário comprar hardware, pois todos os projetos podem ser executados com hardware virtual.

Estas instruções incluem links para sites de terceiros, mantidos pelos criadores do hardware ou das ferramentas que você usará. Isso garante que você esteja sempre seguindo as instruções mais atualizadas para as várias ferramentas e componentes de hardware.

Siga o guia correspondente para configurar seu dispositivo e concluir um projeto “Hello World”. Este será o primeiro passo para criar uma luz noturna de IoT ao longo das 4 aulas desta parte introdutória.

* [Arduino — Wio Terminal](wio-terminal.md)
* [Computador de placa única — Raspberry Pi](pi.md)
* [Computador de placa única — dispositivo virtual](virtual-device.md)

✅ Você usará o VS Code tanto para Arduino quanto para computadores de placa única. Se nunca o usou, saiba mais no [site do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplicações de IoT

A IoT abrange uma enorme variedade de casos de uso, distribuídos em alguns grupos abrangentes:

* IoT para consumidores
* IoT comercial
* IoT industrial
* IoT para infraestrutura

✅ Faça uma pequena pesquisa: para cada uma das áreas descritas abaixo, encontre um exemplo concreto que não esteja no texto.

### IoT para consumidores

A IoT para consumidores se refere a dispositivos de IoT que as pessoas compram e usam em casa. Alguns desses dispositivos são incrivelmente úteis, como alto-falantes inteligentes, sistemas de aquecimento inteligentes e aspiradores de pó robóticos. Outros têm utilidade questionável, como torneiras controladas por voz, que não podem ser fechadas por comando de voz porque o sistema não consegue ouvir você acima do barulho da água corrente.

Os dispositivos de IoT para consumidores permitem que as pessoas façam mais em seu ambiente, especialmente as 1 bilhão de pessoas com deficiência. Aspiradores de pó robóticos podem manter o chão limpo para pessoas com problemas de mobilidade que não conseguem aspirar por conta própria; fornos controlados por voz permitem que pessoas com visão ou controle motor limitados aqueçam o forno apenas com a voz; e monitores de saúde permitem que pacientes acompanhem doenças crônicas por conta própria, com atualizações mais frequentes e detalhadas sobre sua condição. Esses dispositivos estão se tornando tão onipresentes que até crianças pequenas os usam no dia a dia. Por exemplo, estudantes que tiveram aulas virtuais durante a pandemia de COVID programavam temporizadores em dispositivos domésticos inteligentes para acompanhar as tarefas escolares ou alarmes para lembrá-los das próximas aulas.

✅ Quais dispositivos de IoT para consumidores você tem com você ou em casa?

### IoT comercial

A IoT comercial abrange o uso da IoT no ambiente de trabalho. Em um escritório, pode haver sensores de presença e detectores de movimento para gerenciar a iluminação e o aquecimento, mantendo-os desligados quando não são necessários e reduzindo custos e emissões de carbono. Em uma fábrica, dispositivos de IoT podem monitorar riscos à segurança, como trabalhadores sem capacete ou níveis de ruído perigosos. No varejo, dispositivos de IoT podem medir a temperatura de câmaras frias e alertar o lojista se uma geladeira ou um freezer estiver fora da faixa de temperatura exigida. Também podem monitorar os produtos nas prateleiras e indicar aos funcionários quais precisam ser repostos. O setor de transportes depende cada vez mais da IoT para monitorar a localização dos veículos, acompanhar a quilometragem em estradas para a cobrança pelo uso viário, controlar as horas de trabalho dos motoristas e o cumprimento dos intervalos, ou avisar a equipe quando um veículo estiver se aproximando de uma garagem para que ela se prepare para carregá-lo ou descarregá-lo.

✅ Quais dispositivos de IoT comercial existem na sua escola ou no seu local de trabalho?

### IoT industrial (IIoT)

A IoT industrial, ou IIoT, é o uso de dispositivos de IoT para controlar e gerenciar máquinas em grande escala. Ela abrange uma ampla variedade de aplicações, de fábricas à agricultura digital.

As fábricas usam dispositivos de IoT de muitas maneiras diferentes. Máquinas podem ser monitoradas por vários sensores que acompanham aspectos como temperatura, vibração e velocidade de rotação. Esses dados podem ser monitorados para permitir que a máquina seja desligada se ultrapassar determinados limites — por exemplo, se esquentar demais. Os dados também podem ser coletados e analisados ao longo do tempo para realizar manutenção preditiva: modelos de IA analisam os dados que antecedem uma falha e os usam para prever outras falhas antes que aconteçam.

A agricultura digital é importante para que o planeta consiga alimentar a população crescente, especialmente os 2 bilhões de pessoas em 500 milhões de famílias que sobrevivem de [agricultura de subsistência](https://wikipedia.org/wiki/Subsistence_agriculture). A agricultura digital pode envolver desde alguns sensores que custam poucos dólares até enormes instalações comerciais. Um agricultor pode começar monitorando temperaturas e usando [graus-dia de crescimento](https://wikipedia.org/wiki/Growing_degree-day) para prever quando uma safra estará pronta para a colheita. É possível conectar o monitoramento da umidade do solo a sistemas de irrigação automatizados para fornecer às plantas a quantidade de água necessária — sem exagerar — e evitar que a safra seque sem desperdiçar água. Agricultores estão indo ainda mais longe e usando drones, dados de satélite e IA para monitorar o crescimento das plantações, doenças e a qualidade do solo em vastas áreas agrícolas.

✅ Que outros dispositivos de IoT poderiam ajudar os agricultores?

### IoT de infraestrutura

A IoT de infraestrutura monitora e controla a infraestrutura local e global que as pessoas usam todos os dias.

[Cidades inteligentes](https://wikipedia.org/wiki/Smart_city) são áreas urbanas que usam dispositivos de IoT para coletar dados sobre a cidade e melhorar seu funcionamento. Em geral, essas cidades são administradas em colaboração por governos locais, instituições acadêmicas e empresas locais, acompanhando e gerenciando aspectos que vão do transporte ao estacionamento e à poluição. Por exemplo, em Copenhague, na Dinamarca, a poluição do ar é uma preocupação importante para os moradores. Por isso, ela é medida, e os dados são usados para informar quais são as rotas mais limpas para pedalar e correr.

[Redes elétricas inteligentes](https://wikipedia.org/wiki/Smart_grid) permitem analisar melhor a demanda de energia ao coletar dados de consumo em cada residência. Esses dados podem orientar decisões em nível nacional, como onde construir novas usinas, e também em nível pessoal, oferecendo aos usuários informações sobre quanta energia estão usando, quando a usam e até sugestões para reduzir custos, como carregar carros elétricos à noite.

✅ Se pudesse adicionar dispositivos de IoT para medir qualquer coisa onde você mora, o que escolheria?

## Exemplos de dispositivos de IoT que você pode ter por perto

Você ficaria surpreso com a quantidade de dispositivos de IoT que tem por perto. Estou escrevendo de casa e tenho os seguintes dispositivos conectados à Internet, com recursos inteligentes como controle por aplicativo ou por voz, ou a capacidade de enviar dados para o meu celular:

* Vários alto-falantes inteligentes
* Geladeira, lava-louças, forno e micro-ondas
* Monitor de eletricidade para painéis solares
* Tomadas inteligentes
* Campainha com vídeo e câmeras de segurança
* Termostato inteligente com vários sensores inteligentes para os cômodos
* Abridor de porta de garagem
* Sistemas de entretenimento doméstico e TVs controladas por voz
* Luzes
* Rastreadores de atividade física e saúde

Todos esses tipos de dispositivos têm sensores e/ou atuadores e se comunicam com a Internet. Posso verificar pelo celular se a porta da garagem está aberta e pedir ao meu alto-falante inteligente que a feche. Posso até programá-lo para que, se a porta ainda estiver aberta à noite, ela se feche automaticamente. Quando a campainha toca, consigo ver pelo celular quem está lá, onde quer que eu esteja no mundo, e conversar com a pessoa por meio do alto-falante e do microfone embutidos na campainha. Posso monitorar minha glicemia, frequência cardíaca e padrões de sono, procurando padrões nos dados para melhorar minha saúde. Posso controlar as luzes pela nuvem e ficar no escuro quando a conexão com a Internet cai.

---

## 🚀 Desafio

Faça uma lista com o máximo de dispositivos de IoT que conseguir encontrar em sua casa, escola ou local de trabalho — talvez haja mais do que você imagina!

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Revisão e estudo individual

Pesquise os benefícios e as falhas de projetos de IoT para consumidores. Consulte sites de notícias e procure artigos sobre casos em que algo deu errado, como problemas de privacidade, falhas de hardware ou problemas causados pela falta de conectividade.

Alguns exemplos:

* Confira a conta do Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(aviso de linguagem obscena)* para ver alguns bons exemplos de falhas da IoT para consumidores.
* [c|net - Meu Apple Watch salvou minha vida: 5 pessoas contam suas histórias](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Técnico da ADT se declara culpado por espionar por anos as imagens das câmeras dos clientes](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(aviso de conteúdo: voyeurismo sem consentimento)*

## Tarefa

[Investigue um projeto de IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->