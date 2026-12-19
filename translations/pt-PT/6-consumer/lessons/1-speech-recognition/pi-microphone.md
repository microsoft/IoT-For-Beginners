# Configurar o microfone e as colunas - Raspberry Pi

Nesta parte da lição, vai adicionar um microfone e colunas ao Raspberry Pi.

## Hardware

O Raspberry Pi precisa de um microfone.

O Pi não tem um microfone integrado, por isso terá de adicionar um microfone externo. Existem várias formas de o fazer:

* Microfone USB
* Auscultadores USB com microfone
* Altifalante USB com microfone integrado
* Adaptador de áudio USB e microfone com ficha de 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Nem todos os microfones Bluetooth são compatíveis com o Raspberry Pi, por isso, se tiver um microfone ou uns auscultadores Bluetooth, poderá ter problemas ao emparelhá-los ou ao captar áudio.

Os Raspberry Pi têm uma saída para auscultadores de 3,5 mm. Pode usá-la para ligar auscultadores, um auricular com microfone ou uma coluna. Também pode adicionar colunas através de:

* Áudio HDMI através de um monitor ou televisor
* Colunas USB
* Auscultadores USB com microfone
* Altifalante USB com microfone integrado
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) com uma coluna ligada, quer à saída de 3,5 mm, quer à porta JST

## Ligar e configurar o microfone e as colunas

É necessário ligar e configurar o microfone e as colunas.

### Tarefa - ligar e configurar o microfone

1. Ligue o microfone utilizando o método adequado. Por exemplo, ligue-o a uma das portas USB.

1. Se estiver a utilizar o ReSpeaker 2-Mics Pi HAT, pode retirar o Grove base hat e colocar o ReSpeaker hat no seu lugar.

    ![Um Raspberry Pi com um ReSpeaker hat](../../../../../translated_images/pt-PT/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Vai precisar de um botão Grove mais adiante nesta lição, mas este hat já inclui um, pelo que não é necessário o Grove base hat.

    Depois de instalar o hat, terá de instalar alguns controladores. Consulte as [instruções de introdução da Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) para obter instruções sobre a instalação dos controladores.

    > ⚠️ As instruções utilizam `git` para clonar um repositório. Se não tiver `git` instalado no Pi, pode instalá-lo executando o seguinte comando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Execute o seguinte comando no Terminal do Pi ou, se estiver ligado através do VS Code e de uma sessão SSH remota, para ver informações sobre o microfone ligado:

    ```sh
    arecord -l
    ```

    Verá uma lista dos microfones ligados. Será algo semelhante ao seguinte:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Partindo do princípio de que só tem um microfone, deverá ver apenas uma entrada. A configuração de microfones pode ser complicada no Linux, por isso é mais simples utilizar apenas um microfone e desligar quaisquer outros.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tarefa - ligar e configurar as colunas

1. Ligue as colunas utilizando o método adequado.

1. Execute o seguinte comando no Terminal do Pi ou, se estiver ligado através do VS Code e de uma sessão SSH remota, para ver informações sobre as colunas ligadas:

    ```sh
    aplay -l
    ```

    Verá uma lista das colunas ligadas. Será algo semelhante ao seguinte:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Verá sempre `card 0: Headphones` pois esta é a saída para auscultadores integrada. Se tiver ligado colunas adicionais, como uma coluna USB, também a verá nesta lista.

1. Se estiver a utilizar uma coluna adicional, e não uma coluna ou uns auscultadores ligados à saída para auscultadores integrada, terá de a definir como predefinida. Para isso, execute o seguinte comando:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Isto abrirá um ficheiro de configuração no `nano`, um editor de texto para o terminal. Percorra o ficheiro para baixo com as teclas de setas do teclado até encontrar a seguinte linha:

    ```output
    defaults.pcm.card 0
    ```

    Altere o valor de `0` para o número da placa que pretende utilizar, na lista apresentada pelo comando `aplay -l`. Por exemplo, no resultado acima existe uma segunda placa de som chamada `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, que utiliza a placa 1. Para a utilizar, alteraria a linha para:

    ```output
    defaults.pcm.card 1
    ```

    Defina este valor para o número da placa adequado. Pode deslocar-se até ao número com as teclas de setas do teclado e, em seguida, apagá-lo e escrever o novo número, como faria normalmente ao editar ficheiros de texto.

1. Guarde as alterações e feche o ficheiro premindo `Ctrl+x`. Prima `y` para guardar o ficheiro e, em seguida, `return` para selecionar o nome do ficheiro.

### Tarefa - testar o microfone e as colunas

1. Execute o seguinte comando para gravar 5 segundos de áudio através do microfone:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Enquanto este comando estiver em execução, faça algum ruído junto ao microfone, por exemplo, fale, cante, faça beatbox, toque um instrumento ou faça o que lhe apetecer.

1. Após 5 segundos, a gravação será interrompida. Execute o seguinte comando para reproduzir o áudio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    O áudio será reproduzido pelas colunas. Ajuste o volume de saída da coluna, se necessário.

1. Se precisar de ajustar o volume da saída para microfone integrada ou o ganho do microfone, pode utilizar o `alsamixer` Esta ferramenta é descrita com mais pormenor na [página de manual do Linux para alsamixer](https://linux.die.net/man/1/alsamixer)

1. Se ocorrerem erros ao reproduzir o áudio, verifique a placa que definiu como `defaults.pcm.card` no ficheiro `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->