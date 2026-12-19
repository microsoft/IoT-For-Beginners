# Reconhecer fala com um dispositivo IoT

![Visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-21.e34de51354d6606f.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral do serviço de fala do Azure, um tema que será abordado nesta aula:

[![Como começar a usar seu recurso de Fala dos Serviços Cognitivos no canal do YouTube do Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Clique na imagem acima para assistir a um vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introdução

'Alexa, defina um temporizador de 12 minutos'

'Alexa, status do temporizador'

'Alexa, defina um temporizador de 8 minutos chamado brócolis no vapor'

Os dispositivos inteligentes estão cada vez mais presentes. Não apenas como alto-falantes inteligentes, como HomePods, Echos e Google Homes, mas também integrados a nossos telefones, relógios e até luminárias e termostatos.

> 💁 Tenho pelo menos 19 dispositivos em casa com assistentes de voz, e esses são apenas os que conheço!

O controle por voz aumenta a acessibilidade ao permitir que pessoas com mobilidade limitada interajam com dispositivos. Seja no caso de uma deficiência permanente, como nascer sem braços, ou de deficiências temporárias, como braços quebrados, ou ainda quando se está com as mãos ocupadas com compras ou crianças pequenas, poder controlar nossas casas com a voz em vez das mãos abre um mundo de possibilidades. Gritar 'Ei, Siri, feche a porta da garagem' enquanto cuida de um bebê e de uma criança pequena indisciplinada pode ser uma melhoria pequena, mas eficaz, na vida.

Um dos usos mais populares dos assistentes de voz é definir temporizadores, especialmente na cozinha. Poder definir vários temporizadores apenas com a voz é uma grande ajuda na cozinha: não é preciso parar de sovar a massa, mexer a sopa ou limpar das mãos o recheio de bolinhos para usar um temporizador físico.

Nesta aula, você aprenderá a incorporar reconhecimento de voz em dispositivos IoT. Você aprenderá sobre microfones como sensores, como capturar áudio de um microfone conectado a um dispositivo IoT e como usar IA para converter em texto o que é ouvido. Ao longo do restante deste projeto, você criará um temporizador de cozinha inteligente, capaz de definir temporizadores por voz em vários idiomas.

Nesta aula, abordaremos:

* [Microfones](#microphones)
* [Capturar áudio do seu dispositivo IoT](#capture-audio-from-your-iot-device)
* [Fala para texto](#speech-to-text)
* [Converter fala em texto](#convert-speech-to-text)

## Microfones

Microfones são sensores analógicos que convertem ondas sonoras em sinais elétricos. As vibrações no ar fazem com que componentes do microfone se movam um pouquinho, e isso causa pequenas alterações nos sinais elétricos. Essas alterações são então amplificadas para gerar uma saída elétrica.

### Tipos de microfone

Há vários tipos de microfone:

* Dinâmicos — Microfones dinâmicos têm um ímã preso a um diafragma móvel, que se move dentro de uma bobina de fio e gera uma corrente elétrica. É o oposto do que ocorre na maioria dos alto-falantes, que usam uma corrente elétrica para mover um ímã dentro de uma bobina de fio, movimentando um diafragma para produzir som. Isso significa que alto-falantes podem ser usados como microfones dinâmicos, e microfones dinâmicos podem ser usados como alto-falantes. Em dispositivos como intercomunicadores, nos quais o usuário ouve ou fala, mas não faz as duas coisas ao mesmo tempo, um único dispositivo pode funcionar como alto-falante e microfone.

    Microfones dinâmicos não precisam de energia para funcionar; o sinal elétrico é gerado inteiramente pelo microfone.

    ![Patti Smith cantando em um Shure SM58 (microfone do tipo cardioide dinâmico) microfone](../../../../../translated_images/pt-BR/dynamic-mic.8babac890a2d80df.webp)

* De fita — Microfones de fita são semelhantes aos microfones dinâmicos, mas têm uma fita de metal no lugar do diafragma. Essa fita se move em um campo magnético, gerando uma corrente elétrica. Assim como os microfones dinâmicos, os microfones de fita não precisam de energia para funcionar.

    ![Edmund Lowe, ator americano, em pé diante de um microfone de rádio (identificado como (NBC) Blue Network), segurando um roteiro, 1942](../../../../../translated_images/pt-BR/ribbon-mic.eacc8e092c7441ca.webp)

* Condensadores — Microfones condensadores têm um diafragma fino de metal e uma placa traseira fixa de metal. Uma corrente elétrica é aplicada a ambos e, à medida que o diafragma vibra, a carga estática entre as placas muda, gerando um sinal. Microfones condensadores precisam de energia para funcionar, chamada *alimentação fantasma*.

    ![Microfone condensador de diafragma pequeno C451B da AKG Acoustics](../../../../../translated_images/pt-BR/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Microfones de sistemas microeletromecânicos, ou MEMS, são microfones integrados em um chip. Eles têm um diafragma sensível à pressão gravado em um chip de silício e funcionam de forma semelhante a um microfone condensador. Esses microfones podem ser minúsculos e integrados a circuitos.

    ![Um microfone MEMS em uma placa de circuito](../../../../../translated_images/pt-BR/mems-microphone.80574019e1f5e4d9.webp)

    Na imagem acima, o chip identificado como **LEFT** é um microfone MEMS, com um diafragma minúsculo de menos de um milímetro de largura.

✅ Pesquise: Que microfones você tem por perto — no computador, telefone, headset ou em outros dispositivos? De que tipo são esses microfones?

### Áudio digital

O áudio é um sinal analógico que contém informações muito detalhadas. Para converter esse sinal em formato digital, é preciso amostrar o áudio milhares de vezes por segundo.

> 🎓 A amostragem consiste em converter o sinal de áudio em um valor digital que representa o sinal naquele instante.

![Um gráfico de linhas mostrando um sinal, com pontos discretos em intervalos fixos](../../../../../translated_images/pt-BR/sampling.6f4fadb3f2d9dfe7.webp)

O áudio digital é amostrado usando a Modulação por Código de Pulso, ou PCM. A PCM consiste em ler a tensão do sinal e selecionar o valor discreto mais próximo dessa tensão, usando uma resolução definida.

> 💁 Você pode pensar na PCM como a versão para sensores da modulação por largura de pulso, ou PWM (A PWM foi abordada anteriormente na [aula 3 do projeto de introdução](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). A PCM converte um sinal analógico em digital, enquanto a PWM converte um sinal digital em analógico.

Por exemplo, a maioria dos serviços de streaming de música oferece áudio de 16 ou 24 bits. Isso significa que eles convertem a tensão em um valor que cabe em um número inteiro de 16 ou 24 bits. O áudio de 16 bits representa o valor em um intervalo de -32.768 a 32.767; o de 24 bits, em um intervalo de −8.388.608 a 8.388.607. Quanto maior o número de bits, mais próximo o valor da amostra fica do que nossos ouvidos realmente escutam.

> 💁 Talvez você já tenha ouvido falar de áudio de 8 bits, muitas vezes chamado de LoFi. Esse áudio é amostrado usando apenas 8 bits, portanto, os valores vão de -128 a 127. O áudio dos primeiros computadores era limitado a 8 bits devido a restrições de hardware, por isso esse formato é comum em jogos retrô.

Essas amostras são obtidas milhares de vezes por segundo, usando taxas de amostragem bem definidas, medidas em kHz (milhares de leituras por segundo). Os serviços de streaming de música usam 48 kHz para a maior parte do áudio, mas alguns áudios 'sem perdas' usam até 96 kHz ou até mesmo 192 kHz. Quanto maior a taxa de amostragem, mais próximo do original será o áudio, até certo ponto. Há um debate sobre se as pessoas conseguem perceber a diferença acima de 48 kHz.

✅ Pesquise: Se você usa um serviço de streaming de música, qual taxa e resolução de amostragem ele usa? Se você usa CDs, qual é a taxa e a resolução de amostragem do áudio de CD?

Há vários formatos de dados de áudio. Você provavelmente já ouviu falar de arquivos mp3 — dados de áudio comprimidos para reduzir seu tamanho sem perder qualidade. Áudio não comprimido costuma ser armazenado em arquivos WAV — arquivos com 44 bytes de informações de cabeçalho, seguidos por dados de áudio brutos. O cabeçalho contém informações como a taxa de amostragem (por exemplo, 16000 para 16 kHz) e a resolução da amostra (16 para 16 bits), além do número de canais. Depois do cabeçalho, o arquivo WAV contém os dados de áudio brutos.

> 🎓 Canais se refere à quantidade de fluxos de áudio diferentes que compõem o áudio. Por exemplo, no áudio estéreo, com canais esquerdo e direito, haveria 2 canais. Em um sistema de som surround 7.1 para home theater, seriam 8 canais.

### Tamanho dos dados de áudio

Os dados de áudio são relativamente grandes. Por exemplo, capturar áudio não comprimido de 16 bits a 16 kHz (uma taxa suficientemente boa para uso com modelos de fala para texto)usa 32 KB de dados por segundo de áudio:

* 16 bits significam 2 bytes por amostra (1 byte tem 8 bits).
* 16 kHz correspondem a 16.000 amostras por segundo.
* 16.000 x 2 bytes = 32.000 bytes por segundo.

Isso parece uma pequena quantidade de dados, mas, se você estiver usando um microcontrolador com memória limitada, pode ser bastante. Por exemplo, o Wio Terminal tem 192 KB de memória, que também precisa armazenar o código do programa e as variáveis. Mesmo que o código do programa fosse minúsculo, você não conseguiria capturar mais de 5 segundos de áudio.

Microcontroladores podem acessar armazenamento adicional, como cartões SD ou memória flash. Ao criar um dispositivo IoT que captura áudio, você precisará garantir não apenas que haja armazenamento adicional, mas também que seu código grave o áudio capturado pelo microfone diretamente nesse armazenamento e, ao enviá-lo para a nuvem, transmita os dados do armazenamento para a solicitação da Web. Assim, você evita ficar sem memória ao tentar manter todo o bloco de dados de áudio na memória de uma só vez.

## Capturar áudio do seu dispositivo IoT

Seu dispositivo IoT pode ser conectado a um microfone para capturar áudio, pronto para ser convertido em texto. Também é possível conectá-lo a alto-falantes para reproduzir áudio. Nas próximas aulas, eles serão usados para fornecer retorno de áudio, mas é útil configurar os alto-falantes agora para testar o microfone.

### Tarefa — configurar o microfone e os alto-falantes

Siga o guia relevante para configurar o microfone e os alto-falantes do seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Computador de placa única — Raspberry Pi](pi-microphone.md)
* [Computador de placa única — dispositivo virtual](virtual-device-microphone.md)

### Tarefa — capturar áudio

Siga o guia relevante para capturar áudio no seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Computador de placa única — Raspberry Pi](pi-audio.md)
* [Computador de placa única — dispositivo virtual](virtual-device-audio.md)

## Fala para texto

A conversão de fala em texto, ou reconhecimento de fala, consiste em usar IA para converter palavras de um sinal de áudio em texto.

### Modelos de reconhecimento de fala

Para converter fala em texto, amostras do sinal de áudio são agrupadas e inseridas em um modelo de aprendizado de máquina baseado em uma rede neural recorrente (RNN). Esse é um tipo de modelo de aprendizado de máquina que pode usar dados anteriores para tomar decisões sobre os dados recebidos. Por exemplo, a RNN poderia detectar em um bloco de amostras de áudio o som 'Hel' e, ao receber outro bloco que considera ter o som 'lo', combiná-lo com o som anterior, perceber que 'Hello' é uma palavra válida e selecioná-la como resultado.

Os modelos de aprendizado de máquina sempre aceitam dados do mesmo tamanho. O classificador de imagens que você criou em uma aula anterior redimensiona as imagens para um tamanho fixo e as processa. O mesmo acontece com os modelos de fala: eles precisam processar trechos de áudio de tamanho fixo. Os modelos de fala precisam conseguir combinar os resultados de várias previsões para chegar à resposta, permitindo distinguir entre 'Hi' e 'Highway' ou entre 'flock' e 'floccinaucinihilipilification'.

Os modelos de fala também são avançados o suficiente para entender o contexto e corrigir as palavras que detectam à medida que mais sons são processados. Por exemplo, se você disser "I went to the shops to get two bananas and an apple too", terá usado três palavras que soam iguais, mas são escritas de formas diferentes: to, two e too. Os modelos de fala conseguem entender o contexto e usar a grafia adequada.

> 💁 Alguns serviços de fala permitem personalizações para funcionar melhor em ambientes ruidosos, como fábricas, ou com palavras específicas de um setor, como nomes de produtos químicos. Essas personalizações são treinadas com amostras de áudio e uma transcrição e usam aprendizado por transferência, assim como no treinamento de um classificador de imagens com apenas algumas imagens em uma aula anterior.

### Privacidade

Ao usar a conversão de fala em texto em um dispositivo IoT de consumo, a privacidade é extremamente importante. Esses dispositivos ouvem áudio continuamente, então, como consumidor, você não quer que tudo o que diz seja enviado à nuvem e convertido em texto. Isso não só consome muita largura de banda da Internet, como também traz grandes implicações para a privacidade, especialmente quando alguns fabricantes de dispositivos inteligentes selecionam aleatoriamente áudios para que [pessoas confiram se correspondem ao texto gerado, ajudando a aprimorar o modelo](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Você só quer que seu dispositivo inteligente envie áudio à nuvem para processamento quando estiver usando o dispositivo, e não quando ele capta sons em sua casa, que podem incluir reuniões privadas ou momentos íntimos. A maioria dos dispositivos inteligentes funciona com uma *palavra de ativação*, uma frase-chave, como "Alexa", "Ei, Siri" ou "OK Google", que faz o dispositivo 'acordar' e escutar o que você está dizendo até detectar uma pausa na sua fala, indicando que você terminou de falar com o dispositivo.

> A detecção da palavra de ativação também é chamada de *detecção de palavras-chave* ou *reconhecimento de palavras-chave*.

Essas palavras de ativação são detectadas no dispositivo, não na nuvem. Esses dispositivos inteligentes têm pequenos modelos de IA que são executados no dispositivo, escutam a palavra de ativação e, quando ela é detectada, começam a transmitir o áudio para a nuvem para reconhecimento. Esses modelos são muito especializados e apenas escutam a palavra de ativação.

> 💁 Algumas empresas de tecnologia estão adicionando mais privacidade aos seus dispositivos e fazendo parte da conversão de fala em texto no próprio dispositivo. A Apple anunciou que, como parte das atualizações de iOS e macOS de 2021, oferecerá suporte à conversão de fala em texto no dispositivo e poderá processar muitas solicitações sem precisar usar a nuvem. Isso é possível graças aos processadores potentes de seus dispositivos, capazes de executar modelos de ML.

✅ Quais você acha que são as implicações para a privacidade e a ética de armazenar o áudio enviado para a nuvem? Esse áudio deve ser armazenado e, em caso afirmativo, como? Você acha que o uso de gravações para fins de aplicação da lei é uma compensação válida pela perda de privacidade?

A detecção da palavra de ativação geralmente usa uma técnica conhecida como TinyML, que consiste em converter modelos de ML para que possam ser executados em microcontroladores. Esses modelos são pequenos e consomem pouquíssima energia durante a execução.

Para evitar a complexidade de treinar e usar um modelo de palavra de ativação, o temporizador inteligente que você está criando nesta lição usará um botão para ativar o reconhecimento de fala.

> 💁 Se quiser experimentar criar um modelo de detecção de palavra de ativação para executar no Wio Terminal ou no Raspberry Pi, confira este [tutorial da Edge Impulse sobre como responder à sua voz](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Se quiser usar seu computador para fazer isso, você pode experimentar o [guia de início rápido sobre como começar a usar palavras-chave personalizadas na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Converter fala em texto

![Logotipo dos serviços de fala](../../../../../translated_images/pt-BR/azure-speech-logo.a1f08c4befb0159f.webp)

Assim como na classificação de imagens em um projeto anterior, existem serviços de IA pré-criados que recebem uma fala como arquivo de áudio e a convertem em texto. Um desses serviços é o Speech Service, parte do Cognitive Services, um conjunto de serviços de IA pré-criados que você pode usar nos seus aplicativos.

### Tarefa - configurar um recurso de IA para fala

1. Crie um Grupo de Recursos para este projeto chamado `smart-timer`

1. Use o seguinte comando para criar um recurso de fala gratuito:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que você usou ao criar o Grupo de Recursos.

1. Você precisará de uma chave de API para acessar o recurso de fala no seu código. Execute o seguinte comando para obter a chave:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copie uma das chaves.

### Tarefa - converter fala em texto

Siga o guia pertinente para converter fala em texto no seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Computador de placa única - Raspberry Pi](pi-speech-to-text.md)
* [Computador de placa única - dispositivo virtual](virtual-device-speech-to-text.md)

---

## 🚀 Desafio

O reconhecimento de fala existe há muito tempo e está em constante evolução. Pesquise os recursos atuais e compare como eles evoluíram ao longo do tempo, incluindo a precisão das transcrições automáticas em comparação com as feitas por pessoas.

O que você acha que o futuro reserva para o reconhecimento de fala?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Revisão e estudo individual

* Leia sobre os diferentes tipos de microfone e como funcionam no artigo [Qual é a diferença entre microfones dinâmicos e condensadores?, do Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Saiba mais sobre o serviço de fala do Cognitive Services na [documentação do serviço de fala na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Leia sobre a detecção de palavras-chave na [documentação de reconhecimento de palavras-chave na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Tarefa

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->