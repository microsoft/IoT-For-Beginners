# Capturar uma imagem - Hardware IoT virtual

Nesta parte da lição, vai adicionar um sensor de câmara ao seu dispositivo IoT virtual e ler imagens a partir dele.

## Hardware

O dispositivo IoT virtual irá utilizar uma câmara simulada que envia imagens de ficheiros ou da sua webcam.

### Adicionar a câmara ao CounterFit

Para utilizar uma câmara virtual, tem de adicionar uma à aplicação CounterFit

#### Tarefa - adicionar a câmara ao CounterFit

Adicione a câmara à aplicação CounterFit.

1. Crie uma nova aplicação Python no seu computador, numa pasta chamada `fruit-quality-detector` com um único ficheiro chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Se necessário, pode consultar [as instruções para criar e configurar um projeto Python do CounterFit na lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit que possa comunicar com sensores de câmara, simulando alguns dos componentes do [pacote Pip Picamera](https://pypi.org/project/picamera/). Certifique-se de que o instala a partir de um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie uma câmara:

    1. Na caixa *Criar sensor* do painel *Sensores* abra a lista da caixa *Tipo de sensor* e selecione *Câmara*.

    1. Defina o *Nome* como `Picamera`

    1. Selecione o botão **Adicionar** para criar a câmara

    ![As definições da câmara](../../../../../translated_images/pt-PT/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    A câmara será criada e aparecerá na lista de sensores.

    ![A câmara criada](../../../../../translated_images/pt-PT/counterfit-camera.001ec52194c8ee5d.webp)

## Programar a câmara

Agora, o dispositivo IoT virtual pode ser programado para utilizar a câmara virtual.

### Tarefa - programar a câmara

Programe o dispositivo.

1. Certifique-se de que a aplicação `fruit-quality-detector` está aberta no VS Code

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código no início de `app.py` para ligar a aplicação ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código ao seu ficheiro `app.py` ficheiro:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Este código importa algumas bibliotecas necessárias, incluindo a classe `PiCamera` da biblioteca counterfit_shims_picamera biblioteca.

1. Adicione o seguinte código abaixo deste para inicializar a câmara:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Este código cria um objeto PiCamera e define a resolução como 640x480. Embora sejam suportadas resoluções mais elevadas, o classificador de imagens funciona com imagens muito mais pequenas (227x227) pelo que não é necessário capturar nem enviar imagens maiores.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Adicione o seguinte código abaixo deste para capturar a imagem como dados binários:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Este código cria um objeto `BytesIO` para armazenar dados binários. A imagem é lida da câmara como um ficheiro JPEG e armazenada neste objeto. Este objeto tem um indicador de posição que permite saber em que ponto dos dados se encontra, para que, se necessário, possam ser escritos mais dados no fim; por isso, a linha `image.seek(0)` faz com que esta posição volte ao início, para que todos os dados possam ser lidos mais tarde.

1. Abaixo deste, adicione o seguinte para guardar a imagem num ficheiro:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Este código abre um ficheiro chamado `image.jpg` para escrita e, em seguida, lê todos os dados do objeto `BytesIO` e escreve-os no ficheiro.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Configure a imagem que a câmara no CounterFit irá capturar. Pode definir a *Origem* como *Ficheiro*, e, em seguida, carregar um ficheiro de imagem, ou definir a *Origem* como *WebCam*, e as imagens serão capturadas pela sua webcam. Certifique-se de que seleciona o botão **Definir** depois de selecionar uma imagem ou a sua webcam.

    ![CounterFit com um ficheiro definido como origem da imagem e uma webcam configurada para mostrar a imagem de uma pessoa a segurar uma banana na pré-visualização da webcam](../../../../../translated_images/pt-PT/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Será capturada uma imagem e guardada como `image.jpg` na pasta atual. Verá este ficheiro no explorador do VS Code. Selecione o ficheiro para ver a imagem. Se for necessário rodá-la, atualize a linha `camera.rotation = 0` conforme necessário e tire outra fotografia.

> 💁 Pode encontrar este código na pasta [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 O programa da câmara funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->