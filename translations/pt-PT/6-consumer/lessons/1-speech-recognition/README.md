# Reconhecer a fala com um dispositivo IoT

![Uma visão geral ilustrada desta lição](../../../../../translated_images/pt-PT/lesson-21.e34de51354d6606f.webp)

> Ilustração de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral do serviço de voz do Azure, um tema que será abordado nesta lição:

[![Como começar a utilizar o seu recurso de Voz dos Serviços Cognitivos a partir do canal Microsoft Azure no YouTube](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Clique na imagem acima para ver um vídeo

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introdução

'Alexa, define um temporizador de 12 minutos'

'Alexa, estado do temporizador'

'Alexa, define um temporizador de 8 minutos chamado cozer brócolos a vapor'

Os dispositivos inteligentes estão cada vez mais presentes. Não apenas sob a forma de colunas inteligentes, como HomePods, Echos e Google Homes, mas também integrados nos nossos telemóveis, relógios e até em candeeiros e termóstatos.

> 💁 Tenho pelo menos 19 dispositivos em casa com assistentes de voz, e são apenas aqueles de que tenho conhecimento!

O controlo por voz aumenta a acessibilidade, permitindo que pessoas com mobilidade reduzida interajam com dispositivos. Quer se trate de uma incapacidade permanente, como ter nascido sem braços, de incapacidades temporárias, como braços partidos, ou de ter as mãos ocupadas com compras ou crianças pequenas, poder controlar a nossa casa com a voz em vez das mãos abre todo um mundo de possibilidades. Gritar «Olá, Siri, fecha a porta da garagem» enquanto se muda um bebé e se lida com uma criança pequena irrequieta pode ser uma melhoria pequena, mas eficaz, na vida quotidiana.

Uma das utilizações mais populares dos assistentes de voz é definir temporizadores, sobretudo na cozinha. Poder definir vários temporizadores apenas com a voz é uma grande ajuda na cozinha: não é preciso parar de amassar a massa, mexer a sopa ou limpar das mãos o recheio dos pastéis para utilizar um temporizador físico.

Nesta lição, vai aprender a integrar o reconhecimento de voz em dispositivos IoT. Vai aprender sobre microfones enquanto sensores, como captar áudio através de um microfone ligado a um dispositivo IoT e como utilizar IA para converter em texto aquilo que é ouvido. Ao longo do resto deste projeto, vai construir um temporizador de cozinha inteligente, capaz de definir temporizadores por voz em vários idiomas.

Nesta lição, vamos abordar:

* [Microfones](#microphones)
* [Captar áudio a partir do seu dispositivo IoT](#capture-audio-from-your-iot-device)
* [Fala para texto](#speech-to-text)
* [Converter fala em texto](#convert-speech-to-text)

## Microfones

Os microfones são sensores analógicos que convertem ondas sonoras em sinais elétricos. As vibrações no ar fazem com que os componentes do microfone se movam ligeiramente, o que provoca pequenas alterações nos sinais elétricos. Estas alterações são depois amplificadas para gerar uma saída elétrica.

### Tipos de microfone

Existem vários tipos de microfone:

* Dinâmicos - Os microfones dinâmicos têm um íman ligado a um diafragma móvel, que se desloca numa bobina de fio e gera uma corrente elétrica. Isto é o contrário do que acontece na maioria dos altifalantes, que utilizam uma corrente elétrica para mover um íman numa bobina de fio, deslocando um diafragma para produzir som. Isto significa que os altifalantes podem ser utilizados como microfones dinâmicos e os microfones dinâmicos podem ser utilizados como altifalantes. Em dispositivos como os intercomunicadores, nos quais o utilizador está a ouvir ou a falar, mas não a fazer as duas coisas ao mesmo tempo, um único dispositivo pode funcionar como altifalante e microfone.

    Os microfones dinâmicos não precisam de alimentação para funcionar; o sinal elétrico é gerado inteiramente pelo microfone.

    ![Patti Smith a cantar para um Shure SM58 (do tipo cardioide dinâmico) microfone](../../../../../translated_images/pt-PT/dynamic-mic.8babac890a2d80df.webp)

* De fita - Os microfones de fita são semelhantes aos microfones dinâmicos, mas têm uma fita metálica em vez de um diafragma. Esta fita move-se num campo magnético, gerando uma corrente elétrica. Tal como os microfones dinâmicos, os microfones de fita não precisam de alimentação para funcionar.

    ![Edmund Lowe, ator americano, de pé ao microfone de rádio (identificado com a legenda (NBC) Blue Network), segurando um guião, 1942](../../../../../translated_images/pt-PT/ribbon-mic.eacc8e092c7441ca.webp)

* De condensador - Os microfones de condensador têm um diafragma fino de metal e uma placa traseira fixa de metal. É aplicada eletricidade a ambos e, à medida que o diafragma vibra, a carga estática entre as placas muda, gerando um sinal. Os microfones de condensador precisam de alimentação para funcionar, denominada *alimentação phantom*.

    ![Microfone de condensador de diafragma pequeno C451B da AKG Acoustics](../../../../../translated_images/pt-PT/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Os microfones de sistemas microeletromecânicos, ou MEMS, são microfones num chip. Têm um diafragma sensível à pressão gravado num chip de silício e funcionam de forma semelhante a um microfone de condensador. Estes microfones podem ser minúsculos e integrados em circuitos.

    ![Um microfone MEMS numa placa de circuitos](../../../../../translated_images/pt-PT/mems-microphone.80574019e1f5e4d9.webp)

    Na imagem acima, o chip identificado como **ESQUERDA** é um microfone MEMS, com um diafragma minúsculo com menos de um milímetro de largura.

✅ Pesquise um pouco: Que microfones tem por perto, seja no computador, no telemóvel, nos auscultadores ou noutros dispositivos? Que tipo de microfones são?

### Áudio digital

O áudio é um sinal analógico que contém informação muito detalhada. Para converter este sinal em formato digital, é necessário amostrar o áudio muitos milhares de vezes por segundo.

> 🎓 A amostragem consiste em converter o sinal de áudio num valor digital que representa o sinal naquele instante.

![Um gráfico de linhas que mostra um sinal, com pontos discretos em intervalos fixos](../../../../../translated_images/pt-PT/sampling.6f4fadb3f2d9dfe7.webp)

O áudio digital é amostrado utilizando a modulação por código de impulsos, ou PCM. A PCM consiste em ler a tensão do sinal e selecionar o valor discreto mais próximo dessa tensão, utilizando um tamanho definido.

> 💁 Pode pensar na PCM como a versão para sensores da modulação por largura de impulso, ou PWM (A PWM foi abordada na [lição 3 do projeto de introdução](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). A PCM converte um sinal analógico em digital; a PWM converte um sinal digital em analógico.

Por exemplo, a maioria dos serviços de transmissão de música oferece áudio de 16 ou 24 bits. Isto significa que convertem a tensão num valor que cabe num número inteiro de 16 ou 24 bits. O áudio de 16 bits representa o valor num intervalo de -32 768 a 32 767; o de 24 bits, num intervalo de −8 388 608 a 8 388 607. Quanto maior for o número de bits, mais próxima será a amostra daquilo que os nossos ouvidos realmente ouvem.

> 💁 Talvez já tenha ouvido falar de áudio de 8 bits, muitas vezes designado por LoFi. Trata-se de áudio amostrado com apenas 8 bits, ou seja, de -128 a 127. O áudio dos primeiros computadores estava limitado a 8 bits devido às limitações do hardware, pelo que este tipo de áudio é frequentemente encontrado em jogos retro.

Estas amostras são recolhidas muitos milhares de vezes por segundo, utilizando taxas de amostragem bem definidas, medidas em kHz (milhares de leituras por segundo). Os serviços de transmissão de música utilizam 48 kHz para a maioria do áudio, mas algum áudio «sem perdas» chega aos 96 kHz ou até aos 192 kHz. Quanto maior for a taxa de amostragem, mais próximo do original será o áudio, até certo ponto. Discute-se se as pessoas conseguem notar a diferença acima dos 48 kHz.

✅ Pesquise um pouco: Se utilizar um serviço de transmissão de música, que taxa e tamanho de amostragem utiliza? Se utilizar CDs, qual é a taxa e o tamanho de amostragem do áudio de CD?

Existem vários formatos diferentes para dados de áudio. Provavelmente já ouviu falar de ficheiros mp3: dados de áudio comprimidos para ocuparem menos espaço sem perder qualidade. O áudio não comprimido é frequentemente armazenado num ficheiro WAV, que contém 44 bytes de informação no cabeçalho, seguidos dos dados de áudio em bruto. O cabeçalho contém informações como a taxa de amostragem (por exemplo, 16000 para 16 kHz) e o tamanho da amostra (16 para 16 bits), bem como o número de canais. Após o cabeçalho, o ficheiro WAV contém os dados de áudio em bruto.

> 🎓 «Canais» refere-se ao número de fluxos de áudio diferentes que compõem o áudio. Por exemplo, o áudio estéreo, com canais esquerdo e direito, tem 2 canais. No caso do som surround 7.1 de um sistema de cinema em casa, são 8.

### Tamanho dos dados de áudio

Os dados de áudio são relativamente volumosos. Por exemplo, a captação de áudio não comprimido de 16 bits a 16 kHz (uma taxa suficientemente boa para utilizar com um modelo de fala para texto)ocupa 32 KB de dados por cada segundo de áudio:

* 16 bits significa 2 bytes por amostra (1 byte corresponde a 8 bits).
* 16 kHz corresponde a 16 000 amostras por segundo.
* 16 000 x 2 bytes = 32 000 bytes por segundo.

Isto parece uma pequena quantidade de dados, mas pode ser muito se utilizar um microcontrolador com memória limitada. Por exemplo, o Wio Terminal tem 192 KB de memória, que também tem de armazenar o código do programa e as variáveis. Mesmo que o código do programa fosse minúsculo, não conseguiria captar mais de 5 segundos de áudio.

Os microcontroladores podem aceder a armazenamento adicional, como cartões SD ou memória flash. Ao construir um dispositivo IoT que capte áudio, terá de garantir não só que dispõe de armazenamento adicional, mas também que o seu código escreve o áudio captado pelo microfone diretamente nesse armazenamento e, ao enviá-lo para a nuvem, transmite os dados a partir do armazenamento através do pedido Web. Assim, evita ficar sem memória ao tentar manter todo o bloco de dados de áudio na memória de uma só vez.

## Captar áudio a partir do seu dispositivo IoT

O seu dispositivo IoT pode ser ligado a um microfone para captar áudio, que poderá depois ser convertido em texto. Também pode ser ligado a altifalantes para reproduzir áudio. Nas lições seguintes, estes serão utilizados para fornecer feedback áudio, mas é útil configurar os altifalantes desde já para testar o microfone.

### Tarefa - configurar o microfone e os altifalantes

Siga o guia adequado para configurar o microfone e os altifalantes do seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Computador de placa única - Raspberry Pi](pi-microphone.md)
* [Computador de placa única - dispositivo virtual](virtual-device-microphone.md)

### Tarefa - captar áudio

Siga o guia adequado para captar áudio no seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Computador de placa única - Raspberry Pi](pi-audio.md)
* [Computador de placa única - dispositivo virtual](virtual-device-audio.md)

## Fala para texto

A conversão de fala em texto, ou reconhecimento de fala, consiste em utilizar IA para converter palavras de um sinal de áudio em texto.

### Modelos de reconhecimento de fala

Para converter fala em texto, as amostras do sinal de áudio são agrupadas e introduzidas num modelo de aprendizagem automática baseado numa rede neuronal recorrente (RNN). Trata-se de um tipo de modelo de aprendizagem automática que pode utilizar dados anteriores para tomar decisões sobre os dados recebidos. Por exemplo, a RNN poderia detetar que um bloco de amostras de áudio corresponde ao som «Hel» e, ao receber outro que pensa corresponder ao som «lo», combiná-lo com o som anterior, concluir que «Hello» é uma palavra válida e selecioná-la como resultado.

Os modelos de aprendizagem automática aceitam sempre dados do mesmo tamanho. O classificador de imagens que criou numa lição anterior redimensiona as imagens para um tamanho fixo e processa-as. O mesmo se aplica aos modelos de fala: têm de processar blocos de áudio de tamanho fixo. Os modelos de fala têm de conseguir combinar os resultados de várias previsões para obter a resposta, de modo a distinguir entre «Hi» e «Highway», ou entre «flock» e «floccinaucinihilipilification».

Os modelos de fala também são suficientemente avançados para compreender o contexto e corrigir as palavras que detetam à medida que são processados mais sons. Por exemplo, se disser «I went to the shops to get two bananas and an apple too», utilizaria três palavras que soam da mesma forma, mas se escrevem de maneira diferente: to, two e too. Os modelos de fala conseguem compreender o contexto e utilizar a grafia adequada.

> 💁 Alguns serviços de fala permitem personalizações para funcionarem melhor em ambientes ruidosos, como fábricas, ou com palavras específicas de determinados setores, como nomes de substâncias químicas. Estas personalizações são treinadas com amostras de áudio e respetivas transcrições e recorrem à aprendizagem por transferência, tal como quando treinou um classificador de imagens com apenas algumas imagens numa lição anterior.

### Privacidade

Ao utilizar a conversão de fala em texto num dispositivo IoT para consumidores, a privacidade é extremamente importante. Estes dispositivos ouvem áudio continuamente, pelo que, enquanto consumidor, não quer que tudo o que diz seja enviado para a nuvem e convertido em texto. Isto não só consome muita largura de banda da Internet, como também tem enormes implicações para a privacidade, sobretudo quando alguns fabricantes de dispositivos inteligentes selecionam aleatoriamente áudio para que [pessoas o validem em comparação com o texto gerado, ajudando a melhorar o modelo](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Só quer que o seu dispositivo inteligente envie áudio para a nuvem para ser processado quando o está a utilizar, e não quando capta áudio em sua casa, que pode incluir reuniões privadas ou interações íntimas. A maioria dos dispositivos inteligentes funciona com uma *palavra de ativação*, uma frase-chave, como «Alexa», «Olá, Siri» ou «OK Google», que faz com que o dispositivo «acorde» e ouça o que está a dizer até detetar uma pausa na fala, indicando que terminou de falar com o dispositivo.

> A deteção da palavra de ativação também é designada por *deteção de palavras-chave* ou *reconhecimento de palavras-chave*.

Estas palavras de ativação são detetadas no dispositivo, não na nuvem. Estes dispositivos inteligentes têm pequenos modelos de IA que são executados no dispositivo e que estão à escuta da palavra de ativação. Quando esta é detetada, começam a transmitir o áudio para a nuvem para ser reconhecido. Estes modelos são muito especializados e limitam-se a estar à escuta da palavra de ativação.

> 💁 Algumas empresas tecnológicas estão a adicionar mais privacidade aos seus dispositivos e a fazer parte da conversão de voz em texto no próprio dispositivo. A Apple anunciou que, como parte das atualizações de iOS e macOS de 2021, iria suportar a conversão de voz em texto no dispositivo e conseguir processar muitos pedidos sem recorrer à nuvem. Isto é possível graças aos processadores potentes dos seus dispositivos, capazes de executar modelos de ML.

✅ O que pensa sobre as implicações, em termos de privacidade e ética, de armazenar o áudio enviado para a nuvem? Este áudio deve ser armazenado e, em caso afirmativo, de que forma? Considera que a utilização de gravações para fins de aplicação da lei é uma contrapartida aceitável pela perda de privacidade?

A deteção de palavras de ativação utiliza normalmente uma técnica conhecida como TinyML, que consiste em converter modelos de ML para que possam ser executados em microcontroladores. Estes modelos são pequenos e consomem muito pouca energia durante a execução.

Para evitar a complexidade de treinar e utilizar um modelo de palavra de ativação, o temporizador inteligente que vai construir nesta lição utilizará um botão para ativar o reconhecimento de voz.

> 💁 Se quiser experimentar criar um modelo de deteção de palavras de ativação para executar no Wio Terminal ou no Raspberry Pi, consulte este [tutorial da Edge Impulse sobre como responder à sua voz](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Se quiser utilizar o seu computador para o fazer, pode experimentar o [guia de início rápido para começar a utilizar palavras-chave personalizadas na documentação da Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Converter voz em texto

![Logótipo dos serviços de voz](../../../../../translated_images/pt-PT/azure-speech-logo.a1f08c4befb0159f.webp)

Tal como acontece com a classificação de imagens num projeto anterior, existem serviços de IA pré-construídos que podem receber voz como ficheiro de áudio e convertê-la em texto. Um desses serviços é o Speech Service, que faz parte dos Cognitive Services: serviços de IA pré-construídos que pode utilizar nas suas aplicações.

### Tarefa - configurar um recurso de IA de voz

1. Crie um Grupo de Recursos para este projeto com o nome `smart-timer`

1. Utilize o seguinte comando para criar um recurso de voz gratuito:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Substitua `<location>` pela localização que utilizou ao criar o Grupo de Recursos.

1. Vai precisar de uma chave de API para aceder ao recurso de voz a partir do seu código. Execute o seguinte comando para obter a chave:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Guarde uma cópia de uma das chaves.

### Tarefa - converter voz em texto

Siga o guia relevante para converter voz em texto no seu dispositivo IoT:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Computador de placa única - Raspberry Pi](pi-speech-to-text.md)
* [Computador de placa única - dispositivo virtual](virtual-device-speech-to-text.md)

---

## 🚀 Desafio

O reconhecimento de voz existe há muito tempo e está em constante evolução. Pesquise as capacidades atuais e compare a forma como estas evoluíram ao longo do tempo, incluindo a precisão das transcrições automáticas em comparação com as transcrições humanas.

O que pensa que o futuro reserva para o reconhecimento de voz?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Revisão e estudo autónomo

* Leia sobre os diferentes tipos de microfones e o seu funcionamento no artigo [«Qual é a diferença entre microfones dinâmicos e de condensador?» no Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Leia mais sobre o serviço de voz dos Cognitive Services na [documentação do serviço de voz na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Leia sobre a deteção de palavras-chave na [documentação sobre o reconhecimento de palavras-chave na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Trabalho de casa

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->