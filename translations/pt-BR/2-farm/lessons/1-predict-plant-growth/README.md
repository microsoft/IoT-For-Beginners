# Preveja o crescimento das plantas com IoT

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-5.42b234299279d263.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introdução

As plantas precisam de certas coisas para crescer: água, dióxido de carbono, nutrientes, luz e calor. Nesta lição, você aprenderá a calcular as taxas de crescimento e maturação das plantas medindo a temperatura do ar.

Nesta lição, abordaremos:

* [Agricultura digital](#digital-agriculture)
* [Por que a temperatura é importante na agricultura?](#why-is-temperature-important-when-farming)
* [Medir a temperatura ambiente](#measure-ambient-temperature)
* [Graus-dia de crescimento (GDD)](#growing-degree-days)
* [Calcular GDD usando dados de um sensor de temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricultura digital

A agricultura digital está transformando a forma como cultivamos, usando ferramentas para coletar, armazenar e analisar dados agrícolas. Atualmente, estamos em um período que o Fórum Econômico Mundial descreve como a “Quarta Revolução Industrial”, e o surgimento da agricultura digital foi chamado de “Quarta Revolução Agrícola”, ou “Agricultura 4.0”.

> 🎓 O termo Agricultura Digital também inclui toda a “cadeia de valor agrícola”, ou seja, todo o percurso do campo à mesa. Isso inclui acompanhar a qualidade dos produtos durante o transporte e o processamento dos alimentos, sistemas de armazenamento e comércio eletrônico e até aplicativos para aluguel de tratores!

Essas mudanças permitem que os agricultores aumentem a produtividade, usem menos fertilizantes e pesticidas e utilizem a água com mais eficiência. Embora sejam usados principalmente em países mais ricos, sensores e outros dispositivos estão ficando mais baratos aos poucos, tornando-se mais acessíveis nos países em desenvolvimento.

Algumas técnicas possibilitadas pela agricultura digital são:

* Medição da temperatura — medir a temperatura permite que os agricultores prevejam o crescimento e a maturação das plantas.
* Irrigação automatizada — medir a umidade do solo e ligar os sistemas de irrigação quando o solo estiver muito seco, em vez de irrigar em horários programados. A irrigação programada pode fazer com que as plantações recebam pouca água durante um período quente e seco ou água em excesso durante a chuva. Irrigando apenas quando o solo precisa, os agricultores podem otimizar o uso da água.
* Controle de pragas — os agricultores podem usar câmeras em robôs automatizados ou drones para verificar a presença de pragas e, em seguida, aplicar pesticidas somente onde necessário, reduzindo a quantidade utilizada e o escoamento de pesticidas para os recursos hídricos locais.

✅ Pesquise. Que outras técnicas são usadas para aumentar a produtividade agrícola?

> 🎓 O termo “Agricultura de Precisão” é usado para definir a observação, a medição e a resposta às plantações em cada campo, ou até em partes de um campo. Isso inclui medir os níveis de água, nutrientes e pragas e responder com precisão, por exemplo, irrigando apenas uma pequena parte do campo.

## Por que a temperatura é importante na agricultura?

Ao aprender sobre plantas, a maioria dos alunos aprende sobre a importância da água, da luz, do dióxido de carbono (CO<sub>2</sub>) e dos nutrientes. As plantas também precisam de calor para crescer — por isso florescem na primavera, quando a temperatura aumenta; por isso os flocos-de-neve e os narcisos podem brotar cedo após um breve período de calor; e por isso as estufas aquecidas e as estufas comuns são tão boas para ajudar as plantas a crescer.

> 🎓 As estufas aquecidas e as estufas comuns têm funções parecidas, mas há uma diferença importante. As estufas aquecidas recebem aquecimento artificial e permitem que os agricultores controlem a temperatura com mais precisão. Já as estufas comuns dependem do sol para obter calor e, geralmente, o único controle é feito por janelas ou outras aberturas para liberar o calor.

As plantas têm uma temperatura mínima, uma temperatura ideal e uma temperatura máxima, todas baseadas nas temperaturas médias diárias.

* Temperatura mínima — é a temperatura média diária mínima necessária para uma planta crescer.
* Temperatura ideal — é a melhor temperatura média diária para obter o maior crescimento.
* Temperatura máxima — é a temperatura mais alta que uma planta consegue suportar. Acima dela, a planta interrompe o crescimento na tentativa de conservar água e continuar viva.

> 💁 Essas são temperaturas médias, calculadas com base nas temperaturas do dia e da noite. As plantas também precisam de temperaturas diferentes durante o dia e a noite para fazer fotossíntese com mais eficiência e economizar energia à noite.

Cada espécie de planta tem valores diferentes de temperatura mínima, ideal e máxima. Por isso, algumas plantas prosperam em países quentes e outras em países mais frios.

✅ Pesquise. Para as plantas que você tem no jardim, na escola ou no parque local, tente descobrir a temperatura mínima.

![Um gráfico mostrando a taxa de crescimento aumentando com a temperatura e depois caindo quando ela fica alta demais](../../../../../translated_images/pt-BR/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

O gráfico acima mostra um exemplo de relação entre a taxa de crescimento e a temperatura. Abaixo da temperatura mínima, não há crescimento. A taxa de crescimento aumenta até a temperatura ideal e, depois de atingir esse pico, diminui. Na temperatura máxima, o crescimento para.

O formato desse gráfico varia de uma espécie de planta para outra. Algumas apresentam quedas mais acentuadas acima da temperatura ideal; em outras, o aumento da temperatura mínima até a ideal é mais gradual.

> 💁 Para obter o melhor crescimento, o agricultor precisa conhecer os três valores de temperatura e entender o formato dos gráficos das plantas que está cultivando.

Se o agricultor puder controlar a temperatura, por exemplo, em uma estufa aquecida comercial, poderá ajustá-la para favorecer as plantas. Uma estufa comercial que cultiva tomates, por exemplo, manterá a temperatura em torno de 25 °C durante o dia e 20 °C à noite para obter o crescimento mais rápido.

> 🍅 Combinando essas temperaturas com iluminação artificial, fertilizantes e níveis controlados de CO<sub>2</sub> 2, os produtores comerciais podem cultivar e colher durante o ano todo.

## Medir a temperatura ambiente

Sensores de temperatura podem ser usados com dispositivos IoT para medir a temperatura ambiente.

### Tarefa — medir a temperatura

Siga o guia correspondente para monitorar as temperaturas usando seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-temp.md)
* [Computador de placa única — Raspberry Pi](pi-temp.md)
* [Computador de placa única — dispositivo virtual](virtual-device-temp.md)

## Graus-dia de crescimento

Graus-dia de crescimento (também conhecidos como unidades de graus-dia de crescimento) são uma forma de medir o crescimento das plantas com base na temperatura. Supondo que a planta tenha água, nutrientes e CO<sub>2</sub>2 suficientes, a temperatura determina a taxa de crescimento.

Os graus-dia de crescimento, ou GDD, são calculados para cada dia como a temperatura média em graus Celsius acima da temperatura mínima da planta. Cada planta precisa de uma determinada quantidade de GDD para crescer, florescer ou produzir e amadurecer uma colheita. Quanto maior o número de GDD por dia, mais rápido a planta crescerá.

> 🇺🇸 Para os americanos, os graus-dia de crescimento também podem ser calculados usando Fahrenheit. 5 GDD<sup>C</sup> (graus-dia de crescimento em Celsius) equivalem a 9 GDD<sup>F</sup> (graus-dia de crescimento em Fahrenheit).

A fórmula completa para GDD é um pouco complicada, mas há uma equação simplificada, muitas vezes usada como uma boa aproximação:

![GDD = T máx. + T mín. dividido por 2, menos T base](../../../../../translated_images/pt-BR/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** — este é o número de graus-dia de crescimento
* **T<sub>máx.</sub>** — esta é a temperatura máxima diária em graus Celsius
* **T<sub>mín.</sub>** — esta é a temperatura mínima diária em graus Celsius
* **T<sub>base</sub>** — esta é a temperatura mínima da planta em graus Celsius

> 💁 Há variações que levam em conta T<sub>máx.</sub> acima de 30 °C ou T<sub>mín.</sub> abaixo de T<sub>base</sub>, mas vamos ignorá-las por enquanto.

### Exemplo — milho/Milho 🌽

Dependendo da variedade, o milho (ou maïs) precisa de 800 a 2.700 GDD para amadurecer, com uma temperatura mínima de 10 °C.

No primeiro dia acima da temperatura mínima, foram medidas as seguintes temperaturas:

| Medição | Temp. °C |
| :---------- | :-----: |
| Máxima     | 16      |
| Mínima     | 12      |

Substituindo esses números no cálculo:

* T<sub>máx.</sub> = 16
* T<sub>mín.</sub> = 12
* T<sub>base</sub> = 10

Isso resulta no seguinte cálculo:

![GDD = 16 + 12 dividido por 2, menos 10, resultando em 4](../../../../../translated_images/pt-BR/gdd-calculation-corn.64a58b7a7afcd0df.webp)

O milho acumulou 4 GDD naquele dia. Supondo uma variedade de milho que precisa de 800 GDD para amadurecer, ainda serão necessários 796 GDD para atingir a maturidade.

✅ Pesquise. Para as plantas que você tem no jardim, na escola ou no parque local, tente descobrir quantos GDD são necessários para que amadureçam ou produzam uma colheita.

## Calcular GDD usando dados de um sensor de temperatura

As plantas não crescem em datas fixas — por exemplo, não é possível plantar uma semente e saber que a planta dará frutos exatamente 100 dias depois. Em vez disso, como agricultor, você pode ter uma ideia aproximada de quanto tempo uma planta leva para crescer e, então, verificar diariamente quando a colheita estará pronta.

Isso tem um grande impacto na mão de obra de uma fazenda grande e traz o risco de o agricultor não perceber que algumas plantas estão prontas antes do esperado. Medindo as temperaturas, o agricultor pode calcular os GDD acumulados por uma planta e verificar a plantação apenas quando a maturação estiver próxima.

Ao coletar dados de temperatura usando um dispositivo IoT, o agricultor pode receber automaticamente uma notificação quando as plantas estiverem próximas da maturação. Uma arquitetura típica para isso consiste em dispositivos IoT que medem a temperatura e, em seguida, publicam esses dados de telemetria pela Internet usando algo como MQTT. Depois, o código no servidor recebe esses dados e os salva em algum lugar, como um banco de dados. Assim, os dados podem ser analisados mais tarde, por exemplo, em uma tarefa noturna que calcula os GDD do dia, soma os GDD acumulados por cada cultivo até o momento e alerta quando uma planta está próxima da maturação.

![Os dados de telemetria são enviados a um servidor e depois salvos em um banco de dados](../../../../../translated_images/pt-BR/save-telemetry-database.ddc9c6bea0c5ba39.webp)

O código no servidor também pode complementar os dados com informações adicionais. Por exemplo, o dispositivo IoT pode publicar um identificador que indique de qual dispositivo se trata, e o código do servidor pode usá-lo para consultar a localização do dispositivo e quais cultivos ele está monitorando. Também pode adicionar dados básicos, como a hora atual, pois alguns dispositivos IoT não têm o hardware necessário para acompanhar a hora com precisão ou precisam de código adicional para consultar a hora atual pela Internet.

✅ Por que você acha que diferentes campos podem ter temperaturas diferentes?

### Tarefa — publicar informações sobre a temperatura

Siga o guia correspondente para publicar dados de temperatura por MQTT usando seu dispositivo IoT, para que possam ser analisados mais tarde:

* [Arduino — Wio Terminal](wio-terminal-temp-publish.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-temp-publish.md)

### Tarefa — capturar e armazenar as informações de temperatura

Depois que o dispositivo IoT começar a publicar telemetria, será possível escrever o código no servidor para assinar o recebimento desses dados e armazená-los. Em vez de salvá-los em um banco de dados, o código no servidor os salvará em um arquivo de valores separados por vírgula (CSV) . Arquivos CSV armazenam dados em linhas de valores de texto, separados por vírgulas, com cada registro em uma nova linha. São uma forma prática, legível por pessoas e amplamente compatível de salvar dados em um arquivo.

O arquivo CSV terá duas colunas — *data* e *temperatura*. A coluna *data* recebe a data e a hora atuais em que a mensagem foi recebida pelo servidor; a coluna *temperatura* vem da mensagem de telemetria.

1. Repita as etapas da lição 4 para criar o código do servidor que assina o recebimento da telemetria. Não é necessário adicionar código para publicar comandos.

    As etapas são:

    * Configurar e ativar um ambiente virtual Python

    * Instalar o pacote paho-mqtt do pip

    * Escrever o código para receber mensagens MQTT publicadas no tópico de telemetria

      > ⚠️ Se necessário, consulte [as instruções da lição 4 para criar um aplicativo Python que receba telemetria](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Dê um nome à pasta deste projeto `temperature-sensor-server`.

1. Verifique se `client_name` corresponde a este projeto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Adicione as seguintes instruções de importação no início do arquivo, abaixo das importações existentes:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Isso importa uma biblioteca para ler arquivos, uma biblioteca para interagir com arquivos CSV e uma biblioteca para ajudar com datas e horas.

1. Adicione o seguinte código antes da função `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Este código declara algumas constantes para o nome do arquivo em que os dados serão gravados e para os nomes dos cabeçalhos das colunas do arquivo CSV. Tradicionalmente, a primeira linha de um arquivo CSV contém os cabeçalhos das colunas separados por vírgulas.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Adicione o seguinte código ao final da `handle_telemetry` função:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Este código abre o arquivo CSV e, em seguida, acrescenta uma nova linha ao final. A linha contém a data e a hora atuais em um formato legível por humanos, seguidas pela temperatura recebida do dispositivo IoT. Os dados são armazenados no formato [ISO 8601](https://wikipedia.org/wiki/ISO_8601) com o fuso horário, mas sem microssegundos.

1. Execute este código da mesma forma que antes, certificando-se de que seu dispositivo IoT esteja enviando dados. Um arquivo CSV chamado `temperature.csv` será criado na mesma pasta. Se você o abrir, verá datas/e horários, além das medições de temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Execute este código por algum tempo para capturar dados. O ideal é executá-lo durante um dia inteiro para reunir dados suficientes para os cálculos de GDD.

    > 💁 Se você estiver usando o Virtual IoT Device, marque a caixa de seleção aleatório e defina um intervalo para evitar receber sempre a mesma temperatura quando o valor da temperatura for retornado.
    ![Marque a caixa de seleção aleatório e defina um intervalo](../../../../../translated_images/pt-BR/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Se quiser executar isso durante um dia inteiro, você precisa garantir que o computador no qual seu código de servidor está sendo executado não entre em suspensão, seja alterando as configurações de energia ou executando algo como [este script Python para manter o sistema ativo](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Você pode encontrar este código na pasta [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tarefa - calcular o GDD usando os dados armazenados

Depois que o servidor tiver capturado os dados de temperatura, será possível calcular o GDD de uma planta.

As etapas para fazer isso manualmente são:

1. Encontre a temperatura base da planta. Por exemplo, para morangos, a temperatura base é 10 °C.

1. A partir do `temperature.csv`, encontre as temperaturas máxima e mínima do dia

1. Use o cálculo de GDD apresentado anteriormente para calcular o GDD

Por exemplo, se a temperatura máxima do dia for 25 °C e a mínima for 12 °C:

![GDD = 25 + 12 dividido por 2; em seguida, subtraia 10 do resultado, obtendo 8,5](../../../../../translated_images/pt-BR/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Portanto, os morangos receberam **8.5** GDD. Os morangos precisam de cerca de 250 GDD para dar frutos, então ainda falta um bom tempo.

---

## 🚀 Desafio

As plantas precisam de mais do que calor para crescer. De que outras coisas elas precisam?

Para esses fatores, descubra se existem sensores capazes de medi-los. E quanto a atuadores para controlar esses níveis? Como você montaria um ou mais dispositivos IoT para otimizar o crescimento das plantas?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Revisão e estudo autodirigido

* Leia mais sobre agricultura digital na [página da Wikipédia sobre agricultura digital](https://wikipedia.org/wiki/Digital_agriculture). Leia também mais sobre agricultura de precisão na [página da Wikipédia sobre agricultura de precisão](https://wikipedia.org/wiki/Precision_agriculture).
* O cálculo completo de graus-dia de crescimento é mais complicado do que a versão simplificada apresentada aqui. Leia mais sobre a equação mais complexa e como lidar com temperaturas abaixo da linha de base na [página da Wikipédia sobre graus-dia de crescimento](https://wikipedia.org/wiki/Growing_degree-day).
* Os alimentos poderão ser escassos no futuro, mesmo que ainda usemos os mesmos métodos de cultivo. Saiba mais sobre técnicas agrícolas de alta tecnologia neste [vídeo do YouTube sobre as fazendas de alta tecnologia do futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Tarefa

[Visualize os dados de GDD usando um Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->