# Configure o microfone e os alto-falantes - Raspberry Pi

Nesta parte da lição, você adicionará um microfone e alto-falantes ao Raspberry Pi.

## Hardware

O Raspberry Pi precisa de um microfone.

O Pi não tem um microfone integrado, então você precisará adicionar um microfone externo. Há várias maneiras de fazer isso:

* Microfone USB
* Fone de ouvido USB com microfone
* Viva-voz USB tudo em um
* Adaptador de áudio USB e microfone com conector de 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Nem todos os microfones Bluetooth são compatíveis com o Raspberry Pi. Portanto, se você tiver um microfone ou fone de ouvido Bluetooth, poderá ter problemas para emparelhar ou capturar áudio.

Os Raspberry Pi vêm com uma entrada para fone de ouvido de 3,5 mm. Você pode usá-la para conectar fones de ouvido, um headset ou um alto-falante. Também é possível adicionar alto-falantes usando:

* Áudio HDMI por meio de um monitor ou TV
* Alto-falantes USB
* Fone de ouvido USB com microfone
* Viva-voz USB tudo em um
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) com um alto-falante conectado, seja à entrada de 3,5 mm ou à porta JST

## Conecte e configure o microfone e os alto-falantes

O microfone e os alto-falantes precisam ser conectados e configurados.

### Tarefa - conectar e configurar o microfone

1. Conecte o microfone usando o método apropriado. Por exemplo, conecte-o a uma das portas USB.

1. Se estiver usando o ReSpeaker 2-Mics Pi HAT, você pode remover o Grove base hat e encaixar o ReSpeaker hat no lugar dele.

    ![Um Raspberry Pi com um ReSpeaker hat](../../../../../translated_images/pt-BR/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Você precisará de um botão Grove mais adiante nesta lição, mas há um integrado a este hat, portanto o Grove base hat não é necessário.

    Depois de encaixar o hat, será necessário instalar alguns drivers. Consulte as [instruções de introdução da Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) para obter instruções de instalação dos drivers.

    > ⚠️ As instruções usam `git` para clonar um repositório. Se você não tiver `git` instalado no Pi, poderá instalá-lo executando o seguinte comando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Execute o seguinte comando no Terminal, no Pi ou por meio do VS Code com uma sessão SSH remota, para ver informações sobre o microfone conectado:

    ```sh
    arecord -l
    ```

    Você verá uma lista dos microfones conectados. Ela será parecida com a seguinte:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Se você tiver apenas um microfone, deverá ver apenas uma entrada. Configurar microfones pode ser complicado no Linux, então é mais fácil usar apenas um microfone e desconectar os demais.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tarefa - conectar e configurar o alto-falante

1. Conecte os alto-falantes usando o método apropriado.

1. Execute o seguinte comando no Terminal, no Pi ou por meio do VS Code com uma sessão SSH remota, para ver informações sobre os alto-falantes conectados:

    ```sh
    aplay -l
    ```

    Você verá uma lista dos alto-falantes conectados. Ela será parecida com a seguinte:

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

    Você sempre verá `card 0: Headphones` pois esta é a entrada integrada para fones de ouvido. Se você tiver adicionado outros alto-falantes, como um alto-falante USB, eles também serão exibidos aqui.

1. Se estiver usando um alto-falante adicional, e não um alto-falante ou fones de ouvido conectados à entrada integrada para fones de ouvido, será necessário configurá-lo como padrão. Para fazer isso, execute o seguinte comando:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Isso abrirá um arquivo de configuração no `nano`, um editor de texto para terminal. Role para baixo usando as teclas de seta do teclado até encontrar a seguinte linha:

    ```output
    defaults.pcm.card 0
    ```

    Altere o valor de `0` para o número da placa que você deseja usar, na lista retornada pela execução de `aplay -l`. Por exemplo, na saída acima há uma segunda placa de som chamada `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, usando a placa 1. Para usá-la, eu atualizaria a linha para:

    ```output
    defaults.pcm.card 1
    ```

    Defina esse valor como o número da placa apropriado. Você pode navegar até o número usando as teclas de seta do teclado e, em seguida, apagá-lo e digitar o novo número normalmente, como ao editar arquivos de texto.

1. Salve as alterações e feche o arquivo pressionando `Ctrl+x`. Pressione `y` para salvar o arquivo e, em seguida, `return` para selecionar o nome do arquivo.

### Tarefa - testar o microfone e o alto-falante

1. Execute o seguinte comando para gravar 5 segundos de áudio pelo microfone:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Enquanto esse comando estiver em execução, faça algum som no microfone, como falar, cantar, fazer beatbox, tocar um instrumento ou qualquer outra coisa que você quiser.

1. Após 5 segundos, a gravação será interrompida. Execute o seguinte comando para reproduzir o áudio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Você ouvirá o áudio sendo reproduzido pelos alto-falantes. Ajuste o volume de saída do alto-falante conforme necessário.

1. Se precisar ajustar o volume da entrada de microfone integrada ou o ganho do microfone, você pode usar o utilitário `alsamixer` . Você pode ler mais sobre esse utilitário na [página de manual do alsamixer para Linux](https://linux.die.net/man/1/alsamixer)

1. Se ocorrerem erros ao reproduzir o áudio, verifique a placa definida como `defaults.pcm.card` no arquivo `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->