# Acionar a deteção da qualidade da fruta através de um sensor

![Uma visão geral desta lição em formato de apontamentos visuais](../../../../../translated_images/pt-PT/lesson-18.92c32ed1d354caa5.webp)

> Apontamentos visuais de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introdução

Uma aplicação IoT não é apenas um único dispositivo que captura dados e os envia para a cloud. Na maioria dos casos, é constituída por vários dispositivos que trabalham em conjunto para capturar dados do mundo físico através de sensores, tomar decisões com base nesses dados e interagir com o mundo físico através de atuadores ou visualizações.

Nesta lição, ficará a saber mais sobre como conceber arquiteturas para aplicações IoT complexas, integrando vários sensores e vários serviços cloud para analisar e armazenar dados, e apresentando uma resposta através de um atuador. Aprenderá a conceber um protótipo de um sistema de controlo da qualidade da fruta, incluindo a utilização de sensores de proximidade para acionar a aplicação IoT e a arquitetura deste protótipo.

Nesta lição, vamos abordar:

* [Conceber arquiteturas para aplicações IoT complexas](#architect-complex-iot-applications)
* [Conceber um sistema de controlo da qualidade da fruta](#design-a-fruit-quality-control-system)
* [Acionar a verificação da qualidade da fruta através de um sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Dados utilizados num detetor da qualidade da fruta](#data-used-for-a-fruit-quality-detector)
* [Utilizar dispositivos de programador para simular vários dispositivos IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Passar à produção](#moving-to-production)

> 🗑 Esta é a última lição deste projeto. Por isso, depois de concluir esta lição e a tarefa, não se esqueça de eliminar os serviços cloud. Vai precisar dos serviços para concluir a tarefa, por isso certifique-se de que a conclui primeiro.
>
> Consulte [o guia para limpar o seu projeto](../../../clean-up.md) se precisar de instruções sobre como o fazer.

## Conceber arquiteturas para aplicações IoT complexas

As aplicações IoT são constituídas por muitos componentes, incluindo vários tipos de dispositivos e de serviços de Internet.

As aplicações IoT podem ser descritas como *entidades* (dispositivos) que enviam dados que geram *informações úteis*. Estas *informações úteis* geram *ações* para melhorar uma empresa ou um processo. Um exemplo é um motor (a entidade) que envia dados de temperatura. Estes dados são utilizados para avaliar se o motor está a funcionar como esperado (a informação útil). A informação útil é utilizada para definir proativamente as prioridades do plano de manutenção do motor (a ação).

* Entidades diferentes recolhem dados diferentes.
* Os serviços IoT permitem obter informações úteis a partir desses dados, por vezes complementando-os com dados de outras fontes.
* Estas informações úteis dão origem a ações, incluindo o controlo de atuadores em dispositivos ou a visualização de dados.

### Arquitetura IoT de referência

![Uma arquitetura IoT de referência](../../../../../translated_images/pt-PT/iot-reference-architecture.2278b98b55c6d4e8.webp)

O diagrama acima apresenta uma arquitetura IoT de referência.

> 🎓 Uma *arquitetura de referência* é um exemplo de arquitetura que pode utilizar como referência ao conceber novos sistemas. Neste caso, se estivesse a criar um novo sistema IoT, poderia seguir a arquitetura de referência, substituindo os dispositivos e serviços pelos seus próprios, conforme adequado.

* **Entidades** são dispositivos que recolhem dados de sensores e que podem interagir com serviços de edge para interpretar esses dados, como classificadores de imagens para interpretar dados de imagem. Os dados dos dispositivos são enviados para um serviço IoT.
* **Informações úteis** podem ser obtidas através de aplicações sem servidor ou de análises realizadas sobre dados armazenados.
* **Ações** podem consistir em comandos enviados para dispositivos ou na visualização de dados que permite às pessoas tomar decisões.

![Uma arquitetura IoT de referência](../../../../../translated_images/pt-PT/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

O diagrama acima apresenta alguns dos componentes e serviços abordados nestas lições e a forma como se interligam numa arquitetura IoT de referência.

* **Entidades** — escreveu código para dispositivos capturarem dados de sensores e analisarem imagens com o Custom Vision, tanto na cloud como num dispositivo edge. Estes dados foram enviados para o IoT Hub.
* **Informações úteis** — utilizou o Azure Functions para responder a mensagens enviadas para um IoT Hub e armazenou dados no Azure Storage para análise posterior.
* **Ações** — controlou atuadores com base em decisões tomadas na cloud e em comandos enviados para os dispositivos, e visualizou dados com o Azure Maps.


✅ Pense noutros dispositivos IoT que tenha utilizado, como os eletrodomésticos inteligentes. Quais são as entidades, as informações úteis e as ações associadas a esse dispositivo e ao respetivo software?

Este padrão pode ser dimensionado para sistemas de qualquer dimensão, adicionando mais dispositivos e mais serviços.

### Dados e segurança

Ao definir a arquitetura do seu sistema, tem de considerar continuamente os dados e a segurança.

* Que dados envia e recebe o seu dispositivo?
* Como devem esses dados ser protegidos e salvaguardados?
* Como deve ser controlado o acesso ao dispositivo e ao serviço cloud?

✅ Pense na segurança dos dados de quaisquer dispositivos IoT que possua. Que quantidade desses dados é pessoal e deve ser mantida privada, tanto durante a transmissão como quando está armazenada? Que dados não devem ser armazenados?

## Conceber um sistema de controlo da qualidade da fruta

Vamos agora aplicar a ideia de entidades, informações úteis e ações ao nosso detetor da qualidade da fruta, para conceber uma aplicação completa, de ponta a ponta.

Imagine que lhe foi atribuída a tarefa de criar um detetor da qualidade da fruta para utilização numa unidade de processamento. A fruta desloca-se num sistema de tapetes transportadores e, atualmente, os funcionários passam o tempo a verificar a fruta manualmente e a retirar a fruta não madura à medida que esta chega. Para reduzir os custos, o proprietário da unidade pretende automatizar o processo.

✅ Uma das tendências associadas ao crescimento da IoT (e da tecnologia em geral) é a substituição de trabalhos manuais por máquinas. Pesquise: quantos postos de trabalho se estima que serão eliminados pela IoT? Quantos novos postos de trabalho serão criados para construir dispositivos IoT?

Tem de criar um sistema que detete a fruta quando esta chega ao tapete transportador, a fotografe e a verifique com um modelo de IA executado no edge. Os resultados são depois enviados para a cloud para serem armazenados. Se a fruta não estiver madura, é enviada uma notificação para que possa ser retirada.

|   |   |
| - | - |
| **Entidades** | Detetor da fruta que chega ao tapete transportador<br>Câmara para fotografar e classificar a fruta<br>Dispositivo edge que executa o classificador<br>Dispositivo que notifica quando há fruta não madura |
| **Informações úteis** | Decidir verificar se a fruta está madura<br>Armazenar os resultados da classificação do grau de maturação<br>Determinar se é necessário alertar para a presença de fruta não madura |
| **Ações** | Enviar um comando para um dispositivo fotografar a fruta e verificá-la com um classificador de imagens<br>Enviar um comando para um dispositivo alertar que a fruta não está madura |

### Prototipar a sua aplicação

![Uma arquitetura IoT de referência para verificar a qualidade da fruta](../../../../../translated_images/pt-PT/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

O diagrama acima apresenta uma arquitetura de referência para esta aplicação protótipo.

* Um dispositivo IoT com um sensor de proximidade deteta a chegada da fruta. Envia uma mensagem para a cloud a indicar que foi detetada fruta.
* Uma aplicação sem servidor na cloud envia um comando para outro dispositivo tirar uma fotografia e classificar a imagem.
* Um dispositivo IoT com uma câmara tira uma fotografia e envia-a para um classificador de imagens executado no edge. Os resultados são depois enviados para a cloud.
* Uma aplicação sem servidor na cloud armazena estas informações para serem analisadas posteriormente, de modo a determinar que percentagem da fruta não está madura. Se a fruta não estiver madura, envia um comando para outro dispositivo IoT alertar os trabalhadores da fábrica através de um LED.

> 💁 Toda esta aplicação IoT poderia ser implementada num único dispositivo, com toda a lógica necessária para iniciar a classificação de imagens e controlar o LED integrada. Poderia utilizar o IoT Hub apenas para acompanhar o número de frutos não maduros detetados e configurar o dispositivo. Nesta lição, a aplicação é expandida para demonstrar os conceitos aplicáveis a aplicações IoT de grande escala.

No protótipo, vai implementar tudo isto num único dispositivo. Se estiver a utilizar um microcontrolador, utilizará um dispositivo edge separado para executar o classificador de imagens. Já aprendeu a maior parte do que precisa de saber para poder criar este sistema.

## Acionar a verificação da qualidade da fruta através de um sensor

O dispositivo IoT precisa de algum tipo de acionador que indique quando a fruta está pronta para ser classificada. Uma forma de o fazer é medir quando a fruta se encontra na posição certa no tapete transportador, medindo a distância até um sensor.

![Os sensores de proximidade enviam feixes laser para objetos, como bananas, e medem o tempo que o feixe demora a refletir-se de volta](../../../../../translated_images/pt-PT/proximity-sensor.f5cd752c77fb62fe.webp)

Os sensores de proximidade podem ser utilizados para medir a distância entre o sensor e um objeto. Normalmente, emitem um feixe de radiação eletromagnética, como um feixe laser ou luz infravermelha, e detetam a radiação refletida por um objeto. O tempo decorrido entre a emissão do feixe laser e o regresso do sinal pode ser utilizado para calcular a distância até ao sensor.

> 💁 É provável que já tenha utilizado sensores de proximidade sem se aperceber. A maioria dos smartphones desliga o ecrã quando os aproxima do ouvido, para evitar que termine acidentalmente uma chamada com o lóbulo da orelha. Isto funciona através de um sensor de proximidade que deteta um objeto perto do ecrã durante uma chamada e desativa as funções táteis até o telefone estar a uma certa distância.

### Tarefa — acionar a deteção da qualidade da fruta através de um sensor de distância

Siga o guia relevante para utilizar um sensor de proximidade e detetar um objeto com o seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-proximity.md)
* [Computador de placa única — Raspberry Pi](pi-proximity.md)
* [Computador de placa única — dispositivo virtual](virtual-device-proximity.md)

## Dados utilizados num detetor da qualidade da fruta

O protótipo do detetor de fruta tem vários componentes que comunicam entre si.

![Os componentes que comunicam entre si](../../../../../translated_images/pt-PT/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Um sensor de proximidade mede a distância até um pedaço de fruta e envia essa informação para o IoT Hub
* O comando para controlar a câmara, enviado pelo IoT Hub para o dispositivo com a câmara
* Os resultados da classificação de imagens, enviados para o IoT Hub
* O comando para controlar um LED e alertar quando a fruta não está madura, enviado pelo IoT Hub para o dispositivo com o LED

É aconselhável definir a estrutura destas mensagens antecipadamente, antes de desenvolver a aplicação.

> 💁 Quase todos os programadores experientes passaram, em algum momento da carreira, horas, dias ou até semanas a tentar resolver erros causados por diferenças entre os dados enviados e os dados esperados.

Por exemplo, se estiver a enviar informações sobre a temperatura, como definiria o JSON? Poderia ter um campo chamado `temperature`ou utilizar a abreviatura comum `temp`.

```json
{
    "temperature": 20.7
}
```

em comparação com:

```json
{
    "temp": 20.7
}
```

Também tem de considerar as unidades: a temperatura está em °C ou °F? Se estiver a medir a temperatura com um dispositivo de consumo e as unidades apresentadas forem alteradas, tem de garantir que as unidades enviadas para a cloud se mantêm consistentes.

✅ Pesquise: de que forma os problemas com unidades levaram $à queda da Mars Climate Orbiter, que custou 125 milhões?

Pense nos dados enviados pelo detetor da qualidade da fruta. Como definiria cada mensagem? Onde analisaria os dados e tomaria decisões sobre que dados enviar?

Por exemplo, como acionar a classificação de imagens utilizando o sensor de proximidade? O dispositivo IoT mede a distância, mas onde é tomada a decisão? O dispositivo decide que a fruta está suficientemente próxima e envia uma mensagem ao IoT Hub para acionar a classificação? Ou envia as medições de proximidade e deixa o IoT Hub decidir?

A resposta a perguntas como esta é: depende. Cada caso de utilização é diferente. Por isso, enquanto programador IoT, tem de compreender o sistema que está a criar, a forma como é utilizado e os dados que são detetados.

* Se a decisão for tomada pelo IoT Hub, terá de enviar várias medições de distância.
* Se enviar demasiadas mensagens, os custos do IoT Hub e a largura de banda necessária aos dispositivos IoT aumentam (sobretudo numa fábrica com milhões de dispositivos). Além disso, o dispositivo poderá ficar mais lento.
* Se tomar a decisão no dispositivo, terá de disponibilizar uma forma de o configurar para ajustar o funcionamento da máquina.

## Utilizar dispositivos de programador para simular vários dispositivos IoT

Para criar o protótipo, terá de utilizar o seu kit de desenvolvimento IoT como se fossem vários dispositivos, enviando telemetria e respondendo a comandos.

### Simular vários dispositivos IoT num Raspberry Pi ou em hardware IoT virtual

Quando utiliza um computador de placa única, como um Raspberry Pi, pode executar várias aplicações ao mesmo tempo. Isto significa que pode simular vários dispositivos IoT criando várias aplicações, uma por cada «dispositivo IoT». Por exemplo, pode implementar cada dispositivo num ficheiro Python separado e executar os ficheiros em sessões de terminal diferentes.

> 💁 Tenha em atenção que alguns componentes de hardware não funcionarão se forem acedidos simultaneamente por várias aplicações.

### Simular vários dispositivos num microcontrolador

É mais complicado simular vários dispositivos com microcontroladores. Ao contrário dos computadores de placa única, não é possível executar várias aplicações ao mesmo tempo. Tem de incluir toda a lógica dos vários dispositivos IoT separados numa única aplicação.

Eis algumas sugestões para facilitar este processo:

* Crie uma ou mais classes por dispositivo IoT — por exemplo, classes chamadas `DistanceSensor`, `ClassifierCamera`, `LEDController`. Cada uma pode ter os seus próprios `setup` e `loop` chamados pela função principal `setup` e `loop` funções.
* Trate os comandos num único local e encaminhe-os para a classe do dispositivo relevante, conforme necessário.
* Na função `loop` , terá de considerar o intervalo de tempo de cada dispositivo. Por exemplo, se tiver uma classe de dispositivo que precisa de processar dados a cada 10 segundos e outra que precisa de processar dados a cada 1 segundo, então, na função `loop` , utilize um atraso de 1 segundo. Cada chamada a `loop` aciona o código relevante para o dispositivo que precisa de processar dados a cada segundo. Utilize um contador para contar cada ciclo e processe o outro dispositivo quando o contador chegar a 10 (; depois, reponha o contador a zero).

## Passar à produção

O protótipo servirá de base para um sistema de produção final. Algumas das diferenças ao passar à produção seriam:

* Componentes robustos — utilização de hardware concebido para suportar o ruído, o calor, as vibrações e as tensões de uma fábrica.
* Utilização de comunicações internas — alguns dos componentes comunicariam diretamente, evitando o percurso pela nuvem e enviando dados para a nuvem apenas para serem armazenados. A forma de o fazer depende da configuração da fábrica, podendo recorrer a comunicações diretas ou executar parte do serviço IoT na periferia, através de um dispositivo de gateway.
* Opções de configuração — cada fábrica e cada caso de utilização são diferentes, pelo que o hardware teria de ser configurável. Por exemplo, o sensor de proximidade poderá ter de detetar diferentes frutos a diferentes distâncias. Em vez de codificar diretamente a distância que desencadeia a classificação, seria preferível permitir a sua configuração através da nuvem, por exemplo, utilizando um gémeo do dispositivo
* Remoção automatizada de frutos — em vez de um LED que avisa que o fruto não está maduro, dispositivos automatizados removê-lo-iam.

✅ Pesquise: Em que outros aspetos difeririam os dispositivos de produção dos kits de desenvolvimento?

---

## 🚀 Desafio

Nesta lição, aprendeu alguns dos conceitos necessários para saber como arquitetar um sistema IoT. Recorde os projetos anteriores. Como se enquadrariam na arquitetura de referência apresentada acima?

Escolha um dos projetos realizados até agora e pense na conceção de uma solução mais complexa, que reúna várias capacidades para além das abordadas nos projetos. Desenhe a arquitetura e pense em todos os dispositivos e serviços de que precisaria.

Por exemplo — um dispositivo de localização de veículos que combine GPS com sensores para monitorizar aspetos como as temperaturas num camião frigorífico, os períodos em que o motor está ligado ou desligado e a identidade do condutor. Que dispositivos e serviços estão envolvidos? Que dados são transmitidos? Que aspetos de segurança e privacidade devem ser considerados?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Revisão e estudo autónomo

* Leia mais sobre a arquitetura IoT na [documentação da arquitetura de referência do Azure IoT na documentação da Microsoft](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Leia mais sobre os gémeos de dispositivos na [documentação sobre como compreender e utilizar gémeos de dispositivos no IoT Hub, na documentação da Microsoft](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Leia sobre o OPC-UA, um protocolo de comunicação entre máquinas utilizado na automação industrial, na [página do OPC-UA na Wikipédia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Trabalho prático

[Crie um detetor da qualidade dos frutos](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->