# Capturar uma imagem - Raspberry Pi

Nesta parte da lição, vai adicionar um sensor de câmara ao Raspberry Pi e ler imagens a partir dele.

## Hardware

O Raspberry Pi precisa de uma câmara.

A câmara que vai utilizar é uma [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Esta câmara foi concebida para funcionar com o Raspberry Pi e liga-se através de um conector dedicado no Pi.

> 💁 Esta câmara utiliza a [Camera Serial Interface, um protocolo da Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), conhecido como MIPI-CSI. Trata-se de um protocolo dedicado ao envio de imagens

## Ligar a câmara

A câmara pode ser ligada ao Raspberry Pi através de um cabo de fita.

### Tarefa - ligar a câmara

![Uma Raspberry Pi Camera](../../../../../translated_images/pt-PT/pi-camera-module.4278753c31bd6e75.webp)

1. Desligue o Pi.

1. Ligue à câmara o cabo de fita fornecido com a mesma. Para tal, puxe cuidadosamente a patilha de plástico preta do suporte para que saia um pouco e, em seguida, introduza o cabo na ranhura, com o lado azul virado para o lado oposto à lente e as tiras de pinos metálicos viradas para a lente. Quando o cabo estiver totalmente introduzido, volte a colocar a patilha de plástico preta no lugar.

    Pode encontrar uma animação que mostra como abrir a patilha e inserir o cabo na documentação [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![O cabo de fita inserido no módulo da câmara](../../../../../translated_images/pt-PT/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Retire o Grove Base Hat do Pi.

1. Passe o cabo de fita pela ranhura da câmara no Grove Base Hat. Certifique-se de que o lado azul do cabo fica virado para as portas analógicas identificadas como **A0**, **A1** etc.

    ![O cabo de fita a passar pelo Grove Base Hat](../../../../../translated_images/pt-PT/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Insira o cabo de fita na porta da câmara do Pi. Mais uma vez, levante a patilha de plástico preta, introduza o cabo e volte a baixar a patilha. O lado azul do cabo deve ficar virado para as portas USB e Ethernet.

    ![O cabo de fita ligado à tomada da câmara no Pi](../../../../../translated_images/pt-PT/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Volte a instalar o Grove Base Hat

## Programar a câmara

Agora, o Raspberry Pi pode ser programado para utilizar a câmara através da biblioteca Python [PiCamera](https://pypi.org/project/picamera/) .

### Tarefa - ativar o modo de câmara legado

Infelizmente, com o lançamento do Raspberry Pi OS Bullseye, o software da câmara incluído no sistema operativo foi alterado, o que significa que, por predefinição, o PiCamera já não funciona. Está a ser desenvolvido um substituto, chamado PiCamera2, mas ainda não está pronto a utilizar.

Por enquanto, pode configurar o Pi para o modo de câmara legado, de forma a permitir que o PiCamera funcione. A tomada da câmara também está desativada por predefinição, mas a ativação do software de câmara legado ativa automaticamente a tomada.

1. Ligue o Pi e aguarde que arranque

1. Inicie o VS Code diretamente no Pi ou ligue-se através da extensão Remote SSH.

1. Execute os seguintes comandos no terminal:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Isto alterna uma definição para ativar o software de câmara legado e, em seguida, reinicia o Pi para aplicar essa definição.

1. Aguarde que o Pi reinicie e, em seguida, inicie novamente o VS Code.

### Tarefa - programar a câmara

Programe o dispositivo.

1. No terminal, crie uma nova pasta na `pi` diretoria pessoal do utilizador com o nome `fruit-quality-detector`. Crie um ficheiro nesta pasta com o nome `app.py`.

1. Abra esta pasta no VS Code

1. Para interagir com a câmara, pode utilizar a biblioteca Python PiCamera. Instale o pacote Pip com o seguinte comando:

    ```sh
    pip3 install picamera
    ```

1. Adicione o seguinte código ao seu `app.py` ficheiro:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Este código importa algumas bibliotecas necessárias, incluindo a biblioteca `PiCamera` .

1. Adicione o seguinte código abaixo para inicializar a câmara:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Este código cria um objeto PiCamera e define a resolução como 640x480. Embora sejam suportadas resoluções superiores (até 3280x2464), o classificador de imagens funciona com imagens muito mais pequenas (227x227) por isso, não é necessário capturar e enviar imagens maiores.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/pt-PT/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    A câmara demora alguns segundos a iniciar, por isso, a instrução `time.sleep(2)`

1. Adicione o seguinte código abaixo para capturar a imagem como dados binários:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código cria um objeto `BytesIO` para armazenar dados binários. A imagem é lida da câmara como um ficheiro JPEG e armazenada neste objeto. Este objeto tem um indicador de posição que regista onde se encontra nos dados, para que, se necessário, possam ser escritos mais dados no final; por isso, a linha `image.seek(0)` reposiciona o indicador no início, para que todos os dados possam ser lidos mais tarde.

1. Abaixo, adicione o seguinte para guardar a imagem num ficheiro:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre um ficheiro chamado `image.jpg` para escrita e, em seguida, lê todos os dados do objeto `BytesIO` e escreve-os no ficheiro.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Aponte a câmara para qualquer objeto e execute este código.

1. Será capturada uma imagem e guardada como `image.jpg` na pasta atual. Este ficheiro será apresentado no explorador do VS Code. Selecione-o para ver a imagem. Se for necessário rodá-la, atualize a linha `camera.rotation = 0` conforme necessário e tire outra fotografia.

> 💁 Pode encontrar este código na pasta [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 O programa da câmara foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->