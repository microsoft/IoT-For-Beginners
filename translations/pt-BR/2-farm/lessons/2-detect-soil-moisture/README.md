# Detectar a umidade do solo

![Uma visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-6.3e493b60eee85adc.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi apresentada como parte da [série Projeto 2 do IoT para Iniciantes - Agricultura Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sensores de umidade do solo e agricultura digital](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introdução

Na última lição, analisamos a medição de uma propriedade ambiental e o uso dela para prever o crescimento das plantas. A temperatura pode ser controlada, mas isso é caro, pois exige ambientes controlados. A propriedade ambiental mais fácil de controlar para as plantas é a água - algo controlado diariamente, desde sistemas de irrigação de grande escala até crianças pequenas regando seus jardins com regadores.

![Uma criança regando um jardim](../../../../../translated_images/pt-BR/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Nesta lição, você aprenderá a medir a umidade do solo e, na próxima lição, aprenderá a controlar um sistema de irrigação automatizado. Esta lição apresenta um terceiro sensor. Você já usou um sensor de luz e um sensor de temperatura; nesta lição, também aprenderá mais sobre como sensores e atuadores se comunicam com dispositivos IoT para entender melhor como um sensor de umidade do solo pode enviar dados a um dispositivo IoT.

Nesta lição, abordaremos:

* [Umidade do solo](#soil-moisture)
* [Como os sensores se comunicam com dispositivos IoT](#how-sensors-communicate-with-iot-devices)
* [Medir os níveis de umidade do solo](#measure-the-moisture-levels-in-soil)
* [Calibração do sensor](#sensor-calibration)

## Umidade do solo

As plantas precisam de água para crescer. Elas absorvem água por toda a planta, sendo que a maior parte é absorvida pelo sistema radicular. A água é usada pela planta para três finalidades:

* [Fotossíntese](https://wikipedia.org/wiki/Photosynthesis) - as plantas criam uma reação química com água, dióxido de carbono e luz para produzir carboidratos e oxigênio.
* [Transpiração](https://wikipedia.org/wiki/Transpiration) - as plantas usam água para a difusão do dióxido de carbono do ar para o interior da planta através dos poros nas folhas. Esse processo também transporta nutrientes pela planta e a resfria, de forma semelhante a como os seres humanos suam.
* Estrutura - as plantas também precisam de água para manter sua estrutura - elas são 90% água (em comparação com os seres humanos, que são apenas 60%), e essa água mantém as células rígidas. Se uma planta não tiver água suficiente, ela murchará e acabará morrendo.

![A água é absorvida pelas raízes das plantas e depois transportada pela planta, sendo usada na fotossíntese e na estrutura da planta](../../../../../translated_images/pt-BR/transpiration.b735aa34e4372e65.webp)

✅ Pesquise: quanta água é perdida pela transpiração?

O sistema radicular fornece água a partir da umidade do solo onde a planta cresce. Se houver pouca água no solo, a planta não conseguirá absorver o suficiente para crescer; se houver água demais, as raízes não conseguirão absorver oxigênio suficiente para funcionar. Isso leva à morte das raízes e impede que a planta obtenha nutrientes suficientes para sobreviver.

Para que um agricultor obtenha o melhor crescimento das plantas, o solo não pode estar nem muito úmido nem muito seco. Dispositivos IoT podem ajudar medindo a umidade do solo, permitindo que o agricultor regue somente quando necessário.

### Maneiras de medir a umidade do solo

Há diversos tipos de sensores que você pode usar para medir a umidade do solo:

* Resistivo - um sensor resistivo tem 2 sondas que são inseridas no solo. Uma corrente elétrica é enviada para uma sonda e recebida pela outra. O sensor então mede a resistência do solo - medindo o quanto a corrente diminui na segunda sonda. A água é um bom condutor de eletricidade, então, quanto maior o teor de água do solo, menor será a resistência.

    ![Um sensor resistivo de umidade do solo](../../../../../translated_images/pt-BR/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Você pode construir um sensor resistivo de umidade do solo usando dois pedaços de metal, como pregos, separados por alguns centímetros, e medindo a resistência entre eles com um multímetro.

* Capacitivo - um sensor capacitivo de umidade mede a quantidade de carga elétrica que pode ser armazenada entre uma placa elétrica positiva e uma negativa, ou [capacitância](https://wikipedia.org/wiki/Capacitance). A capacitância do solo muda conforme o nível de umidade muda, e isso pode ser convertido em uma tensão que pode ser medida por um dispositivo IoT. Quanto mais úmido o solo, menor será a tensão de saída.

    ![Um sensor capacitivo de umidade do solo](../../../../../translated_images/pt-BR/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Ambos são sensores analógicos, que retornam uma tensão para indicar a umidade do solo. Então, como essa tensão chega ao seu código? Antes de continuar com esses sensores, vamos analisar como sensores e atuadores se comunicam com dispositivos IoT.

## Como os sensores se comunicam com dispositivos IoT

Até agora, nestas lições, você aprendeu sobre vários sensores e atuadores, e eles têm se comunicado com seu kit de desenvolvimento IoT caso você esteja fazendo os laboratórios de hardware físico. Mas como essa comunicação funciona? Como uma medição de resistência de um sensor de umidade do solo se transforma em um número que você pode usar no código?

Para se comunicar com a maioria dos sensores e atuadores, você precisa de algum hardware e de um protocolo de comunicação - ou seja, uma maneira bem definida de enviar e receber dados. Considere, por exemplo, um sensor capacitivo de umidade do solo:

* Como esse sensor é conectado ao dispositivo IoT?
* Se ele mede uma tensão, que é um sinal analógico, precisará de um ADC para criar uma representação digital do valor, e esse valor será enviado como uma tensão alternada para transmitir 0s e 1s - mas por quanto tempo cada bit é enviado?
* Se o sensor retornar um valor digital, será um fluxo de 0s e 1s; novamente, por quanto tempo cada bit é enviado?
* Se a tensão ficar alta por 0.1s, isso é um único bit 1, 2 bits 1 consecutivos ou 10?
* Em que ponto o número começa? `00001101` é 25 ou os primeiros 5 bits são o final do valor anterior?

O hardware fornece a conectividade física por onde os dados são enviados, e os diferentes protocolos de comunicação garantem que os dados sejam enviados ou recebidos corretamente, para que possam ser interpretados.

### Pinos de entrada/saída de uso geral (GPIO)

GPIO é um conjunto de pinos que você pode usar para conectar hardware ao seu dispositivo IoT e que costuma estar disponível em kits de desenvolvimento IoT, como o Raspberry Pi ou o Wio Terminal. Você pode usar os vários protocolos de comunicação abordados nesta seção pelos pinos GPIO. Alguns pinos GPIO fornecem uma tensão, geralmente 3.3V ou 5V; alguns pinos são terra; e outros podem ser configurados por programação para enviar uma tensão (saída) ou receber uma tensão (entrada).

> 💁 Um circuito elétrico precisa conectar uma tensão ao terra por meio do circuito que você estiver usando. Você pode pensar na tensão como o terminal positivo (+ve) de uma bateria e no terra como o terminal negativo (-ve).

Você pode usar pinos GPIO diretamente com alguns sensores e atuadores digitais quando só se importa com valores ligado ou desligado - ligado é chamado de alto, e desligado de baixo. Alguns exemplos:

* Botão. Você pode conectar um botão entre um pino de 5V e um pino configurado como entrada. Quando você pressiona o botão, ele fecha um circuito entre o pino de 5V, passando pelo botão, até o pino de entrada. No código, você pode ler a tensão no pino de entrada; se ela estiver alta (5V), o botão está pressionado; se estiver baixa (0v), o botão não está pressionado. Lembre-se de que a tensão em si não é lida; em vez disso, você obtém um sinal digital de 1 ou 0, dependendo de a tensão estar acima de um limite ou não.

    ![Um botão recebe 5 volts. Quando não está pressionado, retorna 0 volts, ou 0; quando pressionado, retorna 5 volts, ou 1](../../../../../translated_images/pt-BR/button-with-digital.3749edea8eb885af.webp)

* LED. Você pode conectar um LED entre um pino de saída e um pino de terra (usando um resistor, caso contrário, o LED queimará). No código, você pode definir o pino de saída como alto, e ele enviará 3.3V, formando um circuito do pino de 3.3V, passando pelo LED, até o pino de terra. Isso acenderá o LED.

    ![Um LED recebe um sinal de 0 (3.3V), que acende o LED. Se receber 0 (0v), o LED não acende.](../../../../../translated_images/pt-BR/led-digital-control.13b9be14077ea49f.webp)

Para sensores mais avançados, você pode usar pinos GPIO para enviar e receber dados digitais diretamente de sensores e atuadores digitais, ou por meio de placas controladoras com ADCs e DACs para se comunicar com sensores e atuadores analógicos.

> 💁 Se você estiver usando um Raspberry Pi nestes laboratórios, o Grove Base Hat tem hardware para converter sinais analógicos de sensores em sinais digitais a serem enviados por GPIO.

✅ Se você tiver um dispositivo IoT com pinos GPIO, localize esses pinos e encontre um diagrama que indique quais pinos são de tensão, terra ou programáveis.

### Pinos analógicos

Alguns dispositivos, como os dispositivos Arduino, fornecem pinos analógicos. Eles são iguais aos pinos GPIO, mas, em vez de oferecer suporte apenas a um sinal digital, têm um ADC para converter faixas de tensão em valores numéricos. Normalmente, o ADC tem uma resolução de 10 bits, o que significa que converte tensões em um valor de 0 a 1,023.

Por exemplo, em uma placa de 3.3V, se o sensor retornar 3.3V, o valor retornado será 1,023. Se a tensão retornada for 1.65v, o valor retornado será 511.

![Um sensor de umidade do solo recebe 3.3V e retorna 1.65v, ou uma leitura de 511](../../../../../translated_images/pt-BR/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Lembra da luz noturna - lição 3? O sensor de luz retornou um valor de 0 a 1,023. Se você estiver usando um Wio Terminal, o sensor foi conectado a um pino analógico. Se estiver usando um Raspberry Pi, o sensor foi conectado a um pino analógico no base hat, que tem um ADC integrado para se comunicar pelos pinos GPIO. O dispositivo virtual foi configurado para enviar um valor de 0 a 1,023 para simular um pino analógico.

Os sensores de umidade do solo dependem de tensões, então usarão pinos analógicos e fornecerão valores de 0 a 1,023.

### Circuito Interintegrado  (I<sup>2</sup>C)

I<sup>2</sup>C, pronunciado *I ao quadrado C*, é um protocolo com vários controladores e vários periféricos, no qual qualquer dispositivo conectado pode atuar como controlador ou periférico, comunicando-se pelo barramento I<sup>2</sup>C (nome de um sistema de comunicação que transfere dados). Os dados são enviados como pacotes endereçados, e cada pacote contém o endereço do dispositivo conectado ao qual se destina.

> 💁 Esse modelo costumava ser chamado de mestre/escravo, mas essa terminologia está sendo abandonada devido à sua associação com a escravidão. A [Open Source Hardware Association adotou controlador/periférico](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), mas talvez você ainda encontre referências à terminologia antiga.

Os dispositivos têm um endereço usado ao se conectarem ao barramento I<sup>2</sup>C, que geralmente é definido permanentemente no dispositivo. Por exemplo, cada tipo de sensor Grove da Seeed tem o mesmo endereço; assim, todos os sensores de luz têm o mesmo endereço, e todos os botões têm o mesmo endereço, que é diferente do endereço dos sensores de luz. Alguns dispositivos têm maneiras de alterar o endereço, mudando as configurações dos jumpers ou soldando pinos juntos.

O barramento I<sup>2</sup>C é composto por 2 fios principais, além de 2 fios de alimentação:

| Fio | Nome | Descrição |
| ---- | --------- | ----------- |
| SDA | Dados seriais | Este fio serve para enviar dados entre dispositivos. |
| SCL | Relógio serial | Este fio envia um sinal de relógio a uma frequência definida pelo controlador. |
| VCC | Coletor comum de tensão | A fonte de alimentação dos dispositivos. Ela é conectada aos fios SDA e SCL para fornecer energia por meio de um resistor pull-up que desliga o sinal quando nenhum dispositivo está atuando como controlador. |
| GND | Terra | Fornece um terra comum para o circuito elétrico. |

![Barramento I2C com 3 dispositivos conectados aos fios SDA e SCL, compartilhando um fio de terra comum](../../../../../translated_images/pt-BR/i2c.83da845dde02256b.webp)

Para enviar dados, um dispositivo emite uma condição de início para indicar que está pronto para enviar dados. Ele então se torna o controlador. O controlador envia o endereço do dispositivo com o qual deseja se comunicar, indicando também se quer ler ou gravar dados. Depois que os dados são transmitidos, o controlador envia uma condição de parada para indicar que terminou. Depois disso, outro dispositivo pode se tornar o controlador e enviar ou receber dados.

O I<sup>2</sup>C tem limites de velocidade, com 3 modos diferentes que operam em velocidades fixas. O mais rápido é o modo de alta velocidade, com uma velocidade máxima de 3.4Mbps (megabits por segundo), embora pouquíssimos dispositivos ofereçam suporte a essa velocidade. O Raspberry Pi, por exemplo, está limitado ao modo rápido, a 400Kbps (quilobits por segundo). O modo padrão opera a 100Kbps.

> 💁 Se você estiver usando um Raspberry Pi com um Grove Base hat como hardware de IoT, poderá ver várias entradas I<sup>2</sup>C na placa que pode usar para se comunicar com sensores I<sup>2</sup>C. Os sensores Grove analógicos também usam I<sup>2</sup>C com um ADC para enviar valores analógicos como dados digitais. Assim, o sensor de luz que você usou simulou um pino analógico, com o valor enviado por I<sup>2</sup>C, já que o Raspberry Pi só é compatível com pinos digitais.

### Transmissor-receptor assíncrono universal (UART)

UART envolve circuitos físicos que permitem que dois dispositivos se comuniquem. Cada dispositivo tem 2 pinos de comunicação: transmissão (Tx) e recepção (Rx), com o pino Tx do primeiro dispositivo conectado ao pino Rx do segundo e o pino Tx do segundo dispositivo conectado ao pino Rx do primeiro. Isso permite que os dados sejam enviados nas duas direções.

* O dispositivo 1 transmite dados pelo pino Tx, que são recebidos pelo dispositivo 2 no pino Rx
* O dispositivo 1 recebe dados no pino Rx, transmitidos pelo dispositivo 2 por meio do pino Tx

![UART com o pino Tx de um chip conectado ao pino Rx de outro, e vice-versa](../../../../../translated_images/pt-BR/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Os dados são enviados um bit por vez, e isso é conhecido como comunicação *serial*. A maioria dos sistemas operacionais e microcontroladores têm *portas seriais*, ou seja, conexões que podem enviar e receber dados seriais e que estão disponíveis para o seu código.

Dispositivos UART têm uma [taxa de baud](https://wikipedia.org/wiki/Symbol_rate) (também conhecida como taxa de símbolos), que é a velocidade com que os dados serão enviados e recebidos em bits por segundo. Uma taxa de baud comum é 9.600, o que significa que 9.600 bits (0s e 1s) de dados são enviados a cada segundo.

UART usa bits de início e de parada: envia um bit de início para indicar que está prestes a enviar um byte (8 bits) de dados e, em seguida, um bit de parada após enviar os 8 bits.

A velocidade do UART depende do hardware, mas mesmo as implementações mais rápidas não ultrapassam 6,5 Mbps (megabits por segundo, ou milhões de bits, 0 ou 1, enviados por segundo).

Você pode usar UART por meio dos pinos GPIO: pode definir um pino como Tx e outro como Rx e, em seguida, conectá-los a outro dispositivo.

> 💁 Se você estiver usando um Raspberry Pi com um Grove Base hat como hardware de IoT, poderá ver uma entrada UART na placa que pode usar para se comunicar com sensores que usam o protocolo UART.

### Interface Periférica Serial (SPI)

SPI foi projetada para comunicação a curtas distâncias, como quando um microcontrolador se comunica com um dispositivo de armazenamento, como uma memória flash. Ela se baseia em um modelo controlador/periférico, com um único controlador (geralmente o processador do dispositivo IoT) interagindo com vários periféricos. O controlador controla tudo selecionando um periférico e enviando ou solicitando dados.

> 💁 Assim como I<sup>2</sup>C, os termos controlador e periférico são mudanças recentes, então você ainda pode encontrar os termos antigos em uso.

Controladores SPI usam 3 fios, além de 1 fio extra por periférico. Os periféricos usam 4 fios. Esses fios são:

| Fio | Nome | Descrição |
| ---- | --------- | ----------- |
| COPI | Saída do controlador, entrada do periférico | Este fio é usado para enviar dados do controlador para o periférico. |
| CIPO | Entrada do controlador, saída do periférico | Este fio é usado para enviar dados do periférico para o controlador. |
| SCLK | Relógio serial | Este fio envia um sinal de relógio em uma taxa definida pelo controlador. |
| CS   | Seleção de chip | O controlador tem vários fios, um por periférico, e cada fio se conecta ao fio CS do periférico correspondente. |

![SPI com um controlador e dois periféricos](../../../../../translated_images/pt-BR/spi.297431d6f98b386b.webp)

O fio CS é usado para ativar um periférico por vez, comunicando-se pelos fios COPI e CIPO. Quando o controlador precisa mudar de periférico, desativa o fio CS conectado ao periférico ativo no momento e, em seguida, ativa o fio conectado ao periférico com o qual deseja se comunicar em seguida.

SPI é *full-duplex*, o que significa que o controlador pode enviar e receber dados ao mesmo tempo do mesmo periférico usando os fios COPI e CIPO. SPI usa um sinal de relógio no fio SCLK para manter os dispositivos sincronizados. Portanto, ao contrário do envio direto por UART, não precisa de bits de início e de parada.

Não há limites de velocidade definidos para SPI, e as implementações geralmente conseguem transmitir vários megabytes de dados por segundo.

Kits de desenvolvimento de IoT geralmente são compatíveis com SPI por meio de alguns pinos GPIO. Por exemplo, em um Raspberry Pi você pode usar os pinos GPIO 19, 21, 23, 24 e 26 para SPI.

### Sem fio

Alguns sensores podem se comunicar por meio de protocolos sem fio padrão, como Bluetooth (principalmente Bluetooth Low Energy, ou BLE), LoRaWAN (um protocolo de rede de baixo consumo de energia e **lo**ngo **al**cance) ou Wi-Fi. Eles permitem o uso de sensores remotos que não estão fisicamente conectados a um dispositivo IoT.

Um exemplo são os sensores comerciais de umidade do solo. Eles medem a umidade do solo em um campo e, em seguida, enviam os dados por LoRaWan para um dispositivo hub, que processará os dados ou os enviará pela Internet. Isso permite que o sensor fique distante do dispositivo IoT que gerencia os dados, reduzindo o consumo de energia e a necessidade de grandes redes Wi-Fi ou cabos longos.

BLE é popular para sensores avançados, como rastreadores de atividades físicas usados no pulso. Eles combinam vários sensores e enviam os dados dos sensores para um dispositivo IoT, como o seu celular, via BLE.

✅ Você tem sensores Bluetooth com você, na sua casa ou na sua escola? Eles podem incluir sensores de temperatura, sensores de presença, rastreadores de dispositivos e dispositivos de monitoramento de atividades físicas.

Uma maneira popular de conectar dispositivos comerciais é o Zigbee. O Zigbee usa Wi-Fi para formar redes mesh entre dispositivos, em que cada dispositivo se conecta ao maior número possível de dispositivos próximos, formando um grande número de conexões, como uma teia de aranha. Quando um dispositivo quer enviar uma mensagem para a Internet, pode enviá-la aos dispositivos mais próximos, que então a encaminham para outros dispositivos próximos, e assim por diante, até que ela chegue a um coordenador e possa ser enviada para a Internet.

> 🐝 O nome Zigbee se refere à dança do requebrado das abelhas após retornarem à colmeia.

## Medir os níveis de umidade do solo

Você pode medir o nível de umidade do solo usando um sensor de umidade do solo, um dispositivo IoT e uma planta doméstica ou um pedaço de solo próximo.

### Tarefa - medir a umidade do solo

Siga o guia relevante para medir a umidade do solo usando seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computador de placa única - Raspberry Pi](pi-soil-moisture.md)
* [Computador de placa única - dispositivo virtual](virtual-device-soil-moisture.md)

## Calibração de sensores

Os sensores dependem da medição de propriedades elétricas, como resistência ou capacitância.

> 🎓 Resistência, medida em ohms (Ω), é o grau de oposição à passagem da corrente elétrica por algo. Quando uma tensão é aplicada a um material, a quantidade de corrente que passa por ele depende da resistência do material. Você pode ler mais sobre isso na [página sobre resistência elétrica da Wikipédia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Capacitância, medida em farads (F), é a capacidade de um componente ou circuito de coletar e armazenar energia elétrica. Você pode ler mais sobre capacitância na [página sobre capacitância da Wikipédia](https://wikipedia.org/wiki/Capacitance).

Essas medições nem sempre são úteis: imagine um sensor de temperatura que fornecesse uma medição de 22,5 KΩ! Em vez disso, o valor medido precisa ser convertido em uma unidade útil por meio da calibração, ou seja, associando os valores medidos à grandeza medida para que novas medições possam ser convertidas para a unidade correta.

Alguns sensores vêm pré-calibrados. Por exemplo, o sensor de temperatura que você usou na última aula já estava calibrado para retornar uma medição de temperatura em °C. Na fábrica, o primeiro sensor produzido seria exposto a uma série de temperaturas conhecidas, e a resistência seria medida. Isso seria usado para criar um cálculo capaz de converter o valor medido em Ω (a unidade de resistência) para °C.

> 💁 A fórmula para calcular a resistência a partir da temperatura é chamada de [equação de Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Calibração do sensor de umidade do solo

A umidade do solo é medida usando o teor de água gravimétrico ou volumétrico.

* O teor gravimétrico é o peso da água medido em uma unidade de peso do solo, expresso como o número de quilogramas de água por quilograma de solo seco
* O teor volumétrico é o volume de água medido em uma unidade de volume do solo, expresso como o número de metros cúbicos de água por metro cúbico de solo seco

> 🇺🇸 Para os americanos, devido à consistência das unidades, elas podem ser medidas em libras em vez de quilogramas ou em pés cúbicos em vez de metros cúbicos.

Os sensores de umidade do solo medem a resistência ou a capacitância elétrica. Isso varia não só com a umidade do solo, mas também com o tipo de solo, pois seus componentes podem alterar as características elétricas. Idealmente, os sensores devem ser calibrados, ou seja, as leituras do sensor devem ser obtidas e comparadas com medições feitas usando uma abordagem mais científica. Por exemplo, um laboratório pode calcular a umidade gravimétrica do solo usando amostras de um campo específico coletadas algumas vezes por ano. Esses números podem então ser usados para calibrar o sensor, relacionando a leitura do sensor à umidade gravimétrica do solo.

![Um gráfico da tensão em relação ao teor de umidade do solo](../../../../../translated_images/pt-BR/soil-moisture-to-voltage.df86d80cda158700.webp)

O gráfico acima mostra como calibrar um sensor. A tensão é registrada para uma amostra de solo que depois é medida em um laboratório, comparando o peso úmido com o peso seco (medindo o peso quando úmida, secando-a em um forno e medindo-a seca). Depois de obter algumas leituras, elas podem ser representadas em um gráfico e uma linha pode ser ajustada aos pontos. Essa linha pode então ser usada para converter as leituras de um sensor de umidade do solo feitas por um dispositivo IoT em medições reais de umidade do solo.

💁 Para sensores resistivos de umidade do solo, a tensão aumenta à medida que a umidade do solo aumenta. Para sensores capacitivos de umidade do solo, a tensão diminui à medida que a umidade do solo aumenta. Portanto, os gráficos desses sensores teriam inclinação para baixo, não para cima.

![Um valor de umidade do solo interpolado a partir do gráfico](../../../../../translated_images/pt-BR/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

O gráfico acima mostra uma leitura de tensão de um sensor de umidade do solo. Seguindo essa leitura até a linha do gráfico, é possível calcular a umidade real do solo.

Essa abordagem significa que o agricultor só precisa obter algumas medições em laboratório para um campo e, em seguida, pode usar dispositivos IoT para medir a umidade do solo, acelerando bastante o tempo necessário para realizar as medições.

---

## 🚀 Desafio

Os sensores resistivos e capacitivos de umidade do solo têm várias diferenças. Quais são essas diferenças e qual tipo (se houver) é o melhor para um agricultor usar? A resposta muda entre países em desenvolvimento e países desenvolvidos?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Revisão e estudo individual

Leia sobre o hardware e os protocolos usados por sensores e atuadores:

* [Página da Wikipédia sobre GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Página da Wikipédia sobre UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Página da Wikipédia sobre SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Página da Wikipédia sobre I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Página da Wikipédia sobre Zigbee](https://wikipedia.org/wiki/Zigbee)

## Tarefa

[Calibre seu sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->