# Interagir com o mundo físico através de sensores e atuadores

![Uma visão geral desta aula em sketchnote](../../../../../translated_images/pt-PT/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta aula foi lecionada no âmbito da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A aula foi lecionada em 2 vídeos: uma aula de 1 hora e uma sessão de perguntas e respostas de 1 hora, que aprofunda partes da aula e responde a perguntas.

[![Aula 3: Interagir com o mundo físico através de sensores e atuadores](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Aula 3: Interagir com o mundo físico através de sensores e atuadores — sessão de perguntas e respostas](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Clique nas imagens acima para ver os vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introdução

Nesta aula, são apresentados dois conceitos importantes para o seu dispositivo IoT: sensores e atuadores. Também irá experimentar ambos na prática, adicionando um sensor de luz ao seu projeto IoT e, em seguida, um LED controlado pelos níveis de luz, construindo assim uma luz de presença.

Nesta aula, iremos abordar:

* [O que são sensores?](#what-are-sensors)
* [Utilizar um sensor](#use-a-sensor)
* [Tipos de sensores](#sensor-types)
* [O que são atuadores?](#what-are-actuators)
* [Utilizar um atuador](#use-an-actuator)
* [Tipos de atuadores](#actuator-types)

## O que são sensores?

Os sensores são dispositivos de hardware que detetam o mundo físico, ou seja, medem uma ou mais propriedades do que os rodeia e enviam essa informação para um dispositivo IoT. Os sensores abrangem uma enorme variedade de dispositivos, pois há muitas coisas que podem ser medidas, desde propriedades naturais, como a temperatura do ar, até interações físicas, como o movimento.

Alguns sensores comuns incluem:

* Sensores de temperatura — detetam a temperatura do ar ou a temperatura daquilo em que estão imersos. Para os entusiastas e programadores, estes sensores são muitas vezes combinados com sensores de pressão atmosférica e humidade num único dispositivo.
* Botões — detetam quando são premidos.
* Sensores de luz — detetam os níveis de luz e podem ser específicos para determinadas cores, luz UV, luz IV ou luz visível em geral.
* Câmaras — captam uma representação visual do mundo através de fotografias ou da transmissão de vídeo.
* Acelerómetros — detetam movimento em várias direções.
* Microfones — detetam som, seja o nível sonoro geral ou a direção do som.

✅ Pesquise um pouco. Que sensores tem o seu telemóvel?

Todos os sensores têm algo em comum: convertem aquilo que detetam num sinal elétrico que pode ser interpretado por um dispositivo IoT. A forma como este sinal elétrico é interpretado depende do sensor e também do protocolo de comunicação utilizado para comunicar com o dispositivo IoT.

## Utilizar um sensor

Siga o guia relevante abaixo para adicionar um sensor ao seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-sensor.md)
* [Computador de placa única — Raspberry Pi](pi-sensor.md)
* [Computador de placa única — dispositivo virtual](virtual-device-sensor.md)

## Tipos de sensores

Os sensores são analógicos ou digitais.

### Sensores analógicos

Alguns dos sensores mais básicos são analógicos. Estes sensores recebem uma tensão do dispositivo IoT, os componentes do sensor ajustam essa tensão e a tensão devolvida pelo sensor é medida para determinar o valor do sensor.

> 🎓 A tensão mede a força que faz a eletricidade deslocar-se de um ponto para outro, por exemplo, do terminal positivo para o terminal negativo de uma pilha. Uma pilha AA comum, por exemplo, tem 1,5 V (V é o símbolo dos volts) e pode fazer a eletricidade deslocar-se do terminal positivo para o terminal negativo com uma tensão de 1,5 V. Os diferentes equipamentos elétricos necessitam de tensões diferentes para funcionar. Por exemplo, um LED pode acender com uma tensão entre 2 e 3 V, mas uma lâmpada incandescente de 100 W necessita de 240 V. Pode ler mais sobre a tensão na [página da Wikipédia sobre tensão](https://wikipedia.org/wiki/Voltage).

Um exemplo é um potenciómetro. Trata-se de um botão que pode rodar entre duas posições e cuja rotação é medida pelo sensor.

![Um potenciómetro colocado na posição intermédia, ao qual são enviados 5 volts e que devolve 3,8 volts](../../../../../translated_images/pt-PT/potentiometer.35a348b9ce22f6ec.webp)

O dispositivo IoT envia um sinal elétrico com uma determinada tensão para o potenciómetro, por exemplo, 5 volts (5 V). À medida que o potenciómetro é ajustado, altera a tensão que sai do outro lado. Imagine que tem um potenciómetro com um botão graduado de 0 a [11](https://wikipedia.org/wiki/Up_to_eleven), como o botão de volume de um amplificador. Quando o potenciómetro está completamente desligado (0) o resultado será 0 V (0 volts) será o resultado. Quando está completamente ligado (11), 5 V (5 volts) será o resultado.

> 🎓 Esta é uma explicação simplificada. Pode ler mais sobre potenciómetros e resistências variáveis na [página da Wikipédia sobre potenciómetros](https://wikipedia.org/wiki/Potentiometer).

A tensão que sai do sensor é depois lida pelo dispositivo IoT, que pode reagir a esse valor. Dependendo do sensor, esta tensão pode ser um valor arbitrário ou corresponder a uma unidade padrão. Por exemplo, um sensor analógico de temperatura baseado num [termístor](https://wikipedia.org/wiki/Thermistor) altera a sua resistência em função da temperatura. A tensão de saída pode então ser convertida numa temperatura em kelvin e, consequentemente, em °C ou °F, através de cálculos no código.

✅ O que pensa que acontece se o sensor devolver uma tensão superior à que recebeu (por exemplo, proveniente de uma fonte de alimentação externa)? ⛔️ NÃO teste isto.

#### Conversão analógico-digital

Os dispositivos IoT são digitais: não conseguem trabalhar com valores analógicos, apenas com 0s e 1s. Isto significa que os valores dos sensores analógicos têm de ser convertidos num sinal digital antes de poderem ser processados. Muitos dispositivos IoT têm conversores analógico-digitais (ADCs) para converter entradas analógicas em representações digitais dos respetivos valores. Os sensores também podem funcionar com ADCs através de uma placa de ligação. Por exemplo, no ecossistema Seeed Grove com um Raspberry Pi, os sensores analógicos ligam-se a portas específicas de um «hat» colocado sobre o Pi e ligado aos pinos GPIO do Pi. Esse «hat» tem um ADC que converte a tensão num sinal digital que pode ser enviado através dos pinos GPIO do Pi.

Imagine que tem um sensor de luz analógico ligado a um dispositivo IoT que utiliza 3,3 V e devolve um valor de 1 V. Este valor de 1 V não significa nada no mundo digital, pelo que tem de ser convertido. A tensão será convertida num valor analógico usando uma escala que depende do dispositivo e do sensor. Um exemplo é o sensor de luz Seeed Grove, que produz valores de 0 a 1023. Para este sensor, a funcionar a 3,3 V, uma saída de 1 V corresponderia ao valor 300. Um dispositivo IoT não consegue tratar o valor 300 como um valor analógico, pelo que este seria convertido em `0000000100101100`, a representação binária de 300 pelo «hat» Grove. Em seguida, o dispositivo IoT processaria esse valor.

✅ Se não sabe o que é o sistema binário, pesquise um pouco para aprender como os números são representados por 0s e 1s. A [aula introdutória sobre o sistema binário da BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) é um ótimo ponto de partida.

Do ponto de vista da programação, tudo isto é normalmente tratado por bibliotecas fornecidas com os sensores, pelo que não precisa de se preocupar com esta conversão. Para o sensor de luz Grove, utilizaria a biblioteca Python e chamaria a `light` propriedade, ou utilizaria a biblioteca Arduino e chamaria `analogRead` para obter o valor 300.

### Sensores digitais

Tal como os sensores analógicos, os sensores digitais detetam o que os rodeia através de alterações na tensão elétrica. A diferença é que produzem um sinal digital, medindo apenas dois estados ou utilizando um ADC integrado. Os sensores digitais são cada vez mais comuns, evitando a necessidade de utilizar um ADC numa placa de ligação ou no próprio dispositivo IoT.

O sensor digital mais simples é um botão ou interruptor. Este sensor tem dois estados: ligado ou desligado.

![É aplicada uma tensão de 5 volts a um botão. Quando não está premido, devolve 0 volts; quando está premido, devolve 5 volts](../../../../../translated_images/pt-PT/button.eadb560b77ac45e5.webp)

Os pinos dos dispositivos IoT, como os pinos GPIO, podem medir diretamente este sinal como um 0 ou um 1. Se a tensão enviada for igual à tensão devolvida, o valor lido é 1; caso contrário, é 0. Não é necessário converter o sinal: só pode ser 1 ou 0.

> 💁 As tensões nunca são exatas, especialmente porque os componentes de um sensor oferecem alguma resistência, pelo que existe normalmente uma margem de tolerância. Por exemplo, os pinos GPIO de um Raspberry Pi funcionam a 3,3 V e interpretam como 1 um sinal devolvido superior a 1,8 V e como 0 um sinal inferior a 1,8 V.

* São aplicados 3,3 V ao botão. O botão está desligado, por isso a tensão de saída é 0 V, o que dá um valor de 0
* São aplicados 3,3 V ao botão. O botão está ligado, por isso a tensão de saída é 3,3 V, o que dá um valor de 1

Os sensores digitais mais avançados leem valores analógicos e, em seguida, convertem-nos em sinais digitais através de ADCs integrados. Por exemplo, um sensor digital de temperatura continua a utilizar um termopar, tal como um sensor analógico, e continua a medir a variação de tensão causada pela resistência do termopar à temperatura atual. Em vez de devolver um valor analógico e depender do dispositivo ou da placa de ligação para o converter num sinal digital, um ADC integrado no sensor converte o valor e envia-o ao dispositivo IoT como uma série de 0s e 1s. Estes 0s e 1s são enviados da mesma forma que o sinal digital de um botão: 1 corresponde à tensão máxima e 0 corresponde a 0 V.

![Um sensor digital de temperatura converte uma leitura analógica em dados binários, com 0 a corresponder a 0 volts e 1 a 5 volts, antes de os enviar para um dispositivo IoT](../../../../../translated_images/pt-PT/temperature-as-digital.85004491b977bae1.webp)

O envio de dados digitais permite que os sensores sejam mais complexos e enviem dados mais detalhados, incluindo dados encriptados no caso de sensores seguros. Um exemplo é uma câmara. Este sensor capta uma imagem e envia-a como dados digitais que a contêm, normalmente num formato comprimido como JPEG, para ser lida pelo dispositivo IoT. Também pode transmitir vídeo, captando imagens e enviando-as, seja como fotogramas completos, seja como uma transmissão de vídeo comprimida.

## O que são atuadores?

Os atuadores são o oposto dos sensores: convertem um sinal elétrico do seu dispositivo IoT numa interação com o mundo físico, como emitir luz ou som ou movimentar um motor.

Alguns atuadores comuns incluem:

* LED — emite luz quando é ligado
* Altifalante — emite som com base no sinal que recebe, desde um simples besouro até um altifalante capaz de reproduzir música
* Motor passo a passo — converte um sinal numa rotação de amplitude definida, como rodar um botão 90°
* Relé — interruptor que pode ser ligado ou desligado através de um sinal elétrico. Permite que uma tensão baixa de um dispositivo IoT ligue tensões mais elevadas.
* Ecrãs — são atuadores mais complexos que apresentam informação num ecrã com vários segmentos. Existem desde simples ecrãs LED até monitores de vídeo de alta resolução.

✅ Pesquise um pouco. Que atuadores tem o seu telemóvel?

## Utilizar um atuador

Siga o guia relevante abaixo para adicionar ao seu dispositivo IoT um atuador controlado pelo sensor, construindo assim uma luz de presença IoT. O dispositivo irá recolher os níveis de luz através do sensor de luz e utilizar um atuador, sob a forma de um LED, para emitir luz quando o nível de luz detetado for demasiado baixo.

![Um fluxograma da tarefa que mostra a leitura e verificação dos níveis de luz e o controlo do LED](../../../../../translated_images/pt-PT/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino — Wio Terminal](wio-terminal-actuator.md)
* [Computador de placa única — Raspberry Pi](pi-actuator.md)
* [Computador de placa única — dispositivo virtual](virtual-device-actuator.md)

## Tipos de atuadores

Tal como os sensores, os atuadores são analógicos ou digitais.

### Atuadores analógicos

Os atuadores analógicos recebem um sinal analógico e convertem-no numa interação, que varia em função da tensão fornecida.

Um exemplo é uma luz regulável, como as que poderá ter em casa. A luminosidade depende da tensão fornecida à luz.

![Uma luz com baixa intensidade, alimentada com uma tensão baixa, e mais brilhante com uma tensão mais elevada](../../../../../translated_images/pt-PT/dimmable-light.9ceffeb195dec1a8.webp)

Tal como acontece com os sensores, o dispositivo IoT propriamente dito funciona com sinais digitais, não analógicos. Isto significa que, para enviar um sinal analógico, o dispositivo IoT precisa de um conversor digital-analógico (DAC), integrado diretamente no dispositivo IoT ou numa placa de ligação. Este converte os 0 e 1 do dispositivo IoT numa tensão analógica que o atuador pode utilizar.

✅ O que achas que acontece se o dispositivo IoT enviar uma tensão superior à que o atuador consegue suportar?
⛔️ NÃO experimentes.

#### Modulação por largura de impulso

Outra opção para converter sinais digitais de um dispositivo IoT num sinal analógico é a modulação por largura de impulso. Consiste em enviar muitos impulsos digitais curtos que funcionam como se fossem um sinal analógico.

Por exemplo, podes utilizar PWM para controlar a velocidade de um motor.

Imagina que estás a controlar um motor alimentado a 5 V. Envias um impulso curto ao motor, colocando a tensão no nível alto (5 V) durante dois centésimos de segundo (0,02 s). Nesse intervalo, o motor pode rodar um décimo de uma volta, ou 36°. O sinal faz depois uma pausa de dois centésimos de segundo (0,02 s), enviando um sinal baixo (0 V). Cada ciclo de ligado e desligado dura 0,04 s. O ciclo repete-se em seguida.

![Rotação de um motor a 150 RPM com modulação por largura de impulso](../../../../../translated_images/pt-PT/pwm-motor-150rpm.83347ac04ca38482.webp)

Isto significa que, num segundo, tens 25 impulsos de 5 V com 0,02 s, que fazem o motor rodar, cada um seguido de uma pausa de 0,02 s a 0 V, durante a qual o motor não roda. Cada impulso faz o motor rodar um décimo de uma volta, o que significa que o motor completa 2,5 voltas por segundo. Utilizaste um sinal digital para fazer o motor rodar a 2,5 voltas por segundo, ou 150 [rotações por minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (uma medida não padrão da velocidade de rotação).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Quando um sinal PWM está ligado durante metade do tempo e desligado durante a outra metade, diz-se que tem um [ciclo de serviço de 50%](https://wikipedia.org/wiki/Duty_cycle). Os ciclos de serviço são medidos como a percentagem de tempo em que o sinal está no estado ligado, em relação ao estado desligado.

![Rotação de um motor a 75 RPM com modulação por largura de impulso](../../../../../translated_images/pt-PT/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Podes alterar a velocidade do motor mudando a duração dos impulsos. Por exemplo, com o mesmo motor, podes manter a duração do ciclo em 0,04 s, reduzir para metade o impulso ligado, passando-o para 0,01 s, e aumentar o impulso desligado para 0,03 s. O número de impulsos por segundo mantém-se (25), mas cada impulso ligado tem metade da duração. Um impulso com metade da duração faz o motor rodar apenas um vigésimo de uma volta e, com 25 impulsos por segundo, o motor completa 1,25 voltas por segundo, ou 75 rpm. Ao alterar a frequência dos impulsos de um sinal digital, reduziste para metade a velocidade de um motor analógico.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Como manterias a rotação do motor suave, especialmente a baixas velocidades? Usarias poucos impulsos longos com pausas longas ou muitos impulsos muito curtos com pausas muito curtas?

> 💁 Alguns sensores também utilizam PWM para converter sinais analógicos em sinais digitais.

> 🎓 Podes ler mais sobre modulação por largura de impulso na [página da Wikipédia sobre modulação por largura de impulso](https://wikipedia.org/wiki/Pulse-width_modulation).

### Atuadores digitais

Os atuadores digitais, tal como os sensores digitais, têm dois estados controlados por uma tensão alta ou baixa, ou têm um DAC integrado, que lhes permite converter um sinal digital num sinal analógico.

Um LED é um atuador digital simples. Quando um dispositivo envia um sinal digital de 1, é aplicada uma tensão alta que acende o LED. Quando é enviado um sinal digital de 0, a tensão desce para 0 V e o LED apaga-se.

![Um LED está apagado a 0 volts e aceso a 5 V](../../../../../translated_images/pt-PT/led.ec6d94f66676a174.webp)

✅ Que outros atuadores simples com dois estados consegues imaginar? Um exemplo é um solenoide, que é um eletroíman que pode ser ativado para fazer coisas como mover o trinco de uma porta, trancando-a/ou destrancando-a.

Atuadores digitais mais avançados, como os ecrãs, necessitam que os dados digitais sejam enviados em formatos específicos. Normalmente, incluem bibliotecas que facilitam o envio dos dados corretos para os controlar.

---

## 🚀 Desafio

O desafio das duas últimas aulas consistia em listar o maior número possível de dispositivos IoT que tens em casa, na escola ou no local de trabalho e decidir se são construídos com base em microcontroladores, computadores de placa única ou até numa combinação de ambos.

Para cada dispositivo que listaste, a que sensores e atuadores está ligado? Qual é a finalidade de cada sensor e atuador ligado a esses dispositivos?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Revisão e estudo autónomo

* Lê sobre eletricidade e circuitos em [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Lê sobre os diferentes tipos de sensores de temperatura no [guia de sensores de temperatura da Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lê sobre LEDs na [página da Wikipédia sobre LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Trabalho

[Pesquisa sobre sensores e atuadores](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->