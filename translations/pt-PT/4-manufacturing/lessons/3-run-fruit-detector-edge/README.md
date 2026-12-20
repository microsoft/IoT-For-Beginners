# Execute o seu detetor de fruta na periferia

![Visão geral desta lição em apontamentos ilustrados](../../../../../translated_images/pt-PT/lesson-17.bc333c3c35ba8e42.webp)

> Apontamentos ilustrados por [Nitya Narasimhan](https://github.com/nitya). Clique na imagem para ver uma versão maior.

Este vídeo apresenta uma visão geral da execução de classificadores de imagens em dispositivos IoT, o tema abordado nesta lição.

[![Custom Vision AI no Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Questionário pré-aula

[Questionário pré-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introdução

Na última lição, utilizou o seu classificador de imagens para classificar fruta madura e não madura, enviando pela Internet para um serviço na cloud uma imagem captada pela câmara do seu dispositivo IoT. Estas chamadas demoram tempo, custam dinheiro e, dependendo do tipo de dados de imagem que estiver a utilizar, podem ter implicações em termos de privacidade.

Nesta lição, aprenderá a executar modelos de aprendizagem automática ((ML)) na periferia — em dispositivos IoT que funcionam na sua própria rede, em vez de na cloud. Aprenderá quais são as vantagens e desvantagens da computação periférica em comparação com a computação na cloud, como implementar o seu modelo de IA na periferia e como aceder-lhe a partir do seu dispositivo IoT.

Nesta lição, iremos abordar:

* [Computação periférica](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registar um dispositivo IoT Edge](#register-an-iot-edge-device)
* [Configurar um dispositivo IoT Edge](#set-up-an-iot-edge-device)
* [Exportar o seu modelo](#export-your-model)
* [Preparar o seu contentor para implementação](#prepare-your-container-for-deployment)
* [Implementar o seu contentor](#deploy-your-container)
* [Utilizar o seu dispositivo IoT Edge](#use-your-iot-edge-device)

## Computação periférica

A computação periférica consiste em ter computadores a processar os dados IoT o mais próximo possível do local onde são gerados. Em vez de realizar este processamento na cloud, este é transferido para a periferia da cloud — a sua rede interna.

![Diagrama de arquitetura que mostra serviços da Internet na cloud e dispositivos IoT numa rede local](../../../../../translated_images/pt-PT/cloud-without-edge.b4da641f6022c95e.webp)

Nas lições anteriores, tinha dispositivos a recolher dados e a enviá-los para a cloud para serem analisados, com funções sem servidor ou modelos de IA a serem executados na cloud.

![Diagrama de arquitetura que mostra dispositivos IoT numa rede local ligados a dispositivos periféricos, que, por sua vez, se ligam à cloud](../../../../../translated_images/pt-PT/cloud-with-edge.1e26462c62c126fe.webp)

A computação periférica consiste em transferir alguns serviços da cloud para computadores que funcionam na mesma rede que os dispositivos IoT, comunicando com a cloud apenas quando necessário. Por exemplo, pode executar modelos de IA em dispositivos periféricos para analisar se a fruta está madura e enviar para a cloud apenas dados analíticos, como o número de peças de fruta maduras em comparação com as não maduras.

✅ Pense nas aplicações IoT que criou até agora. Que partes delas poderiam ser transferidas para a periferia?

### Vantagens

As vantagens da computação periférica são:

1. **Velocidade** — a computação periférica é ideal para dados sensíveis ao tempo, uma vez que as ações são executadas na mesma rede que o dispositivo, em vez de serem feitas chamadas através da Internet. Isto permite velocidades mais elevadas, uma vez que as redes internas podem funcionar a velocidades substancialmente superiores às das ligações à Internet, e os dados percorrem uma distância muito menor.

    > 💁 Apesar de os cabos de fibra ótica utilizados nas ligações à Internet permitirem que os dados viajem à velocidade da luz, estes podem demorar a chegar aos fornecedores de serviços cloud em todo o mundo. Por exemplo, se enviar dados da Europa para serviços cloud nos EUA, os dados demoram pelo menos 28 ms a atravessar o Atlântico num cabo de fibra ótica. Este tempo não inclui o necessário para os dados chegarem ao cabo transatlântico, serem convertidos de sinais elétricos em sinais luminosos e novamente em sinais elétricos do outro lado, e passarem do cabo de fibra ótica para o fornecedor de serviços cloud.

    A computação periférica também requer menos tráfego de rede, reduzindo o risco de os seus dados ficarem mais lentos devido ao congestionamento da largura de banda limitada disponível numa ligação à Internet.

1. **Acesso remoto** — a computação periférica funciona quando a conectividade é limitada ou inexistente, ou quando é demasiado dispendiosa para ser utilizada continuamente. Por exemplo, ao trabalhar em zonas afetadas por catástrofes humanitárias, onde as infraestruturas são limitadas, ou em países em desenvolvimento.

1. **Custos mais baixos** — a recolha, o armazenamento e a análise de dados, bem como a execução de ações em dispositivos periféricos, reduzem a utilização de serviços cloud, o que pode diminuir o custo total da sua aplicação IoT. Recentemente, tem aumentado a oferta de dispositivos concebidos para a computação periférica, como placas aceleradoras de IA, por exemplo a [Jetson Nano da NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), que consegue executar cargas de trabalho de IA utilizando hardware baseado em GPU em dispositivos que custam menos de US$100.

1. **Privacidade e segurança** — com a computação periférica, os dados permanecem na sua rede e não são carregados para a cloud. Esta opção é muitas vezes preferível para informações sensíveis e pessoalmente identificáveis, sobretudo porque não é necessário armazenar os dados depois de serem analisados, o que reduz significativamente o risco de fugas de dados. Alguns exemplos são dados médicos e imagens de câmaras de segurança.

1. **Gestão de dispositivos inseguros** — se tiver dispositivos com vulnerabilidades de segurança conhecidas que não queira ligar diretamente à sua rede ou à Internet, pode ligá-los a uma rede separada através de um dispositivo gateway IoT Edge. Este dispositivo periférico também pode ter uma ligação à sua rede mais ampla ou à Internet e gerir o fluxo de dados em ambos os sentidos.

1. **Suporte para dispositivos incompatíveis** — se tiver dispositivos que não conseguem ligar-se ao IoT Hub, por exemplo, dispositivos que só conseguem estabelecer ligações HTTP ou que só dispõem de Bluetooth para se ligarem, pode utilizar um dispositivo IoT Edge como gateway para encaminhar mensagens para o IoT Hub.

✅ Pesquise: que outras vantagens poderá ter a computação periférica?

### Desvantagens

A computação periférica também tem desvantagens, pelo que a cloud poderá ser a opção preferível:

1. **Escala e flexibilidade** — a computação na cloud consegue adaptar-se em tempo real às necessidades da rede e dos dados, adicionando ou reduzindo servidores e outros recursos. Para aumentar o número de computadores periféricos, é necessário adicionar manualmente mais dispositivos.

1. **Fiabilidade e resiliência** — a computação na cloud disponibiliza vários servidores, muitas vezes em várias localizações, para garantir redundância e recuperação após catástrofes. Para obter o mesmo nível de redundância na periferia, são necessários grandes investimentos e muito trabalho de configuração.

1. **Manutenção** — os fornecedores de serviços cloud asseguram a manutenção e as atualizações do sistema.

✅ Pesquise: que outras desvantagens poderá ter a computação periférica?

As desvantagens são, na verdade, o inverso das vantagens de utilizar a cloud: tem de construir e gerir estes dispositivos por si próprio, em vez de recorrer à experiência e à escala dos fornecedores de serviços cloud.

Alguns dos riscos são mitigados pela própria natureza da computação periférica. Por exemplo, se tiver um dispositivo periférico a recolher dados de máquinas numa fábrica, não precisa de considerar alguns cenários de recuperação após catástrofes. Se houver uma falha de energia na fábrica, não precisa de um dispositivo periférico de reserva, uma vez que as máquinas que geram os dados processados pelo dispositivo também ficarão sem energia.

Nos sistemas IoT, é frequente pretender combinar a computação na cloud e a computação periférica, tirando partido de cada serviço em função das necessidades do sistema, dos seus clientes e de quem o mantém.

## Azure IoT Edge

![Logótipo do Azure IoT Edge](../../../../../translated_images/pt-PT/azure-iot-edge-logo.c1c076749b5cba2e.webp)

O Azure IoT Edge é um serviço que pode ajudar a transferir cargas de trabalho da cloud para a periferia. Configure um dispositivo como dispositivo periférico e, a partir da cloud, pode implementar código nesse dispositivo. Isto permite combinar as capacidades da cloud e da periferia.

> 🎓 *Cargas de trabalho* é um termo que designa qualquer serviço que executa algum tipo de trabalho, como modelos de IA, aplicações ou funções sem servidor.

Por exemplo, pode treinar um classificador de imagens na cloud e, em seguida, implementá-lo num dispositivo periférico a partir da cloud. O seu dispositivo IoT envia então as imagens para o dispositivo periférico para classificação, em vez de as enviar pela Internet. Se precisar de implementar uma nova versão do modelo, pode treiná-la na cloud e utilizar o IoT Edge para atualizar o modelo no dispositivo periférico para a nova versão.

> 🎓 O software implementado no IoT Edge é conhecido como *módulos*. Por predefinição, o IoT Edge executa módulos que comunicam com o IoT Hub, como os módulos `edgeAgent` e `edgeHub` . Quando implementa um classificador de imagens, este é implementado como um módulo adicional.

O IoT Edge está integrado no IoT Hub, pelo que pode gerir dispositivos periféricos através do mesmo serviço que utilizaria para gerir dispositivos IoT, com o mesmo nível de segurança.

O IoT Edge executa código de *contentores* — aplicações autónomas executadas de forma isolada das restantes aplicações do computador. Quando executa um contentor, este funciona como um computador separado dentro do seu computador, com o seu próprio software, serviços e aplicações. Na maioria dos casos, os contentores não conseguem aceder a nada no seu computador, a menos que opte por partilhar elementos, como uma pasta, com o contentor. O contentor disponibiliza então serviços através de uma porta aberta à qual pode ligar-se ou que pode expor à sua rede.

![Um pedido Web redirecionado para um contentor](../../../../../translated_images/pt-PT/container-web-browser.4ee81dd4f0d8838c.webp)

Por exemplo, pode ter um contentor com um site a funcionar na porta 80, a porta HTTP predefinida, e expô-lo também na porta 80 do seu computador.

✅ Pesquise: leia sobre contentores e serviços como o Docker ou o Moby.

Pode utilizar o Custom Vision para transferir classificadores de imagens e implementá-los como contentores, executados diretamente num dispositivo ou implementados através do IoT Edge. Depois de estarem a funcionar num contentor, podem ser acedidos através da mesma API REST que a versão na cloud, mas com o ponto final a apontar para o dispositivo periférico onde o contentor está a ser executado.

## Registar um dispositivo IoT Edge

Para utilizar um dispositivo IoT Edge, é necessário registá-lo no IoT Hub.

### Tarefa — registar um dispositivo IoT Edge

1. Crie um IoT Hub no `fruit-quality-detector` grupo de recursos. Atribua-lhe um nome exclusivo baseado em `fruit-quality-detector`.

1. Registe no seu IoT Hub um dispositivo IoT Edge denominado `fruit-quality-detector-edge` . O comando para o fazer é semelhante ao utilizado para registar um dispositivo que não seja periférico, com a diferença de que tem de passar o sinalizador `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

1. Obtenha a cadeia de ligação do seu dispositivo com o seguinte comando:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Configurar um dispositivo IoT Edge

Depois de criar o registo do dispositivo periférico no seu IoT Hub, pode configurar o dispositivo periférico.

### Tarefa — instalar e iniciar o IoT Edge Runtime

**O IoT Edge Runtime só executa contentores Linux.** Pode ser executado em Linux ou em Windows através de máquinas virtuais Linux.

* Se estiver a utilizar um Raspberry Pi como dispositivo IoT, este executa uma versão suportada do Linux e pode alojar o IoT Edge Runtime. Siga o [guia para instalar o Azure IoT Edge para Linux na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar o IoT Edge e definir a cadeia de ligação.

    > 💁 Lembre-se de que o Raspberry Pi OS é uma variante do Debian Linux.

* Se não estiver a utilizar um Raspberry Pi, mas tiver um computador Linux, pode executar o IoT Edge Runtime. Siga o [guia para instalar o Azure IoT Edge para Linux na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) para instalar o IoT Edge e definir a cadeia de ligação.

* Se estiver a utilizar Windows, pode instalar o IoT Edge Runtime numa máquina virtual Linux seguindo a [secção para instalar e iniciar o IoT Edge Runtime do início rápido «Implementar o seu primeiro módulo IoT Edge num dispositivo Windows», na documentação da Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Pode parar quando chegar à secção *Implementar um módulo* .

* Se estiver a utilizar macOS, pode criar uma máquina virtual ((VM)) na cloud para utilizar como dispositivo IoT Edge. São computadores que pode criar na cloud e aceder através da Internet. Pode criar uma VM Linux com o IoT Edge instalado. Siga o [guia para criar uma máquina virtual com o IoT Edge](vm-iotedge.md) para obter instruções sobre como o fazer.

## Exportar o seu modelo

Para executar o classificador na periferia, é necessário exportá-lo do Custom Vision. O Custom Vision pode gerar dois tipos de modelos: modelos padrão e modelos compactos. Os modelos compactos utilizam várias técnicas para reduzir o tamanho do modelo, tornando-o suficientemente pequeno para ser transferido e implementado em dispositivos IoT.

Quando criou o classificador de imagens, utilizou o domínio *Food* , uma versão do modelo otimizada para o treino com imagens de alimentos. No Custom Vision, pode alterar o domínio do projeto e utilizar os dados de treino para treinar um novo modelo com o novo domínio. Todos os domínios suportados pelo Custom Vision estão disponíveis como modelos padrão e compactos.

### Tarefa — treinar o seu modelo com o domínio Food (compact) do Custom Vision

1. Abra o portal do Custom Vision em [CustomVision.ai](https://customvision.ai) e inicie sessão, caso ainda não o tenha aberto. Em seguida, abra o seu `fruit-quality-detector` projeto.

1. Selecione o botão **Definições** . (o ícone ⚙)

1. Na lista *Domínios* , selecione *Food (compact)*

1. Em *Export Capabilities*, certifique-se de que *Basic platforms (Tensorflow, CoreML, ONNX, ...)* está selecionado.

1. Na parte inferior da página Settings, selecione **Save Changes**.

1. Volte a treinar o modelo com o botão **Train** , selecionando *Quick training*.

### Tarefa - exportar o modelo

Depois de o modelo ter sido treinado, tem de ser exportado como um contentor.

1. Selecione o separador **Performance** e localize a iteração mais recente que foi treinada com o domínio compacto.

1. Selecione o botão **Export** na parte superior.

1. Selecione **DockerFile**, e escolha uma versão que corresponda ao seu dispositivo edge:

    * Se estiver a executar o IoT Edge num computador Linux, num computador Windows ou numa máquina virtual, selecione a versão *Linux* .
    * Se estiver a executar o IoT Edge num Raspberry Pi, selecione a versão *ARM (Raspberry Pi 3)* .

    > 🎓 O Docker é uma das ferramentas mais populares para gerir contentores, e um DockerFile é um conjunto de instruções sobre como configurar o contentor.

1. Selecione **Export** para que o Custom Vision crie os ficheiros relevantes e, em seguida, **Download** para os transferir num ficheiro zip.

1. Guarde os ficheiros no computador e, em seguida, extraia a pasta.

## Preparar o contentor para implementação

![Os contentores são criados e, em seguida, enviados para um registo de contentores. Depois, são implementados a partir do registo de contentores num dispositivo edge através do IoT Edge](../../../../../translated_images/pt-PT/container-edge-flow.c246050dd60ceefd.webp)

Depois de transferir o modelo, tem de o compilar num contentor e, em seguida, enviá-lo para um registo de contentores — uma localização online onde pode armazenar contentores. O IoT Edge pode então transferir o contentor do registo e enviá-lo para o dispositivo.

![O logótipo do Azure Container Registry](../../../../../translated_images/pt-PT/azure-container-registry-logo.09494206991d4b29.webp)

O registo de contentores que irá utilizar nesta lição é o Azure Container Registry. Este serviço não é gratuito, por isso, para poupar dinheiro, certifique-se de que [limpa o projeto](../../../clean-up.md) quando terminar.

> 💁 Pode consultar os custos de utilização do Azure Container Registry na [página de preços do Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tarefa - instalar o Docker

Para compilar e implementar o classificador, poderá ter de instalar o [Docker](https://www.docker.com/).

Só terá de o fazer se pretender compilar o contentor num dispositivo diferente daquele em que instalou o IoT Edge — o Docker é instalado durante a instalação do IoT Edge.

1. Se estiver a compilar o contentor Docker num dispositivo diferente do seu dispositivo IoT Edge, siga as instruções de instalação do Docker na [página de instalação do Docker](https://www.docker.com/products/docker-desktop) para instalar o Docker Desktop ou o motor do Docker. Certifique-se de que está em execução após a instalação.

### Tarefa - criar um recurso de registo de contentores

1. Execute o seguinte comando no Terminal ou na linha de comandos para criar um recurso do Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Substitua `<Container registry name>` por um nome exclusivo para o seu registo de contentores, utilizando apenas letras e números. Baseie-o em `fruitqualitydetector`. Este nome torna-se parte do URL utilizado para aceder ao registo de contentores, pelo que tem de ser globalmente exclusivo.

1. Inicie sessão no Azure Container Registry com o seguinte comando:

    ```sh
    az acr login --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que utilizou para o registo de contentores.

1. Defina o registo de contentores no modo de administrador para poder gerar uma palavra-passe com o seguinte comando:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que utilizou para o registo de contentores.

1. Gere palavras-passe para o registo de contentores com o seguinte comando:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Substitua `<Container registry name>` pelo nome que utilizou para o registo de contentores.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tarefa - compilar o contentor

O que transferiu do Custom Vision foi um DockerFile que contém instruções sobre como compilar o contentor, juntamente com o código da aplicação que será executado dentro do contentor para alojar o modelo do Custom Vision, bem como uma API REST para lhe aceder. Pode utilizar o Docker para criar um contentor etiquetado a partir do DockerFile e, em seguida, enviá-lo para o registo de contentores.

> 🎓 Os contentores recebem uma etiqueta que define um nome e uma versão. Quando precisar de atualizar um contentor, pode compilá-lo com a mesma etiqueta, mas com uma versão mais recente.

1. Abra o terminal ou a linha de comandos e navegue até ao modelo descompactado que transferiu do Custom Vision.

1. Execute o seguinte comando para compilar e etiquetar a imagem:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Substitua `<platform>` pela plataforma em que este contentor será executado. Se estiver a executar o IoT Edge num Raspberry Pi, defina este valor como `linux/armhf`, caso contrário, defina-o como `linux/amd64`.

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

### Tarefa - enviar o contentor para o registo de contentores

1. Utilize o seguinte comando para enviar o contentor para o registo de contentores:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Substitua `<Container registry name>` pelo nome que utilizou para o registo de contentores.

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

1. Para verificar o envio, pode listar os contentores no registo com o seguinte comando:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Substitua `<Container registry name>` pelo nome que utilizou para o registo de contentores.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    O classificador será apresentado no resultado.

## Implementar o contentor

Agora, o contentor pode ser implementado no dispositivo IoT Edge. Para o implementar, tem de definir um manifesto de implementação — um documento JSON que lista os módulos que serão implementados no dispositivo edge.

### Tarefa - criar o manifesto de implementação

1. Crie um novo ficheiro com o nome `deployment.json` num local do computador.

1. Adicione o seguinte a este ficheiro:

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

    > 💁 Pode encontrar este ficheiro na pasta [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Na pasta que contém o manifesto de implementação, execute o seguinte comando:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Substitua `<hub_name>` pelo nome do seu IoT Hub.

    The image classifier module will be deployed to your edge device.

### Tarefa - verificar se o classificador está em execução

1. Ligue-se ao dispositivo IoT Edge:

    * Se estiver a utilizar um Raspberry Pi para executar o IoT Edge, ligue-se através de SSH, a partir do terminal ou através de uma sessão SSH remota no VS Code
    * Se estiver a executar o IoT Edge num contentor Linux no Windows, siga os passos do [guia para verificar se a configuração foi bem-sucedida](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) para se ligar ao dispositivo IoT Edge.
    * Se estiver a executar o IoT Edge numa máquina virtual, pode utilizar SSH para aceder à máquina com o `adminUsername` e a `password` que definiu ao criar a VM, utilizando o endereço IP ou o nome DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ou:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Introduza a palavra-passe quando lhe for pedido

1. Depois de se ligar, execute o seguinte comando para obter a lista de módulos do IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Poderá ter de executar este comando com `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Verifique os registos do módulo Image classifier com o seguinte comando:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Poderá ter de executar este comando com `sudo`.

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

1. Pode utilizar CURL para testar o classificador de imagens com o endereço IP ou o nome do anfitrião do computador que está a executar o agente IoT Edge. Localize o endereço IP:

    * Se estiver no mesmo computador onde o IoT Edge está em execução, pode utilizar `localhost` como nome do anfitrião.
    * Se estiver a utilizar uma VM, pode utilizar o endereço IP ou o nome DNS da VM
    * Caso contrário, pode obter o endereço IP do computador que está a executar o IoT Edge:
      * No Windows 10, siga o [guia para localizar o seu endereço IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * No macOS, siga o [guia sobre como localizar o seu endereço IP num Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * No Linux, siga a secção sobre como localizar o seu endereço IP privado no [guia sobre como localizar o seu endereço IP no Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Pode testar o contentor com um ficheiro local executando o seguinte comando curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Substitua `<IP address or name>` pelo endereço IP ou nome do anfitrião do computador que está a executar o IoT Edge. Substitua `<file_Name>` pelo nome do ficheiro a testar.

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

    > 💁 Não é necessário fornecer uma chave de predição neste caso, pois não está a utilizar um recurso do Azure. Em vez disso, a segurança seria configurada na rede interna de acordo com as respetivas necessidades de segurança, em vez de depender de um ponto final público e de uma chave de API.

## Utilizar o dispositivo IoT Edge

Agora que o Classificador de imagens foi implementado num dispositivo IoT Edge, pode utilizá-lo a partir do seu dispositivo IoT.

### Tarefa - utilizar o dispositivo IoT Edge

Siga o guia adequado para classificar imagens com o classificador do IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computador de placa única - Raspberry Pi/Dispositivo IoT virtual](single-board-computer.md)

### Voltar a treinar o modelo

Uma das desvantagens de executar classificadores de imagens no IoT Edge é não estarem ligados ao projeto do Custom Vision. Se consultar o separador **Predictions** no Custom Vision, não verá as imagens que foram classificadas com o classificador baseado no Edge.

Este é o comportamento esperado — as imagens não são enviadas para a cloud para serem classificadas, por isso, não estarão disponíveis na cloud. Uma das vantagens de utilizar o IoT Edge é a privacidade, garantindo que as imagens não saem da sua rede; outra é poder trabalhar offline, sem depender do carregamento de imagens quando o dispositivo não tem ligação à Internet. A desvantagem é a melhoria do modelo — teria de implementar outra forma de armazenar imagens para que pudessem ser classificadas manualmente e, assim, melhorar e voltar a treinar o classificador de imagens.

✅ Pense em formas de carregar imagens para voltar a treinar o classificador.

---

## 🚀 Desafio

A execução de modelos de IA em dispositivos edge pode ser mais rápida do que na cloud — o percurso pela rede é mais curto. Também pode ser mais lenta, uma vez que o hardware que executa o modelo poderá não ser tão potente como a cloud.

Faça algumas medições e compare se a chamada ao dispositivo edge é mais rápida ou mais lenta do que a chamada à cloud. Pense em razões que expliquem a diferença, ou a ausência dela. Pesquise formas de executar modelos de IA mais rapidamente no edge através de hardware especializado.

## Questionário pós-aula

[Questionário pós-aula](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Revisão e estudo autónomo

* Leia mais sobre contentores na [página sobre virtualização ao nível do sistema operativo na Wikipédia](https://wikipedia.org/wiki/OS-level_virtualization)
* Leia mais sobre computação edge, com destaque para a forma como a tecnologia 5G pode ajudar a expandi-la, no [artigo «O que é a computação edge e porque é importante?» da NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Saiba mais sobre a execução de serviços de IA no IoT Edge, assistindo ao [episódio do Learn Live no Microsoft Channel9 sobre como utilizar o Azure IoT Edge num serviço de IA pré-criado no Edge para deteção de idioma](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Trabalho

[Executar outros serviços no edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->