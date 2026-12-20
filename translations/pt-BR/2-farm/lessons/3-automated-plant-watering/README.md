# Irrigação automatizada de plantas

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi apresentada como parte da série [Projeto 2 de IoT para iniciantes — Agricultura digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) do [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Irrigação automatizada de plantas com tecnologia IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introdução

Na última lição, você aprendeu a monitorar a umidade do solo. Nesta lição, você aprenderá a criar os principais componentes de um sistema de irrigação automatizado que responde à umidade do solo. Você também aprenderá sobre temporização: como os sensores podem levar algum tempo para responder às mudanças e como os atuadores podem levar tempo para alterar as propriedades medidas pelos sensores.

Nesta lição, abordaremos:

* [Controlar dispositivos de alta potência com um dispositivo IoT de baixa potência](#control-high-power-devices-from-a-low-power-iot-device)
* [Controlar um relé](#control-a-relay)
* [Controlar sua planta por MQTT](#control-a-relay)
* [Temporização de sensores e atuadores](#sensor-and-actuator-timing)
* [Adicionar temporização ao servidor de controle da planta](#add-timing-to-your-plant-control-server)

## Controlar dispositivos de alta potência com um dispositivo IoT de baixa potência

Dispositivos IoT usam baixa tensão. Embora isso seja suficiente para sensores e atuadores de baixa potência, como LEDs, é pouco para controlar equipamentos maiores, como uma bomba de água usada para irrigação. Mesmo as bombas pequenas que você poderia usar para plantas domésticas consomem corrente demais para um kit de desenvolvimento IoT e queimariam a placa.

> 🎓 A corrente, medida em ampères (A), é a quantidade de eletricidade que passa por um circuito. A tensão fornece o impulso; a corrente indica quanto está sendo impulsionado. Você pode ler mais sobre corrente na página da [corrente elétrica na Wikipédia](https://wikipedia.org/wiki/Electric_current).

A solução é conectar a bomba a uma fonte de alimentação externa e usar um atuador para ligar a bomba, de forma semelhante a como você acenderia uma luz. É necessária uma quantidade minúscula de energia (na forma de energia do seu corpo) para que seu dedo acione um interruptor, conectando a luz à eletricidade da rede, que opera entre 110 V e/240 V.

![Um interruptor acende uma luz](../../../../../translated_images/pt-BR/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Eletricidade da rede](https://wikipedia.org/wiki/Mains_electricity) é a eletricidade fornecida a residências e empresas por meio da infraestrutura nacional em muitas partes do mundo.

✅ Dispositivos IoT geralmente podem fornecer 3,3 V ou 5 V, com corrente inferior a 1 ampère (1 A) de corrente. Compare isso com a eletricidade da rede, que normalmente opera a 230 V (120 V na América do Norte e 100 V no Japão), e pode fornecer energia para dispositivos que consomem 30 A.

Há vários atuadores capazes de fazer isso, incluindo dispositivos mecânicos que podem ser acoplados a interruptores existentes e que imitam um dedo ao acioná-los. O mais popular é o relé.

### Relés

Um relé é um interruptor eletromecânico que converte um sinal elétrico em um movimento mecânico que aciona um interruptor. O componente principal de um relé é um eletroímã.

> 🎓 [Eletroímãs](https://wikipedia.org/wiki/Electromagnet) são ímãs criados pela passagem de eletricidade por uma bobina de fio. Quando a eletricidade é ligada, a bobina se magnetiza. Quando a eletricidade é desligada, a bobina perde seu magnetismo.

![Quando ligado, o eletroímã cria um campo magnético que aciona o interruptor do circuito de saída](../../../../../translated_images/pt-BR/relay-on.4db16a0fd6b66926.webp)

Em um relé, um circuito de controle alimenta o eletroímã. Quando o eletroímã é ligado, ele atrai uma alavanca que move um interruptor, fechando um par de contatos e completando um circuito de saída.

![Quando desligado, o eletroímã não cria um campo magnético e desliga o interruptor do circuito de saída](../../../../../translated_images/pt-BR/relay-off.c34a178a2960fecd.webp)

Quando o circuito de controle é desligado, o eletroímã se desativa, liberando a alavanca e abrindo os contatos, o que desliga o circuito de saída. Relés são atuadores digitais: um sinal alto liga o relé e um sinal baixo o desliga.

O circuito de saída pode ser usado para alimentar equipamentos adicionais, como um sistema de irrigação. O dispositivo IoT pode ligar o relé, completando o circuito de saída que alimenta o sistema de irrigação e rega as plantas. Em seguida, o dispositivo IoT pode desligar o relé, cortando a alimentação do sistema de irrigação e interrompendo o fluxo de água.

![Um relé é ligado, acionando uma bomba que envia água para uma planta](../../../../../images/strawberry-pump.gif)

No vídeo acima, um relé é ligado. Um LED no relé acende para indicar que ele está ligado (algumas placas de relé têm LEDs que indicam se o relé está ligado ou desligado), e a bomba recebe energia, é acionada e bombeia água para uma planta.

> 💁 Os relés também podem ser usados para alternar entre dois circuitos de saída, em vez de apenas ligar e desligar um deles. Quando a alavanca se move, ela desloca um interruptor de modo que ele complete um circuito de saída diferente, geralmente compartilhando uma conexão de alimentação ou de terra.

✅ Pesquise: existem vários tipos de relés, que diferem, por exemplo, quanto a o circuito de controle ligar ou desligar o relé quando a alimentação é aplicada, ou quanto a terem vários circuitos de saída. Descubra mais sobre esses tipos.

Quando a alavanca se move, geralmente é possível ouvir o contato com o eletroímã, que produz um clique bem definido.

> 💁 É possível conectar um relé de modo que a conexão interrompa a alimentação do próprio relé, desligando-o; então, ele volta a receber energia e se liga novamente, e assim por diante. Isso faz com que o relé clique muito rapidamente, produzindo um zumbido. Esse era o funcionamento de algumas das primeiras campainhas elétricas.

### Alimentação do relé

O eletroímã não precisa de muita energia para ser ativado e puxar a alavanca; ele pode ser controlado usando a saída de 3,3 V ou 5 V de um kit de desenvolvimento IoT. O circuito de saída pode conduzir muito mais energia, dependendo do relé, inclusive a tensão da rede ou níveis ainda maiores para uso industrial. Assim, um kit de desenvolvimento IoT pode controlar um sistema de irrigação, desde uma pequena bomba para uma única planta até um enorme sistema industrial para uma fazenda comercial inteira.

![Um relé Grove com o circuito de controle, o circuito de saída e o relé identificados](../../../../../translated_images/pt-BR/grove-relay-labelled.293e068f5c3c2a19.webp)

A imagem acima mostra um relé Grove. O circuito de controle se conecta a um dispositivo IoT e liga ou desliga o relé usando 3,3 V ou 5 V. O circuito de saída tem dois terminais; qualquer um deles pode ser usado como alimentação ou terra. O circuito de saída suporta até 250 V a 10 A, o suficiente para vários dispositivos alimentados pela rede elétrica. Você também pode encontrar relés que suportam níveis de potência ainda maiores.

![Uma bomba conectada por meio de um relé](../../../../../translated_images/pt-BR/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na imagem acima, a alimentação chega a uma bomba por meio de um relé. Um fio vermelho conecta o terminal de +5 V de uma fonte de alimentação USB a um terminal do circuito de saída do relé, e outro fio vermelho conecta o outro terminal do circuito de saída à bomba. Um fio preto conecta a bomba ao terra da fonte de alimentação USB. Quando o relé é ligado, ele completa o circuito, enviando 5 V para a bomba e acionando-a.

## Controlar um relé

Você pode controlar um relé usando seu kit de desenvolvimento IoT.

### Tarefa — controlar um relé

Siga o guia relevante para controlar um relé usando seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-relay.md)
* [Computador de placa única — Raspberry Pi](pi-relay.md)
* [Computador de placa única — dispositivo virtual](virtual-device-relay.md)

## Controlar sua planta por MQTT

Até agora, seu relé é controlado diretamente pelo dispositivo IoT com base em uma única leitura da umidade do solo. Em um sistema de irrigação comercial, a lógica de controle é centralizada, permitindo tomar decisões sobre a irrigação com dados de vários sensores e alterar qualquer configuração em um único lugar. Para simular isso, você pode controlar o relé por MQTT.

### Tarefa — controlar o relé por MQTT

1. Adicione as bibliotecas MQTT relevantes, os/pacotes pip e o código ao seu `soil-moisture-sensor` projeto para se conectar ao MQTT. Defina o ID do cliente como `soilmoisturesensor_client` com seu ID como prefixo.

    > ⚠️ Se necessário, consulte [as instruções para se conectar ao MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Adicione o código relevante ao dispositivo para enviar telemetria com as configurações de umidade do solo. Na mensagem de telemetria, dê à propriedade o nome `soil_moisture`.

    > ⚠️ Se necessário, consulte [as instruções para enviar telemetria ao MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Crie um código de servidor local para assinar a telemetria e enviar um comando para controlar o relé, em uma pasta chamada `soil-moisture-sensor-server`. Dê à propriedade da mensagem de comando o nome `relay_on`, e defina o ID do cliente como `soilmoisturesensor_server` com seu ID como prefixo. Mantenha a mesma estrutura do código do servidor que você escreveu para o projeto 1, lição 4, pois você acrescentará mais conteúdo a esse código posteriormente nesta lição.

    > ⚠️ Se necessário, consulte [as instruções para enviar telemetria ao MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) e [enviar comandos por MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) no projeto 1, lição 4.

1. Adicione o código relevante ao dispositivo para controlar o relé com os comandos recebidos, usando a propriedade `relay_on` da mensagem. Envie true para `relay_on` se o `soil_moisture` for maior que 450; caso contrário, envie false, seguindo a mesma lógica que você adicionou anteriormente ao dispositivo IoT.

    > ⚠️ Se necessário, consulte [as instruções para responder a comandos do MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Você encontra esse código na pasta [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Verifique se o código está em execução no dispositivo e no servidor local e teste-o alterando os níveis de umidade do solo, seja mudando os valores enviados pelo sensor virtual, seja alterando a umidade do solo ao adicionar água ou retirar o sensor do solo.

## Temporização de sensores e atuadores

Na lição 3, você criou uma luz noturna: um LED que acende assim que um sensor de luz detecta pouca luminosidade. O sensor de luz detectou instantaneamente uma mudança nos níveis de luminosidade, e o dispositivo conseguiu responder rapidamente, limitado apenas pela duração do atraso na função `loop` ou no `while True:` loop. Como desenvolvedor de IoT, você nem sempre pode contar com um ciclo de resposta tão rápido.

### Temporização para a umidade do solo

Se você fez a última lição sobre umidade do solo usando um sensor físico, deve ter notado que a leitura da umidade levou alguns segundos para diminuir depois que você regou a planta. Isso não acontece porque o sensor é lento, mas porque a água leva tempo para se infiltrar no solo.

> 💁 Se você regou muito perto do sensor, talvez tenha visto a leitura cair rapidamente e depois subir de novo. Isso acontece porque a água perto do sensor se espalha pelo restante do solo, reduzindo a umidade do solo junto ao sensor.

![A leitura de umidade do solo, inicialmente em 658, não muda durante a rega; só cai para 320 depois que a água se infiltra no solo](../../../../../translated_images/pt-BR/soil-moisture-travel.a0e31af222cf1438.webp)

No diagrama acima, a leitura da umidade do solo é 658. A planta é regada, mas a leitura não muda imediatamente, pois a água ainda não chegou ao sensor. A rega pode até terminar antes que a água alcance o sensor e o valor diminua para refletir o novo nível de umidade.

Se você estivesse escrevendo código para controlar um sistema de irrigação por meio de um relé com base nos níveis de umidade do solo, precisaria levar esse atraso em consideração e incorporar uma temporização mais inteligente ao dispositivo IoT.

✅ Pense um pouco em como você poderia fazer isso.

### Controlar a temporização de sensores e atuadores

Imagine que você recebeu a tarefa de criar um sistema de irrigação para uma fazenda. Com base no tipo de solo, descobriu-se que o nível ideal de umidade do solo para as plantas cultivadas corresponde a uma leitura de tensão analógica entre 400 e 450.

Você poderia programar o dispositivo da mesma forma que a luz noturna: sempre que o sensor indicar mais de 450, ligar um relé para acionar uma bomba. O problema é que a água leva algum tempo para sair da bomba e atravessar o solo até chegar ao sensor. O sensor interromperá o fluxo de água quando detectar o nível 450, mas o nível continuará caindo enquanto a água bombeada se infiltra no solo. O resultado é desperdício de água e risco de danos às raízes.

✅ Lembre-se: água em excesso pode ser tão prejudicial para as plantas quanto água insuficiente e ainda desperdiça um recurso precioso.

A melhor solução é entender que há um atraso entre o acionamento do atuador e a mudança na propriedade lida pelo sensor. Isso significa que não só o sensor deve esperar um pouco antes de medir o valor novamente, como também o atuador precisa ficar desligado por um tempo antes da próxima medição do sensor.

Por quanto tempo o relé deve ficar ligado a cada vez? É melhor agir com cautela e ligar o relé por pouco tempo, depois esperar a água penetrar no solo e verificar novamente os níveis de umidade. Afinal, você sempre pode ligá-lo novamente para adicionar mais água, mas não pode remover água do solo.

> 💁 Esse tipo de controle de temporização é muito específico para o dispositivo IoT que você está desenvolvendo, para a propriedade que está medindo e para os sensores e atuadores usados.

![Uma planta de morango conectada à água por meio de uma bomba, com a bomba conectada a um relé. O relé e um sensor de umidade do solo na planta estão conectados a um Raspberry Pi](../../../../../translated_images/pt-BR/strawberry-with-pump.b410fc72ac6aabad.webp)

Por exemplo, tenho uma planta de morango com um sensor de umidade do solo e uma bomba controlada por um relé. Observei que, quando adiciono água, a leitura da umidade do solo leva cerca de 20 segundos para se estabilizar. Isso significa que preciso desligar o relé e esperar 20 segundos antes de verificar os níveis de umidade. Prefiro colocar água de menos a colocar água demais — sempre posso ligar a bomba novamente, mas não consigo tirar água da planta.

![Etapa 1: faça uma medição. Etapa 2: adicione água. Etapa 3: espere a água penetrar no solo. Etapa 4: faça uma nova medição](../../../../../translated_images/pt-BR/soil-moisture-delay.865f3fae206db01d.webp)

Isso significa que o melhor processo seria um ciclo de rega mais ou menos assim:

* Ligue a bomba por 5 segundos
* Espere 20 segundos
* Verifique a umidade do solo
* Se o nível ainda estiver acima do necessário, repita as etapas acima

5 segundos podem ser tempo demais para a bomba, especialmente se os níveis de umidade estiverem apenas um pouco acima do necessário. A melhor maneira de saber qual temporização usar é testá-la e depois ajustá-la com base nos dados do sensor, em um ciclo contínuo de feedback. Isso pode até levar a uma temporização mais granular, como ligar a bomba por 1s para cada 100 unidades acima do nível de umidade do solo necessário, em vez de usar um tempo fixo de 5 segundos.

✅ Pesquise: há outras considerações de temporização? A planta pode ser regada sempre que a umidade do solo estiver muito baixa ou há horários específicos do dia que são bons ou ruins para regar as plantas?

> 💁 As previsões do tempo também podem ser levadas em consideração ao controlar sistemas automatizados de rega em plantações ao ar livre. Se houver previsão de chuva, a rega pode ser suspensa até a chuva passar. Nesse momento, talvez o solo já esteja úmido o suficiente para não precisar de rega, o que é muito mais eficiente do que desperdiçar água regando pouco antes da chuva.

## Adicione temporização ao servidor de controle da planta

O código do servidor pode ser modificado para incluir o controle da temporização do ciclo de rega e aguardar a mudança dos níveis de umidade do solo. A lógica do servidor para controlar a temporização do relé é:

1. Mensagem de telemetria recebida
1. Verifique o nível de umidade do solo
1. Se estiver adequado, não faça nada. Se a leitura estiver muito alta (ou seja, se a umidade do solo estiver muito baixa) então:
    1. Envie um comando para ligar o relé
    1. Espere 5 segundos
    1. Envie um comando para desligar o relé
    1. Espere 20 segundos para que os níveis de umidade do solo se estabilizem

O ciclo de rega — o processo desde o recebimento da mensagem de telemetria até estar pronto para processar novamente os níveis de umidade do solo — leva cerca de 25 segundos. Estamos enviando os níveis de umidade do solo a cada 10 segundos, então há uma sobreposição: uma mensagem é recebida enquanto o servidor aguarda a estabilização dos níveis de umidade do solo, o que pode iniciar outro ciclo de rega.

Há duas opções para contornar isso:

* Altere o código do dispositivo IoT para enviar telemetria apenas a cada minuto; assim, o ciclo de rega será concluído antes do envio da próxima mensagem
* Cancele a inscrição na telemetria durante o ciclo de rega

A primeira opção nem sempre é uma boa solução para grandes fazendas. O agricultor pode querer registrar os níveis de umidade do solo enquanto o solo está sendo regado para analisá-los mais tarde, por exemplo, para acompanhar o fluxo de água em diferentes áreas da fazenda e orientar uma rega mais direcionada. A segunda opção é melhor: o código simplesmente ignora a telemetria quando não pode usá-la, mas ela continua disponível para outros serviços que possam estar inscritos nela.

> 💁 Os dados de IoT não são enviados de apenas um dispositivo para apenas um serviço. Em vez disso, muitos dispositivos podem enviar dados a um broker, e muitos serviços podem escutar os dados recebidos pelo broker. Por exemplo, um serviço pode escutar os dados de umidade do solo e armazená-los em um banco de dados para análise posterior. Outro serviço também pode escutar a mesma telemetria para controlar um sistema de irrigação.

### Tarefa — adicionar temporização ao servidor de controle da planta

Atualize o código do servidor para manter o relé ligado por 5 segundos e, em seguida, esperar 20 segundos.

1. Abra a `soil-moisture-sensor-server` pasta no VS Code, caso ainda não esteja aberta. Verifique se o ambiente virtual está ativado.

1. Abra o arquivo `app.py` arquivo

1. Adicione o código a seguir ao `app.py` arquivo, abaixo das importações existentes:

    ```python
    import threading
    ```

    Esta instrução importa `threading` das bibliotecas do Python; threading permite que o Python execute outro código enquanto aguarda.

1. Adicione o código a seguir antes da `handle_telemetry` função que processa as mensagens de telemetria recebidas pelo código do servidor:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Isso define por quanto tempo o relé deve ficar ligado (`water_time`)e por quanto tempo esperar antes de verificar a umidade do solo (`wait_time`).

1. Abaixo deste código, adicione o seguinte:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Este código define uma função chamada `send_relay_command` que envia um comando por MQTT para controlar o relé. A telemetria é criada como um dicionário e, em seguida, convertida em uma string JSON. O valor passado para `state` determina se o relé deve ficar ligado ou desligado.

1. Após a função `send_relay_code` adicione o código a seguir:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Isso define uma função para controlar o relé com base na temporização necessária. Ela começa cancelando a inscrição na telemetria para que as mensagens de umidade do solo não sejam processadas enquanto a rega estiver acontecendo. Em seguida, envia um comando para ligar o relé. Depois, espera o tempo definido em `water_time` antes de enviar um comando para desligar o relé. Por fim, espera os níveis de umidade do solo se estabilizarem durante `wait_time` segundos. Em seguida, volta a se inscrever na telemetria.

1. Altere a função `handle_telemetry` para o seguinte:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Este código verifica o nível de umidade do solo. Se ele for maior que 450, o solo precisa ser regado, então o código chama a função `control_relay` Essa função é executada em uma thread separada, em segundo plano.

1. Verifique se o dispositivo IoT está funcionando e execute este código. Altere os níveis de umidade do solo e observe o que acontece com o relé: ele deve ligar por 5 segundos e depois permanecer desligado por pelo menos 20 segundos, ligando novamente apenas se os níveis de umidade do solo não forem suficientes.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Uma boa maneira de testar isso em um sistema de irrigação simulado é usar solo seco e depois despejar água manualmente enquanto o relé estiver ligado, parando de despejar quando o relé desligar.

> 💁 Você encontra este código na pasta [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Se quiser usar uma bomba para montar um sistema de irrigação real, você pode usar uma [bomba de água de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) com uma [fonte de alimentação USB com terminal](https://www.adafruit.com/product/3628). Verifique se a alimentação da bomba está conectada por meio do relé.

---

## 🚀 Desafio

Você consegue pensar em outros dispositivos IoT ou elétricos que tenham um problema semelhante, em que os resultados do atuador demoram um pouco para chegar ao sensor? Provavelmente há alguns na sua casa ou escola.

* Quais propriedades eles medem?
* Quanto tempo leva para a propriedade mudar depois que um atuador é usado?
* É aceitável que a propriedade ultrapasse o valor necessário?
* Como ela pode voltar ao valor necessário, se preciso?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Revisão e estudo individual

* Leia mais sobre relés, incluindo seu uso histórico em centrais telefônicas, na [página da Wikipédia sobre relés](https://wikipedia.org/wiki/Relay).

## Tarefa

[Crie um ciclo de rega mais eficiente](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->