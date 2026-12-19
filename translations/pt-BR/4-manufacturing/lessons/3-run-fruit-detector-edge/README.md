# Execute seu detector de frutas na borda

![Visão geral desta lição em sketchnote](../../../../../translated_images/pt-BR/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral da execução de classificadores de imagens em dispositivos IoT, tema abordado nesta lição.

[![Custom Vision AI no Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introdução

Na última lição, você usou seu classificador de imagens para classificar frutas maduras e verdes, enviando pela Internet para um serviço de nuvem uma imagem capturada pela câmera do seu dispositivo IoT. Essas chamadas levam tempo, custam dinheiro e, dependendo do tipo de dados de imagem que você está usando, podem ter implicações de privacidade.

Nesta lição, você aprenderá a executar modelos de aprendizado de máquina (ML) na borda — em dispositivos IoT que funcionam na sua própria rede, em vez de na nuvem. Você aprenderá os benefícios e as desvantagens da computação de borda em comparação com a computação em nuvem, como implantar seu modelo de IA na borda e como acessá-lo pelo seu dispositivo IoT.

Nesta lição, abordaremos:

* [Computação de borda](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrar um dispositivo IoT Edge](#register-an-iot-edge-device)
* [Configurar um dispositivo IoT Edge](#set-up-an-iot-edge-device)
* [Exportar seu modelo](#export-your-model)
* [Preparar seu contêiner para implantação](#prepare-your-container-for-deployment)
* [Implantar seu contêiner](#deploy-your-container)
* [Usar seu dispositivo IoT Edge](#use-your-iot-edge-device)

## Computação de borda

A computação de borda consiste em processar os dados de IoT o mais perto possível de onde eles são gerados. Em vez de fazer esse processamento na nuvem, ele é transferido para a borda da nuvem — sua rede interna.

![Diagrama de arquitetura mostrando serviços de Internet na nuvem e dispositivos IoT em uma rede local](../../../../../translated_images/pt-BR/cloud-without-edge.b4da641f6022c95e.webp)

Nas lições até agora, você teve dispositivos que coletam dados e os enviam para a nuvem para serem analisados, executando funções sem servidor ou modelos de IA na nuvem.

![Diagrama de arquitetura mostrando dispositivos IoT em uma rede local conectados a dispositivos de borda, que se conectam à nuvem](../../../../../translated_images/pt-BR/cloud-with-edge.1e26462c62c126fe.webp)

A computação de borda consiste em transferir alguns serviços da nuvem para computadores que funcionam na mesma rede que os dispositivos IoT, comunicando-se com a nuvem apenas quando necessário. Por exemplo, você pode executar modelos de IA em dispositivos de borda para analisar o grau de maturação das frutas e enviar apenas as análises de volta para a nuvem, como o número de frutas maduras em comparação com o de frutas verdes.

✅ Pense nos aplicativos de IoT que você criou até agora. Quais partes deles poderiam ser transferidas para a borda?

### Vantagens

As vantagens da computação de borda são:

1. **Velocidade** - a computação de borda é ideal para dados sensíveis ao tempo, pois as ações são realizadas na mesma rede do dispositivo, em vez de fazer chamadas pela Internet. Isso permite velocidades maiores, já que as redes internas podem funcionar muito mais rápido do que as conexões com a Internet e os dados percorrem uma distância muito menor.

    > 💁 Embora os cabos ópticos usados nas conexões de Internet permitam que os dados viajem à velocidade da luz, eles podem levar algum tempo para chegar aos provedores de nuvem ao redor do mundo. Por exemplo, se você enviar dados da Europa para serviços de nuvem nos EUA, eles levarão pelo menos 28 ms para atravessar o Atlântico por um cabo óptico. Isso sem contar o tempo necessário para chegar ao cabo transatlântico, converter os sinais elétricos em sinais luminosos e vice-versa do outro lado e, depois, ir do cabo óptico até o provedor de nuvem.

    A computação de borda também exige menos tráfego de rede, reduzindo o risco de seus dados ficarem mais lentos devido ao congestionamento da largura de banda limitada disponível para uma conexão com a Internet.

1. **Acesso remoto** - a computação de borda funciona quando você tem conectividade limitada ou inexistente, ou quando a conectividade é cara demais para ser usada continuamente. Por exemplo, ao trabalhar em áreas afetadas por desastres humanitários, onde a infraestrutura é limitada, ou em países em desenvolvimento.

1. **Custos mais baixos** - realizar a coleta, o armazenamento e a análise de dados, além de acionar ações no dispositivo de borda, reduz o uso de serviços de nuvem, o que pode diminuir o custo total do seu aplicativo de IoT. Recentemente, aumentou a oferta de dispositivos projetados para computação de borda, como placas aceleradoras de IA, por exemplo, a [Jetson Nano da NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), que pode executar cargas de trabalho de IA usando hardware baseado em GPU em dispositivos que custam menos de US$ 100.$100.

1. **Privacidade e segurança** - com a computação de borda, os dados permanecem na sua rede e não são enviados para a nuvem. Isso costuma ser preferível para informações confidenciais e de identificação pessoal, especialmente porque não é necessário armazenar os dados depois de analisá-los, o que reduz bastante o risco de vazamentos. Alguns exemplos são dados médicos e imagens de câmeras de segurança.

1. **Lidar com dispositivos inseguros** - se você tiver dispositivos com falhas de segurança conhecidas que não queira conectar diretamente à sua rede ou à Internet, poderá conectá-los a uma rede separada, junto a um dispositivo de borda IoT que funcione como gateway. Esse dispositivo de borda também pode se conectar à sua rede mais ampla ou à Internet e gerenciar o fluxo de dados nos dois sentidos.

1. **Compatibilidade com dispositivos incompatíveis** - se você tiver dispositivos que não conseguem se conectar ao IoT Hub, por exemplo, dispositivos que só conseguem se conectar usando conexões HTTP ou que só têm Bluetooth para se conectar, poderá usar um dispositivo de borda IoT como gateway, encaminhando mensagens para o IoT Hub.

✅ Pesquise: que outras vantagens a computação de borda pode oferecer?

### Desvantagens

A computação de borda também tem desvantagens, por isso a nuvem pode ser uma opção melhor:

1. **Escalabilidade e flexibilidade** - a computação em nuvem pode se adaptar em tempo real às necessidades de rede e de dados, adicionando ou reduzindo servidores e outros recursos. Para adicionar mais computadores de borda, é preciso incluir dispositivos manualmente.

1. **Confiabilidade e resiliência** - a computação em nuvem oferece vários servidores, muitas vezes em vários locais, para redundância e recuperação de desastres. Para ter o mesmo nível de redundância na borda, são necessários grandes investimentos e muito trabalho de configuração.

1. **Manutenção** - os provedores de serviços de nuvem fazem a manutenção e as atualizações do sistema.

✅ Pesquise: que outras desvantagens a computação de borda pode ter?

As desvantagens são, na verdade, o oposto das vantagens de usar a nuvem: você precisa criar e gerenciar esses dispositivos por conta própria, em vez de contar com a experiência e a escala dos provedores de nuvem.

Alguns dos riscos são atenuados pela própria natureza da computação de borda. Por exemplo, se você tiver um dispositivo de borda em uma fábrica coletando dados de máquinas, não precisará considerar alguns cenários de recuperação de desastres. Se faltar energia na fábrica, você não precisará de um dispositivo de borda de reserva, pois as máquinas que geram os dados processados pelo dispositivo de borda também ficarão sem energia.

Nos sistemas de IoT, geralmente é melhor combinar a computação em nuvem e a computação de borda, aproveitando cada serviço de acordo com as necessidades do sistema, de seus clientes e de quem faz sua manutenção.

## Azure IoT Edge

![O logotipo do Azure IoT Edge](../../../../../translated_images/pt-BR/azure-iot-edge-logo.c1c076749b5cba2e.webp)

O Azure IoT Edge é um serviço que pode ajudar você a transferir cargas de trabalho da nuvem para a borda. Você configura um dispositivo como dispositivo de borda e, a partir da nuvem, implanta código nele. Isso permite combinar os recursos da nuvem e da borda.

> 🎓 *Cargas de trabalho* é um termo usado para qualquer serviço que realiza algum tipo de trabalho, como modelos de IA, aplicativos ou funções sem servidor.

Por exemplo, você pode treinar um classificador de imagens na nuvem e, depois, implantá-lo em um dispositivo de borda a partir da nuvem. Então, seu dispositivo IoT envia imagens para o dispositivo de borda para classificação, em vez de enviá-las pela Internet. Se precisar implantar uma nova versão do modelo, você poderá treiná-la na nuvem e usar o IoT Edge para atualizar o modelo no dispositivo de borda.

> 🎓 O software implantado no IoT Edge é chamado de *módulos*. Por padrão, o IoT Edge executa módulos que se comunicam com o IoT Hub, como os módulos `edgeAgent` e `edgeHub` . Quando você implanta um classificador de imagens, ele é implantado como um módulo adicional.

O IoT Edge está integrado ao IoT Hub, então você pode gerenciar dispositivos de borda usando o mesmo serviço usado para gerenciar dispositivos IoT, com o mesmo nível de segurança.

O IoT Edge executa código de *contêineres* - aplicativos autocontidos executados isoladamente dos outros aplicativos do computador. Quando você executa um contêiner, ele funciona como um computador separado dentro do seu computador, com software, serviços e aplicativos próprios. Na maioria das vezes, os contêineres não conseguem acessar nada no seu computador, a menos que você escolha compartilhar itens, como uma pasta, com o contêiner. O contêiner então disponibiliza serviços por meio de uma porta aberta, à qual você pode se conectar ou que pode expor à sua rede.

![Uma solicitação da Web redirecionada para um contêiner](../../../../../translated_images/pt-BR/container-web-browser.4ee81dd4f0d8838c.webp)

Por exemplo, você pode ter um contêiner com um site funcionando na porta 80, a porta HTTP padrão, e então expô-lo também na porta 80 do seu computador.

✅ Pesquise: leia sobre contêineres e serviços como Docker ou Moby.

Você pode usar o Custom Vision para baixar classificadores de imagens e implantá-los como contêineres, executados diretamente em um dispositivo ou implantados por meio do IoT Edge. Depois de executados em um contêiner, eles podem ser acessados usando a mesma API REST da versão na nuvem, mas com o ponto de extremidade direcionado ao dispositivo de borda que executa o contêiner.

## Registrar um dispositivo IoT Edge

Para usar um dispositivo IoT Edge, ele precisa ser registrado no IoT Hub.

### Tarefa - registrar um dispositivo IoT Edge

1. Crie um IoT Hub no grupo de recursos `fruit-quality-detector` resource group. Dê a ele um nome exclusivo baseado em `fruit-quality-detector`.

1. Registre no seu IoT Hub um dispositivo IoT Edge chamado `fruit-quality-detector-edge` no seu IoT Hub. O comando para fazer isso é semelhante ao usado para registrar um dispositivo que não seja de borda, mas você deve passar a `--edge-enabled` flag.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

1. Obtenha a cadeia de conexão do seu dispositivo usando o seguinte comando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Configurar um dispositivo IoT Edge

Depois de criar o registro do dispositivo de borda no IoT Hub, você poderá configurar o dispositivo de borda.

### Tarefa - instalar e iniciar o IoT Edge Runtime

**O IoT Edge Runtime só executa contêineres Linux.** Ele pode ser executado no Linux ou no Windows usando máquinas virtuais Linux.

* Se você estiver usando um Raspberry Pi como dispositivo IoT, ele executará uma versão compatível do Linux e poderá hospedar o IoT Edge Runtime. Siga o guia [Instalar o Azure IoT Edge para Linux na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar o IoT Edge e definir a cadeia de conexão.

    > 💁 Lembre-se: o Raspberry Pi OS é uma variante do Debian Linux.

* Se você não estiver usando um Raspberry Pi, mas tiver um computador Linux, poderá executar o IoT Edge Runtime. Siga o guia [Instalar o Azure IoT Edge para Linux na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar o IoT Edge e definir a cadeia de conexão.

* Se você estiver usando o Windows, poderá instalar o IoT Edge Runtime em uma máquina virtual Linux seguindo a seção [Instalar e iniciar o IoT Edge Runtime do início rápido Implantar seu primeiro módulo do IoT Edge em um dispositivo Windows, na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Você pode parar ao chegar à seção *Implantar um módulo* .

* Se você estiver usando macOS, poderá criar uma máquina virtual (VM) na nuvem para usar como dispositivo IoT Edge. Esses são computadores que você pode criar na nuvem e acessar pela Internet. Você pode criar uma VM Linux com o IoT Edge instalado. Siga o guia [Criar uma máquina virtual com o IoT Edge](vm-iotedge.md) para ver as instruções.

## Exportar seu modelo

Para executar o classificador na borda, ele precisa ser exportado do Custom Vision. O Custom Vision pode gerar dois tipos de modelos: modelos padrão e modelos compactos. Os modelos compactos usam várias técnicas para reduzir o tamanho do modelo, deixando-o pequeno o suficiente para ser baixado e implantado em dispositivos IoT.

Quando você criou o classificador de imagens, usou o domínio *Food* , uma versão do modelo otimizada para treinamento com imagens de alimentos. No Custom Vision, você pode alterar o domínio do seu projeto e usar seus dados de treinamento para treinar um novo modelo com o novo domínio. Todos os domínios compatíveis com o Custom Vision estão disponíveis nas versões padrão e compacta.

### Tarefa - treinar seu modelo usando o domínio (compacto) Food

1. Acesse o portal do Custom Vision em [CustomVision.ai](https://customvision.ai) e entre, caso ainda não tenha feito isso. Em seguida, abra seu `fruit-quality-detector` projeto.

1. Selecione o botão **Configurações** — (o ícone ⚙)

1. Na lista *Domínios* , selecione *Food (compacto)*

1. Em *Recursos de exportação*, verifique se *Plataformas básicas (Tensorflow, CoreML, ONNX, ...)* está selecionado.

1. Na parte inferior da página Configurações, selecione **Salvar alterações**.

1. Treine novamente o modelo com o botão **Treinar** selecionando *Treinamento rápido*.

### Tarefa - exportar seu modelo

Depois que o modelo for treinado, ele precisará ser exportado como um contêiner.

1. Selecione a guia **Desempenho** e encontre sua iteração mais recente, treinada usando o domínio compacto.

1. Selecione o botão **Exportar** na parte superior.

1. Selecione **DockerFile**, e escolha uma versão compatível com seu dispositivo de borda:

    * Se você estiver executando o IoT Edge em um computador Linux, em um computador Windows ou em uma máquina virtual, selecione a versão *Linux* .
    * Se você estiver executando o IoT Edge em um Raspberry Pi, selecione a versão *ARM (Raspberry Pi 3)* .

    > 🎓 O Docker é uma das ferramentas mais populares para gerenciar contêineres, e um DockerFile é um conjunto de instruções sobre como configurar o contêiner.

1. Selecione **Exportar** para que o Custom Vision crie os arquivos relevantes e, em seguida, **Baixar** para baixá-los em um arquivo zip.

1. Salve os arquivos no computador e descompacte a pasta.

## Preparar seu contêiner para implantação

![Os contêineres são criados e enviados para um registro de contêineres e, em seguida, implantados do registro em um dispositivo de borda usando o IoT Edge](../../../../../translated_images/pt-BR/container-edge-flow.c246050dd60ceefd.webp)

Depois de baixar o modelo, será necessário compilá-lo em um contêiner e enviá-lo para um registro de contêineres — um local online onde você pode armazenar contêineres. Em seguida, o IoT Edge poderá baixar o contêiner do registro e enviá-lo para o dispositivo.

![O logotipo do Azure Container Registry](../../../../../translated_images/pt-BR/azure-container-registry-logo.09494206991d4b29.webp)

O registro de contêineres que você usará nesta lição é o Azure Container Registry. Esse serviço não é gratuito; portanto, para economizar, lembre-se de [limpar seu projeto](../../../clean-up.md) quando terminar.

> 💁 Você pode consultar os custos de uso do Azure Container Registry na [página de preços do Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tarefa - instalar o Docker

Para compilar e implantar o classificador, talvez seja necessário instalar o [Docker](https://www.docker.com/).

Você só precisará fazer isso se planejar compilar seu contêiner em um dispositivo diferente daquele em que instalou o IoT Edge. O Docker é instalado como parte da instalação do IoT Edge.

1. Se você estiver compilando o contêiner do Docker em um dispositivo diferente do dispositivo IoT Edge, siga as instruções de instalação do Docker na [página de instalação do Docker](https://www.docker.com/products/docker-desktop) para instalar o Docker Desktop ou o mecanismo do Docker. Verifique se ele está em execução após a instalação.

### Tarefa - criar um recurso de registro de contêineres

1. Execute o seguinte comando no Terminal ou no prompt de comando para criar um recurso do Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Substitua `<Container registry name>` por um nome exclusivo para seu registro de contêineres, usando apenas letras e números. Baseie esse nome em `fruitqualitydetector`. Esse nome se torna parte da URL de acesso ao registro de contêineres, por isso precisa ser exclusivo globalmente.

1. Entre no Azure Container Registry com o seguinte comando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que você usou para o registro de contêineres.

1. Defina o registro de contêineres no modo de administrador para poder gerar uma senha com o seguinte comando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que você usou para o registro de contêineres.

1. Gere senhas para o registro de contêineres com o seguinte comando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que você usou para o registro de contêineres.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tarefa - compilar seu contêiner

O que você baixou do Custom Vision foi um DockerFile contendo instruções sobre como compilar o contêiner, além do código do aplicativo que será executado dentro dele para hospedar seu modelo do Custom Vision, junto com uma API REST para chamá-lo. Você pode usar o Docker para compilar um contêiner marcado a partir do DockerFile e, em seguida, enviá-lo para seu registro de contêineres.

> 🎓 Os contêineres recebem uma marca que define um nome e uma versão. Quando precisar atualizar um contêiner, você poderá compilá-lo com a mesma marca, mas com uma versão mais recente.

1. Abra o terminal ou o prompt de comando e navegue até o modelo descompactado que você baixou do Custom Vision.

1. Execute o seguinte comando para compilar e marcar a imagem:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Substitua `<platform>` pela plataforma em que esse contêiner será executado. Se você estiver executando o IoT Edge em um Raspberry Pi, defina como `linux/armhf`. Caso contrário, defina como `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Tarefa - enviar seu contêiner para o registro de contêineres

1. Use o seguinte comando para enviar seu contêiner para o registro de contêineres:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Substitua `<Container registry name>` pelo nome que você usou para o registro de contêineres.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Para verificar o envio, você pode listar os contêineres do registro com o seguinte comando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Substitua `<Container registry name>` pelo nome que você usou para o registro de contêineres.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Seu classificador será exibido na saída.

## Implantar seu contêiner

Agora, seu contêiner pode ser implantado no dispositivo IoT Edge. Para implantá-lo, é necessário definir um manifesto de implantação — um documento JSON que lista os módulos que serão implantados no dispositivo de borda.

### Tarefa - criar o manifesto de implantação

1. Crie um novo arquivo chamado `deployment.json` em algum lugar do seu computador.

1. Adicione o seguinte a esse arquivo:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Você pode encontrar esse arquivo na pasta [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Na pasta que contém o manifesto de implantação, execute o seguinte comando:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

    The image classifier module will be deployed to your edge device.

### Tarefa - verificar se o classificador está em execução

1. Conecte-se ao dispositivo IoT Edge:

    * Se você estiver usando um Raspberry Pi para executar o IoT Edge, conecte-se usando ssh pelo terminal ou por uma sessão SSH remota no VS Code
    * Se você estiver executando o IoT Edge em um contêiner Linux no Windows, siga as etapas do [guia de verificação da configuração bem-sucedida](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) para se conectar ao dispositivo IoT Edge.
    * Se você estiver executando o IoT Edge em uma máquina virtual, poderá acessar a máquina por SSH usando o `adminUsername` e a `password` que você definiu ao criar a VM, usando o endereço IP ou o nome DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ou:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Quando solicitado, digite sua senha

1. Depois de se conectar, execute o seguinte comando para obter a lista de módulos do IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Talvez seja necessário executar esse comando com `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Verifique os logs do módulo Image classifier com o seguinte comando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Talvez seja necessário executar esse comando com `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Tarefa - testar o classificador de imagens

1. Você pode usar CURL para testar o classificador de imagens usando o endereço IP ou o nome do host do computador que está executando o agente do IoT Edge. Encontre o endereço IP:

    * Se você estiver no mesmo computador em que o IoT Edge está sendo executado, poderá usar `localhost` como nome do host.
    * Se você estiver usando uma VM, poderá usar o endereço IP ou o nome DNS da VM
    * Caso contrário, você pode obter o endereço IP do computador que está executando o IoT Edge:
      * No Windows 10, siga o [guia para encontrar seu endereço IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * No macOS, siga o [guia para encontrar seu endereço IP em um Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * No Linux, siga a seção sobre como encontrar seu endereço IP privado no [guia para encontrar seu endereço IP no Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Você pode testar o contêiner com um arquivo local executando o seguinte comando curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Substitua `<IP address or name>` pelo endereço IP ou nome do host do computador que está executando o IoT Edge. Substitua `<file_Name>` pelo nome do arquivo a ser testado.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Não é necessário fornecer uma chave de previsão aqui, pois isso não está usando um recurso do Azure. Em vez disso, a segurança seria configurada na rede interna de acordo com as necessidades de segurança internas, em vez de depender de um ponto de extremidade público e de uma chave de API.

## Usar seu dispositivo IoT Edge

Agora que seu Classificador de Imagens foi implantado em um dispositivo IoT Edge, você pode usá-lo a partir do dispositivo IoT.

### Tarefa - usar seu dispositivo IoT Edge

Siga o guia relevante para classificar imagens usando o classificador do IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer.md)

### Retreinamento do modelo

Uma das desvantagens de executar classificadores de imagens no IoT Edge é que eles não estão conectados ao seu projeto do Custom Vision. Se você consultar a guia **Previsões** no Custom Vision, não verá as imagens classificadas usando o classificador baseado na borda.

Esse é o comportamento esperado: as imagens não são enviadas para a nuvem para classificação, então não estarão disponíveis nela. Uma das vantagens de usar o IoT Edge é a privacidade, pois as imagens não saem da sua rede. Outra é poder trabalhar offline, sem depender do envio de imagens quando o dispositivo não tem conexão com a Internet. A desvantagem é aprimorar seu modelo: você precisará implementar outra maneira de armazenar imagens que possam ser reclassificadas manualmente para aprimorar e retreinar o classificador de imagens.

✅ Pense em maneiras de enviar imagens para retreinar o classificador.

---

## 🚀 Desafio

A execução de modelos de IA em dispositivos de borda pode ser mais rápida do que na nuvem, pois o salto pela rede é menor. Também pode ser mais lenta, porque o hardware que executa o modelo talvez não seja tão potente quanto o da nuvem.

Faça algumas medições e compare se a chamada ao dispositivo de borda é mais rápida ou mais lenta do que a chamada à nuvem. Pense em razões que expliquem a diferença ou a falta dela. Pesquise maneiras de executar modelos de IA mais rapidamente na borda usando hardware especializado.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Revisão e estudo individual

* Leia mais sobre contêineres na [página sobre virtualização em nível de sistema operacional da Wikipédia](https://wikipedia.org/wiki/OS-level_virtualization)
* Leia mais sobre computação de borda, com ênfase em como o 5G pode ajudar a expandi-la, no [artigo “O que é computação de borda e por que ela é importante?” da NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Saiba mais sobre a execução de serviços de IA no IoT Edge assistindo ao [episódio do Learn Live no Microsoft Channel9 sobre como usar o Azure IoT Edge em um serviço de IA pré-criado na borda para detectar idiomas](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Tarefa

[Executar outros serviços na borda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->