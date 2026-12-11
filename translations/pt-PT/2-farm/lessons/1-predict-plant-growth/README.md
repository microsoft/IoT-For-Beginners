# Prever o crescimento das plantas com IoT

![Uma visão geral desta aula em formato de sketchnote](../../../../../translated_images/pt-PT/lesson-5.42b234299279d263.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introdução

As plantas precisam de certas coisas para crescer: água, dióxido de carbono, nutrientes, luz e calor. Nesta aula, vais aprender a calcular as taxas de crescimento e maturação das plantas através da medição da temperatura do ar.

Nesta aula, vamos abordar:

* [Agricultura digital](#digital-agriculture)
* [Porque é que a temperatura é importante na agricultura?](#why-is-temperature-important-when-farming)
* [Medir a temperatura ambiente](#measure-ambient-temperature)
* [Graus-dia de crescimento (GDC)](#growing-degree-days)
* [Calcular GDC com dados de sensores de temperatura](#calculate-gdd-using-temperature-sensor-data)

## Agricultura digital

A Agricultura Digital está a transformar a forma como cultivamos, recorrendo a ferramentas para recolher, armazenar e analisar dados agrícolas. Estamos atualmente num período que o Fórum Económico Mundial descreve como a «Quarta Revolução Industrial», e a ascensão da agricultura digital foi designada «Quarta Revolução Agrícola», ou «Agricultura 4.0».

> 🎓 O termo Agricultura Digital também abrange toda a «cadeia de valor agrícola», ou seja, todo o percurso da exploração agrícola até à mesa. Inclui o acompanhamento da qualidade dos produtos durante o transporte e o processamento, sistemas de armazém e de comércio eletrónico e até aplicações de aluguer de tratores!

Estas mudanças permitem aos agricultores aumentar a produtividade, utilizar menos fertilizantes e pesticidas e gerir a água de forma mais eficiente. Embora sejam utilizadas sobretudo nos países mais ricos, os sensores e outros dispositivos estão a tornar-se gradualmente mais baratos, o que os torna mais acessíveis nos países em desenvolvimento.

Algumas técnicas possibilitadas pela agricultura digital são:

* Medição da temperatura — medir a temperatura permite aos agricultores prever o crescimento e a maturação das plantas.
* Rega automatizada — medir a humidade do solo e ligar os sistemas de rega quando o solo está demasiado seco, em vez de regar em horários fixos. A rega com horário fixo pode levar a que as culturas recebam pouca água durante um período quente e seco, ou água em excesso quando chove. Regando apenas quando o solo precisa, os agricultores podem otimizar a utilização da água.
* Controlo de pragas — os agricultores podem utilizar câmaras instaladas em robôs automatizados ou drones para detetar pragas e, em seguida, aplicar pesticidas apenas onde são necessários, reduzindo a quantidade utilizada e o escoamento de pesticidas para as reservas de água locais.

✅ Pesquisa um pouco. Que outras técnicas são utilizadas para melhorar a produtividade agrícola?

> 🎓 O termo «Agricultura de Precisão» é utilizado para designar a observação, medição e resposta às culturas por parcela, ou até por zonas de uma parcela. Isto inclui medir os níveis de água, nutrientes e pragas e responder de forma precisa, por exemplo, regando apenas uma pequena parte de um campo.

## Porque é que a temperatura é importante na agricultura?

Ao aprenderem sobre as plantas, a maioria dos alunos aprende que a água, a luz, o dióxido de carbono (CO<sub>2</sub>) e os nutrientes são essenciais. As plantas também precisam de calor para crescer — é por isso que florescem na primavera, à medida que a temperatura aumenta, que os galantos e os narcisos podem brotar cedo após um breve período de calor e que as estufas aquecidas e as estufas são tão eficazes a fazer crescer plantas.

> 🎓 As estufas aquecidas e as estufas desempenham funções semelhantes, mas têm uma diferença importante. As estufas aquecidas são aquecidas artificialmente e permitem aos agricultores controlar as temperaturas com maior precisão; as estufas dependem do sol para obter calor e, normalmente, o único controlo consiste em abrir janelas ou outras aberturas para libertar o calor.

As plantas têm uma temperatura base ou mínima, uma temperatura ótima e uma temperatura máxima, todas baseadas nas temperaturas médias diárias.

* Temperatura base — é a temperatura média diária mínima necessária para uma planta crescer.
* Temperatura ótima — é a melhor temperatura média diária para obter o máximo crescimento.
* Temperatura máxima — é a temperatura máxima que uma planta consegue suportar. Acima deste valor, a planta interrompe o seu crescimento numa tentativa de conservar água e sobreviver.

> 💁 Estas são temperaturas médias, calculadas a partir das temperaturas diurnas e noturnas. As plantas também precisam de temperaturas diferentes durante o dia e a noite para realizarem a fotossíntese de forma mais eficiente e pouparem energia durante a noite.

Cada espécie de planta tem valores diferentes para as temperaturas base, ótima e máxima. É por isso que algumas plantas prosperam em países quentes e outras em países mais frios.

✅ Pesquisa um pouco. Tenta descobrir a temperatura base de algumas plantas que tenhas no jardim, na escola ou num parque local.

![Um gráfico que mostra a taxa de crescimento a aumentar com a temperatura e, depois, a diminuir quando a temperatura fica demasiado elevada](../../../../../translated_images/pt-PT/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

O gráfico acima mostra um exemplo de um gráfico da taxa de crescimento em função da temperatura. Até à temperatura base, não há crescimento. A taxa de crescimento aumenta até à temperatura ótima e, depois, diminui após atingir este pico. Na temperatura máxima, o crescimento para.

A forma deste gráfico varia de espécie para espécie. Algumas têm uma queda mais acentuada acima da temperatura ótima; noutras, o aumento da temperatura base até à ótima é mais lento.

> 💁 Para obter o melhor crescimento, um agricultor precisa de conhecer os três valores de temperatura e compreender a forma dos gráficos das plantas que está a cultivar.

Se um agricultor controlar a temperatura, por exemplo, numa estufa aquecida comercial, poderá otimizá-la para as suas plantas. Por exemplo, uma estufa aquecida comercial que cultive tomates terá a temperatura definida em cerca de 25 °C durante o dia e 20 °C à noite para obter o crescimento mais rápido.

> 🍅 Combinando estas temperaturas com iluminação artificial, fertilizantes e níveis controlados de CO<sub>2</sub> 2, os produtores comerciais podem cultivar e colher durante todo o ano.

## Medir a temperatura ambiente

É possível utilizar sensores de temperatura com dispositivos IoT para medir a temperatura ambiente.

### Tarefa — medir a temperatura

Segue o guia relevante para monitorizar as temperaturas com o teu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-temp.md)
* [Computador de placa única — Raspberry Pi](pi-temp.md)
* [Computador de placa única — dispositivo virtual](virtual-device-temp.md)

## Graus-dia de crescimento

Os graus-dia de crescimento (também conhecidos como unidades de graus de crescimento) são uma forma de medir o crescimento das plantas com base na temperatura. Partindo do princípio de que uma planta tem água, nutrientes e CO<sub>2</sub>2 suficientes, a temperatura determina a taxa de crescimento.

Os graus-dia de crescimento, ou GDC, são calculados diariamente como a temperatura média, em graus Celsius, de um dia acima da temperatura base das plantas. Cada planta precisa de um determinado número de GDC para crescer, florescer ou produzir e amadurecer uma cultura. Quanto maior for o número de GDC por dia, mais depressa a planta crescerá.

> 🇺🇸 Nos Estados Unidos, os graus-dia de crescimento também podem ser calculados utilizando Fahrenheit. 5 GDC<sup>C</sup> (graus-dia de crescimento em Celsius) equivalem a 9 GDC<sup>F</sup> (graus-dia de crescimento em Fahrenheit).

A fórmula completa dos GDC é um pouco complicada, mas existe uma equação simplificada que é frequentemente utilizada como boa aproximação:

![GDC = T máx. + T mín. dividido por 2, menos T base](../../../../../translated_images/pt-PT/gdd-calculation.79b3660f9c5757aa.webp)

* **GDC** — é o número de graus-dia de crescimento
* **T<sub>máx.</sub>** — é a temperatura máxima diária em graus Celsius
* **T<sub>mín.</sub>** — é a temperatura mínima diária em graus Celsius
* **T<sub>base</sub>** — é a temperatura base das plantas em graus Celsius

> 💁 Existem variantes que têm em conta valores de T<sub>máx.</sub> acima de 30 °C ou de T<sub>mín.</sub> abaixo de T<sub>base</sub>, mas, por agora, vamos ignorá-las.

### Exemplo — milho/Milho 🌽

Consoante a variedade, o milho (ou milho) precisa de 800 a 2700 GDC para amadurecer, com uma temperatura base de 10 °C.

No primeiro dia acima da temperatura base, foram medidas as seguintes temperaturas:

| Medição | Temp. °C |
| :---------- | :-----: |
| Máxima     | 16      |
| Mínima     | 12      |

Substituindo estes valores no cálculo:

* T<sub>máx.</sub> = 16
* T<sub>mín.</sub> = 12
* T<sub>base</sub> = 10

O cálculo fica assim:

![GDC = 16 + 12 dividido por 2, menos 10, o que dá 4](../../../../../translated_images/pt-PT/gdd-calculation-corn.64a58b7a7afcd0df.webp)

O milho acumulou 4 GDC nesse dia. Partindo do princípio de que se trata de uma variedade de milho que precisa de 800 GDC para amadurecer, serão necessários mais 796 GDC para atingir a maturação.

✅ Pesquisa um pouco. Tenta descobrir quantos GDC são necessários para as plantas que tenhas no jardim, na escola ou num parque local atingirem a maturação ou produzirem culturas.

## Calcular GDC com dados de sensores de temperatura

As plantas não crescem em datas fixas — por exemplo, não podes plantar uma semente e saber que a planta dará fruto exatamente 100 dias depois. Em vez disso, enquanto agricultor, podes ter uma ideia aproximada do tempo que uma planta demora a crescer e, depois, verificar diariamente quando as culturas estão prontas.

Isto tem um grande impacto na mão de obra de uma exploração agrícola de grandes dimensões e implica o risco de o agricultor não se aperceber de que as culturas estão prontas antes do previsto. Ao medir as temperaturas, o agricultor pode calcular os GDC acumulados por uma planta, o que lhe permite verificar as culturas apenas quando se aproximam da maturação prevista.

Ao recolher dados de temperatura utilizando um dispositivo IoT, um agricultor pode receber automaticamente uma notificação quando as plantas estiverem perto da maturação. Uma arquitetura típica para isto consiste em utilizar dispositivos IoT para medir a temperatura e, em seguida, publicar estes dados de telemetria na Internet através de algo como MQTT. O código no servidor recebe estes dados e guarda-os em algum local, como uma base de dados. Assim, os dados podem ser analisados posteriormente, por exemplo, através de uma tarefa noturna que calcula os GDC desse dia, soma os GDC acumulados até ao momento por cada cultura e envia um alerta se uma planta estiver perto da maturação.

![Os dados de telemetria são enviados para um servidor e, em seguida, guardados numa base de dados](../../../../../translated_images/pt-PT/save-telemetry-database.ddc9c6bea0c5ba39.webp)

O código no servidor também pode enriquecer os dados, acrescentando informações adicionais. Por exemplo, o dispositivo IoT pode publicar um identificador que indique de que dispositivo se trata e o código no servidor pode utilizá-lo para consultar a localização do dispositivo e as culturas que está a monitorizar. Também pode acrescentar dados básicos, como a hora atual, uma vez que alguns dispositivos IoT não têm o hardware necessário para manter a hora correta ou precisam de código adicional para consultar a hora atual na Internet.

✅ Porque achas que diferentes campos podem ter temperaturas diferentes?

### Tarefa — publicar informações sobre a temperatura

Segue o guia relevante para publicar dados de temperatura através de MQTT com o teu dispositivo IoT, para que possam ser analisados mais tarde:

* [Arduino — Wio Terminal](wio-terminal-temp-publish.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-temp-publish.md)

### Tarefa — recolher e armazenar as informações sobre a temperatura

Depois de o dispositivo IoT começar a publicar telemetria, é possível escrever o código no servidor para subscrever esses dados e armazená-los. Em vez de os guardar numa base de dados, o código no servidor irá guardá-los num ficheiro de valores separados por vírgulas (CSV) . Os ficheiros CSV armazenam os dados em linhas de valores de texto, com cada valor separado por uma vírgula e cada registo numa nova linha. São uma forma prática, legível e amplamente suportada de guardar dados num ficheiro.

O ficheiro CSV terá duas colunas: *data* e *temperatura*. A coluna *data* é definida como a data e hora atuais no momento em que a mensagem é recebida pelo servidor; a *temperatura* provém da mensagem de telemetria.

1. Repete os passos da aula 4 para criar código no servidor que subscreva a telemetria. Não precisas de acrescentar código para publicar comandos.

    Os passos são os seguintes:

    * Configurar e ativar um ambiente virtual Python

    * Instalar o pacote pip paho-mqtt

    * Escrever o código para escutar as mensagens MQTT publicadas no tópico de telemetria

      > ⚠️ Se necessário, podes consultar [as instruções da aula 4 para criar uma aplicação Python que receba telemetria](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Dá um nome à pasta deste projeto `temperature-sensor-server`.

1. Certifica-te de que o `client_name` reflete este projeto:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Adiciona as seguintes instruções de importação no início do ficheiro, abaixo das instruções de importação existentes:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Isto importa uma biblioteca para ler ficheiros, uma biblioteca para interagir com ficheiros CSV e uma biblioteca para trabalhar com datas e horas.

1. Adiciona o seguinte código antes da `handle_telemetry` função:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Este código declara algumas constantes para o nome do ficheiro onde escrever e para os nomes dos cabeçalhos das colunas do ficheiro CSV. Tradicionalmente, a primeira linha de um ficheiro CSV contém cabeçalhos de coluna separados por vírgulas.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Adicione o seguinte código ao final da `handle_telemetry` função:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Este código abre o ficheiro CSV e acrescenta uma nova linha no final. A linha contém a data e a hora atuais, formatadas de forma legível, seguidas da temperatura recebida do dispositivo IoT. Os dados são armazenados em [formato ISO 8601](https://wikipedia.org/wiki/ISO_8601) com o fuso horário, mas sem microssegundos.

1. Execute este código da mesma forma que antes, certificando-se de que o seu dispositivo IoT está a enviar dados. Será criado um ficheiro CSV com o nome `temperature.csv` na mesma pasta. Se o abrir, verá datas/horas e medições de temperatura:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Execute este código durante algum tempo para recolher dados. Idealmente, deverá executá-lo durante um dia inteiro, para reunir dados suficientes para os cálculos de GDD.

    > 💁 Se estiver a utilizar o Virtual IoT Device, selecione a caixa de verificação aleatório e defina um intervalo para evitar obter sempre a mesma temperatura quando o valor da temperatura é devolvido.
    ![Selecione a caixa de verificação aleatório e defina um intervalo](../../../../../translated_images/pt-PT/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Se quiser executar isto durante um dia inteiro, tem de se certificar de que o computador onde o código do servidor está a ser executado não entra em suspensão, alterando as definições de energia ou executando algo como [este script Python para manter o sistema ativo](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Pode encontrar este código na pasta [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tarefa — calcular o GDD utilizando os dados armazenados

Depois de o servidor ter recolhido dados de temperatura, é possível calcular o GDD de uma planta.

Os passos para o fazer manualmente são:

1. Encontre a temperatura base da planta. Por exemplo, para os morangos, a temperatura base é 10 °C.

1. A partir do `temperature.csv`, encontre as temperaturas máxima e mínima do dia

1. Utilize o cálculo de GDD apresentado anteriormente para calcular o GDD

Por exemplo, se a temperatura máxima do dia for 25 °C e a mínima for 12 °C:

![GDD = 25 + 12 dividido por 2; depois, subtraia 10 ao resultado, obtendo 8,5](../../../../../translated_images/pt-PT/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Assim, os morangos receberam **8.5** GDD. Os morangos precisam de cerca de 250 GDD para dar fruto, por isso ainda falta algum tempo.

---

## 🚀 Desafio

As plantas precisam de mais do que calor para crescer. De que mais precisam?

Para estes fatores, descubra se existem sensores que os possam medir. E atuadores para controlar estes níveis? Como poderia combinar um ou mais dispositivos IoT para otimizar o crescimento das plantas?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Revisão e estudo autónomo

* Leia mais sobre agricultura digital na [página da Wikipédia sobre Agricultura Digital](https://wikipedia.org/wiki/Digital_agriculture). Leia também mais sobre agricultura de precisão na [página da Wikipédia sobre Agricultura de Precisão](https://wikipedia.org/wiki/Precision_agriculture).
* O cálculo completo dos dias de graus de crescimento é mais complexo do que a versão simplificada apresentada aqui. Saiba mais sobre a equação mais complexa e como lidar com temperaturas abaixo da linha de base na [página da Wikipédia sobre os graus-dia de crescimento](https://wikipedia.org/wiki/Growing_degree-day).
* Os alimentos poderão escassear no futuro, mesmo que continuemos a utilizar os mesmos métodos agrícolas. Saiba mais sobre técnicas agrícolas de alta tecnologia neste [vídeo do YouTube sobre as explorações agrícolas de alta tecnologia do futuro](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Trabalho

[Visualize os dados de GDD utilizando um Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->