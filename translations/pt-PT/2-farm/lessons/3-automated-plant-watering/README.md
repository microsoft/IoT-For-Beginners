# Rega automática de plantas

![Resumo visual desta lição](../../../../../translated_images/pt-PT/lesson-7.30b5f577d3cb8e03.webp)

> Resumo visual de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Esta lição foi lecionada no âmbito da série [IoT para Principiantes — Projeto 2: Agricultura Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) da [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Rega automática de plantas com IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introdução

Na última lição, aprendeste a monitorizar a humidade do solo. Nesta lição, vais aprender a construir os componentes principais de um sistema de rega automática que reage à humidade do solo. Também vais aprender sobre temporização: os sensores podem demorar algum tempo a reagir a alterações e os atuadores podem demorar algum tempo a alterar as propriedades que os sensores medem.

Nesta lição, vamos abordar:

* [Controlar dispositivos de alta potência a partir de um dispositivo IoT de baixa potência](#control-high-power-devices-from-a-low-power-iot-device)
* [Controlar um relé](#control-a-relay)
* [Controlar a planta através de MQTT](#control-a-relay)
* [Temporização de sensores e atuadores](#sensor-and-actuator-timing)
* [Adicionar temporização ao servidor de controlo da planta](#add-timing-to-your-plant-control-server)

## Controlar dispositivos de alta potência a partir de um dispositivo IoT de baixa potência

Os dispositivos IoT utilizam baixa tensão. Embora seja suficiente para sensores e atuadores de baixa potência, como LEDs, é demasiado baixa para controlar equipamentos maiores, como uma bomba de água usada para rega. Mesmo as bombas pequenas que poderias usar para plantas de interior consomem demasiada corrente para um kit de desenvolvimento IoT e queimariam a placa.

> 🎓 A corrente, medida em amperes (A), é a quantidade de eletricidade que atravessa um circuito. A tensão é o que a impulsiona; a corrente é a quantidade impulsionada. Podes ler mais sobre corrente na página da [corrente elétrica na Wikipédia](https://wikipedia.org/wiki/Electric_current).

A solução consiste em ligar uma bomba a uma fonte de alimentação externa e usar um atuador para a ligar, de forma semelhante a como ligarias uma luz. Para o teu dedo acionar um interruptor, é necessária uma quantidade ínfima de energia (sob a forma de energia do teu corpo) , e isso liga a luz à eletricidade da rede, que funciona a 110 V/ou 240 V.

![Um interruptor de luz liga a alimentação de uma luz](../../../../../translated_images/pt-PT/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Eletricidade da rede](https://wikipedia.org/wiki/Mains_electricity) é a eletricidade fornecida a casas e empresas através da infraestrutura nacional em muitas partes do mundo.

✅ Os dispositivos IoT costumam fornecer 3,3 V ou 5 V, com uma corrente inferior a 1 ampere (1 A) de corrente. Compara estes valores com os da eletricidade da rede, que funciona geralmente a 230 V ((120 V na América do Norte e 100 V no Japão))e pode alimentar dispositivos que consomem 30 A.

Há vários atuadores que podem fazer isto, incluindo dispositivos mecânicos que podes instalar em interruptores existentes para os acionar como se fosse um dedo. O mais popular é o relé.

### Relés

Um relé é um interruptor eletromecânico que converte um sinal elétrico num movimento mecânico que aciona um interruptor. O elemento principal de um relé é um eletroíman.

> 🎓 [Os eletroímanes](https://wikipedia.org/wiki/Electromagnet) são ímanes criados ao fazer passar eletricidade por uma bobina de fio. Quando a eletricidade é ligada, a bobina fica magnetizada. Quando a eletricidade é desligada, a bobina perde o magnetismo.

![Quando está ligado, o eletroíman cria um campo magnético que aciona o interruptor do circuito de saída](../../../../../translated_images/pt-PT/relay-on.4db16a0fd6b66926.webp)

Num relé, um circuito de controlo alimenta o eletroíman. Quando este está ligado, atrai uma alavanca que move um interruptor, fechando um par de contactos e completando um circuito de saída.

![Quando está desligado, o eletroíman não cria um campo magnético e desliga o interruptor do circuito de saída](../../../../../translated_images/pt-PT/relay-off.c34a178a2960fecd.webp)

Quando o circuito de controlo está desligado, o eletroíman desliga-se, libertando a alavanca e abrindo os contactos, o que desliga o circuito de saída. Os relés são atuadores digitais: um sinal alto liga o relé e um sinal baixo desliga-o.

O circuito de saída pode ser usado para alimentar equipamento adicional, como um sistema de rega. O dispositivo IoT pode ligar o relé, completando o circuito de saída que alimenta o sistema de rega e rega as plantas. Em seguida, pode desligar o relé, cortando a alimentação do sistema e interrompendo a rega.

![Um relé a ligar uma bomba que envia água para uma planta](../../../../../images/strawberry-pump.gif)

No vídeo acima, um relé é ligado. Um LED no relé acende-se para indicar que está ligado (algumas placas de relé têm LEDs que indicam se o relé está ligado ou desligado), e a bomba recebe energia, liga-se e bombeia água para uma planta.

> 💁 Os relés também podem ser usados para alternar entre dois circuitos de saída, em vez de ligar e desligar um só. À medida que a alavanca se move, desloca um interruptor de modo a completar um circuito de saída diferente, geralmente partilhando uma ligação de alimentação comum ou uma ligação comum à terra.

✅ Pesquisa: Existem vários tipos de relés, que diferem, por exemplo, no facto de o circuito de controlo ligar ou desligar o relé quando recebe alimentação, ou de terem vários circuitos de saída. Descobre mais sobre estes tipos.

Quando a alavanca se move, geralmente ouve-se o contacto com o eletroíman como um estalido bem definido.

> 💁 É possível ligar um relé de modo que a ligação estabelecida interrompa a alimentação do próprio relé, desligando-o. Isso faz com que volte a alimentar-se e a ligar-se, e assim sucessivamente. O relé clica então muito depressa, produzindo um zumbido. Foi assim que funcionavam algumas das primeiras campainhas elétricas.

### Alimentação dos relés

O eletroíman não precisa de muita energia para se ativar e atrair a alavanca; pode ser controlado com a saída de 3,3 V ou 5 V de um kit de desenvolvimento IoT. O circuito de saída pode transportar muito mais energia, dependendo do relé, incluindo a tensão da rede ou até níveis de potência superiores, para uso industrial. Assim, um kit de desenvolvimento IoT pode controlar um sistema de rega, desde uma pequena bomba para uma única planta até um enorme sistema industrial para uma exploração agrícola comercial inteira.

![Um relé Grove com o circuito de controlo, o circuito de saída e o relé identificados](../../../../../translated_images/pt-PT/grove-relay-labelled.293e068f5c3c2a19.webp)

A imagem acima mostra um relé Grove. O circuito de controlo liga-se a um dispositivo IoT e liga ou desliga o relé usando 3,3 V ou 5 V. O circuito de saída tem dois terminais; qualquer um deles pode ser usado para a alimentação ou para a ligação à terra. O circuito de saída suporta até 250 V a 10 A, o suficiente para vários dispositivos alimentados pela rede. Também existem relés que suportam níveis de potência ainda mais elevados.

![Uma bomba ligada através de um relé](../../../../../translated_images/pt-PT/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na imagem acima, a alimentação chega a uma bomba através de um relé. Um fio vermelho liga o terminal de +5 V de uma fonte de alimentação USB a um dos terminais do circuito de saída do relé, e outro fio vermelho liga o outro terminal do circuito de saída à bomba. Um fio preto liga a bomba à ligação à terra da fonte de alimentação USB. Quando o relé se liga, completa o circuito e envia 5 V para a bomba, ligando-a.

## Controlar um relé

Podes controlar um relé a partir do teu kit de desenvolvimento IoT.

### Tarefa — controlar um relé

Segue o guia adequado para controlar um relé com o teu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-relay.md)
* [Computador de placa única — Raspberry Pi](pi-relay.md)
* [Computador de placa única — dispositivo virtual](virtual-device-relay.md)

## Controlar a planta através de MQTT

Até agora, o relé é controlado diretamente pelo dispositivo IoT com base numa única leitura da humidade do solo. Num sistema de rega comercial, a lógica de controlo é centralizada, o que permite tomar decisões sobre a rega com base em dados de vários sensores e alterar qualquer configuração num único local. Para simular esta situação, podes controlar o relé através de MQTT.

### Tarefa — controlar o relé através de MQTT

1. Adiciona as bibliotecas MQTT adequadas,/os pacotes pip e o código ao teu `soil-moisture-sensor` projeto para te ligares ao MQTT. Define o ID de cliente como `soilmoisturesensor_client` com o teu ID como prefixo.

    > ⚠️ Se precisares, consulta [as instruções para ligar ao MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Adiciona o código adequado ao dispositivo para enviar telemetria com as definições de humidade do solo. Na mensagem de telemetria, dá à propriedade o nome `soil_moisture`.

    > ⚠️ Se precisares, consulta [as instruções para enviar telemetria para o MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Cria código para um servidor local que subscreva a telemetria e envie um comando para controlar o relé, numa pasta chamada `soil-moisture-sensor-server`. Dá à propriedade da mensagem de comando o nome `relay_on`e define o ID de cliente como `soilmoisturesensor_server` com o teu ID como prefixo. Mantém a mesma estrutura do código do servidor que escreveste para o projeto 1, lição 4, pois vais acrescentar código a este mais à frente nesta lição.

    > ⚠️ Se precisares, consulta [as instruções para enviar telemetria para o MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) e [enviar comandos através de MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) no projeto 1, lição 4.

1. Adiciona o código adequado ao dispositivo para controlar o relé com os comandos recebidos, usando a propriedade `relay_on` da mensagem. Envia true para `relay_on` se o `soil_moisture` for superior a 450; caso contrário, envia false, tal como na lógica que adicionaste anteriormente ao dispositivo IoT.

    > ⚠️ Se precisares, consulta [as instruções para responder a comandos recebidos através de MQTT no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Podes encontrar este código na pasta [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Certifica-te de que o código está em execução no dispositivo e no servidor local e testa-o alterando os níveis de humidade do solo. Podes alterar os valores enviados pelo sensor virtual ou alterar a humidade do solo adicionando água ou retirando o sensor do solo.

## Temporização de sensores e atuadores

Na lição 3, construíste uma luz noturna: um LED que se acende assim que um sensor de luz deteta um nível baixo de luminosidade. O sensor detetava instantaneamente uma alteração nos níveis de luz e o dispositivo conseguia reagir rapidamente, limitado apenas pela duração do atraso na função `loop` ou no `while True:` . Enquanto programador de IoT, nem sempre podes contar com um ciclo de resposta tão rápido.

### Temporização da humidade do solo

Se fizeste a última lição sobre humidade do solo com um sensor físico, deves ter reparado que a leitura da humidade do solo demorou alguns segundos a baixar depois de regares a planta. Não é por o sensor ser lento, mas porque a água demora a atravessar o solo.

> 💁 Se regaste demasiado perto do sensor, talvez tenhas visto a leitura baixar rapidamente e depois voltar a subir. Isto acontece porque a água junto ao sensor se espalha pelo resto do solo, reduzindo a humidade na zona do sensor.

![Uma medição da humidade do solo de 658 não se altera durante a rega; só baixa para 320 depois de a água atravessar o solo](../../../../../translated_images/pt-PT/soil-moisture-travel.a0e31af222cf1438.webp)

No diagrama acima, a leitura da humidade do solo é 658. A planta é regada, mas a leitura não se altera imediatamente, pois a água ainda não chegou ao sensor. A rega pode até terminar antes de a água chegar ao sensor e de o valor baixar para refletir o novo nível de humidade.

Se estivesses a escrever código para controlar um sistema de rega através de um relé com base nos níveis de humidade do solo, terias de ter este atraso em conta e programar uma temporização mais inteligente no teu dispositivo IoT.

✅ Pensa por um momento em como poderias fazer isto.

### Controlar a temporização dos sensores e dos atuadores

Imagina que te pediram para construir um sistema de rega para uma exploração agrícola. Com base no tipo de solo, concluiu-se que o nível ideal de humidade do solo para as plantas cultivadas corresponde a uma leitura de tensão analógica entre 400 e 450.

Poderias programar o dispositivo da mesma forma que a luz noturna: sempre que o sensor indicar um valor superior a 450, ligar um relé para ativar uma bomba. O problema é que a água demora algum tempo a percorrer o caminho da bomba até ao sensor, através do solo. O sensor interrompe a rega quando deteta um valor de 450, mas o nível de água continuará a baixar à medida que a água bombeada se infiltra no solo. O resultado é desperdício de água e risco de danos nas raízes.

✅ Lembra-te: demasiada água pode ser tão prejudicial para as plantas como água insuficiente e representa um desperdício de um recurso precioso.

A melhor solução é compreender que existe um atraso entre a ativação do atuador e a alteração da propriedade medida pelo sensor. Isto significa que o sensor não só deve esperar algum tempo antes de voltar a medir o valor, como também é necessário desligar o atuador durante algum tempo antes de efetuar a medição seguinte.

Durante quanto tempo deve o relé ficar ligado de cada vez? É melhor pecar pelo excesso de precaução e ligar o relé apenas por um curto período, esperar que a água se infiltre e, depois, voltar a verificar os níveis de humidade. Afinal, pode sempre voltar a ligá-lo para adicionar mais água, mas não pode retirar água do solo.

> 💁 Este tipo de controlo temporal depende muito do dispositivo IoT que está a construir, da propriedade que está a medir e dos sensores e atuadores utilizados.

![Uma planta de morangueiro ligada à água através de uma bomba, com a bomba ligada a um relé. Tanto o relé como um sensor de humidade do solo na planta estão ligados a um Raspberry Pi](../../../../../translated_images/pt-PT/strawberry-with-pump.b410fc72ac6aabad.webp)

Por exemplo, tenho uma planta de morangueiro com um sensor de humidade do solo e uma bomba controlada por um relé. Observei que, depois de adicionar água, a leitura da humidade do solo demora cerca de 20 segundos a estabilizar. Isto significa que tenho de desligar o relé e esperar 20 segundos antes de verificar os níveis de humidade. Prefiro que haja pouca água a que haja água a mais — posso sempre voltar a ligar a bomba, mas não posso retirar água da planta.

![Passo 1: efetuar uma medição. Passo 2: adicionar água. Passo 3: esperar que a água se infiltre no solo. Passo 4: efetuar uma nova medição](../../../../../translated_images/pt-PT/soil-moisture-delay.865f3fae206db01d.webp)

Isto significa que o melhor processo seria um ciclo de rega semelhante a este:

* Ligar a bomba durante 5 segundos
* Esperar 20 segundos
* Verificar a humidade do solo
* Se o nível continuar acima do necessário, repetir os passos anteriores

5 segundos podem ser demasiado tempo para a bomba, sobretudo se os níveis de humidade estiverem apenas ligeiramente acima do nível necessário. A melhor forma de saber que duração utilizar é experimentar e, depois, ajustar com base nos dados do sensor, num ciclo de feedback contínuo. Isto pode até permitir um controlo mais granular, como ligar a bomba durante 1 s por cada 100 unidades acima do nível de humidade do solo necessário, em vez de utilizar uma duração fixa de 5 segundos.

✅ Investigue: existem outras questões relacionadas com o tempo a considerar? A planta pode ser regada sempre que a humidade do solo for demasiado baixa ou há alturas específicas do dia que são melhores ou piores para regar as plantas?

> 💁 As previsões meteorológicas também podem ser tidas em conta ao controlar sistemas automatizados de rega para culturas no exterior. Se estiver prevista chuva, a rega pode ser suspensa até a chuva passar. Nessa altura, o solo pode já ter humidade suficiente e não precisar de ser regado, o que é muito mais eficiente do que desperdiçar água ao regar pouco antes de chover.

## Adicionar controlo temporal ao servidor de controlo da planta

O código do servidor pode ser alterado para acrescentar controlo temporal ao ciclo de rega e aguardar que os níveis de humidade do solo se alterem. A lógica do servidor para controlar o tempo do relé é a seguinte:

1. Receber uma mensagem de telemetria
1. Verificar o nível de humidade do solo
1. Se estiver tudo bem, não fazer nada. Se a leitura for demasiado alta (ou seja, se a humidade do solo for demasiado baixa) então:
    1. Enviar um comando para ligar o relé
    1. Esperar 5 segundos
    1. Enviar um comando para desligar o relé
    1. Esperar 20 segundos para que os níveis de humidade do solo estabilizem

O ciclo de rega, desde a receção da mensagem de telemetria até estar pronto para voltar a processar os níveis de humidade do solo, demora cerca de 25 segundos. Estamos a enviar os níveis de humidade do solo a cada 10 segundos, pelo que há uma sobreposição: é recebida uma mensagem enquanto o servidor está à espera que os níveis de humidade do solo estabilizem, o que pode iniciar outro ciclo de rega.

Há duas opções para contornar este problema:

* Alterar o código do dispositivo IoT para enviar telemetria apenas a cada minuto; assim, o ciclo de rega ficará concluído antes de ser enviada a mensagem seguinte
* Anular a subscrição da telemetria durante o ciclo de rega

A primeira opção nem sempre é uma boa solução para explorações agrícolas de grande dimensão. Por exemplo, o agricultor pode querer registar os níveis de humidade do solo durante a rega para os analisar mais tarde, como forma de acompanhar o fluxo de água em diferentes zonas da exploração e orientar uma rega mais direcionada. A segunda opção é melhor: o código simplesmente ignora a telemetria quando não a pode utilizar, mas os dados de telemetria continuam disponíveis para outros serviços que possam estar subscritos.

> 💁 Os dados IoT não são enviados por apenas um dispositivo para apenas um serviço. Em vez disso, vários dispositivos podem enviar dados para um broker e vários serviços podem receber os dados desse broker. Por exemplo, um serviço pode receber dados de humidade do solo e armazená-los numa base de dados para análise posterior. Outro serviço também pode receber os mesmos dados de telemetria para controlar um sistema de rega.

### Tarefa — adicionar controlo temporal ao servidor de controlo da planta

Atualize o código do servidor para manter o relé ligado durante 5 segundos e, depois, esperar 20 segundos.

1. Abra a `soil-moisture-sensor-server` pasta no VS Code, caso ainda não esteja aberta. Certifique-se de que o ambiente virtual está ativado.

1. Abra o `app.py` ficheiro

1. Adicione o seguinte código ao `app.py` ficheiro, abaixo das importações existentes:

    ```python
    import threading
    ```

    Esta instrução importa `threading` das bibliotecas Python; threading permite que o Python execute outro código enquanto aguarda.

1. Adicione o seguinte código antes da `handle_telemetry` função que processa as mensagens de telemetria recebidas pelo código do servidor:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Isto define durante quanto tempo o relé deve ficar ligado (`water_time`)e durante quanto tempo deve aguardar depois para verificar a humidade do solo (`wait_time`).

1. Abaixo deste código, adicione o seguinte:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Este código define uma função chamada `send_relay_command` que envia um comando através de MQTT para controlar o relé. A telemetria é criada como um dicionário e, em seguida, convertida numa cadeia JSON. O valor passado a `state` determina se o relé deve estar ligado ou desligado.

1. Depois da função `send_relay_code` adicione o seguinte código:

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

    Isto define uma função para controlar o relé com base no tempo necessário. Começa por anular a subscrição da telemetria para que as mensagens de humidade do solo não sejam processadas durante a rega. Em seguida, envia um comando para ligar o relé. Depois, aguarda o `water_time` antes de enviar um comando para desligar o relé. Por fim, aguarda que os níveis de humidade do solo estabilizem durante `wait_time` segundos. Em seguida, volta a subscrever a telemetria.

1. Altere a função `handle_telemetry` para o seguinte:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Este código verifica o nível de humidade do solo. Se for superior a 450, o solo precisa de ser regado, pelo que chama a função `control_relay` Esta função é executada numa thread separada, em segundo plano.

1. Certifique-se de que o dispositivo IoT está em execução e, em seguida, execute este código. Altere os níveis de humidade do solo e observe o que acontece ao relé: deve ligar-se durante 5 segundos e, depois, permanecer desligado durante pelo menos 20 segundos, ligando-se novamente apenas se os níveis de humidade do solo forem insuficientes.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Uma boa forma de testar isto num sistema de rega simulado é utilizar solo seco e, depois, deitar água manualmente enquanto o relé está ligado, parando quando o relé se desligar.

> 💁 Pode encontrar este código na pasta [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Se quiser utilizar uma bomba para construir um sistema de rega real, pode utilizar uma [bomba de água de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) com uma [fonte de alimentação USB com terminais](https://www.adafruit.com/product/3628). Certifique-se de que a alimentação da bomba passa pelo relé.

---

## 🚀 Desafio

Consegue pensar noutros dispositivos IoT ou elétricos que tenham um problema semelhante, em que os resultados da ação do atuador demoram algum tempo a chegar ao sensor? Provavelmente tem alguns em casa ou na escola.

* Que propriedades medem?
* Quanto tempo demora a propriedade a alterar-se depois de ser utilizado um atuador?
* É aceitável que a propriedade ultrapasse o valor necessário?
* Como pode ser reposta no valor necessário, se for preciso?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Revisão e estudo autónomo

* Leia mais sobre relés, incluindo a sua utilização histórica em centrais telefónicas, na [página da Wikipédia sobre relés](https://wikipedia.org/wiki/Relay).

## Trabalho

[Construa um ciclo de rega mais eficiente](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->