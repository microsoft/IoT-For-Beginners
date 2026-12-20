# Introdução à IoT

![Visão geral desta lição em sketchnote](../../../../../translated_images/pt-PT/lesson-1.2606670fa61ee904.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi lecionada como parte da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A lição foi lecionada em 2 vídeos: uma sessão de 1 hora e uma hora de atendimento, que aprofundou partes da lição e respondeu a perguntas.

[![Lição 1: Introdução à IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lição 1: Introdução à IoT — sessão de atendimento](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Clique nas imagens acima para ver os vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introdução

Esta lição aborda alguns dos tópicos introdutórios relacionados com a Internet das Coisas e ajuda-o a começar a configurar o seu hardware.

Nesta lição, vamos abordar:

* [O que é a «Internet das Coisas»?](#what-is-the-internet-of-things)
* [Dispositivos IoT](#iot-devices)
* [Configurar o seu dispositivo](#set-up-your-device)
* [Aplicações da IoT](#applications-of-iot)
* [Exemplos de dispositivos IoT que poderá ter por perto](#examples-of-iot-devices-you-may-have-around-you)

## O que é a «Internet das Coisas»?

O termo «Internet das Coisas» foi criado por [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) em 1999, para designar a ligação da Internet ao mundo físico através de sensores. Desde então, o termo tem sido usado para descrever qualquer dispositivo que interaja com o mundo físico à sua volta, quer recolhendo dados de sensores, quer proporcionando interações com o mundo real através de atuadores (dispositivos que fazem algo como ligar um interruptor ou acender um LED), geralmente ligados a outros dispositivos ou à Internet.

> **Os sensores** recolhem informações do mundo, como a velocidade, a temperatura ou a localização.
>
> **Os atuadores** convertem sinais elétricos em interações com o mundo real, como acionar um interruptor, acender luzes, produzir sons ou enviar sinais de controlo para outro hardware, por exemplo, para ligar uma tomada elétrica.

A IoT, enquanto área tecnológica, é mais do que apenas dispositivos: inclui serviços na cloud que podem processar os dados dos sensores ou enviar pedidos aos atuadores ligados a dispositivos IoT. Inclui também dispositivos que não têm ou não precisam de ligação à Internet, muitas vezes chamados dispositivos de edge. Estes dispositivos conseguem processar e responder aos dados dos sensores por si próprios, normalmente recorrendo a modelos de IA treinados na cloud.

A IoT é uma área tecnológica em rápido crescimento. Estima-se que, no final de 2020, estivessem implementados e ligados à Internet 30 mil milhões de dispositivos IoT. Olhando para o futuro, estima-se que, em 2025, os dispositivos IoT recolham quase 80 zettabytes de dados, ou 80 biliões de gigabytes. É uma enorme quantidade de dados!

![Gráfico que mostra o número de dispositivos IoT ativos ao longo do tempo, com uma tendência crescente de menos de 5 mil milhões em 2015 para mais de 30 mil milhões em 2025](../../../../../images/connected-iot-devices.svg)

✅ Pesquise um pouco: que parte dos dados gerados pelos dispositivos IoT é realmente utilizada e que parte é desperdiçada? Porque é que tantos dados são ignorados?

Estes dados são fundamentais para o sucesso da IoT. Para ser um programador de IoT bem-sucedido, tem de compreender que dados precisa de recolher, como os recolher, como tomar decisões com base neles e como usar essas decisões para interagir com o mundo físico, se necessário.

## Dispositivos IoT

O **T** em IoT significa **Things** — dispositivos que interagem com o mundo físico à sua volta, quer recolhendo dados de sensores, quer proporcionando interações com o mundo real através de atuadores.

Os dispositivos destinados à produção ou à utilização comercial, como os monitores de atividade física para consumidores ou os controladores de máquinas industriais, são normalmente feitos à medida. Utilizam placas de circuitos personalizadas, talvez até processadores personalizados, concebidos para satisfazer as necessidades de uma tarefa específica, quer se trate de serem suficientemente pequenos para caberem num pulso ou suficientemente resistentes para funcionarem num ambiente fabril com temperaturas elevadas, grande pressão ou muita vibração.

Enquanto programador que está a aprender sobre IoT ou a criar um protótipo de dispositivo, terá de começar por um kit de desenvolvimento. Estes são dispositivos IoT de uso geral, concebidos para serem utilizados por programadores, e muitas vezes incluem funcionalidades que não existiriam num dispositivo de produção, como um conjunto de pinos externos para ligar sensores ou atuadores, hardware para suportar a depuração ou recursos adicionais que aumentariam desnecessariamente o custo numa produção em grande escala.

Estes kits de desenvolvimento dividem-se geralmente em duas categorias: microcontroladores e computadores de placa única. Vamos apresentá-los aqui e abordá-los com mais detalhe na próxima lição.

> 💁 O seu telemóvel também pode ser considerado um dispositivo IoT de uso geral, com sensores e atuadores incorporados. As diferentes aplicações utilizam esses sensores e atuadores de diferentes formas e com diferentes serviços na cloud. Existem até tutoriais de IoT que utilizam uma aplicação de telemóvel como dispositivo IoT.

### Microcontroladores

Um microcontrolador (também designado por MCU, abreviatura de microcontroller unit) é um pequeno computador constituído por:

🧠 Uma ou mais unidades centrais de processamento (CPUs) — o «cérebro» do microcontrolador, que executa o seu programa

💾 Memória (RAM e memória de programa) — onde são armazenados o seu programa, os dados e as variáveis

Entrada/saída (I/O) — ligações para comunicar com periféricos externos (dispositivos ligados) como sensores e atuadores

Os microcontroladores são normalmente dispositivos informáticos de baixo custo, com os preços médios dos utilizados em hardware personalizado a descer para cerca de US$0.50, e alguns dispositivos custam apenas US$0.03. Os kits de desenvolvimento podem custar apenas US$4, aumentando o custo à medida que adiciona mais funcionalidades. O [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), um kit de desenvolvimento com microcontrolador da [Seeed studios](https://www.seeedstudio.com) que inclui sensores, atuadores, Wi-Fi e um ecrã, custa cerca de US$30.

![Um Wio Terminal](../../../../../translated_images/pt-PT/wio-terminal.b8299ee16587db9a.webp)

> 💁 Ao pesquisar microcontroladores na Internet, tenha cuidado ao pesquisar pelo termo **MCU** , pois os resultados serão sobretudo sobre o Universo Cinematográfico da Marvel, e não sobre microcontroladores.

Os microcontroladores são concebidos para serem programados para executar um número limitado de tarefas muito específicas, em vez de serem computadores de uso geral, como os PCs ou os Macs. Exceto em situações muito específicas, não é possível ligar-lhes um monitor, um teclado e um rato e utilizá-los para tarefas de uso geral.

Os kits de desenvolvimento com microcontroladores costumam incluir sensores e atuadores adicionais integrados. A maioria das placas inclui um ou mais LEDs que pode programar, bem como outros dispositivos, como conectores padrão para adicionar mais sensores ou atuadores através dos ecossistemas de vários fabricantes, ou sensores integrados (normalmente os mais populares, como os sensores de temperatura). Alguns microcontroladores têm conectividade sem fios integrada, como Bluetooth ou Wi-Fi, ou incluem microcontroladores adicionais na placa para acrescentar essa conectividade.

> 💁 Os microcontroladores são normalmente programados em C/C++.

### Computadores de placa única

Um computador de placa única é um pequeno dispositivo informático que reúne todos os elementos de um computador completo numa única placa pequena. Tem especificações próximas das de um PC ou Mac de secretária ou portátil e executa um sistema operativo completo, mas é pequeno, consome menos energia e é consideravelmente mais barato.

![Um Raspberry Pi 4](../../../../../translated_images/pt-PT/raspberry-pi-4.fd4590d308c3d456.webp)

O Raspberry Pi é um dos computadores de placa única mais populares.

Tal como um microcontrolador, os computadores de placa única têm uma CPU, memória e pinos de entrada/saída, mas incluem funcionalidades adicionais, como um chip gráfico que permite ligar monitores, saídas de áudio e portas USB para ligar teclados, ratos e outros dispositivos USB padrão, como webcams ou unidades de armazenamento externas. Os programas são armazenados em cartões SD ou discos rígidos juntamente com um sistema operativo, em vez de ficarem num chip de memória integrado na placa.

> 🎓 Pode pensar num computador de placa única como uma versão mais pequena e barata do PC ou Mac em que está a ler isto, com a adição de pinos GPIO para (entrada de uso geral/saída) interagir com sensores e atuadores.

Os computadores de placa única são computadores completos, pelo que podem ser programados em qualquer linguagem. Os dispositivos IoT são normalmente programados em Python.

### Opções de hardware para as restantes lições

Todas as lições seguintes incluem exercícios que utilizam um dispositivo IoT para interagir com o mundo físico e comunicar com a cloud. Cada lição suporta 3 opções de dispositivos: Arduino (utilizando um Wio Terminal da Seeed Studios)ou um computador de placa única, que pode ser um dispositivo físico (um Raspberry Pi 4) ou um computador de placa única virtual executado no seu PC ou Mac.

Pode consultar o guia de hardware para saber de que hardware precisa para concluir todos os exercícios [guia de hardware](../../../hardware.md).

> 💁 Não precisa de comprar hardware IoT para concluir os exercícios; pode fazer tudo utilizando um computador de placa única virtual.

A escolha do hardware é sua: depende do que tem disponível em casa ou na escola e da linguagem de programação que conhece ou pretende aprender. Ambas as variantes de hardware utilizarão o mesmo ecossistema de sensores. Assim, se começar por uma opção, poderá mudar para a outra sem ter de substituir a maior parte do kit. O computador de placa única virtual equivale a aprender com um Raspberry Pi, e a maior parte do código poderá ser transferida para o Pi se, mais tarde, adquirir um dispositivo e sensores.

### Kit de desenvolvimento Arduino

Se tiver interesse em aprender a desenvolver para microcontroladores, pode concluir os exercícios utilizando um dispositivo Arduino. Terá de ter conhecimentos básicos de programação em C/C++; as lições ensinarão apenas o código relevante para a plataforma Arduino, os sensores e atuadores utilizados e as bibliotecas que comunicam com a cloud.

Nos exercícios, será utilizado o [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) com a [extensão PlatformIO para desenvolvimento de microcontroladores](https://platformio.org). Também pode utilizar o Arduino IDE, se já tiver experiência com esta ferramenta, mas não serão fornecidas instruções.

### Kit de desenvolvimento com computador de placa única

Se tiver interesse em aprender a desenvolver para IoT com computadores de placa única, pode concluir os exercícios utilizando um Raspberry Pi ou um dispositivo virtual executado no seu PC ou Mac.

Terá de ter conhecimentos básicos de programação em Python, pois as lições ensinarão apenas o código relevante para os sensores e atuadores utilizados e para as bibliotecas que comunicam com a cloud.

> 💁 Se quiser aprender a programar em Python, consulte estas duas séries de vídeos:
>
> * [Python para principiantes](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mais Python para principiantes](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Nos exercícios, será utilizado o [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Se estiver a utilizar um Raspberry Pi, pode executá-lo com a versão completa para computador de secretária do Raspberry Pi OS e programar diretamente no Pi utilizando [a versão do VS Code para Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), ou executá-lo como um dispositivo sem interface gráfica e programar a partir do seu PC ou Mac, utilizando o VS Code com a [extensão Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) que lhe permite ligar-se ao Pi e editar, depurar e executar código como se estivesse a programar diretamente nele.

Se optar pelo dispositivo virtual, programará diretamente no seu computador. Em vez de aceder a sensores e atuadores, utilizará uma ferramenta para simular este hardware, fornecendo valores de sensores que pode definir e mostrando no ecrã os resultados dos atuadores.

## Configurar o seu dispositivo

Antes de começar a programar o seu dispositivo IoT, terá de fazer algumas configurações. Siga as instruções relevantes abaixo, consoante o dispositivo que vai utilizar.

> 💁 Se ainda não tiver um dispositivo, consulte o [guia de hardware](../../../hardware.md) para ajudar a decidir que dispositivo vai utilizar e que hardware adicional precisa de comprar. Não precisa de comprar hardware, pois todos os projetos podem ser executados em hardware virtual.

Estas instruções incluem ligações para sites de terceiros, criados pelos fabricantes do hardware ou das ferramentas que vai utilizar. Assim, poderá ter a certeza de que está sempre a seguir as instruções mais atualizadas para as várias ferramentas e para o hardware.

Siga o guia relevante para configurar o seu dispositivo e concluir um projeto «Hello World». Este será o primeiro passo para criar uma luz noturna IoT ao longo das 4 lições desta parte introdutória.

* [Arduino — Wio Terminal](wio-terminal.md)
* [Computador de placa única — Raspberry Pi](pi.md)
* [Computador de placa única — dispositivo virtual](virtual-device.md)

✅ Vai utilizar o VS Code tanto para Arduino como para computadores de placa única. Se ainda não o utilizou, saiba mais no [site do VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplicações da IoT

A IoT abrange uma enorme variedade de casos de utilização, distribuídos por alguns grandes grupos:

* IoT de consumo
* IoT comercial
* IoT industrial
* IoT de infraestruturas

✅ Faça uma pequena pesquisa: para cada uma das áreas descritas abaixo, encontre um exemplo concreto que não seja referido no texto.

### IoT de consumo

A IoT de consumo refere-se a dispositivos IoT que os consumidores compram e utilizam em casa. Alguns destes dispositivos são extremamente úteis, como colunas inteligentes, sistemas de aquecimento inteligentes e aspiradores robóticos. A utilidade de outros é questionável, como as torneiras controladas por voz, que depois não se conseguem desligar porque o controlo por voz não consegue ouvir-nos por cima do som da água a correr.

Os dispositivos IoT de consumo permitem às pessoas fazer mais no seu ambiente, em especial às mil milhões de pessoas com deficiência. Os aspiradores robóticos podem proporcionar pisos limpos a pessoas com mobilidade reduzida que não conseguem aspirar sozinhas; os fornos controlados por voz permitem a pessoas com visão ou controlo motor limitados aquecer os fornos apenas com a voz; e os monitores de saúde podem permitir aos pacientes acompanhar por si próprios doenças crónicas, com atualizações mais regulares e detalhadas sobre o seu estado. Estes dispositivos estão a tornar-se tão omnipresentes que até as crianças pequenas os utilizam no dia a dia. Por exemplo, durante a pandemia de COVID, alunos que tinham aulas virtuais programavam temporizadores em dispositivos domésticos inteligentes para acompanharem os trabalhos escolares ou alarmes para os lembrarem das próximas aulas.

✅ Que dispositivos IoT de consumo tem consigo ou em casa?

### IoT comercial

A IoT comercial abrange a utilização da IoT no local de trabalho. Num escritório, podem existir sensores de ocupação e detetores de movimento para gerir a iluminação e o aquecimento, mantendo as luzes e o aquecimento desligados sempre que não são necessários, o que reduz os custos e as emissões de carbono. Numa fábrica, os dispositivos IoT podem detetar riscos de segurança, como trabalhadores sem capacete ou níveis de ruído perigosos. No comércio, os dispositivos IoT podem medir a temperatura das câmaras frigoríficas, alertando o proprietário da loja se um frigorífico ou congelador estiver fora do intervalo de temperatura exigido, ou podem monitorizar os artigos nas prateleiras para indicar aos funcionários quais os produtos que é preciso repor. A indústria dos transportes depende cada vez mais da IoT para monitorizar a localização dos veículos, registar a quilometragem percorrida na estrada para efeitos de cobrança pela utilização das vias, acompanhar as horas de condução e o cumprimento das pausas, ou avisar os funcionários quando um veículo se aproxima de um depósito, para prepararem a carga ou a descarga.

✅ Que dispositivos IoT comerciais existem na sua escola ou local de trabalho?

### IoT industrial (IIoT)

A IoT industrial, ou IIoT, consiste na utilização de dispositivos IoT para controlar e gerir maquinaria em grande escala. Abrange uma vasta gama de aplicações, desde fábricas à agricultura digital.

As fábricas utilizam dispositivos IoT de muitas formas diferentes. A maquinaria pode ser monitorizada com vários sensores para acompanhar aspetos como a temperatura, a vibração e a velocidade de rotação. Estes dados podem depois ser monitorizados para permitir que a máquina seja parada se ultrapassar determinados limites — por exemplo, se aquecer demasiado, é desligada. Os dados também podem ser recolhidos e analisados ao longo do tempo para realizar manutenção preditiva: os modelos de IA analisam os dados anteriores a uma avaria e utilizam-nos para prever outras avarias antes de estas acontecerem.

A agricultura digital é importante para que o planeta consiga alimentar uma população crescente, em especial os 2 mil milhões de pessoas de 500 milhões de agregados familiares que sobrevivem da [agricultura de subsistência](https://wikipedia.org/wiki/Subsistence_agriculture). A agricultura digital pode ir de alguns sensores que custam poucos dólares a enormes instalações comerciais. Um agricultor pode começar por monitorizar as temperaturas e utilizar [graus-dia de crescimento](https://wikipedia.org/wiki/Growing_degree-day) para prever quando uma cultura estará pronta para a colheita. Pode ligar a monitorização da humidade do solo a sistemas de rega automatizados, para fornecer às plantas toda a água de que precisam, mas não mais do que isso, evitando que as culturas sequem sem desperdiçar água. Os agricultores estão a ir ainda mais longe e a utilizar drones, dados de satélite e IA para monitorizar o crescimento das culturas, as doenças e a qualidade do solo em vastas áreas agrícolas.

✅ Que outros dispositivos IoT poderiam ajudar os agricultores?

### IoT de infraestruturas

A IoT de infraestruturas consiste em monitorizar e controlar as infraestruturas locais e globais que as pessoas utilizam todos os dias.

[As cidades inteligentes](https://wikipedia.org/wiki/Smart_city) são áreas urbanas que utilizam dispositivos IoT para recolher dados sobre a cidade e melhorar o seu funcionamento. Estas cidades são geralmente geridas através da colaboração entre governos locais, universidades e empresas locais, acompanhando e gerindo aspetos que vão dos transportes ao estacionamento e à poluição. Por exemplo, em Copenhaga, na Dinamarca, a poluição atmosférica é uma preocupação importante para os habitantes, por isso é medida e os dados são utilizados para indicar os percursos mais limpos para andar de bicicleta ou correr.

[As redes elétricas inteligentes](https://wikipedia.org/wiki/Smart_grid) permitem analisar melhor a procura de energia através da recolha de dados de consumo ao nível de cada habitação. Estes dados podem orientar decisões a nível nacional, incluindo onde construir novas centrais elétricas, e a nível individual, dando aos utilizadores informações sobre quanta energia consomem, quando a consomem e até sugestões para reduzir os custos, como carregar os carros elétricos durante a noite.

✅ Se pudesse instalar dispositivos IoT para medir qualquer coisa no local onde vive, o que mediria?

## Exemplos de dispositivos IoT que poderá ter à sua volta

Ficaria surpreendido com a quantidade de dispositivos IoT que tem à sua volta. Estou a escrever isto em casa e tenho os seguintes dispositivos ligados à Internet, com funcionalidades inteligentes como controlo por aplicação, controlo por voz ou a capacidade de me enviarem dados para o telemóvel:

* Várias colunas inteligentes
* Frigorífico, máquina de lavar loiça, forno e micro-ondas
* Monitor de eletricidade para painéis solares
* Tomadas inteligentes
* Vídeo porteiro e câmaras de segurança
* Termóstato inteligente com vários sensores inteligentes para as divisões
* Abridor de porta de garagem
* Sistemas de entretenimento doméstico e televisores controlados por voz
* Luzes
* Dispositivos de monitorização da condição física e da saúde

Todos estes tipos de dispositivos têm sensores e/ou atuadores e comunicam com a Internet. Consigo ver no telemóvel se a porta da garagem está aberta e pedir à minha coluna inteligente que a feche. Posso até programar um temporizador para que, se continuar aberta à noite, se feche automaticamente. Quando a campainha toca, consigo ver no telemóvel quem está à porta, onde quer que esteja no mundo, e falar com essa pessoa através do altifalante e do microfone integrados na campainha. Posso monitorizar a glicemia, o ritmo cardíaco e os padrões de sono, procurando padrões nos dados para melhorar a minha saúde. Posso controlar as luzes através da nuvem e ficar às escuras quando a ligação à Internet falha.

---

## 🚀 Desafio

Faça uma lista do maior número possível de dispositivos IoT que existam em sua casa, na escola ou no local de trabalho — poderá haver mais do que imagina!

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Revisão e estudo autónomo

Leia sobre os benefícios e os fracassos de projetos de IoT de consumo. Consulte sites de notícias para encontrar artigos sobre casos em que algo correu mal, como problemas de privacidade, problemas de hardware ou problemas causados pela falta de ligação.

Alguns exemplos:

* Consulte a conta do Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(aviso: linguagem ofensiva)* para ver alguns bons exemplos de falhas na IoT de consumo.
* [c|net — O meu Apple Watch salvou-me a vida: 5 pessoas contam as suas histórias](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net — Técnico da ADT declara-se culpado de espiar durante anos as imagens das câmaras dos clientes](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(aviso de conteúdo — voyeurismo sem consentimento)*

## Trabalho

[Investigue um projeto de IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->