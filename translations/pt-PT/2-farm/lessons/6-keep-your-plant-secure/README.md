# Mantenha a sua planta segura

![Uma visão geral ilustrada desta lição](../../../../../translated_images/pt-PT/lesson-10.829c86b80b9403bb.webp)

> Ilustração de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

## Questionário prévio à lição

[Questionário prévio à lição](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introdução

Nas últimas lições, criou um dispositivo IoT para monitorizar o solo e ligou-o à cloud. Mas e se hackers a trabalhar para um agricultor rival conseguissem assumir o controlo dos seus dispositivos IoT? E se enviassem leituras elevadas de humidade do solo para que as suas plantas nunca fossem regadas, ou ligassem o sistema de rega para funcionar continuamente, matando as plantas por excesso de rega e custando-lhe uma pequena fortuna em água?

Nesta lição, vai aprender a proteger dispositivos IoT. Como esta é a última lição deste projeto, também vai aprender a eliminar os recursos da cloud, reduzindo eventuais custos.

Nesta lição, vamos abordar:

* [Porque é necessário proteger os dispositivos IoT?](#why-do-you-need-to-secure-iot-devices)
* [Criptografia](#cryptography)
* [Proteja os seus dispositivos IoT](#secure-your-iot-devices)
* [Gerar e utilizar um certificado X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Esta é a última lição deste projeto, por isso, depois de concluir esta lição e a tarefa, não se esqueça de eliminar os seus serviços na cloud. Vai precisar dos serviços para concluir a tarefa, por isso, certifique-se de que a conclui primeiro.
>
> Consulte o [guia para limpar o seu projeto](../../../clean-up.md) se precisar de instruções sobre como o fazer.

## Porque é necessário proteger os dispositivos IoT?

A segurança IoT consiste em garantir que apenas os dispositivos esperados podem ligar-se ao serviço IoT na cloud e enviar-lhe telemetria, e que apenas o serviço na cloud pode enviar comandos para os seus dispositivos. Os dados IoT também podem ser pessoais, incluindo dados médicos ou íntimos, pelo que toda a sua aplicação tem de ter a segurança em conta para impedir a fuga destes dados.

Se a sua aplicação IoT não for segura, existem vários riscos:

* Um dispositivo falso pode enviar dados incorretos, fazendo com que a sua aplicação reaja de forma incorreta. Por exemplo, pode enviar continuamente leituras elevadas de humidade do solo, fazendo com que o sistema de rega nunca se ligue e as plantas morram por falta de água
* Utilizadores não autorizados podem ler dados dos dispositivos IoT, incluindo dados pessoais ou informações empresariais críticas
* Hackers podem enviar comandos para controlar um dispositivo de forma a danificá-lo ou a danificar o equipamento ligado
* Ao ligarem-se a um dispositivo IoT, os hackers podem usá-lo para aceder a outras redes e, assim, a sistemas privados
* Utilizadores mal-intencionados podem aceder a dados pessoais e usá-los para extorquir as vítimas

Estas situações acontecem na vida real e são frequentes. Alguns exemplos foram apresentados em lições anteriores, mas aqui ficam mais alguns:

* Em 2018, hackers usaram um ponto de acesso Wi-Fi aberto num termóstato de um aquário para aceder à rede de um casino e roubar dados. [The Hacker News — Casino pirateado através do termómetro de aquário ligado à Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Em 2016, a botnet Mirai lançou um ataque de negação de serviço contra a Dyn, um fornecedor de serviços de Internet, derrubando grandes partes da Internet. Esta botnet usou malware para se ligar a dispositivos IoT, como gravadores de vídeo digitais e câmaras, que utilizavam nomes de utilizador e palavras-passe predefinidos, e lançou o ataque a partir deles. [The Guardian — Ataque DDoS que interrompeu a Internet foi o maior do género na história, afirmam especialistas](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* A Spiral Toys tinha uma base de dados de utilizadores dos seus brinquedos ligados CloudPets acessível publicamente através da Internet. [Troy Hunt — Dados de ursos de peluche CloudPets ligados à Internet foram divulgados e usados para extorsão, expondo mensagens de voz de crianças](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* A Strava identificava os corredores por quem passava e mostrava os seus percursos, permitindo que desconhecidos descobrissem, na prática, onde viviam. [Kim Komndo — Uma aplicação de fitness pode levar um desconhecido diretamente até sua casa — altere esta definição](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Pesquise mais: procure outros exemplos de ataques e violações de dados IoT, especialmente relacionados com objetos pessoais, como escovas de dentes ou balanças ligadas à Internet. Pense no impacto que estes ataques podem ter nas vítimas ou nos clientes.

> 💁 A segurança é um tema vastíssimo e esta lição abordará apenas alguns dos princípios básicos da ligação do seu dispositivo à cloud. Há outros temas que não serão abordados, como a monitorização de alterações aos dados durante a transmissão, o ataque direto a dispositivos ou as alterações às configurações dos dispositivos. Os ataques a dispositivos IoT são uma ameaça tão grande que foram desenvolvidas ferramentas como o [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Estas ferramentas são semelhantes aos antivírus e às ferramentas de segurança que poderá ter no computador, mas foram concebidas para dispositivos IoT pequenos e de baixo consumo.

## Criptografia

Quando um dispositivo se liga a um serviço IoT, utiliza um ID para se identificar. O problema é que este ID pode ser clonado: um hacker pode configurar um dispositivo malicioso que use o mesmo ID de um dispositivo real, mas envie dados falsos.

![Dispositivos legítimos e maliciosos podem usar o mesmo ID para enviar telemetria](../../../../../translated_images/pt-PT/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

A forma de evitar isto é converter os dados enviados num formato cifrado, recorrendo a um valor conhecido apenas pelo dispositivo e pela cloud para os cifrar. Este processo chama-se *encriptação*, e o valor utilizado para encriptar os dados chama-se *chave de encriptação*.

![Se for utilizada encriptação, só serão aceites mensagens encriptadas; as restantes serão rejeitadas](../../../../../translated_images/pt-PT/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

O serviço na cloud pode então converter os dados novamente para um formato legível através de um processo chamado *desencriptação*, utilizando a mesma chave de encriptação ou uma *chave de desencriptação*. Se a mensagem encriptada não puder ser desencriptada com a chave, significa que o dispositivo foi pirateado e a mensagem é rejeitada.

A técnica utilizada para encriptar e desencriptar chama-se *criptografia*.

### Criptografia antiga

As primeiras formas de criptografia eram cifras de substituição, que remontam a 3500 anos atrás. As cifras de substituição consistem em substituir uma letra por outra. Por exemplo, a [cifra de César](https://wikipedia.org/wiki/Caesar_cipher) consiste em deslocar o alfabeto uma quantidade definida de posições; só o remetente da mensagem encriptada e o destinatário pretendido sabem quantas letras deslocar.

A [cifra de Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) foi mais longe ao utilizar palavras para encriptar texto, de modo que cada letra do texto original fosse deslocada uma quantidade diferente, em vez de se deslocar sempre o mesmo número de letras.

A criptografia foi utilizada para vários fins, como proteger a receita de um vidrado de oleiro na antiga Mesopotâmia, escrever cartas de amor secretas na Índia ou manter em segredo os antigos feitiços mágicos egípcios.

### Criptografia moderna

A criptografia moderna é muito mais avançada, o que torna mais difícil decifrá-la do que os métodos antigos. Utiliza matemática complexa para encriptar dados com um número tão elevado de chaves possíveis que os ataques de força bruta se tornam inviáveis.

A criptografia é utilizada de muitas formas diferentes para proteger as comunicações. Se estiver a ler esta página no GitHub, poderá reparar que o endereço do site começa por *HTTPS*, o que significa que a comunicação entre o seu navegador e os servidores Web do GitHub é encriptada. Se alguém conseguisse ler o tráfego de Internet entre o seu navegador e o GitHub, não conseguiria ler os dados, pois estão encriptados. O seu computador pode até encriptar todos os dados do disco rígido para que, se alguém o roubar, não consiga ler nenhum dos seus dados sem a sua palavra-passe.

> 🎓 HTTPS significa HyperText Transfer Protocol **Secure**

Infelizmente, nem tudo é seguro. Alguns dispositivos não têm segurança; outros são protegidos com chaves fáceis de decifrar ou, por vezes, todos os dispositivos do mesmo tipo utilizam a mesma chave. Há relatos de dispositivos IoT muito pessoais que partilham a mesma palavra-passe para se ligarem por Wi-Fi ou Bluetooth. Se conseguir ligar-se ao seu próprio dispositivo, também pode ligar-se ao de outra pessoa. Depois de se ligar, pode aceder a dados muito privados ou controlar o dispositivo dessa pessoa.

> 💁 Apesar da complexidade da criptografia moderna e das afirmações de que quebrar a encriptação pode demorar milhares de milhões de anos, o surgimento da computação quântica criou a possibilidade de quebrar toda a encriptação conhecida num período de tempo muito curto!

### Chaves simétricas e assimétricas

Existem dois tipos de encriptação: simétrica e assimétrica.

**A encriptação simétrica** utiliza a mesma chave para encriptar e desencriptar os dados. Tanto o remetente como o destinatário têm de conhecer a mesma chave. É o tipo menos seguro, pois a chave tem de ser partilhada de alguma forma. Para enviar uma mensagem encriptada a um destinatário, o remetente poderá ter de lhe enviar primeiro a chave.

![A encriptação com chave simétrica utiliza a mesma chave para encriptar e desencriptar uma mensagem](../../../../../translated_images/pt-PT/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Se a chave for roubada durante a transmissão, ou se o remetente ou o destinatário forem pirateados e a chave for encontrada, será possível decifrar a encriptação.

![A encriptação com chave simétrica só é segura se um hacker não conseguir obter a chave; caso contrário, poderá intercetar e desencriptar a mensagem](../../../../../translated_images/pt-PT/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**A encriptação assimétrica** utiliza 2 chaves — uma chave de encriptação e uma chave de desencriptação, designadas por chave pública e/chave privada. A chave pública é utilizada para encriptar a mensagem, mas não pode ser utilizada para a desencriptar; a chave privada é utilizada para desencriptar a mensagem, mas não pode ser utilizada para a encriptar.

![A encriptação assimétrica utiliza chaves diferentes para encriptar e desencriptar. A chave de encriptação é enviada a todos os remetentes de mensagens, para que possam encriptar uma mensagem antes de a enviarem ao destinatário que detém as chaves](../../../../../translated_images/pt-PT/send-message-asymmetric.7abe327c62615b8c.webp)

O destinatário partilha a sua chave pública e o remetente utiliza-a para encriptar a mensagem. Depois de enviada a mensagem, o destinatário desencripta-a com a sua chave privada. A encriptação assimétrica é mais segura, pois o destinatário mantém privada a chave privada e nunca a partilha. Qualquer pessoa pode ter a chave pública, uma vez que só pode ser utilizada para encriptar mensagens.

A encriptação simétrica é mais rápida do que a assimétrica, mas a assimétrica é mais segura. Alguns sistemas utilizam ambas: usam encriptação assimétrica para encriptar e partilhar a chave simétrica e, em seguida, usam a chave simétrica para encriptar todos os dados. Isto torna mais segura a partilha da chave simétrica entre remetente e destinatário e acelera a encriptação e a desencriptação dos dados.

## Proteja os seus dispositivos IoT

Os dispositivos IoT podem ser protegidos com encriptação simétrica ou assimétrica. A encriptação simétrica é mais simples, mas menos segura.

### Chaves simétricas

Quando configurou o dispositivo IoT para interagir com o IoT Hub, utilizou uma cadeia de ligação. Um exemplo de cadeia de ligação é:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Esta cadeia de ligação é composta por três partes separadas por ponto e vírgula, cada uma com uma chave e um valor:

| Chave | Valor | Descrição |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | O URL do IoT Hub |
| DeviceId | `soil-moisture-sensor` | O ID exclusivo do dispositivo |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Uma chave simétrica conhecida pelo dispositivo e pelo IoT Hub |

A última parte desta cadeia de ligação, a `SharedAccessKey`, é a chave simétrica conhecida tanto pelo dispositivo como pelo IoT Hub. Esta chave nunca é enviada do dispositivo para a cloud nem da cloud para o dispositivo. Em vez disso, é utilizada para encriptar os dados enviados ou recebidos.

✅ Faça uma experiência. O que pensa que acontecerá se alterar a `SharedAccessKey` parte da cadeia de ligação ao ligar o seu dispositivo IoT? Experimente.

Quando o dispositivo tenta ligar-se pela primeira vez, envia uma assinatura de acesso partilhado (SAS) um token composto pelo URL do IoT Hub, por um carimbo de data/hora em que a assinatura de acesso expirará (normalmente, 1 dia após a hora atual)e por uma assinatura. Esta assinatura é composta pelo URL e pela hora de expiração encriptados com a chave de acesso partilhado da cadeia de ligação.

O IoT Hub desencripta esta assinatura com a chave de acesso partilhado e, se o valor desencriptado corresponder ao URL e à hora de expiração, permite que o dispositivo se ligue. Também verifica se a hora atual é anterior à hora de expiração, para impedir que um dispositivo malicioso capture o token SAS de um dispositivo legítimo e o utilize.

Esta é uma forma elegante de verificar se o remetente é o dispositivo correto. Ao enviar alguns dados conhecidos, tanto na forma desencriptada como encriptada, o servidor pode verificar o dispositivo, confirmando que, ao desencriptar os dados encriptados, o resultado corresponde à versão desencriptada enviada. Se corresponder, tanto o remetente como o destinatário têm a mesma chave de encriptação simétrica.

> 💁 Devido à hora de expiração, o seu dispositivo IoT precisa de saber a hora correta, geralmente obtida de um servidor [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Se a hora não estiver correta, a ligação falhará.

Depois de estabelecida a ligação, todos os dados enviados do dispositivo para o IoT Hub ou do IoT Hub para o dispositivo serão encriptados com a chave de acesso partilhado.

✅ O que pensa que acontecerá se vários dispositivos partilharem a mesma cadeia de ligação?

> 💁 É uma má prática de segurança guardar esta chave no código. Se um hacker obtiver o seu código-fonte, poderá obter a sua chave. Também é mais difícil ao publicar o código, pois teria de voltar a compilá-lo com uma chave atualizada para cada dispositivo. É preferível carregar esta chave a partir de um módulo de segurança de hardware — um chip no dispositivo IoT que armazena valores encriptados que podem ser lidos pelo seu código.
>
> Ao aprender sobre IoT, é muitas vezes mais fácil colocar a chave no código, como fez numa lição anterior, mas tem de garantir que esta chave não é incluída num repositório público de código-fonte.

Os dispositivos têm 2 chaves e 2 cadeias de ligação correspondentes. Isto permite-lhe rodar as chaves — ou seja, passar de uma chave para outra se a primeira for comprometida e gerar novamente a primeira chave.

### Certificados X.509

Quando utiliza encriptação assimétrica com um par de chaves pública/privada, tem de fornecer a sua chave pública a qualquer pessoa que lhe queira enviar dados. O problema é: como pode o destinatário da sua chave ter a certeza de que é realmente a sua chave pública, e não alguém a fazer-se passar por si? Em vez de fornecer uma chave, pode fornecer a sua chave pública dentro de um certificado verificado por terceiros de confiança, chamado certificado X.509.

Os certificados X.509 são documentos digitais que contêm a parte da chave pública do par de chaves pública/privada. São normalmente emitidos por uma de várias organizações de confiança chamadas [autoridades de certificação](https://wikipedia.org/wiki/Certificate_authority) (AC), e assinados digitalmente pela AC para indicar que a chave é válida e que lhe pertence. Confia no certificado e no facto de a chave pública pertencer a quem o certificado indica, porque confia na AC, tal como confiaria num passaporte ou numa carta de condução por confiar no país que os emitiu. Os certificados são pagos, por isso também pode «autoassinar», ou seja, criar um certificado que assina, para fins de teste.

> 💁 Nunca deve utilizar um certificado autoassinado numa versão de produção.

Estes certificados têm vários campos, incluindo a quem pertence a chave pública, os detalhes da AC que a emitiu, o período de validade e a própria chave pública. Antes de utilizar um certificado, é boa prática verificá-lo, confirmando que foi assinado pela AC original.

✅ Pode consultar a lista completa dos campos do certificado no [tutorial da Microsoft sobre como compreender certificados de chave pública X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Ao utilizar certificados X.509, tanto o remetente como o destinatário terão as suas próprias chaves públicas e privadas, bem como certificados X.509 que contêm a chave pública. Em seguida, trocam certificados X.509 de alguma forma, utilizando as chaves públicas um do outro para encriptar os dados que enviam e as suas próprias chaves privadas para desencriptar os dados que recebem.

![Em vez de partilhar uma chave pública, pode partilhar um certificado. O utilizador do certificado pode verificar que este é seu confirmando junto da autoridade de certificação que o assinou.](../../../../../translated_images/pt-PT/send-message-certificate.9cc576ac1e46b76e.webp)

Uma grande vantagem da utilização de certificados X.509 é poderem ser partilhados entre dispositivos. Pode criar um certificado, carregá-lo para o IoT Hub e utilizá-lo em todos os seus dispositivos. Cada dispositivo só precisa então de conhecer a chave privada para desencriptar as mensagens que recebe do IoT Hub.

O certificado utilizado pelo dispositivo para encriptar as mensagens que envia para o IoT Hub é publicado pela Microsoft. É o mesmo certificado utilizado por muitos serviços do Azure e, por vezes, está integrado nos SDKs

> 💁 Lembre-se: uma chave pública é mesmo pública. A chave pública do Azure só pode ser utilizada para encriptar dados enviados para o Azure, não para os desencriptar, pelo que pode ser partilhada em qualquer lugar, incluindo no código-fonte. Por exemplo, pode vê-la no [código-fonte do Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Os certificados X.509 envolvem muitos termos técnicos. Pode consultar as definições de alguns dos termos com que se poderá deparar em [guia simples sobre a terminologia dos certificados X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Gerar e utilizar um certificado X.509

Os passos para gerar um certificado X.509 são:

1. Criar um par de chaves pública/privada. Um dos algoritmos mais utilizados para gerar um par de chaves pública/privada chama-se [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Submeter a chave pública com os dados associados para assinatura, por uma AC ou através de autoassinatura

A CLI do Azure tem comandos para criar uma nova identidade de dispositivo no IoT Hub e gerar automaticamente o par de chaves pública/privada e criar um certificado autoassinado.

> 💁 Se quiser consultar os passos em detalhe, em vez de utilizar a CLI do Azure, pode encontrá-los no [tutorial sobre como utilizar o OpenSSL para criar certificados autoassinados na documentação do Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tarefa - criar uma identidade de dispositivo utilizando um certificado X.509

1. Execute o seguinte comando para registar a nova identidade do dispositivo, gerando automaticamente as chaves e os certificados:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome que utilizou para o IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tarefa - utilizar o certificado X.509 no código do dispositivo

Siga o guia relevante para ligar o seu dispositivo IoT à nuvem utilizando o certificado X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer-x509.md)

---

## 🚀 Desafio

Existem várias formas de criar, gerir e eliminar serviços do Azure, como Grupos de recursos e IoT Hubs. Uma delas é o [Portal do Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - uma interface baseada na Web que fornece uma interface gráfica para gerir os seus serviços do Azure.

Aceda a [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) e explore o portal. Veja se consegue criar um IoT Hub utilizando o portal e, em seguida, eliminá-lo.

**Sugestão** - ao criar serviços através do portal, não precisa de criar previamente um Grupo de recursos; pode criar um durante a criação do serviço. Não se esqueça de o eliminar quando terminar!

Pode encontrar muita documentação, tutoriais e guias sobre o Portal do Azure na [documentação do Portal do Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Revisão e estudo autónomo

* Leia sobre a história da criptografia na [página da Wikipédia sobre a história da criptografia](https://wikipedia.org/wiki/History_of_cryptography).
* Leia sobre os certificados X.509 na [página da Wikipédia sobre X.509](https://wikipedia.org/wiki/X.509).

## Trabalho

[Construa um novo dispositivo IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->