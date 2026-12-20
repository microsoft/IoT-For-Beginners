# Mantenha sua planta segura

![Visão geral desta lição em formato de sketchnote](../../../../../translated_images/pt-BR/lesson-10.829c86b80b9403bb.webp)

> Sketchnote por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introdução

Nas últimas lições, você criou um dispositivo IoT para monitorar o solo e o conectou à nuvem. Mas e se hackers a serviço de um agricultor rival conseguissem assumir o controle dos seus dispositivos IoT? E se eles enviassem leituras altas de umidade do solo para que suas plantas nunca fossem regadas, ou ligassem seu sistema de irrigação para funcionar sem parar, matando suas plantas por excesso de água e custando uma pequena fortuna em água?

Nesta lição, você aprenderá a proteger dispositivos IoT. Como esta é a última lição deste projeto, você também aprenderá a limpar seus recursos na nuvem, reduzindo possíveis custos.

Nesta lição, abordaremos:

* [Por que é necessário proteger dispositivos IoT?](#why-do-you-need-to-secure-iot-devices)
* [Criptografia](#cryptography)
* [Proteja seus dispositivos IoT](#secure-your-iot-devices)
* [Gerar e usar um certificado X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Esta é a última lição deste projeto. Portanto, depois de concluir esta lição e a tarefa, não se esqueça de limpar seus serviços de nuvem. Você precisará deles para concluir a tarefa, então lembre-se de fazer isso primeiro.
>
> Consulte [o guia para limpar seu projeto](../../../clean-up.md) se precisar de instruções sobre como fazer isso.

## Por que é necessário proteger dispositivos IoT?

A segurança de IoT envolve garantir que somente os dispositivos esperados possam se conectar ao seu serviço de IoT na nuvem e enviar telemetria a ele, e que somente o serviço de nuvem possa enviar comandos aos seus dispositivos. Os dados de IoT também podem ser pessoais, incluindo informações médicas ou íntimas; por isso, seu aplicativo inteiro precisa levar a segurança em consideração para impedir que esses dados sejam expostos.

Se seu aplicativo de IoT não for seguro, há vários riscos:

* Um dispositivo falso poderia enviar dados incorretos, fazendo com que seu aplicativo respondesse de forma errada. Por exemplo, ele poderia enviar leituras constantemente altas de umidade do solo, fazendo com que seu sistema de irrigação nunca ligasse e suas plantas morressem por falta de água
* Usuários não autorizados poderiam ler dados dos dispositivos IoT, incluindo dados pessoais ou essenciais para os negócios
* Hackers poderiam enviar comandos para controlar um dispositivo de uma forma que causasse danos a ele ou ao hardware conectado
* Ao se conectar a um dispositivo IoT, hackers podem usá-lo para acessar outras redes e obter acesso a sistemas privados
* Usuários mal-intencionados poderiam acessar dados pessoais e usá-los para extorsão

Esses cenários acontecem na vida real o tempo todo. Alguns exemplos foram apresentados em lições anteriores, mas aqui estão mais alguns:

* Em 2018, hackers usaram um ponto de acesso Wi-Fi aberto no termostato de um aquário para acessar a rede de um cassino e roubar dados. [The Hacker News - Cassino é invadido por meio de um termômetro de aquário conectado à Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Em 2016, a botnet Mirai lançou um ataque de negação de serviço contra a Dyn, um provedor de serviços de Internet, derrubando grandes partes da Internet. Essa botnet usou malware para se conectar a dispositivos IoT, como DVRs e câmeras, que usavam nomes de usuário e senhas padrão, e a partir daí lançou o ataque. [The Guardian - Ataque DDoS que interrompeu a Internet foi o maior da história, afirmam especialistas](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* A Spiral Toys tinha um banco de dados de usuários de seus brinquedos conectados CloudPets disponível publicamente na Internet. [Troy Hunt - Dados de ursinhos de pelúcia CloudPets conectados vazam e são usados para extorsão, expondo mensagens de voz de crianças](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* O Strava identificava os corredores pelos quais você passava e mostrava seus percursos, permitindo que desconhecidos descobrissem efetivamente onde você mora. [Kim Komndo - Aplicativo de fitness pode levar um desconhecido direto à sua casa — altere esta configuração](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Pesquise: procure mais exemplos de invasões de IoT e violações de dados de IoT, especialmente envolvendo itens pessoais, como escovas de dentes ou balanças conectadas à Internet. Pense no impacto que essas invasões poderiam ter sobre as vítimas ou os clientes.

> 💁 Segurança é um tema enorme, e esta lição abordará apenas alguns dos conceitos básicos sobre como conectar seu dispositivo à nuvem. Outros tópicos que não serão abordados incluem monitoramento de alterações nos dados durante a transmissão, invasão direta de dispositivos ou alterações nas configurações dos dispositivos. A invasão de dispositivos IoT é uma ameaça tão grande que ferramentas como [Azure Defender para IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) foram desenvolvidas. Essas ferramentas são semelhantes aos antivírus e às ferramentas de segurança que você pode ter no computador, mas foram projetadas para dispositivos IoT pequenos e de baixo consumo de energia.

## Criptografia

Quando um dispositivo se conecta a um serviço de IoT, ele usa um ID para se identificar. O problema é que esse ID pode ser clonado: um hacker poderia configurar um dispositivo mal-intencionado que usa o mesmo ID de um dispositivo real, mas envia dados falsos.

![Dispositivos legítimos e mal-intencionados poderiam usar o mesmo ID para enviar telemetria](../../../../../translated_images/pt-BR/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Uma forma de contornar isso é converter os dados enviados em um formato embaralhado, usando algum tipo de valor para embaralhar os dados que seja conhecido apenas pelo dispositivo e pela nuvem. Esse processo é chamado de *criptografia*, e o valor usado para criptografar os dados é chamado de *chave de criptografia*.

![Se a criptografia for usada, somente mensagens criptografadas serão aceitas; as demais serão rejeitadas](../../../../../translated_images/pt-BR/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

O serviço de nuvem pode então converter os dados de volta para um formato legível, usando um processo chamado *descriptografia*, usando a mesma chave de criptografia ou uma *chave de descriptografia*. Se a mensagem criptografada não puder ser descriptografada pela chave, significa que o dispositivo foi invadido e a mensagem será rejeitada.

A técnica usada para criptografar e descriptografar é chamada de *criptografia*.

### Criptografia antiga

Os primeiros tipos de criptografia eram cifras de substituição, que datam de 3.500 anos atrás. As cifras de substituição consistem em substituir uma letra por outra. Por exemplo, a [cifra de César](https://wikipedia.org/wiki/Caesar_cipher) consiste em deslocar o alfabeto uma quantidade definida de posições, conhecida apenas pelo remetente da mensagem criptografada e pelo destinatário pretendido.

A [cifra de Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) foi além, usando palavras para criptografar o texto, de modo que cada letra do texto original fosse deslocada uma quantidade diferente, em vez de sempre deslocar o mesmo número de letras.

A criptografia era usada para diversos fins, como proteger a receita do esmalte de cerâmica na antiga Mesopotâmia, escrever bilhetes de amor secretos na Índia ou manter em segredo feitiços mágicos do antigo Egito.

### Criptografia moderna

A criptografia moderna é muito mais avançada, o que torna mais difícil quebrá-la do que os métodos antigos. Ela usa matemática complexa para criptografar dados com tantas chaves possíveis que ataques de força bruta se tornam inviáveis.

A criptografia é usada de muitas maneiras diferentes para proteger as comunicações. Se você estiver lendo esta página no GitHub, talvez perceba que o endereço do site começa com *HTTPS*, o que significa que a comunicação entre seu navegador e os servidores Web do GitHub é criptografada. Se alguém conseguisse ler o tráfego da Internet que circula entre seu navegador e o GitHub, não conseguiria ler os dados, pois eles estão criptografados. Seu computador pode até criptografar todos os dados do disco rígido para que, se alguém o roubar, não consiga ler nenhum dos seus dados sem sua senha.

> 🎓 HTTPS significa HyperText Transfer Protocol **Secure**

Infelizmente, nem tudo é seguro. Alguns dispositivos não têm nenhuma segurança; outros são protegidos com chaves fáceis de quebrar, e às vezes todos os dispositivos do mesmo tipo usam a mesma chave. Há relatos de dispositivos IoT muito pessoais que usam todos a mesma senha para se conectar por Wi-Fi ou Bluetooth. Se você consegue se conectar ao seu próprio dispositivo, também consegue se conectar ao dispositivo de outra pessoa. Depois de se conectar, você poderia acessar dados muito privados ou controlar o dispositivo dela.

> 💁 Apesar das complexidades da criptografia moderna e das afirmações de que quebrar uma criptografia pode levar bilhões de anos, o avanço da computação quântica trouxe a possibilidade de quebrar toda criptografia conhecida em muito pouco tempo!

### Chaves simétricas e assimétricas

Há dois tipos de criptografia: simétrica e assimétrica.

**Simétrica** A criptografia usa a mesma chave para criptografar e descriptografar os dados. O remetente e o destinatário precisam conhecer a mesma chave. Esse é o tipo menos seguro, pois a chave precisa ser compartilhada de alguma forma. Para enviar uma mensagem criptografada a um destinatário, o remetente talvez tenha que enviar primeiro a chave a ele.

![A criptografia com chave simétrica usa a mesma chave para criptografar e descriptografar uma mensagem](../../../../../translated_images/pt-BR/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Se a chave for roubada durante a transmissão, ou se o remetente ou o destinatário sofrer uma invasão e a chave for encontrada, a criptografia poderá ser quebrada.

![A criptografia com chave simétrica só é segura se um hacker não obtiver a chave; caso contrário, ele poderá interceptar e descriptografar a mensagem](../../../../../translated_images/pt-BR/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Assimétrica** A criptografia usa duas chaves — uma chave de criptografia e uma chave de descriptografia —, chamadas de par de chaves pública e/privada. A chave pública é usada para criptografar a mensagem, mas não pode ser usada para descriptografá-la. A chave privada é usada para descriptografar a mensagem, mas não pode ser usada para criptografá-la.

![A criptografia assimétrica usa chaves diferentes para criptografar e descriptografar. A chave de criptografia é enviada a todos os remetentes de mensagens para que possam criptografar uma mensagem antes de enviá-la ao destinatário que possui as chaves](../../../../../translated_images/pt-BR/send-message-asymmetric.7abe327c62615b8c.webp)

O destinatário compartilha sua chave pública, e o remetente a usa para criptografar a mensagem. Depois que a mensagem é enviada, o destinatário a descriptografa com sua chave privada. A criptografia assimétrica é mais segura porque a chave privada é mantida em segredo pelo destinatário e nunca é compartilhada. Qualquer pessoa pode ter a chave pública, pois ela só pode ser usada para criptografar mensagens.

A criptografia simétrica é mais rápida que a assimétrica, enquanto a assimétrica é mais segura. Alguns sistemas usam as duas: a criptografia assimétrica para criptografar e compartilhar a chave simétrica e, em seguida, a chave simétrica para criptografar todos os dados. Isso torna mais seguro compartilhar a chave simétrica entre remetente e destinatário e permite criptografar e descriptografar dados mais rapidamente.

## Proteja seus dispositivos IoT

Os dispositivos IoT podem ser protegidos usando criptografia simétrica ou assimétrica. A criptografia simétrica é mais simples, mas menos segura.

### Chaves simétricas

Ao configurar seu dispositivo IoT para interagir com o IoT Hub, você usou uma cadeia de conexão. Um exemplo de cadeia de conexão é:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Essa cadeia de conexão é composta por três partes separadas por ponto e vírgula, cada uma contendo uma chave e um valor:

| Chave | Valor | Descrição |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | A URL do IoT Hub |
| DeviceId | `soil-moisture-sensor` | O ID exclusivo do dispositivo |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Uma chave simétrica conhecida pelo dispositivo e pelo IoT Hub |

A última parte dessa cadeia de conexão, a `SharedAccessKey`, é a chave simétrica conhecida tanto pelo dispositivo quanto pelo IoT Hub. Essa chave nunca é enviada do dispositivo para a nuvem nem da nuvem para o dispositivo. Em vez disso, ela é usada para criptografar os dados enviados ou recebidos.

✅ Faça um experimento. O que você acha que acontecerá se alterar a `SharedAccessKey` parte da cadeia de conexão ao conectar seu dispositivo IoT? Experimente.

Na primeira tentativa de conexão do dispositivo, ele envia uma assinatura de acesso compartilhado (SAS) — um token que consiste na URL do IoT Hub, em um carimbo de data/hora de expiração da assinatura de acesso (geralmente um dia a partir do horário atual)e em uma assinatura. Essa assinatura consiste na URL e no horário de expiração criptografados com a chave de acesso compartilhado da cadeia de conexão.

O IoT Hub descriptografa essa assinatura com a chave de acesso compartilhado e, se o valor descriptografado corresponder à URL e ao horário de expiração, o dispositivo poderá se conectar. Ele também verifica se o horário atual é anterior ao horário de expiração, para impedir que um dispositivo mal-intencionado capture o token SAS de um dispositivo real e o use.

Essa é uma maneira elegante de verificar se o remetente é o dispositivo correto. Ao enviar alguns dados conhecidos tanto em formato descriptografado quanto criptografado, o servidor pode verificar o dispositivo garantindo que, ao descriptografar os dados criptografados, o resultado corresponda à versão descriptografada enviada. Se houver correspondência, o remetente e o destinatário têm a mesma chave de criptografia simétrica.

> 💁 Por causa do horário de expiração, seu dispositivo IoT precisa saber a hora exata, geralmente obtida de um servidor [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Se a hora não estiver correta, a conexão falhará.

Após a conexão, todos os dados enviados do dispositivo ao IoT Hub ou do IoT Hub ao dispositivo serão criptografados com a chave de acesso compartilhado.

✅ O que você acha que acontecerá se vários dispositivos compartilharem a mesma cadeia de conexão?

> 💁 É uma prática ruim de segurança armazenar essa chave no código. Se um hacker obtiver seu código-fonte, poderá obter sua chave. Também é mais difícil ao lançar o código, pois você precisaria recompilá-lo com uma chave atualizada para cada dispositivo. É melhor carregar essa chave de um módulo de segurança de hardware — um chip no dispositivo IoT que armazena valores criptografados que podem ser lidos pelo seu código.
>
> Ao aprender sobre IoT, muitas vezes é mais fácil colocar a chave no código, como você fez em uma lição anterior, mas é preciso garantir que ela não seja incluída em um sistema público de controle de código-fonte.

Os dispositivos têm 2 chaves e 2 cadeias de conexão correspondentes. Isso permite alternar as chaves — ou seja, passar de uma chave para outra se a primeira for comprometida e gerar novamente a primeira chave.

### Certificados X.509

Ao usar criptografia assimétrica com uma chave pública/chave privada, é preciso fornecer sua chave pública a qualquer pessoa que queira enviar dados para você. O problema é: como o destinatário da sua chave pode ter certeza de que ela é realmente sua chave pública, e não de outra pessoa fingindo ser você? Em vez de fornecer uma chave, você pode fornecer sua chave pública dentro de um certificado verificado por um terceiro confiável, chamado certificado X.509.

Os certificados X.509 são documentos digitais que contêm a parte da chave pública do par de chaves pública/privada. Eles costumam ser emitidos por uma das várias organizações confiáveis chamadas [autoridades certificadoras](https://wikipedia.org/wiki/Certificate_authority) (ACs), e assinados digitalmente pela AC para indicar que a chave é válida e pertence a você. Você confia no certificado e que a chave pública pertence a quem o certificado diz que pertence, porque confia na AC, assim como confiaria em um passaporte ou carteira de motorista por confiar no país que os emitiu. Os certificados custam dinheiro, então você também pode fazer uma 'autoss assinatura', ou seja, criar um certificado assinado por você, para fins de teste.

> 💁 Você nunca deve usar um certificado autoassinado em uma versão de produção.

Esses certificados contêm vários campos, incluindo a quem pertence a chave pública, os detalhes da AC que a emitiu, por quanto tempo ela é válida e a própria chave pública. Antes de usar um certificado, é uma boa prática verificá-lo, confirmando que ele foi assinado pela AC original.

✅ Você pode ler a lista completa dos campos do certificado no [tutorial da Microsoft sobre certificados de chave pública X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Ao usar certificados X.509, tanto o remetente quanto o destinatário terão suas próprias chaves públicas e privadas, além de certificados X.509 contendo a chave pública. Em seguida, eles trocam certificados X.509 de alguma forma, usando as chaves públicas um do outro para criptografar os dados que enviam e sua própria chave privada para descriptografar os dados que recebem.

![Em vez de compartilhar uma chave pública, você pode compartilhar um certificado. Quem o usar pode verificar se ele vem de você consultando a autoridade certificadora que o assinou.](../../../../../translated_images/pt-BR/send-message-certificate.9cc576ac1e46b76e.webp)

Uma grande vantagem do uso de certificados X.509 é que eles podem ser compartilhados entre dispositivos. Você pode criar um certificado, carregá-lo no IoT Hub e usá-lo para todos os seus dispositivos. Cada dispositivo só precisa saber a chave privada para descriptografar as mensagens que recebe do IoT Hub.

O certificado usado pelo dispositivo para criptografar as mensagens que envia ao IoT Hub é publicado pela Microsoft. É o mesmo certificado usado por muitos serviços do Azure e, às vezes, já vem incluído nos SDKs

> 💁 Lembre-se: uma chave pública é exatamente isso — pública. A chave pública do Azure só pode ser usada para criptografar dados enviados ao Azure, não para descriptografá-los, portanto, pode ser compartilhada em qualquer lugar, inclusive no código-fonte. Por exemplo, você pode encontrá-la no [código-fonte do Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Há muito jargão relacionado aos certificados X.509. Você pode ler as definições de alguns dos termos que talvez encontre em [Guia para leigos sobre o jargão dos certificados X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Gerar e usar um certificado X.509

As etapas para gerar um certificado X.509 são:

1. Crie um par de chaves pública/privada. Um dos algoritmos mais usados para gerar um par de chaves pública/privada é chamado [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Envie a chave pública com os dados associados para assinatura, por uma AC ou por autossinatura

A CLI do Azure tem comandos para criar uma nova identidade de dispositivo no IoT Hub e gerar automaticamente o par de chaves pública/privada e criar um certificado autoassinado.

> 💁 Se quiser ver as etapas em detalhes, em vez de usar a CLI do Azure, você pode encontrá-las no [tutorial sobre como usar o OpenSSL para criar certificados autoassinados na documentação do Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tarefa — criar uma identidade de dispositivo usando um certificado X.509

1. Execute o seguinte comando para registrar a nova identidade do dispositivo, gerando automaticamente as chaves e os certificados:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que você usou para o IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tarefa — usar o certificado X.509 no código do dispositivo

Siga o guia correspondente para conectar seu dispositivo IoT à nuvem usando o certificado X.509:

* [Arduino — Wio Terminal](wio-terminal-x509.md)
* [Computador de placa única — Raspberry Pi/Dispositivo IoT virtual](single-board-computer-x509.md)

---

## 🚀 Desafio

Há várias maneiras de criar, gerenciar e excluir serviços do Azure, como grupos de recursos e IoT Hubs. Uma delas é o [Portal do Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — uma interface baseada na Web que oferece uma interface gráfica para gerenciar seus serviços do Azure.

Acesse [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) e explore o portal. Veja se consegue criar um IoT Hub usando o portal e, depois, excluí-lo.

**Dica** — ao criar serviços pelo portal, não é necessário criar um grupo de recursos com antecedência; um pode ser criado durante a criação do serviço. Lembre-se de excluí-lo quando terminar!

Você encontra bastante documentação, tutoriais e guias sobre o Portal do Azure na [documentação do Portal do Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Revisão e estudo individual

* Leia sobre a história da criptografia na página da [história da criptografia na Wikipédia](https://wikipedia.org/wiki/History_of_cryptography).
* Leia sobre certificados X.509 na página [X.509 da Wikipédia](https://wikipedia.org/wiki/X.509).

## Atividade

[Crie um novo dispositivo IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->