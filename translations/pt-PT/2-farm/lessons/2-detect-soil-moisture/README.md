# Detetar a humidade do solo

![Uma visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-6.3e493b60eee85adc.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta aula foi apresentada como parte da [série IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sensores de humidade do solo e agricultura digital](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introdução

Na última aula, analisámos a medição de uma propriedade ambiental e a sua utilização para prever o crescimento das plantas. A temperatura pode ser controlada, mas fazê-lo é dispendioso, pois exige ambientes controlados. A propriedade ambiental mais fácil de controlar para as plantas é a água — algo que é controlado diariamente, desde sistemas de irrigação de grande escala até às crianças pequenas que regam os seus jardins com regadores.

![Uma criança a regar um jardim](../../../../../translated_images/pt-PT/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Nesta aula, vai aprender a medir a humidade do solo e, na próxima aula, vai aprender a controlar um sistema de rega automatizado. Esta aula apresenta um terceiro sensor; já utilizou um sensor de luz e um sensor de temperatura, por isso, nesta aula, também vai aprender mais sobre como os sensores e os atuadores comunicam com dispositivos IoT, para compreender melhor como um sensor de humidade do solo pode enviar dados para um dispositivo IoT.

Nesta aula, vamos abordar:

* [Humidade do solo](#soil-moisture)
* [Como os sensores comunicam com dispositivos IoT](#how-sensors-communicate-with-iot-devices)
* [Medir os níveis de humidade no solo](#measure-the-moisture-levels-in-soil)
* [Calibração dos sensores](#sensor-calibration)

## Humidade do solo

As plantas precisam de água para crescer. Absorvem água por toda a planta, sendo a maior parte absorvida pelo sistema radicular. A planta utiliza a água para três fins:

* [Fotossíntese](https://wikipedia.org/wiki/Photosynthesis) - as plantas provocam uma reação química com água, dióxido de carbono e luz para produzir hidratos de carbono e oxigénio.
* [Transpiração](https://wikipedia.org/wiki/Transpiration) - as plantas utilizam água para a difusão do dióxido de carbono do ar para o interior da planta através dos poros das folhas. Este processo também transporta nutrientes pela planta e arrefece-a, de forma semelhante à transpiração nos seres humanos.
* Estrutura - as plantas também precisam de água para manter a sua estrutura — são constituídas por 90% de água (em comparação com os seres humanos, que são constituídos por apenas 60% de água), e esta água mantém as células rígidas. Se uma planta não tiver água suficiente, murchará e acabará por morrer.

![A água é absorvida pelas raízes das plantas e depois transportada pela planta, sendo utilizada na fotossíntese e na estrutura da planta](../../../../../translated_images/pt-PT/transpiration.b735aa34e4372e65.webp)

✅ Pesquise: quanta água se perde através da transpiração?

O sistema radicular obtém água da humidade do solo onde a planta cresce. Se houver pouca água no solo, a planta não consegue absorver o suficiente para crescer; se houver água a mais, as raízes não conseguem absorver oxigénio suficiente para funcionar. Isto faz com que as raízes morram e que a planta não consiga obter nutrientes suficientes para sobreviver.

Para que um agricultor consiga o melhor crescimento das plantas, o solo não pode estar demasiado húmido nem demasiado seco. Os dispositivos IoT podem ajudar a conseguir isso, medindo a humidade do solo e permitindo ao agricultor regar apenas quando necessário.

### Formas de medir a humidade do solo

Existem vários tipos de sensores que pode utilizar para medir a humidade do solo:

* Resistivo - um sensor resistivo tem 2 sondas que são introduzidas no solo. É enviada uma corrente elétrica para uma sonda e recebida pela outra. Em seguida, o sensor mede a resistência do solo, medindo quanto a corrente diminui na segunda sonda. A água é um bom condutor de eletricidade, pelo que, quanto maior for o teor de água do solo, menor será a resistência.

    ![Um sensor resistivo de humidade do solo](../../../../../translated_images/pt-PT/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Pode construir um sensor resistivo de humidade do solo utilizando duas peças de metal, como pregos, separadas por alguns centímetros, e medindo a resistência entre elas com um multímetro.

* Capacitivo - um sensor capacitivo de humidade mede a quantidade de carga elétrica que pode ser armazenada entre uma placa elétrica positiva e uma negativa, ou [capacitância](https://wikipedia.org/wiki/Capacitance). A capacitância do solo varia à medida que o nível de humidade muda, e essa variação pode ser convertida numa tensão que pode ser medida por um dispositivo IoT. Quanto mais húmido estiver o solo, menor será a tensão produzida.

    ![Um sensor capacitivo de humidade do solo](../../../../../translated_images/pt-PT/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Ambos são sensores analógicos, que devolvem uma tensão para indicar a humidade do solo. Como chega esta tensão ao seu código? Antes de prosseguir com estes sensores, vamos ver como os sensores e os atuadores comunicam com os dispositivos IoT.

## Como os sensores comunicam com os dispositivos IoT

Até agora, nestas aulas, aprendeu sobre vários sensores e atuadores, que têm comunicado com o seu kit de desenvolvimento IoT, caso tenha realizado os laboratórios de hardware físico. Mas como funciona esta comunicação? Como é que uma medição da resistência de um sensor de humidade do solo se transforma num número que pode utilizar no código?

Para comunicar com a maioria dos sensores e atuadores, precisa de algum hardware e de um protocolo de comunicação — ou seja, uma forma bem definida de enviar e receber dados. Considere, por exemplo, um sensor capacitivo de humidade do solo:

* Como se liga este sensor ao dispositivo IoT?
* Se medir uma tensão, que é um sinal analógico, será necessário um ADC para criar uma representação digital do valor, e esse valor é enviado como uma tensão alternada para transmitir 0s e 1s — mas durante quanto tempo é enviado cada bit?
* Se o sensor devolver um valor digital, será uma sequência de 0s e 1s; mais uma vez, durante quanto tempo é enviado cada bit?
* Se a tensão for alta durante 0.1s, isso corresponde a um único bit 1, ou a 2 bits 1 consecutivos, ou a 10?
* Em que momento começa o número? `00001101` é 25 ou os primeiros 5 bits são o fim do valor anterior?

O hardware fornece a conectividade física através da qual os dados são enviados; os diferentes protocolos de comunicação garantem que os dados são enviados ou recebidos corretamente, para que possam ser interpretados.

### Pinos de entrada/saída de uso geral (GPIO)

GPIO é um conjunto de pinos que pode utilizar para ligar hardware ao seu dispositivo IoT, estando muitas vezes disponíveis em kits de desenvolvimento IoT, como o Raspberry Pi ou o Wio Terminal. Pode utilizar os vários protocolos de comunicação abordados nesta secção através dos pinos GPIO. Alguns pinos GPIO fornecem uma tensão, geralmente 3.3V ou 5V, alguns pinos são de terra e outros podem ser definidos programaticamente para enviar uma tensão (saída) ou receber uma tensão (entrada).

> 💁 Um circuito elétrico precisa de ligar uma tensão à terra através do circuito que estiver a utilizar. Pode pensar na tensão como o terminal positivo (+ve) de uma pilha e na terra como o terminal negativo (-ve).

Pode utilizar os pinos GPIO diretamente com alguns sensores e atuadores digitais quando só lhe interessam os valores ligado ou desligado — ligado é denominado alto e desligado, baixo. Alguns exemplos:

* Botão. Pode ligar um botão entre um pino de 5V e um pino configurado como entrada. Quando prime o botão, este fecha um circuito entre o pino de 5V e o pino de entrada, passando pelo botão. No código, pode ler a tensão no pino de entrada; se for alta (5V), o botão está premido; se for baixa (0v), o botão não está premido. Tenha em atenção que a própria tensão não é lida; em vez disso, obtém um sinal digital de 1 ou 0, consoante a tensão esteja ou não acima de um limiar.

    ![É aplicada uma tensão de 5 volts a um botão. Quando não está premido, devolve 0 volts, ou 0; quando está premido, devolve 5 volts, ou 1](../../../../../translated_images/pt-PT/button-with-digital.3749edea8eb885af.webp)

* LED. Pode ligar um LED entre um pino de saída e um pino de terra (utilizando uma resistência, caso contrário, o LED queimará). No código, pode definir o pino de saída como alto e este enviará 3.3V, criando um circuito desde o pino de 3.3V, passando pelo LED e chegando ao pino de terra. Isto acenderá o LED.

    ![É enviado um sinal de 0 (3.3V) a um LED, que o acende. Se lhe for enviado 0 (0v), o LED não se acende.](../../../../../translated_images/pt-PT/led-digital-control.13b9be14077ea49f.webp)

Para sensores mais avançados, pode utilizar pinos GPIO para enviar e receber dados digitais diretamente com sensores e atuadores digitais, ou através de placas controladoras com ADCs e DACs para comunicar com sensores e atuadores analógicos.

> 💁 Se estiver a utilizar um Raspberry Pi nestes laboratórios, o Grove Base Hat inclui hardware para converter sinais de sensores analógicos em sinais digitais, de modo a enviá-los através de GPIO.

✅ Se tiver um dispositivo IoT com pinos GPIO, localize-os e procure um diagrama que indique quais são os pinos de tensão, de terra ou programáveis.

### Pinos analógicos

Alguns dispositivos, como os dispositivos Arduino, fornecem pinos analógicos. Estes são iguais aos pinos GPIO, mas, em vez de suportarem apenas um sinal digital, têm um ADC para converter intervalos de tensão em valores numéricos. Normalmente, o ADC tem uma resolução de 10 bits, o que significa que converte as tensões em valores de 0-1,023.

Por exemplo, numa placa de 3.3V, se o sensor devolver 3.3V, o valor devolvido será 1,023. Se a tensão devolvida for 1.65v, o valor devolvido será 511.

![Um sensor de humidade do solo recebe 3.3V e devolve 1.65v, ou uma leitura de 511](../../../../../translated_images/pt-PT/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Na aula sobre luz noturna — aula 3 —, o sensor de luz devolvia um valor entre 0 e 1,023. Se estiver a utilizar um Wio Terminal, o sensor foi ligado a um pino analógico. Se estiver a utilizar um Raspberry Pi, o sensor foi ligado a um pino analógico do base hat, que tem um ADC integrado para comunicar através dos pinos GPIO. O dispositivo virtual foi configurado para enviar um valor entre 0 e 1,023 para simular um pino analógico.

Os sensores de humidade do solo baseiam-se em tensões, pelo que utilizam pinos analógicos e fornecem valores entre 0 e 1,023.

### Circuito Interintegrado (I<sup>2</sup>C)

I<sup>2</sup>C, pronunciado *I ao quadrado C*, é um protocolo com vários controladores e vários periféricos, em que qualquer dispositivo ligado pode funcionar como controlador ou periférico e comunicar através do barramento I<sup>2</sup>C (o nome dado a um sistema de comunicação que transfere dados). Os dados são enviados em pacotes endereçados, e cada pacote contém o endereço do dispositivo ligado a que se destina.

> 💁 Este modelo era anteriormente designado por mestre/escravo, mas esta terminologia está a ser abandonada devido à sua associação à escravatura. A [Open Source Hardware Association adotou a designação controlador/periférico](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), embora ainda possa encontrar referências à terminologia antiga.

Os dispositivos têm um endereço que é utilizado quando se ligam ao barramento I<sup>2</sup>C, e este é geralmente codificado no dispositivo. Por exemplo, cada tipo de sensor Grove da Seeed tem o mesmo endereço, pelo que todos os sensores de luz têm o mesmo endereço e todos os botões têm um endereço igual entre si, mas diferente do endereço dos sensores de luz. Alguns dispositivos permitem alterar o endereço, alterando as configurações dos jumpers ou soldando pinos uns aos outros.

O I<sup>2</sup>C tem um barramento composto por 2 fios principais, além de 2 fios de alimentação:

| Fio | Nome | Descrição |
| ---- | --------- | ----------- |
| SDA | Dados em série | Este fio serve para enviar dados entre dispositivos. |
| SCL | Relógio em série | Este fio envia um sinal de relógio a uma frequência definida pelo controlador. |
| VCC | Coletor comum de tensão | A alimentação elétrica dos dispositivos. Este fio está ligado aos fios SDA e SCL para lhes fornecer alimentação através de uma resistência de pull-up que desliga o sinal quando nenhum dispositivo está a funcionar como controlador. |
| GND | Terra | Fornece uma ligação comum à terra para o circuito elétrico. |

![Barramento I2C com 3 dispositivos ligados aos fios SDA e SCL, partilhando um fio de terra comum](../../../../../translated_images/pt-PT/i2c.83da845dde02256b.webp)

Para enviar dados, um dispositivo emite uma condição de início para indicar que está pronto para os enviar. Passa então a funcionar como controlador. Em seguida, o controlador envia o endereço do dispositivo com o qual pretende comunicar, indicando também se pretende ler ou escrever dados. Depois de os dados terem sido transmitidos, o controlador emite uma condição de paragem para indicar que terminou. Depois disso, outro dispositivo pode passar a funcionar como controlador e enviar ou receber dados.

O I<sup>2</sup>C tem limites de velocidade e dispõe de 3 modos diferentes, que funcionam a velocidades fixas. O mais rápido é o modo de alta velocidade, com uma velocidade máxima de 3.4Mbps (megabits por segundo), embora muito poucos dispositivos suportem essa velocidade. Por exemplo, o Raspberry Pi está limitado ao modo rápido, a 400Kbps (quilobits por segundo). O modo padrão funciona a 100Kbps.

> 💁 Se estiver a utilizar um Raspberry Pi com uma placa Grove Base como hardware IoT, poderá ver na placa várias tomadas I<sup>2</sup>C que pode utilizar para comunicar com sensores I<sup>2</sup>C. Os sensores Grove analógicos também utilizam I<sup>2</sup>C com um ADC para enviar valores analógicos como dados digitais, pelo que o sensor de luz que utilizou simulou um pino analógico, com o valor enviado através de I<sup>2</sup>C, uma vez que o Raspberry Pi só suporta pinos digitais.

### Recetor-transmissor assíncrono universal (UART)

O UART envolve circuitos físicos que permitem a comunicação entre dois dispositivos. Cada dispositivo tem 2 pinos de comunicação: transmissão (Tx) e receção (Rx), com o pino Tx do primeiro dispositivo ligado ao pino Rx do segundo e o pino Tx do segundo dispositivo ligado ao pino Rx do primeiro. Isto permite enviar dados em ambas as direções.

* O dispositivo 1 transmite dados através do seu pino Tx, que são recebidos pelo dispositivo 2 no seu pino Rx
* O dispositivo 1 recebe dados no seu pino Rx, transmitidos pelo dispositivo 2 através do seu pino Tx

![UART com o pino Tx de um chip ligado ao pino Rx de outro, e vice-versa](../../../../../translated_images/pt-PT/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Os dados são enviados um bit de cada vez, o que se designa por comunicação *série*. A maioria dos sistemas operativos e microcontroladores tem *portas série*, ou seja, ligações que podem enviar e receber dados em série e que estão disponíveis para o seu código.

Os dispositivos UART têm uma [taxa de transmissão](https://wikipedia.org/wiki/Symbol_rate) (também conhecida como taxa de símbolos), que corresponde à velocidade a que os dados são enviados e recebidos, em bits por segundo. Uma taxa de transmissão comum é 9 600, o que significa que são enviados 9 600 bits (0s e 1s) de dados por segundo.

O UART utiliza bits de início e de paragem: envia um bit de início para indicar que está prestes a enviar um byte (8 bits) de dados e, em seguida, um bit de paragem depois de enviar os 8 bits.

A velocidade do UART depende do hardware, mas mesmo as implementações mais rápidas não ultrapassam 6,5 Mbps (megabits por segundo, ou milhões de bits, 0 ou 1, enviados por segundo).

Pode utilizar UART através de pinos GPIO: pode definir um pino como Tx e outro como Rx e, em seguida, ligá-los a outro dispositivo.

> 💁 Se estiver a utilizar um Raspberry Pi com uma placa Grove Base como hardware IoT, poderá ver na placa uma tomada UART que pode utilizar para comunicar com sensores que utilizam o protocolo UART.

### Interface periférica série (SPI)

O SPI foi concebido para a comunicação a curtas distâncias, por exemplo, para um microcontrolador comunicar com um dispositivo de armazenamento, como uma memória flash. Baseia-se num modelo de controlador/periférico, com um único controlador (normalmente o processador do dispositivo IoT) a interagir com vários periféricos. O controlador controla tudo ao selecionar um periférico e enviar ou solicitar dados.

> 💁 À semelhança do I<sup>2</sup>C, os termos controlador e periférico são alterações recentes, pelo que poderá ainda encontrar os termos antigos em utilização.

Os controladores SPI utilizam 3 fios, além de 1 fio adicional por periférico. Os periféricos utilizam 4 fios. Estes fios são:

| Fio | Nome | Descrição |
| ---- | --------- | ----------- |
| COPI | Saída do controlador, entrada do periférico | Este fio serve para enviar dados do controlador para o periférico. |
| CIPO | Entrada do controlador, saída do periférico | Este fio serve para enviar dados do periférico para o controlador. |
| SCLK | Relógio série | Este fio envia um sinal de relógio a uma velocidade definida pelo controlador. |
| CS   | Seleção do chip | O controlador tem vários fios, um por periférico, e cada fio liga-se ao fio CS do periférico correspondente. |

![SPI com um controlador e dois periféricos](../../../../../translated_images/pt-PT/spi.297431d6f98b386b.webp)

O fio CS é utilizado para ativar um periférico de cada vez, comunicando através dos fios COPI e CIPO. Quando o controlador precisa de mudar de periférico, desativa o fio CS ligado ao periférico atualmente ativo e, em seguida, ativa o fio ligado ao periférico com o qual pretende comunicar a seguir.

O SPI é *full-duplex*, o que significa que o controlador pode enviar e receber dados ao mesmo tempo do mesmo periférico, utilizando os fios COPI e CIPO. O SPI utiliza um sinal de relógio no fio SCLK para manter os dispositivos sincronizados, pelo que, ao contrário do envio direto através de UART, não precisa de bits de início e de paragem.

Não existem limites de velocidade definidos para o SPI; as implementações conseguem muitas vezes transmitir vários megabytes de dados por segundo.

Os kits de desenvolvimento IoT suportam frequentemente SPI através de alguns dos pinos GPIO. Por exemplo, num Raspberry Pi pode utilizar os pinos GPIO 19, 21, 23, 24 e 26 para SPI.

### Sem fios

Alguns sensores podem comunicar através de protocolos sem fios padrão, como Bluetooth (principalmente Bluetooth de baixa energia, ou BLE), LoRaWAN (um protocolo de rede de baixo consumo de **Lo**ngo **Ra**nge) ou Wi-Fi. Estes protocolos permitem a utilização de sensores remotos que não estão fisicamente ligados a um dispositivo IoT.

Um exemplo disso são os sensores comerciais de humidade do solo. Estes medem a humidade do solo num campo e enviam os dados através de LoRaWAN para um dispositivo concentrador, que os processa ou envia através da Internet. Isto permite que o sensor esteja afastado do dispositivo IoT que gere os dados, reduzindo o consumo de energia e a necessidade de grandes redes Wi-Fi ou cabos compridos.

O BLE é popular em sensores avançados, como os monitores de atividade física usados no pulso. Estes combinam vários sensores e enviam os dados dos sensores para um dispositivo IoT, como o seu telemóvel, através de BLE.

✅ Tem sensores Bluetooth consigo, em casa ou na escola? Estes podem incluir sensores de temperatura, sensores de presença, localizadores de dispositivos e dispositivos de atividade física.

Uma forma popular de os dispositivos comerciais se ligarem é através do Zigbee. O Zigbee utiliza Wi-Fi para formar redes em malha entre dispositivos, em que cada dispositivo se liga ao maior número possível de dispositivos próximos, formando um grande número de ligações, como uma teia de aranha. Quando um dispositivo pretende enviar uma mensagem para a Internet, pode enviá-la para os dispositivos mais próximos, que a reencaminham para outros dispositivos próximos, e assim sucessivamente, até chegar a um coordenador, que a pode enviar para a Internet.

> 🐝 O nome Zigbee refere-se à dança do «oito» das abelhas quando regressam à colmeia.

## Medir os níveis de humidade no solo

Pode medir o nível de humidade no solo utilizando um sensor de humidade do solo, um dispositivo IoT e uma planta de interior ou uma parcela de solo próxima.

### Tarefa - medir a humidade do solo

Siga o guia adequado para medir a humidade do solo utilizando o seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computador de placa única - Raspberry Pi](pi-soil-moisture.md)
* [Computador de placa única - dispositivo virtual](virtual-device-soil-moisture.md)

## Calibração de sensores

Os sensores baseiam-se na medição de propriedades elétricas, como a resistência ou a capacitância.

> 🎓 A resistência, medida em ohms (Ω), indica a oposição à passagem de corrente elétrica através de algo. Quando é aplicada uma tensão a um material, a quantidade de corrente que o atravessa depende da resistência do material. Pode ler mais sobre este tema na [página da Wikipédia sobre resistência elétrica](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 A capacitância, medida em farads (F), é a capacidade de um componente ou circuito para recolher e armazenar energia elétrica. Pode ler mais sobre capacitância na [página da Wikipédia sobre capacitância](https://wikipedia.org/wiki/Capacitance).

Estas medições nem sempre são úteis: imagine um sensor de temperatura que lhe desse uma medição de 22,5 KΩ! Em vez disso, o valor medido tem de ser convertido numa unidade útil através da calibração, ou seja, relacionando os valores medidos com a grandeza medida, para permitir converter novas medições para a unidade correta.

Alguns sensores vêm pré-calibrados. Por exemplo, o sensor de temperatura que utilizou na aula anterior já estava calibrado para poder fornecer uma medição de temperatura em °C. Na fábrica, o primeiro sensor produzido seria exposto a várias temperaturas conhecidas e a resistência seria medida. Em seguida, esses dados seriam utilizados para criar um cálculo capaz de converter o valor medido em Ω (a unidade de resistência) em °C.

> 💁 A fórmula para calcular a resistência a partir da temperatura chama-se [equação de Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Calibração do sensor de humidade do solo

A humidade do solo é medida através do teor de água gravimétrico ou volumétrico.

* O teor gravimétrico corresponde à massa de água numa unidade de massa de solo, medida como o número de quilogramas de água por quilograma de solo seco
* O teor volumétrico corresponde ao volume de água numa unidade de volume de solo, medido como o número de metros cúbicos de água por metro cúbico de solo seco

> 🇺🇸 Para os americanos, devido à consistência das unidades, estas medições podem ser expressas em libras em vez de quilogramas ou em pés cúbicos em vez de metros cúbicos.

Os sensores de humidade do solo medem a resistência ou a capacitância elétrica; estas não variam apenas com a humidade do solo, mas também com o tipo de solo, uma vez que os seus componentes podem alterar as características elétricas. Idealmente, os sensores devem ser calibrados, ou seja, devem ser feitas leituras do sensor e comparadas com medições obtidas através de uma abordagem mais científica. Por exemplo, um laboratório pode calcular a humidade gravimétrica do solo utilizando amostras de um campo específico, recolhidas algumas vezes por ano. Estes valores podem depois ser utilizados para calibrar o sensor, relacionando a leitura do sensor com a humidade gravimétrica do solo.

![Um gráfico da tensão em função do teor de humidade do solo](../../../../../translated_images/pt-PT/soil-moisture-to-voltage.df86d80cda158700.webp)

O gráfico acima mostra como calibrar um sensor. A tensão é registada para uma amostra de solo, que é depois analisada num laboratório, comparando o peso húmido com o peso seco (medindo o peso em húmido, secando depois a amostra num forno e medindo-a em seco). Depois de obter algumas leituras, estas podem ser representadas num gráfico e pode ajustar-se uma reta aos pontos. Esta reta pode então ser utilizada para converter as leituras do sensor de humidade do solo obtidas por um dispositivo IoT em medições reais da humidade do solo.

💁 Nos sensores resistivos de humidade do solo, a tensão aumenta à medida que a humidade do solo aumenta. Nos sensores capacitivos de humidade do solo, a tensão diminui à medida que a humidade do solo aumenta, pelo que os gráficos destes sensores teriam uma inclinação descendente, e não ascendente.

![Um valor de humidade do solo interpolado a partir do gráfico](../../../../../translated_images/pt-PT/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

O gráfico acima mostra uma leitura de tensão de um sensor de humidade do solo. Seguindo-a até à reta do gráfico, é possível calcular a humidade real do solo.

Esta abordagem significa que o agricultor só precisa de obter algumas medições laboratoriais para um campo; depois, pode utilizar dispositivos IoT para medir a humidade do solo, reduzindo drasticamente o tempo necessário para efetuar as medições.

---

## 🚀 Desafio

Os sensores resistivos e capacitivos de humidade do solo apresentam várias diferenças. Quais são essas diferenças e qual dos tipos (se algum) é o mais indicado para um agricultor? A resposta muda entre países em desenvolvimento e países desenvolvidos?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Revisão e estudo autónomo

Leia sobre o hardware e os protocolos utilizados pelos sensores e atuadores:

* [Página da Wikipédia sobre GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Página da Wikipédia sobre UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Página da Wikipédia sobre SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Página da Wikipédia sobre I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Página da Wikipédia sobre Zigbee](https://wikipedia.org/wiki/Zigbee)

## Trabalho

[Calibre o seu sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->