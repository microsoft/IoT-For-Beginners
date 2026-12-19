# Prever o crescimento das plantas com IoT

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-5.42b234299279d263.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário prévio à aula

[Questionário prévio à aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introdução

As plantas precisam de certas condições para crescer — água, dióxido de carbono, nutrientes, luz e calor. Nesta lição, vai aprender a calcular as taxas de crescimento e maturação das plantas através da medição da temperatura do ar.

Nesta lição, vamos abordar:

* [Agricultura digital](#digital-agriculture)
* [Porque é que a temperatura é importante na agricultura?](#why-is-temperature-important-when-farming)
* [Medir a temperatura ambiente](#measure-ambient-temperature)
* [Graus-dia de crescimento (GDC)](#growing-degree-days)
* [Calcular os GDC com dados de sensores de temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricultura digital

A Agricultura Digital está a transformar a forma como cultivamos, utilizando ferramentas para recolher, armazenar e analisar dados agrícolas. Estamos atualmente num período que o Fórum Económico Mundial descreve como a «Quarta Revolução Industrial», e a ascensão da agricultura digital foi designada como a «Quarta Revolução Agrícola» ou «Agricultura 4.0».

> 🎓 O termo Agricultura Digital também abrange toda a «cadeia de valor agrícola», ou seja, todo o percurso da exploração agrícola até à mesa. Inclui o acompanhamento da qualidade dos produtos durante o transporte e o processamento dos alimentos, sistemas de armazém e de comércio eletrónico e até aplicações para alugar tratores!

Estas mudanças permitem aos agricultores aumentar a produtividade, utilizar menos fertilizantes e pesticidas e gerir a água de forma mais eficiente. Embora sejam utilizadas sobretudo nos países mais ricos, os sensores e outros dispositivos estão a ficar gradualmente mais baratos, tornando-se mais acessíveis nos países em desenvolvimento.

Algumas das técnicas possibilitadas pela agricultura digital são:

* Medição da temperatura — medir a temperatura permite aos agricultores prever o crescimento e a maturação das plantas.
* Rega automatizada — medir a humidade do solo e ligar os sistemas de rega quando o solo está demasiado seco, em vez de regar em horários predefinidos. A rega programada pode fazer com que as culturas recebam pouca água durante um período quente e seco, ou água em excesso quando chove. Regando apenas quando o solo precisa, os agricultores podem otimizar a utilização da água.
* Controlo de pragas — os agricultores podem utilizar câmaras em robôs automatizados ou drones para detetar pragas e, em seguida, aplicar pesticidas apenas onde são necessários, reduzindo a quantidade utilizada e o escoamento de pesticidas para as águas locais.

✅ Pesquise. Que outras técnicas são utilizadas para melhorar a produtividade agrícola?

> 🎓 O termo «Agricultura de Precisão» é utilizado para designar a observação, a medição e a resposta às culturas ao nível de cada campo ou até de partes de um campo. Isto inclui medir os níveis de água, nutrientes e pragas e responder com precisão, por exemplo, regando apenas uma pequena parte de um campo.

## Porque é que a temperatura é importante na agricultura?

Quando aprendem sobre as plantas, a maioria dos alunos aprende que a água, a luz, o dióxido de carbono (CO<sub>2</sub>) e os nutrientes são essenciais. As plantas também precisam de calor para crescer — é por isso que florescem na primavera, à medida que a temperatura sobe; que os galantos e os narcisos podem despontar cedo após um breve período quente; e que as estufas aquecidas e as estufas são tão eficazes a promover o crescimento das plantas.

> 🎓 As estufas aquecidas e as estufas desempenham funções semelhantes, mas com uma diferença importante. As estufas aquecidas são aquecidas artificialmente e permitem aos agricultores controlar as temperaturas com maior precisão; as estufas dependem do sol para obter calor e, normalmente, só é possível controlar a temperatura através de janelas ou de outras aberturas que deixam sair o calor.

As plantas têm uma temperatura base ou mínima, uma temperatura ótima e uma temperatura máxima, todas determinadas com base nas temperaturas médias diárias.

* Temperatura base — é a temperatura média diária mínima necessária para uma planta crescer.
* Temperatura ótima — é a melhor temperatura média diária para obter o maior crescimento.
* Temperatura máxima — é a temperatura máxima que uma planta consegue suportar. Acima deste valor, a planta interrompe o seu crescimento numa tentativa de conservar água e sobreviver.

> 💁 Estas são temperaturas médias, calculadas com base nas temperaturas diurnas e noturnas. As plantas também precisam de temperaturas diferentes durante o dia e a noite para fazer a fotossíntese com maior eficiência e poupar energia à noite.

Cada espécie de planta tem valores diferentes para as temperaturas base, ótima e máxima. É por isso que algumas plantas prosperam em países quentes e outras em países mais frios.

✅ Pesquise. Para quaisquer plantas que tenha no seu jardim, na escola ou num parque local, veja se consegue encontrar a respetiva temperatura base.

![Um gráfico que mostra a taxa de crescimento a aumentar com a temperatura e, depois, a diminuir quando a temperatura fica demasiado elevada](../../../../../translated_images/pt-PT/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

O gráfico acima mostra um exemplo da relação entre a taxa de crescimento e a temperatura. Até à temperatura base, não há crescimento. A taxa de crescimento aumenta até à temperatura ótima e, depois de atingir o máximo, diminui. Na temperatura máxima, o crescimento para.

A forma deste gráfico varia de espécie para espécie. Algumas apresentam uma queda mais acentuada acima da temperatura ótima; noutras, o aumento desde a temperatura base até à ótima é mais gradual.

> 💁 Para obter o melhor crescimento, um agricultor precisa de conhecer os três valores de temperatura e compreender a forma dos gráficos relativos às plantas que cultiva.

Se um agricultor controlar a temperatura, por exemplo, numa estufa comercial aquecida, poderá ajustá-la às necessidades das plantas. Por exemplo, numa estufa comercial aquecida onde se cultivam tomates, a temperatura será regulada para cerca de 25 °C durante o dia e 20 °C à noite, para obter o crescimento mais rápido.

> 🍅 Combinando estas temperaturas com luz artificial, fertilizantes e níveis controlados de CO<sub>2</sub> ₂, os produtores comerciais podem cultivar e colher durante todo o ano.

## Medir a temperatura ambiente

Os sensores de temperatura podem ser utilizados com dispositivos IoT para medir a temperatura ambiente.

### Tarefa — medir a temperatura

Siga o guia adequado para monitorizar as temperaturas com o seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-temp.md)
* [Computador de placa única — Raspberry Pi](pi-temp.md)
* [Computador de placa única — dispositivo virtual](virtual-device-temp.md)

## Graus-dia de crescimento

Graus-dia de crescimento (também conhecidos como unidades de graus-dia de crescimento) são uma forma de medir o crescimento das plantas com base na temperatura. Partindo do princípio de que a planta dispõe de água, nutrientes e CO<sub>2</sub>₂ suficientes, a temperatura determina a taxa de crescimento.

Os graus-dia de crescimento, ou GDC, são calculados por dia como a temperatura média em graus Celsius desse dia, acima da temperatura base da planta. Cada planta precisa de um determinado número de GDC para crescer, florescer ou produzir e amadurecer uma cultura. Quanto mais GDC houver por dia, mais depressa a planta crescerá.

> 🇺🇸 Para os americanos, os graus-dia de crescimento também podem ser calculados em Fahrenheit. 5 GDC<sup>C</sup> (graus-dia de crescimento em Celsius) equivalem a 9 GDC<sup>F</sup> (graus-dia de crescimento em Fahrenheit).

A fórmula completa dos GDC é um pouco complicada, mas existe uma equação simplificada que é frequentemente utilizada como uma boa aproximação:

![GDC = T máx. + T mín. dividido por 2, menos T base](../../../../../translated_images/pt-PT/gdd-calculation.79b3660f9c5757aa.webp)

* **GDC** — é o número de graus-dia de crescimento
* **T<sub>máx.</sub>** — é a temperatura máxima diária em graus Celsius
* **T<sub>mín.</sub>** — é a temperatura mínima diária em graus Celsius
* **T<sub>base</sub>** — é a temperatura base da planta em graus Celsius

> 💁 Existem variantes que têm em conta valores de T<sub>máx.</sub> acima de 30 °C ou de T<sub>mín.</sub> abaixo de T<sub>base</sub>, mas, por agora, vamos ignorá-las.

### Exemplo — milho/Milho 🌽

Dependendo da variedade, o milho (ou maís) precisa de entre 800 e 2700 GDC para amadurecer, com uma temperatura base de 10 °C.

No primeiro dia acima da temperatura base, foram medidas as seguintes temperaturas:

| Medição | Temperatura °C |
| :---------- | :-----: |
| Máxima     | 16      |
| Mínima     | 12      |

Substituindo estes números no cálculo:

* T<sub>máx.</sub> = 16
* T<sub>mín.</sub> = 12
* T<sub>base</sub> = 10

O cálculo fica assim:

![GDC = 16 + 12 dividido por 2, menos 10, o que dá 4](../../../../../translated_images/pt-PT/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Nesse dia, o milho acumulou 4 GDC. Admitindo uma variedade de milho que precisa de 800 GDC para amadurecer, ainda precisará de mais 796 GDC para atingir a maturidade.

✅ Pesquise. Para quaisquer plantas que tenha no seu jardim, na escola ou num parque local, veja se consegue encontrar o número de GDC necessários para atingirem a maturidade ou produzirem colheitas.

## Calcular os GDC com dados de sensores de temperatura

As plantas não crescem em datas fixas — por exemplo, não é possível plantar uma semente e saber que a planta dará fruto exatamente 100 dias depois. Em vez disso, enquanto agricultor, pode ter uma ideia aproximada do tempo que uma planta demora a crescer e, depois, verificar diariamente quando as culturas estão prontas.

Isto tem um grande impacto na mão de obra de uma grande exploração agrícola e cria o risco de o agricultor não se aperceber de que algumas culturas estão prontas antes do previsto. Medindo as temperaturas, o agricultor pode calcular os GDC acumulados por uma planta, podendo assim verificar as culturas apenas quando se aproximarem da maturidade prevista.

Ao recolher dados de temperatura com um dispositivo IoT, um agricultor pode receber automaticamente uma notificação quando as plantas estiverem perto da maturidade. Uma arquitetura típica para este efeito consiste em utilizar dispositivos IoT para medir a temperatura e publicar esses dados de telemetria na Internet através de algo como o MQTT. Depois, o código do servidor recebe estes dados e guarda-os em algum local, como uma base de dados. Assim, os dados podem ser analisados mais tarde, por exemplo, através de uma tarefa noturna que calcula os GDC do dia, soma os GDC acumulados por cada cultura até ao momento e envia um alerta se uma planta estiver perto da maturidade.

![Os dados de telemetria são enviados para um servidor e, em seguida, guardados numa base de dados](../../../../../translated_images/pt-PT/save-telemetry-database.ddc9c6bea0c5ba39.webp)

O código do servidor também pode enriquecer os dados, acrescentando informações. Por exemplo, o dispositivo IoT pode publicar um identificador que indica qual é o dispositivo, e o código do servidor pode utilizá-lo para consultar a localização do dispositivo e as culturas que está a monitorizar. Também pode acrescentar dados básicos, como a hora atual, uma vez que alguns dispositivos IoT não têm o hardware necessário para manter a hora exata ou precisam de código adicional para consultar a hora atual através da Internet.

✅ Porque é que acha que campos diferentes podem ter temperaturas diferentes?

### Tarefa — publicar informações sobre a temperatura

Siga o guia adequado para publicar dados de temperatura através de MQTT com o seu dispositivo IoT, para que possam ser analisados mais tarde:

* [Arduino — Wio Terminal](wio-terminal-temp-publish.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-temp-publish.md)

### Tarefa — registar e armazenar as informações sobre a temperatura

Quando o dispositivo IoT estiver a publicar telemetria, poderá escrever o código do servidor para subscrever esses dados e armazená-los. Em vez de os guardar numa base de dados, o código do servidor irá guardá-los num ficheiro de valores separados por vírgulas (CSV) Os ficheiros CSV armazenam os dados em linhas de valores de texto, separados por vírgulas, com cada registo numa nova linha. São uma forma prática, legível por pessoas e amplamente suportada de guardar dados num ficheiro.

O ficheiro CSV terá duas colunas: *data* e *temperatura*. A coluna *data* é definida como a data e hora em que a mensagem foi recebida pelo servidor; a *temperatura* é obtida a partir da mensagem de telemetria.

1. Repita os passos da lição 4 para criar o código do servidor que subscreve a telemetria. Não precisa de adicionar código para publicar comandos.

    Os passos são os seguintes:

    * Configurar e ativar um ambiente virtual Python

    * Instalar o pacote pip paho-mqtt

    * Escrever o código para receber mensagens MQTT publicadas no tópico de telemetria

      > ⚠️ Se necessário, consulte [as instruções da lição 4 para criar uma aplicação Python que receba telemetria](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Dê um nome à pasta deste projeto `temperature-sensor-server`.

1. Certifique-se de que o nome `client_name` reflete este projeto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Adicione as seguintes importações no início do ficheiro, abaixo das importações existentes:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Isto importa uma biblioteca para ler ficheiros, uma biblioteca para interagir com ficheiros CSV e uma biblioteca que ajuda a trabalhar com datas e horas.

1. Adicione o seguinte código antes da `handle_telemetry` função:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Este código declara algumas constantes para o nome do ficheiro onde serão escritos os dados e para os nomes dos cabeçalhos das colunas do ficheiro CSV. Tradicionalmente, a primeira linha de um ficheiro CSV contém os cabeçalhos das colunas, separados por vírgulas.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Adicione o seguinte código no final da `handle_telemetry` função:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Este código abre o ficheiro CSV e, em seguida, acrescenta uma nova linha no final. A linha contém a data e a hora atuais, num formato legível, seguidas da temperatura recebida do dispositivo IoT. Os dados são armazenados no formato [ISO 8601](https://wikipedia.org/wiki/ISO_8601) com o fuso horário, mas sem microssegundos.

1. Execute este código da mesma forma que anteriormente, certificando-se de que o dispositivo IoT está a enviar dados. Será criado um ficheiro CSV chamado `temperature.csv` na mesma pasta. Se o abrir, verá datas e/horas, bem como medições de temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Execute este código durante algum tempo para recolher dados. Idealmente, deverá executá-lo durante um dia inteiro para recolher dados suficientes para os cálculos de GDD.

    > 💁 Se estiver a utilizar o Virtual IoT Device, selecione a caixa de verificação aleatório e defina um intervalo para evitar obter sempre a mesma temperatura quando o valor da temperatura é devolvido.
    ![Selecione a caixa de verificação aleatório e defina um intervalo](../../../../../translated_images/pt-PT/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Se pretender executar isto durante um dia inteiro, tem de se certificar de que o computador onde o código do servidor está a ser executado não entra em suspensão. Para isso, altere as definições de energia ou execute algo como [este script Python para manter o sistema ativo](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Pode encontrar este código na pasta [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tarefa - calcular o GDD utilizando os dados armazenados

Depois de o servidor ter recolhido dados de temperatura, é possível calcular o GDD de uma planta.

Os passos para o fazer manualmente são:

1. Encontre a temperatura base da planta. Por exemplo, para os morangos, a temperatura base é 10 °C.

1. No `temperature.csv`, encontre as temperaturas máxima e mínima do dia

1. Utilize o cálculo de GDD apresentado anteriormente para calcular o GDD

Por exemplo, se a temperatura máxima do dia for 25 °C e a mínima for 12 °C:

![GDD = 25 mais 12, dividido por 2; depois, subtraia 10 ao resultado, obtendo 8,5](../../../../../translated_images/pt-PT/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Assim, os morangos receberam **8.5** GDD. Os morangos precisam de cerca de 250 GDD para dar frutos, pelo que ainda falta algum tempo.

---

## 🚀 Desafio

As plantas precisam de mais do que calor para crescer. De que mais precisam?

Para estes fatores, descubra se existem sensores que os possam medir. E quanto a atuadores para controlar esses níveis? Como poderia combinar um ou mais dispositivos IoT para otimizar o crescimento das plantas?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Revisão e estudo autónomo

* Leia mais sobre agricultura digital na [página da Wikipédia sobre agricultura digital](https://wikipedia.org/wiki/Digital_agriculture). Leia também mais sobre agricultura de precisão na [página da Wikipédia sobre agricultura de precisão](https://wikipedia.org/wiki/Precision_agriculture).
* O cálculo completo de graus-dia de crescimento é mais complexo do que a versão simplificada apresentada aqui. Leia mais sobre a equação mais complexa e sobre como lidar com temperaturas abaixo da linha de base na [página da Wikipédia sobre graus-dia de crescimento](https://wikipedia.org/wiki/Growing_degree-day).
* Os alimentos poderão escassear no futuro se continuarmos a utilizar os mesmos métodos agrícolas. Saiba mais sobre técnicas agrícolas de alta tecnologia neste [vídeo do YouTube sobre as explorações agrícolas de alta tecnologia do futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Trabalho

[Visualizar dados de GDD utilizando um Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->