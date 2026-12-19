# Rastreamento de localização

![Visão geral desta aula em sketchnote](../../../../../translated_images/pt-BR/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introdução

O processo principal para levar alimentos de um agricultor até um consumidor envolve carregar caixas de produtos em caminhões, navios, aviões ou outros veículos de transporte comercial e entregar os alimentos em algum lugar — diretamente a um cliente ou a um centro ou armazém para processamento. Todo o processo, da fazenda ao consumidor, faz parte de um processo chamado *cadeia de suprimentos*. O vídeo abaixo, da W. P. Carey School of Business da Arizona State University, fala em mais detalhes sobre o conceito de cadeia de suprimentos e como ela é gerenciada.

[![O que é gerenciamento da cadeia de suprimentos? Um vídeo da W. P. Carey School of Business da Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Clique na imagem acima para assistir a um vídeo

A adição de dispositivos IoT pode melhorar drasticamente sua cadeia de suprimentos, permitindo gerenciar a localização dos itens, planejar melhor o transporte e o manuseio de mercadorias e responder mais rapidamente a problemas.

Ao gerenciar uma frota de veículos, como caminhões, é útil saber onde cada veículo está em determinado momento. Os veículos podem ser equipados com sensores GPS que enviam sua localização para sistemas IoT, permitindo que os proprietários identifiquem sua posição, vejam o trajeto percorrido e saibam quando chegarão ao destino. A maioria dos veículos opera fora da cobertura Wi-Fi, por isso usa redes celulares para enviar esse tipo de dado. Às vezes, o sensor GPS é integrado a dispositivos IoT mais complexos, como diários de bordo eletrônicos. Esses dispositivos monitoram por quanto tempo um caminhão esteve em trânsito para garantir que os motoristas cumpram as leis locais sobre jornada de trabalho.

Nesta aula, você aprenderá a rastrear a localização de um veículo usando um sensor do Sistema de Posicionamento Global (GPS) .

Nesta aula, abordaremos:

* [Veículos conectados](#connected-vehicles)
* [Coordenadas geoespaciais](#geospatial-coordinates)
* [Sistemas de Posicionamento Global (GPS)](#global-positioning-systems-gps)
* [Ler dados do sensor GPS](#read-gps-sensor-data)
* [Dados GPS NMEA](#nmea-gps-data)
* [Decodificar dados do sensor GPS](#decode-gps-sensor-data)

## Veículos conectados

A IoT está transformando a maneira como as mercadorias são transportadas, criando frotas de *veículos conectados*. Esses veículos se conectam a sistemas de TI centrais, informando sua localização e outros dados de sensores. Ter uma frota de veículos conectados oferece vários benefícios:

* Rastreamento de localização — você pode identificar a posição de um veículo a qualquer momento, o que permite:

  * Receber alertas quando um veículo estiver prestes a chegar ao destino, para preparar uma equipe para descarregar
  * Localizar veículos roubados
  * Combinar dados de localização e rota com informações sobre o trânsito para redirecionar veículos durante o trajeto
  * Cumprir as obrigações fiscais. Alguns países cobram dos veículos de acordo com a distância percorrida em vias públicas (como [o RUC da Nova Zelândia](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), portanto, saber quando um veículo está em vias públicas ou privadas facilita o cálculo dos impostos devidos.
  * Saber para onde enviar equipes de manutenção em caso de pane

* Telemetria do motorista — possibilita garantir que os motoristas respeitem os limites de velocidade, façam curvas em velocidades adequadas, freiem com antecedência e eficiência e dirijam com segurança. Os veículos conectados também podem ter câmeras para registrar incidentes. Isso pode ser vinculado ao seguro, reduzindo as tarifas para bons motoristas.

* Conformidade com a jornada dos motoristas — garante que os motoristas dirijam apenas durante as horas legalmente permitidas, com base nos horários em que ligam e desligam o motor.

Esses benefícios podem ser combinados — por exemplo, combinar a conformidade com a jornada dos motoristas com o rastreamento de localização para redirecioná-los caso não consigam chegar ao destino dentro do período de direção permitido. Também é possível combiná-los com outros dados de telemetria específicos do veículo, como dados de temperatura de caminhões com controle de temperatura, para redirecionar veículos caso a rota atual impeça que as mercadorias sejam mantidas na temperatura adequada.

> 🎓 Logística é o processo de transportar mercadorias de um lugar para outro, como de uma fazenda até um supermercado, passando por um ou mais armazéns. Um agricultor embala caixas de tomates, que são carregadas em um caminhão e levadas a um armazém central. Em seguida, elas são colocadas em um segundo caminhão, que pode conter uma mistura de diferentes tipos de produtos, e entregues a um supermercado.

O principal componente do rastreamento de veículos é o GPS — sensores que conseguem identificar sua localização em qualquer lugar da Terra. Nesta aula, você aprenderá a usar um sensor GPS, começando por como definir uma localização na Terra.

## Coordenadas geoespaciais

As coordenadas geoespaciais são usadas para definir pontos na superfície da Terra, assim como coordenadas podem ser usadas para desenhar em um pixel da tela de um computador ou posicionar pontos em um bordado de ponto cruz. Para um único ponto, há um par de coordenadas. Por exemplo, o campus da Microsoft em Redmond, Washington, EUA, fica em 47.6423109, -122.1390293.

### Latitude e longitude

A Terra é uma esfera — um círculo tridimensional. Por isso, os pontos são definidos dividindo-a em 360 graus, como na geometria dos círculos. A latitude mede o número de graus de norte a sul, e a longitude mede o número de graus de leste a oeste.

> 💁 Ninguém sabe ao certo por que os círculos são divididos em 360 graus. A página da Wikipédia sobre [ângulos (em graus) grau](https://wikipedia.org/wiki/Degree_(angle)) apresenta alguns dos possíveis motivos.

![Linhas de latitude de 90° no Polo Norte, 45° a meio caminho entre o Polo Norte e o equador, 0° no equador, -45° a meio caminho entre o equador e o Polo Sul e -90° no Polo Sul](../../../../../translated_images/pt-BR/latitude-lines.11d8d91dfb2014a5.webp)

A latitude é medida por linhas que circundam a Terra e são paralelas ao equador, dividindo os hemisférios Norte e Sul em 90° cada. O equador está a 0°, o Polo Norte está a 90°, também conhecido como 90° Norte, e o Polo Sul está a -90°, ou 90° Sul.

A longitude é medida pelo número de graus a leste e a oeste. A origem de 0° da longitude é chamada de *Meridiano de Greenwich*, e foi definida em 1884 como uma linha do Polo Norte ao Polo Sul que passa pelo [Observatório Real de Greenwich, na Inglaterra](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Linhas de longitude que vão de -180° a oeste do Meridiano de Greenwich, passam por 0° no Meridiano de Greenwich e chegam a 180° a leste do Meridiano de Greenwich](../../../../../translated_images/pt-BR/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Um meridiano é uma linha reta imaginária que vai do Polo Norte ao Polo Sul, formando um semicírculo.

Para medir a longitude de um ponto, mede-se o número de graus ao longo do equador entre o Meridiano de Greenwich e um meridiano que passa por esse ponto. A longitude vai de -180°, ou 180° Oeste, passa por 0° no Meridiano de Greenwich e chega a 180°, ou 180° Leste. 180° e -180° se referem ao mesmo ponto, o antimeridiano ou meridiano de 180°. Esse é um meridiano no lado oposto da Terra em relação ao Meridiano de Greenwich.

> 💁 O antimeridiano não deve ser confundido com a Linha Internacional de Data, que fica aproximadamente na mesma posição, mas não é uma linha reta e varia para contornar fronteiras geopolíticas.

✅ Pesquise: tente descobrir a latitude e a longitude da sua localização atual.

### Graus, minutos e segundos versus graus decimais

Tradicionalmente, as medições de latitude e longitude eram feitas usando o sistema sexagesimal, ou base 60, um sistema de numeração usado pelos antigos babilônios, que fizeram as primeiras medições e registros de tempo e distância. Você provavelmente usa o sistema sexagesimal todos os dias sem perceber — ao dividir horas em 60 minutos e minutos em 60 segundos.

A longitude e a latitude são medidas em graus, minutos e segundos, sendo que um minuto equivale a 1/60 de um grau e um segundo equivale a 1/60 de minuto.

Por exemplo, no equador:

* 1° de latitude equivale a **111,3 quilômetros**
* 1 minuto de latitude equivale a 111,3/60 = **1,855 quilômetros**
* 1 segundo de latitude equivale a 1,855/60 = **0,031 quilômetros**

O símbolo de minuto é uma aspa simples; o de segundo é uma aspa dupla. Por exemplo, 2 graus, 17 minutos e 43 segundos seriam escritos como 2°17'43". Frações de segundos são expressas como decimais; por exemplo, meio segundo é 0°0'0.5".

Os computadores não trabalham na base 60, então, ao usar dados GPS na maioria dos sistemas de computador, essas coordenadas são expressas em graus decimais. Por exemplo, 2°17'43" é 2.295277. Geralmente, o símbolo de grau é omitido.

As coordenadas de um ponto são sempre informadas como `latitude, longitude`, então o exemplo anterior do campus da Microsoft, em 47.6423109,-122.117198, tem:

* Latitude de 47.6423109 (47.6423109 graus ao norte do equador)
* Longitude de -122.1390293 (122.1390293 graus a oeste do Meridiano de Greenwich).

![O campus da Microsoft em 47.6423109,-122.117198](../../../../../translated_images/pt-BR/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistemas de Posicionamento Global (GPS)

Os sistemas GPS usam vários satélites que orbitam a Terra para localizar sua posição. Você provavelmente já usou sistemas GPS sem nem saber — para encontrar sua localização em um aplicativo de mapas no celular, como o Apple Maps ou o Google Maps; para ver onde está seu veículo em um aplicativo de transporte por aplicativo, como o Uber ou o Lyft; ou ao usar a navegação por satélite (navegação por satélite) no seu carro.

> 🎓 Os satélites da “navegação por satélite” são satélites GPS!

Os sistemas GPS funcionam com vários satélites que enviam um sinal com a posição atual de cada satélite e um registro de data e hora preciso. Esses sinais são enviados por ondas de rádio e detectados por uma antena no sensor GPS. Um sensor GPS detecta esses sinais e, usando o horário atual, mede quanto tempo o sinal levou para chegar do satélite ao sensor. Como a velocidade das ondas de rádio é constante, o sensor GPS pode usar o registro de data e hora enviado para calcular a distância entre o sensor e o satélite. Ao combinar os dados de pelo menos três satélites com as posições enviadas, o sensor GPS consegue identificar sua localização na Terra.

> 💁 Os sensores GPS precisam de antenas para detectar ondas de rádio. As antenas integradas aos caminhões e carros com GPS de bordo são posicionadas para obter um bom sinal, geralmente no para-brisa ou no teto. Se você estiver usando um sistema GPS separado, como um smartphone ou um dispositivo IoT, será necessário garantir que a antena integrada ao sistema GPS ou ao telefone tenha uma visão desobstruída do céu, por exemplo, instalando-o no para-brisa.

![Conhecendo a distância entre o sensor e vários satélites, é possível calcular a localização](../../../../../translated_images/pt-BR/gps-satellites.04acf1148fe25fbf.webp)

Os satélites GPS orbitam a Terra, não ficam em um ponto fixo acima do sensor, portanto os dados de localização incluem a altitude acima do nível do mar, além da latitude e da longitude.

O GPS costumava ter limitações de precisão impostas pelas Forças Armadas dos EUA, que restringiam a precisão a cerca de 5 metros. Essa limitação foi removida em 2000, permitindo uma precisão de 30 centímetros. Nem sempre é possível alcançar essa precisão devido à interferência nos sinais.

✅ Se você tem um smartphone, abra o aplicativo de mapas e veja a precisão da sua localização. Pode levar um pouco de tempo para que o telefone detecte vários satélites e obtenha uma localização mais precisa.

> 💁 Os satélites contêm relógios atômicos incrivelmente precisos, mas eles atrasam 38 microssegundos (0,0000038 segundo) por dia em relação aos relógios atômicos na Terra, devido à passagem mais lenta do tempo à medida que a velocidade aumenta, conforme previsto pelas teorias da relatividade especial e geral de Einstein — os satélites viajam mais rápido que a rotação da Terra. Esse desvio foi usado para comprovar as previsões da relatividade especial e geral e precisa ser compensado no projeto dos sistemas GPS. Literalmente, o tempo passa mais devagar em um satélite GPS.

Sistemas GPS foram desenvolvidos e implantados por vários países e uniões políticas, incluindo os EUA, a Rússia, o Japão, a Índia, a UE e a China. Os sensores GPS modernos podem se conectar à maioria desses sistemas para obter localizações mais rápidas e precisas.

> 🎓 Os grupos de satélites de cada implantação são chamados de constelações.

## Ler dados do sensor GPS

A maioria dos sensores GPS envia dados GPS por UART.

> ⚠️ UART foi abordado no [projeto 2, aula 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Consulte essa aula novamente se necessário.

Você pode usar um sensor GPS no seu dispositivo IoT para obter dados GPS.

### Tarefa — conectar um sensor GPS e ler dados GPS

Siga o guia correspondente para ler dados GPS usando seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Computador de placa única — Raspberry Pi](pi-gps-sensor.md)
* [Computador de placa única — dispositivo virtual](virtual-device-gps-sensor.md)

## Dados GPS NMEA

Ao executar seu código, você deve ter visto algo que pode parecer um amontoado de caracteres sem sentido na saída. Na verdade, são dados GPS padrão, e tudo tem um significado.

Os sensores GPS enviam dados usando mensagens NMEA, de acordo com o padrão NMEA 0183. NMEA é a sigla de [National Marine Electronics Association](https://www.nmea.org), uma organização comercial sediada nos EUA que define padrões de comunicação entre dispositivos eletrônicos marítimos.

> 💁 Esse padrão é proprietário e custa pelo menos US$2.000, mas há informações suficientes sobre ele em domínio público para que a maior parte do padrão tenha sido submetida à engenharia reversa e possa ser usada em código aberto e em outros códigos não comerciais.

Essas mensagens são baseadas em texto. Cada mensagem consiste em uma *sentença* que começa com um `$` caractere, seguido de 2 caracteres que indicam a origem da mensagem (por exemplo, GP para o sistema GPS dos EUA, GN para o GLONASS, o sistema russo), e 3 caracteres que indicam o tipo de mensagem. O restante da mensagem é composto por campos separados por vírgulas e termina com um caractere de nova linha.

Alguns dos tipos de mensagem que podem ser recebidos são:

| Tipo | Descrição |
| ---- | ----------- |
| GGA | Dados de posicionamento GPS, incluindo a latitude, a longitude e a altitude do sensor GPS, além do número de satélites visíveis usados para calcular essa posição. |
| ZDA | Data e hora atuais, incluindo o fuso horário local |
| GSV | Detalhes dos satélites visíveis — definidos como os satélites dos quais o sensor GPS consegue detectar sinais |

> 💁 Os dados GPS incluem carimbos de data e hora, então, se necessário, seu dispositivo IoT pode obter a hora de um sensor GPS, em vez de depender de um servidor NTP ou de um relógio interno de tempo real.

A mensagem GGA inclui a localização atual usando o formato `(dd)dmm.mmmm` , junto com um único caractere que indica a direção. O `d` no formato representa os graus, e o `m` representa os minutos, com os segundos expressos como frações decimais de minutos. Por exemplo, 2°17'43" seria 217.716666667 — 2 graus e 17,716666667 minutos.

O caractere de direção pode ser `N` ou `S` para indicar norte ou sul na latitude, e `E` ou `W` para indicar leste ou oeste na longitude. Por exemplo, uma latitude de 2°17'43" teria o caractere de direção `N`, enquanto -2°17'43" teria o caractere de direção `S`.

Por exemplo, a sentença NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* A parte da latitude é `4738.538654,N`, que se converte em 47.6423109 graus decimais. `4738.538654` é 47.6423109, e a direção é `N` (norte), portanto, a latitude é positiva.

* A parte da longitude é `12208.341758,W`, que se converte em -122.1390293 graus decimais. `12208.341758` é 122.1390293°, e a direção é `W` (oeste), portanto, a longitude é negativa.

## Decodificar dados do sensor GPS

Em vez de usar os dados NMEA brutos, é melhor decodificá-los em um formato mais útil. Há várias bibliotecas de código aberto que você pode usar para ajudar a extrair dados úteis das mensagens NMEA brutas.

### Tarefa — decodificar dados do sensor GPS

Siga o guia relevante para decodificar os dados do sensor GPS usando seu dispositivo IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-decode.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-gps-decode.md)

---

## 🚀 Desafio

Escreva seu próprio decodificador NMEA! Em vez de depender de bibliotecas de terceiros para decodificar sentenças NMEA, você consegue escrever seu próprio decodificador para extrair latitude e longitude das sentenças NMEA?

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Revisão e estudo individual

* Leia mais sobre coordenadas geoespaciais na [página sobre o sistema de coordenadas geográficas na Wikipédia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Leia sobre os meridianos principais de outros corpos celestes além da Terra na [página sobre o meridiano principal na Wikipédia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Pesquise os diferentes sistemas GPS de vários governos e uniões políticas, como os da UE, do Japão, da Rússia, da Índia e dos EUA.

## Tarefa

[Investigue outros dados GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->