# Localização

![Visão geral ilustrada desta aula](../../../../../translated_images/pt-PT/lesson-11.9fddbac4b664c6d5.webp)

> Ilustração de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introdução

O processo principal para levar alimentos de um agricultor até um consumidor consiste em carregar caixas de produtos agrícolas em camiões, navios, aviões ou outros veículos de transporte comercial e entregar os alimentos num determinado local — diretamente a um cliente ou num centro ou armazém para processamento. Todo o processo, de ponta a ponta, desde a exploração agrícola até ao consumidor, faz parte de um processo chamado *cadeia de abastecimento*. O vídeo abaixo, da W. P. Carey School of Business da Arizona State University, explica com mais detalhe o conceito de cadeia de abastecimento e a sua gestão.

[![O que é a gestão da cadeia de abastecimento? Um vídeo da W. P. Carey School of Business da Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Clique na imagem acima para ver um vídeo

A adição de dispositivos IoT pode melhorar significativamente a sua cadeia de abastecimento, permitindo-lhe gerir a localização dos artigos, planear melhor o transporte e o manuseamento das mercadorias e responder mais rapidamente a problemas.

Ao gerir uma frota de veículos, como camiões, é útil saber onde se encontra cada veículo em determinado momento. Os veículos podem ser equipados com sensores GPS que enviam a sua localização para sistemas IoT, permitindo aos proprietários determinar a localização dos veículos, ver o percurso que fizeram e saber quando chegarão ao destino. A maioria dos veículos circula fora da cobertura Wi-Fi, pelo que utiliza redes móveis para enviar este tipo de dados. Por vezes, o sensor GPS está integrado em dispositivos IoT mais complexos, como os livros de registo eletrónicos. Estes dispositivos registam o tempo que um camião esteve em trânsito, para garantir que os motoristas cumprem a legislação local sobre o horário de trabalho.

Nesta aula, vais aprender a localizar um veículo utilizando um Sistema de Posicionamento Global (GPS) sensor.

Nesta aula, vamos abordar:

* [Veículos conectados](#connected-vehicles)
* [Coordenadas geoespaciais](#geospatial-coordinates)
* [Sistemas de Posicionamento Global (GPS)](#global-positioning-systems-gps)
* [Ler dados do sensor GPS](#read-gps-sensor-data)
* [Dados NMEA do GPS](#nmea-gps-data)
* [Descodificar dados do sensor GPS](#decode-gps-sensor-data)

## Veículos conectados

A IoT está a transformar a forma como as mercadorias são transportadas, criando frotas de *veículos conectados*. Estes veículos estão ligados a sistemas informáticos centrais, para comunicar informações sobre a sua localização e outros dados dos sensores. Uma frota de veículos conectados oferece inúmeras vantagens:

* Localização — é possível determinar onde se encontra um veículo a qualquer momento, o que permite:

  * Receber alertas quando um veículo estiver prestes a chegar ao destino, para preparar uma equipa para descarregar a carga
  * Localizar veículos roubados
  * Combinar dados de localização e de percurso com informações sobre problemas de trânsito, para permitir alterar o percurso dos veículos durante a viagem
  * Cumprir as obrigações fiscais. Alguns países cobram aos veículos em função da distância percorrida em vias públicas (como [o imposto RUC da Nova Zelândia](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), pelo que saber quando um veículo circula em vias públicas ou privadas facilita o cálculo do imposto devido.
  * Saber para onde enviar equipas de manutenção em caso de avaria

* Telemetria do condutor — permite garantir que os condutores respeitam os limites de velocidade, fazem curvas a velocidades adequadas, travam com antecedência e de forma eficiente e conduzem em segurança. Os veículos conectados também podem ter câmaras para gravar incidentes. Estas informações podem ser associadas ao seguro, permitindo reduzir os prémios dos bons condutores.

* Cumprimento dos horários de condução — garantir que os condutores só conduzem durante as horas legalmente permitidas, com base nas horas a que ligam e desligam o motor.

Estas vantagens podem ser combinadas — por exemplo, é possível combinar o cumprimento dos horários de condução com o seguimento da localização para alterar o percurso dos condutores caso não consigam chegar ao destino dentro do tempo de condução permitido. Também podem ser combinadas com outros dados de telemetria específicos do veículo, como dados de temperatura de camiões com controlo de temperatura, para alterar o percurso dos veículos se o trajeto atual impedir que as mercadorias sejam mantidas à temperatura adequada.

> 🎓 A logística é o processo de transporte de mercadorias de um local para outro, por exemplo, de uma exploração agrícola até um supermercado, passando por um ou mais armazéns. Um agricultor embala caixas de tomates, que são carregadas num camião e entregues num armazém central. Depois, são carregadas num segundo camião, que pode transportar vários tipos de produtos agrícolas, e entregues num supermercado.

O principal componente do seguimento de veículos é o GPS — sensores que conseguem determinar a sua localização em qualquer ponto da Terra. Nesta aula, vais aprender a utilizar um sensor GPS, começando por aprender a definir uma localização na Terra.

## Coordenadas geoespaciais

As coordenadas geoespaciais são utilizadas para definir pontos na superfície da Terra, tal como as coordenadas podem ser usadas para desenhar um píxel no ecrã de um computador ou posicionar pontos em ponto de cruz. Para um único ponto, existe um par de coordenadas. Por exemplo, o campus da Microsoft em Redmond, Washington, EUA, está localizado em 47.6423109, -122.1390293.

### Latitude e longitude

A Terra é uma esfera — um círculo tridimensional. Por esse motivo, os pontos são definidos dividindo-a em 360 graus, tal como na geometria dos círculos. A latitude mede o número de graus de norte para sul; a longitude mede o número de graus de este para oeste.

> 💁 Ninguém sabe ao certo por que motivo os círculos são divididos em 360 graus. A página da Wikipédia sobre o ângulo em [graus (graus) na Wikipédia](https://wikipedia.org/wiki/Degree_(angle)) apresenta algumas das possíveis explicações.

![Linhas de latitude: 90° no Polo Norte, 45° a meio caminho entre o Polo Norte e o equador, 0° no equador, -45° a meio caminho entre o equador e o Polo Sul e -90° no Polo Sul](../../../../../translated_images/pt-PT/latitude-lines.11d8d91dfb2014a5.webp)

A latitude é medida através de linhas que circundam a Terra e são paralelas ao equador, dividindo os hemisférios Norte e Sul em partes de 90° cada. O equador está a 0°, o Polo Norte está a 90°, também designados por 90° Norte, e o Polo Sul está a -90°, ou 90° Sul.

A longitude é medida pelo número de graus para este e para oeste. A origem de longitude a 0° chama-se *Meridiano de Greenwich*, e foi definida em 1884 como uma linha do Polo Norte ao Polo Sul que passa pelo [Observatório Real de Greenwich, em Inglaterra](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Linhas de longitude que vão de -180° a oeste do Meridiano de Greenwich, passam por 0° no Meridiano de Greenwich e chegam a 180° a este do Meridiano de Greenwich](../../../../../translated_images/pt-PT/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Um meridiano é uma linha reta imaginária que vai do Polo Norte ao Polo Sul, formando um semicírculo.

Para medir a longitude de um ponto, mede-se o número de graus ao longo do equador, desde o Meridiano de Greenwich até ao meridiano que passa por esse ponto. A longitude vai de -180°, ou 180° Oeste, passa por 0° no Meridiano de Greenwich e chega a 180°, ou 180° Este. 180° e -180° referem-se ao mesmo ponto: o antimeridiano, ou meridiano 180. Este é o meridiano situado no lado oposto da Terra em relação ao Meridiano de Greenwich.

> 💁 Não se deve confundir o antimeridiano com a Linha Internacional de Data, que se situa aproximadamente na mesma posição, mas não é uma linha reta e varia para contornar fronteiras geopolíticas.

✅ Faz alguma pesquisa: tenta encontrar a latitude e a longitude da tua localização atual.

### Graus, minutos e segundos vs. graus decimais

Tradicionalmente, as medições de latitude e longitude eram feitas com a numeração sexagesimal, ou de base 60, um sistema de numeração utilizado pelos antigos Babilónios, que fizeram as primeiras medições e registos de tempo e distância. Provavelmente usas o sistema sexagesimal todos os dias sem te aperceberes — ao dividir as horas em 60 minutos e os minutos em 60 segundos.

A longitude e a latitude são medidas em graus, minutos e segundos, sendo um minuto igual a 1/60 de um grau e um segundo igual a 1/60 de um minuto.

Por exemplo, no equador:

* 1° de latitude corresponde a **111,3 quilómetros**
* 1 minuto de latitude corresponde a 111,3/60 = **1,855 quilómetros**
* 1 segundo de latitude corresponde a 1,855/60 = **0,031 quilómetros**

O símbolo de minuto é uma plica e o de segundo são duas plicas. Por exemplo, 2 graus, 17 minutos e 43 segundos escreve-se 2°17'43". As frações de segundo são indicadas com decimais; por exemplo, meio segundo é 0°0'0,5".

Os computadores não funcionam em base 60, por isso, ao utilizar dados GPS, estas coordenadas são expressas em graus decimais na maioria dos sistemas informáticos. Por exemplo, 2°17'43" corresponde a 2.295277. Normalmente, omite-se o símbolo de grau.

As coordenadas de um ponto são sempre indicadas como `latitude, longitude`, pelo que o exemplo anterior do campus da Microsoft, em 47.6423109,-122.117198, tem:

* Uma latitude de 47.6423109 (47.6423109 graus a norte do equador)
* Uma longitude de -122.1390293 (122.1390293 graus a oeste do Meridiano de Greenwich).

![O campus da Microsoft em 47.6423109,-122.117198](../../../../../translated_images/pt-PT/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistemas de Posicionamento Global (GPS)

Os sistemas GPS utilizam vários satélites em órbita à volta da Terra para localizar a tua posição. Provavelmente já usaste sistemas GPS sem te aperceberes — para encontrar a tua localização numa aplicação de mapas do telemóvel, como o Apple Maps ou o Google Maps; para ver onde está o teu veículo numa aplicação de transporte, como a Uber ou a Lyft; ou ao utilizar um sistema de navegação por satélite (navegação por satélite) no teu carro.

> 🎓 Os satélites da «navegação por satélite» são satélites GPS!

Os sistemas GPS funcionam com vários satélites que enviam um sinal com a posição atual de cada satélite e uma marca temporal precisa. Estes sinais são enviados por ondas de rádio e detetados por uma antena no sensor GPS. O sensor GPS deteta estes sinais e, utilizando a hora atual, mede quanto tempo o sinal demorou a chegar do satélite ao sensor. Como a velocidade das ondas de rádio é constante, o sensor GPS pode utilizar a marca temporal enviada para calcular a distância entre o sensor e o satélite. Ao combinar os dados e as posições enviados por pelo menos 3 satélites, o sensor GPS consegue determinar a sua localização na Terra.

> 💁 Os sensores GPS precisam de antenas para detetar ondas de rádio. As antenas integradas nos camiões e carros com GPS de bordo estão posicionadas de modo a obter um bom sinal, geralmente no para-brisas ou no tejadilho. Se estiveres a utilizar um sistema GPS separado, como um smartphone ou um dispositivo IoT, tens de garantir que a antena integrada no sistema GPS ou no telemóvel tem uma vista desimpedida do céu, por exemplo, colocando o dispositivo no para-brisas.

![Ao conhecer a distância entre o sensor e vários satélites, é possível calcular a localização](../../../../../translated_images/pt-PT/gps-satellites.04acf1148fe25fbf.webp)

Os satélites GPS orbitam a Terra e não estão num ponto fixo acima do sensor. Por isso, os dados de localização incluem a altitude acima do nível do mar, além da latitude e da longitude.

O GPS tinha limitações de precisão impostas pelos militares dos EUA, que limitavam a precisão a cerca de 5 metros. Essa limitação foi removida em 2000, permitindo uma precisão de 30 centímetros. Nem sempre é possível obter essa precisão, devido à interferência nos sinais.

✅ Se tiveres um smartphone, abre a aplicação de mapas e verifica a precisão da tua localização. O telemóvel pode demorar algum tempo a detetar vários satélites e a obter uma localização mais precisa.

> 💁 Os satélites têm relógios atómicos incrivelmente precisos, mas estes atrasam-se 38 microssegundos (0,0000038 segundos) por dia em relação aos relógios atómicos na Terra, devido à desaceleração do tempo à medida que a velocidade aumenta, tal como previsto pelas teorias da relatividade restrita e geral de Einstein — os satélites viajam mais depressa do que a rotação da Terra. Este desfasamento foi utilizado para comprovar as previsões da relatividade restrita e geral e tem de ser compensado na conceção dos sistemas GPS. Literalmente, o tempo passa mais devagar num satélite GPS.

Os sistemas GPS foram desenvolvidos e implementados por vários países e uniões políticas, incluindo os EUA, a Rússia, o Japão, a Índia, a UE e a China. Os sensores GPS modernos conseguem ligar-se à maioria destes sistemas para obter localizações mais rápidas e precisas.

> 🎓 Os grupos de satélites de cada sistema são designados por constelações.

## Ler dados do sensor GPS

A maioria dos sensores GPS envia dados GPS através de UART.

> ⚠️ O UART foi abordado no [projeto 2, aula 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Consulta essa aula se necessário.

Podes utilizar um sensor GPS no teu dispositivo IoT para obter dados GPS.

### Tarefa — ligar um sensor GPS e ler dados GPS

Segue o guia adequado para ler dados GPS utilizando o teu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Computador de placa única — Raspberry Pi](pi-gps-sensor.md)
* [Computador de placa única — dispositivo virtual](virtual-device-gps-sensor.md)

## Dados GPS NMEA

Quando executou o código, terá visto no resultado algo que pode parecer uma sequência sem sentido. Na verdade, são dados GPS padrão, e tudo tem significado.

Os sensores GPS enviam dados através de mensagens NMEA, utilizando a norma NMEA 0183. NMEA é o acrónimo de [National Marine Electronics Association](https://www.nmea.org), uma organização comercial sediada nos EUA que define normas de comunicação entre equipamentos eletrónicos marítimos.

> 💁 Esta norma é proprietária e custa pelo menos US$2 000, mas existe informação suficiente sobre ela no domínio público para que a maior parte da norma tenha sido objeto de engenharia inversa e possa ser utilizada em código aberto e noutro código não comercial.

Estas mensagens são baseadas em texto. Cada mensagem consiste numa *frase* que começa com um `$` carácter, seguido de 2 caracteres que indicam a origem da mensagem (por exemplo, GP para o sistema GPS dos EUA, GN para o GLONASS, o sistema GPS russo), e 3 caracteres que indicam o tipo de mensagem. O resto da mensagem consiste em campos separados por vírgulas e termina com um carácter de nova linha.

Alguns dos tipos de mensagens que podem ser recebidos são:

| Tipo | Descrição |
| ---- | ----------- |
| GGA | Dados da determinação da posição GPS, incluindo a latitude, a longitude e a altitude do sensor GPS, bem como o número de satélites visíveis utilizados para calcular esta posição. |
| ZDA | A data e a hora atuais, incluindo o fuso horário local |
| GSV | Detalhes dos satélites visíveis — definidos como os satélites dos quais o sensor GPS consegue detetar sinais |

> 💁 Os dados GPS incluem marcas temporais, por isso, se necessário, o seu dispositivo IoT pode obter a hora a partir de um sensor GPS, em vez de depender de um servidor NTP ou de um relógio de tempo real interno.

A mensagem GGA inclui a localização atual no formato `(dd)dmm.mmmm` , juntamente com um único carácter que indica a direção. O `d` no formato corresponde a graus, e o `m` corresponde a minutos, sendo os segundos expressos como casas decimais dos minutos. Por exemplo, 2°17'43" corresponderia a 217.716666667 — 2 graus e 17.716666667 minutos.

O carácter de direção pode ser `N` ou `S` para indicar norte ou sul na latitude, e `E` ou `W` para indicar este ou oeste na longitude. Por exemplo, uma latitude de 2°17'43" teria o carácter de direção `N`, enquanto -2°17'43" teria o carácter de direção `S`.

Por exemplo, a frase NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* A parte da latitude é `4738.538654,N`, que se converte em 47.6423109 em graus decimais. `4738.538654` corresponde a 47.6423109, e a direção é `N` (norte), pelo que se trata de uma latitude positiva.

* A parte da longitude é `12208.341758,W`, que se converte em -122.1390293 em graus decimais. `12208.341758` corresponde a 122.1390293°, e a direção é `W` (oeste), pelo que se trata de uma longitude negativa.

## Descodificar os dados do sensor GPS

Em vez de utilizar os dados NMEA em bruto, é melhor descodificá-los para um formato mais útil. Existem várias bibliotecas de código aberto que pode utilizar para ajudar a extrair dados úteis das mensagens NMEA em bruto.

### Tarefa — descodificar os dados do sensor GPS

Siga o guia relevante para descodificar os dados do sensor GPS utilizando o seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-decode.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-gps-decode.md)

---

## 🚀 Desafio

Escreva o seu próprio descodificador NMEA! Em vez de recorrer a bibliotecas de terceiros para descodificar frases NMEA, consegue escrever o seu próprio descodificador para extrair a latitude e a longitude das frases NMEA?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Revisão e estudo autónomo

* Leia mais sobre coordenadas geoespaciais na [página do sistema de coordenadas geográficas na Wikipédia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Leia sobre os meridianos de referência noutros corpos celestes além da Terra na [página do meridiano de referência na Wikipédia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Pesquise os vários sistemas GPS de diferentes governos e uniões políticas do mundo, como a UE, o Japão, a Rússia, a Índia e os EUA.

## Trabalho

[Investigue outros dados GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->