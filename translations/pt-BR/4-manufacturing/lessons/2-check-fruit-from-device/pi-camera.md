# Capturar uma imagem - Raspberry Pi

Nesta parte da lição, você adicionará um sensor de câmera ao Raspberry Pi e lerá imagens dele.

## Hardware

O Raspberry Pi precisa de uma câmera.

A câmera que você usará é uma [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Esta câmera foi projetada para funcionar com o Raspberry Pi e se conecta por meio de um conector dedicado na placa Pi.

> 💁 Esta câmera usa a [Camera Serial Interface, um protocolo da Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), conhecido como MIPI-CSI. Este é um protocolo dedicado para enviar imagens

## Conecte a câmera

A câmera pode ser conectada ao Raspberry Pi usando um cabo flat.

### Tarefa - conecte a câmera

![Uma câmera Raspberry Pi](../../../../../translated_images/pt-BR/pi-camera-module.4278753c31bd6e75.webp)

1. Desligue o Pi.

1. Conecte o cabo flat que acompanha a câmera à câmera. Para isso, puxe delicadamente a presilha de plástico preta do suporte para que ela saia um pouco e, em seguida, deslize o cabo para dentro do conector, com o lado azul voltado para o lado oposto à lente e as faixas dos pinos metálicos voltadas para a lente. Quando o cabo estiver totalmente inserido, empurre a presilha de plástico preta de volta ao lugar.

    Você pode encontrar uma animação que mostra como abrir a presilha e inserir o cabo na [documentação de primeiros passos da Raspberry Pi com o módulo de câmera](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![O cabo flat inserido no módulo da câmera](../../../../../translated_images/pt-BR/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Remova o Grove Base Hat do Pi.

1. Passe o cabo flat pela abertura da câmera no Grove Base Hat. Verifique se o lado azul do cabo está voltado para as portas analógicas identificadas como **A0**, **A1** etc.

    ![O cabo flat passando pelo Grove Base Hat](../../../../../translated_images/pt-BR/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Insira o cabo flat na porta da câmera do Pi. Mais uma vez, levante a presilha de plástico preta, insira o cabo e, em seguida, empurre a presilha de volta ao lugar. O lado azul do cabo deve ficar voltado para as portas USB e Ethernet.

    ![O cabo flat conectado ao soquete da câmera no Pi](../../../../../translated_images/pt-BR/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Recoloque o Grove Base Hat

## Programe a câmera

Agora, o Raspberry Pi pode ser programado para usar a câmera com a biblioteca [PiCamera](https://pypi.org/project/picamera/) de Python.

### Tarefa - habilite o modo de câmera legado

Infelizmente, com o lançamento do Raspberry Pi OS Bullseye, o software de câmera incluído no sistema operacional mudou, o que significa que, por padrão, o PiCamera não funciona mais. Há uma substituição em desenvolvimento, chamada PiCamera2, mas ela ainda não está pronta para uso.

Por enquanto, você pode configurar o Pi no modo de câmera legado para permitir que o PiCamera funcione. O soquete da câmera também fica desativado por padrão, mas a ativação do software de câmera legado habilita o soquete automaticamente.

1. Ligue o Pi e aguarde a inicialização

1. Inicie o VS Code diretamente no Pi ou conecte-se por meio da extensão Remote SSH.

1. Execute os seguintes comandos no terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Isso alternará uma configuração para habilitar o software de câmera legado e, em seguida, reiniciará o Pi para que essa configuração entre em vigor.

1. Aguarde o Pi reiniciar e, em seguida, inicie o VS Code novamente.

### Tarefa - programe a câmera

Programe o dispositivo.

1. No terminal, crie uma nova pasta no diretório `pi` do usuário chamada `fruit-quality-detector`. Crie um arquivo nesta pasta chamado `app.py`.

1. Abra esta pasta no VS Code

1. Para interagir com a câmera, você pode usar a biblioteca PiCamera para Python. Instale o pacote Pip com o seguinte comando:

    ```sh
    pip3 install picamera
    ```

1. Adicione o seguinte código ao seu `app.py` arquivo:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Este código importa algumas bibliotecas necessárias, incluindo a biblioteca `PiCamera` .

1. Adicione o seguinte código abaixo para inicializar a câmera:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Este código cria um objeto PiCamera e define a resolução como 640x480. Embora sejam compatíveis resoluções maiores (de até 3280x2464), o classificador de imagens funciona com imagens muito menores (227x227) por isso, não é necessário capturar e enviar imagens maiores.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/pt-BR/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    A câmera leva alguns segundos para inicializar, por isso, a `time.sleep(2)`

1. Adicione o seguinte código abaixo para capturar a imagem como dados binários:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código cria um `BytesIO` objeto para armazenar dados binários. A imagem é lida da câmera como um arquivo JPEG e armazenada neste objeto. Este objeto tem um indicador de posição que mostra onde ele está nos dados, para que mais dados possam ser gravados no final, se necessário; por isso, a `image.seek(0)` linha move essa posição de volta para o início, para que todos os dados possam ser lidos depois.

1. Abaixo disso, adicione o seguinte para salvar a imagem em um arquivo:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre um arquivo chamado `image.jpg` para gravação e, em seguida, lê todos os dados do `BytesIO` objeto e os grava no arquivo.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Aponte a câmera para algo e execute este código.

1. Uma imagem será capturada e salva como `image.jpg` na pasta atual. Você verá este arquivo no explorador do VS Code. Selecione o arquivo para visualizar a imagem. Se precisar girá-la, atualize a `camera.rotation = 0` linha conforme necessário e tire outra foto.

> 💁 Você pode encontrar este código na pasta [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Seu programa de câmera funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->