# Acionar a detecção da qualidade das frutas usando um sensor

![Visão geral ilustrada desta lição](../../../../../translated_images/pt-BR/lesson-18.92c32ed1d354caa5.webp)

> Esquema ilustrado por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introdução

Um aplicativo de IoT não é apenas um único dispositivo que captura dados e os envia para a nuvem. Na maioria das vezes, ele é composto por vários dispositivos que trabalham em conjunto para capturar dados do mundo físico usando sensores, tomar decisões com base nesses dados e interagir com o mundo físico por meio de atuadores ou visualizações.

Nesta lição, você aprenderá mais sobre como arquitetar aplicativos de IoT complexos, incorporando vários sensores e serviços de nuvem para analisar e armazenar dados, além de apresentar uma resposta por meio de um atuador. Você aprenderá a arquitetar um protótipo de sistema de controle da qualidade das frutas, incluindo o uso de sensores de proximidade para acionar o aplicativo de IoT e a arquitetura desse protótipo.

Nesta lição, abordaremos:

* [Arquitetar aplicativos de IoT complexos](#architect-complex-iot-applications)
* [Projetar um sistema de controle da qualidade das frutas](#design-a-fruit-quality-control-system)
* [Acionar a verificação da qualidade das frutas usando um sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Dados usados por um detector da qualidade das frutas](#data-used-for-a-fruit-quality-detector)
* [Usar dispositivos de desenvolvedor para simular vários dispositivos de IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Avançar para a produção](#moving-to-production)

> 🗑 Esta é a última lição deste projeto. Portanto, depois de concluir esta lição e a tarefa, não se esqueça de limpar os serviços de nuvem. Você precisará desses serviços para concluir a tarefa, então termine-a primeiro.
>
> Consulte [o guia para limpar seu projeto](../../../clean-up.md) se precisar de instruções sobre como fazer isso.

## Arquitetar aplicativos de IoT complexos

Os aplicativos de IoT são compostos por muitos componentes. Isso inclui uma variedade de elementos e de serviços de Internet.

Os aplicativos de IoT podem ser descritos como *dispositivos* (dispositivos) enviando dados que geram *insights*. Esses *insights* geram *ações* para aprimorar um negócio ou processo. Um exemplo é um motor (o dispositivo) que envia dados de temperatura. Esses dados são usados para avaliar se o motor está funcionando como esperado (o insight). O insight é usado para priorizar proativamente o cronograma de manutenção do motor (a ação).

* Diferentes dispositivos coletam diferentes tipos de dados.
* Os serviços de IoT geram insights a partir desses dados, às vezes complementando-os com dados de fontes adicionais.
* Esses insights orientam ações, incluindo o controle de atuadores nos dispositivos ou a visualização de dados.

### Arquitetura de referência de IoT

![Uma arquitetura de referência de IoT](../../../../../translated_images/pt-BR/iot-reference-architecture.2278b98b55c6d4e8.webp)

O diagrama acima mostra uma arquitetura de referência de IoT.

> 🎓 Uma *arquitetura de referência* é uma arquitetura de exemplo que você pode usar como referência ao projetar novos sistemas. Neste caso, se estivesse criando um novo sistema de IoT, poderia seguir a arquitetura de referência, substituindo os dispositivos e serviços pelos seus quando apropriado.

* **Dispositivos** são dispositivos que coletam dados de sensores e talvez interajam com serviços de borda para interpretar esses dados, como classificadores de imagens que interpretam dados de imagem. Os dados dos dispositivos são enviados para um serviço de IoT.
* **Insights** são gerados por aplicativos sem servidor ou por análises executadas sobre dados armazenados.
* **Ações** podem ser comandos enviados aos dispositivos ou visualizações de dados que permitem que as pessoas tomem decisões.

![Uma arquitetura de referência de IoT](../../../../../translated_images/pt-BR/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

O diagrama acima mostra alguns dos componentes e serviços abordados até agora nestas lições e como eles se conectam em uma arquitetura de referência de IoT.

* **Dispositivos** - você escreveu código para dispositivos que captura dados de sensores e analisa imagens usando o Custom Vision, tanto na nuvem quanto em um dispositivo de borda. Esses dados foram enviados para o IoT Hub.
* **Insights** - você usou o Azure Functions para responder a mensagens enviadas para um IoT Hub e armazenou dados no Azure Storage para análise posterior.
* **Ações** - você controlou atuadores com base em decisões tomadas na nuvem e em comandos enviados aos dispositivos, além de visualizar dados usando o Azure Maps.


✅ Pense em outros dispositivos de IoT que você já usou, como eletrodomésticos inteligentes. Quais são os dispositivos, insights e ações envolvidos nesse dispositivo e no software dele?

Esse padrão pode ser ampliado ou reduzido conforme necessário, adicionando mais dispositivos e serviços.

### Dados e segurança

Ao definir a arquitetura do seu sistema, você precisa considerar constantemente os dados e a segurança.

* Quais dados o dispositivo envia e recebe?
* Como esses dados devem ser protegidos?
* Como o acesso ao dispositivo e ao serviço de nuvem deve ser controlado?

✅ Pense na segurança dos dados de qualquer dispositivo de IoT que você tenha. Que parte desses dados é pessoal e deve ser mantida em sigilo, tanto durante a transmissão quanto quando armazenada? Quais dados não devem ser armazenados?

## Projetar um sistema de controle da qualidade das frutas

Agora, vamos aplicar esta ideia de dispositivos, insights e ações ao nosso detector da qualidade das frutas para projetar um aplicativo completo, de ponta a ponta.

Imagine que você recebeu a tarefa de criar um detector da qualidade das frutas para ser usado em uma unidade de processamento. As frutas passam por um sistema de esteiras, onde atualmente os funcionários dedicam tempo a verificar cada fruta manualmente e retirar as que não estão maduras quando elas chegam. Para reduzir os custos, o proprietário da unidade quer um sistema automatizado.

✅ Uma das tendências com o crescimento da IoT (e da tecnologia em geral) é a substituição de trabalhos manuais por máquinas. Pesquise: quantos empregos devem desaparecer por causa da IoT? Quantos novos empregos serão criados para desenvolver dispositivos de IoT?

Você precisa criar um sistema que detecte as frutas quando elas chegam à esteira, fotografe-as e as verifique usando um modelo de IA executado na borda. Em seguida, os resultados são enviados à nuvem para serem armazenados e, se a fruta não estiver madura, uma notificação é emitida para que ela possa ser retirada.

|   |   |
| - | - |
| **Dispositivos** | Detector da chegada de frutas na esteira<br>Câmera para fotografar e classificar as frutas<br>Dispositivo de borda que executa o classificador<br>Dispositivo para notificar sobre frutas não maduras |
| **Insights** | Decidir verificar o grau de maturação da fruta<br>Armazenar os resultados da classificação do grau de maturação<br>Determinar se é necessário alertar sobre frutas não maduras |
| **Ações** | Enviar um comando a um dispositivo para fotografar a fruta e verificá-la com um classificador de imagens<br>Enviar um comando a um dispositivo para alertar que a fruta não está madura |

### Criar um protótipo do seu aplicativo

![Uma arquitetura de referência de IoT para verificar a qualidade das frutas](../../../../../translated_images/pt-BR/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

O diagrama acima mostra uma arquitetura de referência para este aplicativo de protótipo.

* Um dispositivo de IoT com um sensor de proximidade detecta a chegada de uma fruta. Ele envia uma mensagem à nuvem informando que uma fruta foi detectada.
* Um aplicativo sem servidor na nuvem envia um comando a outro dispositivo para tirar uma foto e classificar a imagem.
* Um dispositivo de IoT com uma câmera tira uma foto e a envia para um classificador de imagens executado na borda. Em seguida, os resultados são enviados à nuvem.
* Um aplicativo sem servidor na nuvem armazena essas informações para que sejam analisadas posteriormente, permitindo verificar qual porcentagem das frutas não está madura. Se a fruta não estiver madura, ele envia um comando a outro dispositivo de IoT para alertar os funcionários da fábrica por meio de um LED.

> 💁 Todo este aplicativo de IoT poderia ser implementado em um único dispositivo, com toda a lógica para iniciar a classificação de imagens e controlar o LED integrada a ele. Ele poderia usar um IoT Hub apenas para acompanhar a quantidade de frutas não maduras detectadas e configurar o dispositivo. Nesta lição, o aplicativo foi expandido para demonstrar os conceitos de aplicativos de IoT em grande escala.

No protótipo, você implementará tudo isso em um único dispositivo. Se estiver usando um microcontrolador, usará um dispositivo de borda separado para executar o classificador de imagens. Você já aprendeu a maior parte do que precisa para criar esse sistema.

## Acionar a verificação da qualidade das frutas usando um sensor

O dispositivo de IoT precisa de algum tipo de acionador para indicar quando a fruta está pronta para ser classificada. Uma forma de fazer isso é medir quando a fruta está na posição correta na esteira, medindo a distância até um sensor.

![Sensores de proximidade emitem feixes de laser em objetos, como bananas, e medem quanto tempo leva para o feixe retornar](../../../../../translated_images/pt-BR/proximity-sensor.f5cd752c77fb62fe.webp)

Sensores de proximidade podem ser usados para medir a distância entre o sensor e um objeto. Geralmente, eles emitem um feixe de radiação eletromagnética, como um feixe de laser ou luz infravermelha, e detectam a radiação refletida por um objeto. O tempo entre a emissão do feixe de laser e o retorno do sinal pode ser usado para calcular a distância até o sensor.

> 💁 Você provavelmente já usou sensores de proximidade sem saber. A maioria dos smartphones desliga a tela quando você os aproxima do ouvido, para evitar que o lóbulo da orelha encerre uma ligação por acidente. Isso funciona por meio de um sensor de proximidade que detecta um objeto perto da tela durante uma ligação e desativa os recursos de toque até que o telefone esteja a certa distância.

### Tarefa - acionar a detecção da qualidade das frutas com um sensor de distância

Siga o guia relevante para usar um sensor de proximidade e detectar um objeto com seu dispositivo de IoT:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Computador de placa única - Raspberry Pi](pi-proximity.md)
* [Computador de placa única - dispositivo virtual](virtual-device-proximity.md)

## Dados usados por um detector da qualidade das frutas

O protótipo do detector de frutas tem vários componentes que se comunicam entre si.

![Os componentes que se comunicam entre si](../../../../../translated_images/pt-BR/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Um sensor de proximidade mede a distância até uma fruta e envia essa informação ao IoT Hub
* O comando para controlar a câmera é enviado do IoT Hub ao dispositivo com a câmera
* Os resultados da classificação de imagens são enviados ao IoT Hub
* O comando para controlar um LED e alertar quando a fruta não está madura é enviado do IoT Hub ao dispositivo com o LED

É recomendável definir a estrutura dessas mensagens antecipadamente, antes de desenvolver o aplicativo.

> 💁 Quase todo desenvolvedor experiente já passou, em algum momento da carreira, horas, dias ou até semanas tentando encontrar bugs causados por diferenças entre os dados enviados e os dados esperados.

Por exemplo, se você estiver enviando informações de temperatura, como definiria o JSON? Você poderia ter um campo chamado `temperature`, ou usar a abreviação comum `temp`.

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

Você também precisa considerar as unidades: a temperatura está em °C ou °F? Se você estiver medindo a temperatura com um dispositivo de consumo e a unidade exibida mudar, precisará garantir que as unidades enviadas à nuvem permaneçam consistentes.

✅ Pesquise: como problemas com unidades fizeram a sonda $Mars Climate Orbiter, de 125 milhões, cair?

Pense nos dados enviados pelo detector da qualidade das frutas. Como você definiria cada mensagem? Onde analisaria os dados e tomaria decisões sobre quais dados enviar?

Por exemplo, ao acionar a classificação de imagens usando o sensor de proximidade. O dispositivo de IoT mede a distância, mas onde a decisão é tomada? O dispositivo decide que a fruta está perto o suficiente e envia uma mensagem para instruir o IoT Hub a iniciar a classificação? Ou envia as medições de proximidade e deixa o IoT Hub decidir?

A resposta a perguntas como essa é: depende. Cada caso de uso é diferente. Por isso, como desenvolvedor de IoT, você precisa entender o sistema que está criando, como ele é usado e quais dados estão sendo detectados.

* Se a decisão for tomada pelo IoT Hub, você precisará enviar várias medições de distância.
* Se você enviar mensagens demais, o custo do IoT Hub e a largura de banda necessária para seus dispositivos de IoT aumentarão (especialmente em uma fábrica com milhões de dispositivos). Isso também pode deixar seu dispositivo mais lento.
* Se você tomar a decisão no dispositivo, precisará fornecer uma maneira de configurá-lo para ajustar a máquina com precisão.

## Usar dispositivos de desenvolvedor para simular vários dispositivos de IoT

Para criar seu protótipo, você precisará fazer com que seu kit de desenvolvimento de IoT funcione como vários dispositivos, enviando telemetria e respondendo a comandos.

### Simular vários dispositivos de IoT em um Raspberry Pi ou hardware de IoT virtual

Ao usar um computador de placa única, como um Raspberry Pi, você pode executar vários aplicativos ao mesmo tempo. Isso significa que é possível simular vários dispositivos de IoT criando vários aplicativos, um para cada 'dispositivo de IoT'. Por exemplo, você pode implementar cada dispositivo em um arquivo Python separado e executá-los em sessões de terminal diferentes.

> 💁 Lembre-se de que alguns hardwares não funcionarão quando forem acessados por vários aplicativos em execução simultânea.

### Simular vários dispositivos em um microcontrolador

É mais complicado simular vários dispositivos com microcontroladores. Ao contrário dos computadores de placa única, eles não podem executar vários aplicativos ao mesmo tempo. Você precisa incluir toda a lógica de todos os dispositivos de IoT separados em um único aplicativo.

Algumas sugestões para facilitar esse processo:

* Crie uma ou mais classes para cada dispositivo IoT — por exemplo, classes chamadas `DistanceSensor`, `ClassifierCamera`, `LEDController`. Cada uma pode ter seus próprios `setup` e `loop` métodos chamados pela função principal `setup` e `loop` funções.
* Gerencie os comandos em um único lugar e direcione-os para a classe de dispositivo relevante conforme necessário.
* Na função principal `loop` , você precisará considerar o intervalo de tempo de cada dispositivo. Por exemplo, se você tiver uma classe de dispositivo que precisa ser processada a cada 10 segundos e outra que precisa ser processada a cada 1 segundo, então, na sua função principal, `loop` use um atraso de 1 segundo. Cada `loop` chamada aciona o código relevante para o dispositivo que precisa ser processado a cada segundo. Use um contador para contar cada loop e processe o outro dispositivo quando o contador chegar a 10 (e, em seguida, zere o contador).

## Passando para a produção

O protótipo servirá de base para um sistema de produção final. Algumas das diferenças ao passar para a produção seriam:

* Componentes robustos — uso de hardware projetado para suportar o ruído, o calor, a vibração e o desgaste de uma fábrica.
* Uso de comunicações internas — alguns componentes se comunicariam diretamente, evitando a passagem pela nuvem e enviando dados à nuvem apenas para armazenamento. A forma de fazer isso depende da configuração da fábrica, com comunicações diretas ou com a execução de parte do serviço de IoT na borda usando um dispositivo de gateway.
* Opções de configuração — cada fábrica e caso de uso são diferentes, então o hardware precisaria ser configurável. Por exemplo, o sensor de proximidade talvez precise detectar frutas diferentes a distâncias diferentes. Em vez de codificar a distância que aciona a classificação, você poderia configurar isso pela nuvem, por exemplo, usando um gêmeo do dispositivo
* Remoção automatizada de frutas — em vez de um LED para alertar que uma fruta está verde, dispositivos automatizados a removeriam.

✅ Pesquise: De que outras maneiras os dispositivos de produção seriam diferentes dos kits de desenvolvimento?

---

## 🚀 Desafio

Nesta lição, você aprendeu alguns dos conceitos necessários para saber como projetar a arquitetura de um sistema de IoT. Pense nos projetos anteriores. Como eles se encaixariam na arquitetura de referência mostrada acima?

Escolha um dos projetos feitos até agora e pense no projeto de uma solução mais complexa que reúna vários recursos além dos abordados nos projetos. Desenhe a arquitetura e pense em todos os dispositivos e serviços necessários.

Por exemplo: um dispositivo de rastreamento de veículos que combina GPS com sensores para monitorar aspectos como as temperaturas em um caminhão refrigerado, os horários em que o motor é ligado e desligado e a identidade do motorista. Quais são os dispositivos envolvidos, os serviços envolvidos, os dados transmitidos e as considerações de segurança e privacidade?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Revisão e estudo individual

* Leia mais sobre arquitetura de IoT na [documentação da arquitetura de referência do Azure IoT na documentação da Microsoft](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Leia mais sobre gêmeos de dispositivo na [documentação sobre como entender e usar gêmeos de dispositivo no IoT Hub, na documentação da Microsoft](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Leia sobre OPC-UA, um protocolo de comunicação entre máquinas usado na automação industrial, na [página da OPC-UA na Wikipédia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Tarefa

[Crie um detector de qualidade de frutas](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->