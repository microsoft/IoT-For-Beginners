# Interaja com o mundo físico usando sensores e atuadores

![Uma visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para vê-la em tamanho maior.

Esta lição foi ministrada como parte da série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). A lição foi ministrada em 2 vídeos: uma aula de 1 hora e um plantão de 1 hora, que aprofunda partes da lição e responde a perguntas.

[![Lição 3: Interaja com o mundo físico usando sensores e atuadores](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lição 3: Interaja com o mundo físico usando sensores e atuadores — plantão de dúvidas](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Clique nas imagens acima para assistir aos vídeos

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introdução

Nesta lição, você conhecerá dois conceitos importantes para seu dispositivo IoT: sensores e atuadores. Você também vai colocar a mão na massa com ambos, adicionando um sensor de luz ao seu projeto de IoT e, em seguida, adicionando um LED controlado pelos níveis de luz para, na prática, construir uma luz noturna.

Nesta lição, abordaremos:

* [O que são sensores?](#what-are-sensors)
* [Usar um sensor](#use-a-sensor)
* [Tipos de sensores](#sensor-types)
* [O que são atuadores?](#what-are-actuators)
* [Usar um atuador](#use-an-actuator)
* [Tipos de atuadores](#actuator-types)

## O que são sensores?

Sensores são dispositivos de hardware que detectam o mundo físico — isto é, medem uma ou mais propriedades ao seu redor e enviam as informações para um dispositivo IoT. Os sensores abrangem uma enorme variedade de dispositivos, pois há muitas coisas que podem ser medidas, desde propriedades naturais, como a temperatura do ar, até interações físicas, como o movimento.

Alguns sensores comuns incluem:

* Sensores de temperatura — detectam a temperatura do ar ou a temperatura do meio em que estão imersos. Para entusiastas e desenvolvedores, muitas vezes são combinados com sensores de pressão atmosférica e umidade em um único dispositivo.
* Botões — detectam quando são pressionados.
* Sensores de luz — detectam os níveis de luz e podem ser específicos para determinadas cores, luz UV, luz IR ou luz visível em geral.
* Câmeras — detectam uma representação visual do mundo ao tirar uma fotografia ou transmitir vídeo.
* Acelerômetros — detectam movimentos em várias direções.
* Microfones — detectam sons, sejam os níveis gerais de som ou sons direcionais.

✅ Faça uma pesquisa. Quais sensores seu telefone tem?

Todos os sensores têm algo em comum: convertem aquilo que detectam em um sinal elétrico que pode ser interpretado por um dispositivo IoT. A forma como esse sinal elétrico é interpretado depende do sensor, bem como do protocolo de comunicação usado para se comunicar com o dispositivo IoT.

## Usar um sensor

Siga o guia correspondente abaixo para adicionar um sensor ao seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-sensor.md)
* [Computador de placa única — Raspberry Pi](pi-sensor.md)
* [Computador de placa única — dispositivo virtual](virtual-device-sensor.md)

## Tipos de sensores

Os sensores são analógicos ou digitais.

### Sensores analógicos

Alguns dos sensores mais básicos são analógicos. Esses sensores recebem uma tensão do dispositivo IoT, os componentes do sensor ajustam essa tensão e a tensão devolvida pelo sensor é medida para determinar o valor do sensor.

> 🎓 Tensão é uma medida da força que impulsiona a eletricidade de um lugar para outro, por exemplo, do terminal positivo de uma bateria ao terminal negativo. Por exemplo, uma pilha AA comum tem 1,5 V (V é o símbolo de volts) e pode impulsionar a eletricidade com uma tensão de 1,5 V do terminal positivo ao negativo. Diferentes componentes eletrônicos exigem tensões diferentes para funcionar. Por exemplo, um LED pode acender com uma tensão entre 2 e 3 V, mas uma lâmpada incandescente de 100 W precisa de 240 V. Você pode ler mais sobre tensão na [página sobre tensão da Wikipédia](https://wikipedia.org/wiki/Voltage).

Um exemplo disso é um potenciômetro. Trata-se de um botão que pode ser girado entre duas posições, e o sensor mede a rotação.

![Um potenciômetro ajustado para uma posição intermediária recebe 5 volts e retorna 3,8 volts](../../../../../translated_images/pt-BR/potentiometer.35a348b9ce22f6ec.webp)

O dispositivo IoT enviará um sinal elétrico ao potenciômetro com uma tensão, como (5 V). Ao ajustar o potenciômetro, a tensão que sai pelo outro lado muda. Imagine que você tenha um potenciômetro identificado como um seletor que vai de 0 a [11](https://wikipedia.org/wiki/Up_to_eleven), como um botão de volume de um amplificador. Quando o potenciômetro está totalmente desligado (0) então 0 V (0 volts) será a tensão de saída. Quando está totalmente ligado (11), 5 V (5 volts) será a tensão de saída.

> 🎓 Esta é uma explicação simplificada. Você pode ler mais sobre potenciômetros e resistores variáveis na [página da Wikipédia sobre potenciômetros](https://wikipedia.org/wiki/Potentiometer).

A tensão que sai do sensor é então lida pelo dispositivo IoT, que pode reagir a ela. Dependendo do sensor, essa tensão pode ser um valor arbitrário ou corresponder a uma unidade padrão. Por exemplo, um sensor de temperatura analógico baseado em um [termistor](https://wikipedia.org/wiki/Thermistor) altera sua resistência conforme a temperatura. A tensão de saída pode então ser convertida em uma temperatura em kelvins e, correspondentemente, em °C ou °F, por meio de cálculos no código.

✅ O que você acha que acontece se o sensor retornar uma tensão maior do que a enviada (por exemplo, proveniente de uma fonte de alimentação externa)? ⛔️ NÃO teste isso.

#### Conversão de analógico para digital

Dispositivos IoT são digitais: não conseguem trabalhar com valores analógicos, apenas com 0s e 1s. Isso significa que os valores de sensores analógicos precisam ser convertidos em um sinal digital antes de serem processados. Muitos dispositivos IoT têm conversores analógico-digitais (ADCs) para converter entradas analógicas em representações digitais dos valores. Os sensores também podem funcionar com ADCs por meio de uma placa de conexão. Por exemplo, no ecossistema Seeed Grove com um Raspberry Pi, os sensores analógicos são conectados a portas específicas de uma placa de expansão que fica encaixada no Pi e conectada aos pinos GPIO do Pi. Essa placa tem um ADC para converter a tensão em um sinal digital que pode ser enviado pelos pinos GPIO do Pi.

Imagine que você tenha um sensor de luz analógico conectado a um dispositivo IoT que usa 3,3 V e retorna um valor de 1 V. Esse 1 V não significa nada no mundo digital, então precisa ser convertido. A tensão será convertida em um valor analógico usando uma escala que depende do dispositivo e do sensor. Um exemplo é o sensor de luz Seeed Grove, que produz valores de 0 a 1.023. Para esse sensor funcionando a 3,3 V, uma saída de 1 V corresponderia ao valor 300. Um dispositivo IoT não consegue lidar com 300 como um valor analógico, então o valor seria convertido em `0000000100101100`, a representação binária de 300 pela placa Grove. Em seguida, isso seria processado pelo dispositivo IoT.

✅ Se você não sabe o que é binário, pesquise um pouco para aprender como os números são representados por 0s e 1s. A [lição introdutória sobre números binários da BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) é um ótimo ponto de partida.

Do ponto de vista da programação, tudo isso geralmente é tratado pelas bibliotecas que acompanham os sensores, então você não precisa se preocupar em fazer essa conversão. Para o sensor de luz Grove, você usaria a biblioteca Python e chamaria a `light` propriedade, ou usaria a biblioteca Arduino e chamaria `analogRead` para obter o valor 300.

### Sensores digitais

Assim como os sensores analógicos, os sensores digitais detectam o mundo ao redor por meio de mudanças na tensão elétrica. A diferença é que eles produzem um sinal digital, medindo apenas dois estados ou usando um ADC integrado. Os sensores digitais estão se tornando cada vez mais comuns para evitar a necessidade de usar um ADC em uma placa de conexão ou no próprio dispositivo IoT.

O sensor digital mais simples é um botão ou interruptor. Esse sensor tem dois estados: ligado ou desligado.

![Um botão recebe 5 volts. Quando não é pressionado, retorna 0 volt; quando pressionado, retorna 5 volts](../../../../../translated_images/pt-BR/button.eadb560b77ac45e5.webp)

Pinos de dispositivos IoT, como os pinos GPIO, podem medir esse sinal diretamente como 0 ou 1. Se a tensão enviada for igual à tensão de retorno, o valor lido será 1; caso contrário, será 0. Não é necessário converter o sinal: ele só pode ser 1 ou 0.

> 💁 As tensões nunca são exatas, especialmente porque os componentes de um sensor oferecem alguma resistência, então geralmente há uma margem de tolerância. Por exemplo, os pinos GPIO de um Raspberry Pi funcionam com 3,3 V e leem um sinal de retorno acima de 1,8 V como 1 e abaixo de 1,8 V como 0.

* 3,3 V entram no botão. O botão está desligado, então saem 0 V, resultando no valor 0
* 3,3 V entram no botão. O botão está ligado, então saem 3,3 V, resultando no valor 1

Sensores digitais mais avançados leem valores analógicos e depois os convertem em sinais digitais usando ADCs integrados. Por exemplo, um sensor digital de temperatura ainda usa um termopar da mesma forma que um sensor analógico e ainda mede a mudança na tensão causada pela resistência do termopar na temperatura atual. Em vez de retornar um valor analógico e depender do dispositivo ou da placa de conexão para convertê-lo em um sinal digital, um ADC integrado ao sensor converte o valor e o envia ao dispositivo IoT como uma sequência de 0s e 1s. Esses 0s e 1s são enviados da mesma forma que o sinal digital de um botão: 1 representa a tensão máxima e 0 representa 0 V.

![Um sensor digital de temperatura convertendo uma leitura analógica em dados binários, com 0 representando 0 volt e 1 representando 5 volts, antes de enviá-los a um dispositivo IoT](../../../../../translated_images/pt-BR/temperature-as-digital.85004491b977bae1.webp)

O envio de dados digitais permite que os sensores sejam mais complexos e enviem dados mais detalhados, inclusive dados criptografados para sensores seguros. Um exemplo é uma câmera. Trata-se de um sensor que captura uma imagem e a envia como dados digitais contendo essa imagem, geralmente em um formato compactado como JPEG, para ser lida pelo dispositivo IoT. Ela pode até transmitir vídeo, capturando imagens e enviando quadros completos ou um fluxo de vídeo compactado.

## O que são atuadores?

Os atuadores são o oposto dos sensores: convertem um sinal elétrico do dispositivo IoT em uma interação com o mundo físico, como emitir luz ou som ou movimentar um motor.

Alguns atuadores comuns incluem:

* LED — emite luz quando é ligado
* Alto-falante — emite sons com base no sinal enviado, desde um simples buzzer até um alto-falante de áudio que pode reproduzir música
* Motor de passo — converte um sinal em uma quantidade definida de rotação, como girar um botão em 90°
* Relé — é um interruptor que pode ser ligado ou desligado por um sinal elétrico. Ele permite que uma pequena tensão de um dispositivo IoT ligue tensões maiores.
* Telas — são atuadores mais complexos que exibem informações em um visor com vários segmentos. As telas variam de simples displays de LED a monitores de vídeo de alta resolução.

✅ Faça uma pesquisa. Quais atuadores seu telefone tem?

## Usar um atuador

Siga o guia correspondente abaixo para adicionar ao seu dispositivo IoT um atuador controlado pelo sensor e construir uma luz noturna IoT. Ele detectará os níveis de luz usando o sensor de luz e usará um LED como atuador para emitir luz quando o nível detectado estiver muito baixo.

![Um fluxograma da atividade mostrando a leitura e a verificação dos níveis de luz e o acionamento do LED](../../../../../translated_images/pt-BR/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino — Wio Terminal](wio-terminal-actuator.md)
* [Computador de placa única — Raspberry Pi](pi-actuator.md)
* [Computador de placa única — dispositivo virtual](virtual-device-actuator.md)

## Tipos de atuadores

Assim como os sensores, os atuadores são analógicos ou digitais.

### Atuadores analógicos

Os atuadores analógicos recebem um sinal analógico e o convertem em algum tipo de interação, que muda de acordo com a tensão fornecida.

Um exemplo é uma luz regulável, como as que você talvez tenha em casa. A quantidade de tensão fornecida à luz determina o brilho.

![Uma luz com pouca intensidade devido a uma tensão baixa e mais brilhante com uma tensão mais alta](../../../../../translated_images/pt-BR/dimmable-light.9ceffeb195dec1a8.webp)

Assim como os sensores, o dispositivo IoT propriamente dito funciona com sinais digitais, não analógicos. Isso significa que, para enviar um sinal analógico, o dispositivo IoT precisa de um conversor digital-analógico (DAC), seja diretamente no dispositivo IoT, seja em uma placa de conexão. Ele converterá os 0s e 1s do dispositivo IoT em uma tensão analógica que o atuador possa usar.

✅ O que você acha que acontece se o dispositivo IoT enviar uma tensão mais alta do que o atuador pode suportar?
⛔️ NÃO teste isso.

#### Modulação por largura de pulso

Outra opção para converter sinais digitais de um dispositivo IoT em um sinal analógico é a modulação por largura de pulso. Isso envolve o envio de muitos pulsos digitais curtos que funcionam como se fossem um sinal analógico.

Por exemplo, você pode usar PWM para controlar a velocidade de um motor.

Imagine que você está controlando um motor com uma alimentação de 5 V. Você envia um pulso curto ao motor, elevando a tensão para (5 V) por dois centésimos de segundo (0,02 s). Nesse intervalo, o motor pode girar um décimo de volta, ou 36°. Em seguida, o sinal faz uma pausa de dois centésimos de segundo (0,02 s), enviando um sinal baixo (0 V). Cada ciclo de ligado e depois desligado dura 0,04 s. Em seguida, o ciclo se repete.

![Rotação de um motor a 150 RPM por modulação por largura de pulso](../../../../../translated_images/pt-BR/pwm-motor-150rpm.83347ac04ca38482.webp)

Isso significa que, em um segundo, você tem 25 pulsos de 5 V com duração de 0,02 s que fazem o motor girar, cada um seguido por uma pausa de 0,02 s a 0 V, durante a qual o motor não gira. Cada pulso faz o motor girar um décimo de volta, o que significa que o motor completa 2,5 voltas por segundo. Você usou um sinal digital para fazer o motor girar a 2,5 voltas por segundo, ou 150 [rotações por minuto](https://wikipedia.org/wiki/Revolutions_per_minute) (uma medida não padronizada de velocidade de rotação).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Quando um sinal PWM fica ligado durante metade do tempo e desligado durante a outra metade, isso é chamado de [ciclo de trabalho de 50%](https://wikipedia.org/wiki/Duty_cycle). Os ciclos de trabalho são medidos como a porcentagem do tempo em que o sinal fica ligado em comparação com o tempo em que fica desligado.

![Rotação de um motor a 75 RPM por modulação por largura de pulso](../../../../../translated_images/pt-BR/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Você pode alterar a velocidade do motor mudando a duração dos pulsos. Por exemplo, com o mesmo motor, você pode manter o mesmo tempo de ciclo de 0,04 s, reduzir o pulso ligado para 0,01 s e aumentar o pulso desligado para 0,03 s. Você terá o mesmo número de pulsos por segundo (25), mas cada pulso ligado terá metade da duração. Um pulso com metade da duração faz o motor girar apenas um vigésimo de volta e, com 25 pulsos por segundo, ele completará 1,25 volta por segundo, ou 75 rpm. Ao alterar a velocidade dos pulsos de um sinal digital, você reduziu pela metade a velocidade de um motor analógico.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Como você manteria a rotação do motor suave, especialmente em baixas velocidades? Você usaria poucos pulsos longos com pausas longas ou muitos pulsos bem curtos com pausas bem curtas?

> 💁 Alguns sensores também usam PWM para converter sinais analógicos em sinais digitais.

> 🎓 Você pode ler mais sobre modulação por largura de pulso na [página da Wikipédia sobre modulação por largura de pulso](https://wikipedia.org/wiki/Pulse-width_modulation).

### Atuadores digitais

Assim como os sensores digitais, os atuadores digitais têm dois estados controlados por uma tensão alta ou baixa, ou contam com um DAC integrado para converter um sinal digital em um sinal analógico.

Um atuador digital simples é um LED. Quando um dispositivo envia um sinal digital 1, é enviada uma tensão alta que acende o LED. Quando é enviado um sinal digital 0, a tensão cai para 0 V e o LED apaga.

![Um LED fica apagado a 0 V e aceso a 5 V](../../../../../translated_images/pt-BR/led.ec6d94f66676a174.webp)

✅ Que outros atuadores simples de 2 estados você consegue imaginar? Um exemplo é um solenoide, que é um eletroímã que pode ser ativado para fazer coisas como mover um ferrolho, travando/ou destravando uma porta.

Atuadores digitais mais avançados, como telas, exigem que os dados digitais sejam enviados em formatos específicos. Geralmente, eles vêm com bibliotecas que facilitam o envio dos dados corretos para controlá-los.

---

## 🚀 Desafio

O desafio das duas últimas aulas era listar o máximo possível de dispositivos IoT que você tem em casa, na escola ou no trabalho e decidir se eles são construídos com base em microcontroladores, computadores de placa única ou até mesmo uma combinação dos dois.

Para cada dispositivo listado, a quais sensores e atuadores ele está conectado? Qual é a finalidade de cada sensor e atuador conectado a esses dispositivos?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Revisão e estudo individual

* Leia sobre eletricidade e circuitos em [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Leia sobre os diferentes tipos de sensores de temperatura no [guia de sensores de temperatura da Seeed Studio](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Leia sobre LEDs na [página da Wikipédia sobre LEDs](https://wikipedia.org/wiki/Light-emitting_diode)

## Tarefa

[Pesquise sobre sensores e atuadores](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->