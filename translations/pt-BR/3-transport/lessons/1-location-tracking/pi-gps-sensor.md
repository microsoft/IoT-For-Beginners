# Ler dados de GPS - Raspberry Pi

Nesta parte da lição, você adicionará um sensor GPS ao Raspberry Pi e lerá os valores dele.

## Hardware

O Raspberry Pi precisa de um sensor GPS.

O sensor que você usará é um [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Esse sensor pode se conectar a vários sistemas GPS para obter uma localização rápida e precisa. O sensor é composto por 2 partes: os componentes eletrônicos principais do sensor e uma antena externa conectada por um fio fino para captar as ondas de rádio dos satélites.

Este é um sensor UART, então ele envia dados de GPS por UART.

## Conectar o sensor GPS

O sensor GPS Grove pode ser conectado ao Raspberry Pi.

### Tarefa - conectar o sensor GPS

Conecte o sensor GPS.

![Um sensor GPS Grove](../../../../../translated_images/pt-BR/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insira uma extremidade de um cabo Grove no conector do sensor GPS. Ele só encaixa em uma posição.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao conector UART identificado como **UART** no Grove Base Hat conectado ao Pi. Esse conector fica na fileira do meio, no lado mais próximo do slot do cartão SD, na extremidade oposta às portas USB e ao conector Ethernet.

    ![O sensor GPS Grove conectado ao conector UART](../../../../../translated_images/pt-BR/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Posicione o sensor GPS de modo que a antena conectada tenha visibilidade do céu, de preferência perto de uma janela aberta ou ao ar livre. É mais fácil obter um sinal nítido quando não há nada bloqueando a antena.

## Programar o sensor GPS

Agora o Raspberry Pi pode ser programado para usar o sensor GPS conectado.

### Tarefa - programar o sensor GPS

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização

1. O sensor GPS tem 2 LEDs: um LED azul que pisca quando os dados são transmitidos e um LED verde que pisca a cada segundo quando recebe dados dos satélites. Verifique se o LED azul está piscando ao ligar o Pi. Após alguns minutos, o LED verde piscará; se isso não acontecer, talvez seja necessário reposicionar a antena.

1. Abra o VS Code diretamente no Pi ou conecte-se usando a extensão Remote SSH.

    > ⚠️ Você pode consultar [as instruções para configurar e iniciar o VS Code na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Nas versões mais recentes do Raspberry Pi que oferecem suporte a Bluetooth, há um conflito entre a porta serial usada pelo Bluetooth e a usada pela porta UART do Grove. Para corrigir isso, faça o seguinte:

    1. No terminal do VS Code, edite o `/boot/config.txt` arquivo usando `nano`, um editor de texto integrado ao terminal, com o seguinte comando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Não é possível editar esse arquivo pelo VS Code, pois é necessário editá-lo com `sudo` permissões, ou seja, permissões elevadas. O VS Code não é executado com essas permissões.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Você pode colar usando os atalhos de teclado normais do seu dispositivo (`Ctrl+v` no Windows, Linux ou Raspberry Pi OS, `Cmd+v` no macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Este arquivo contém vários pares de chave/e valor separados por espaços. Remova todos os pares de chave/e valor da chave `console`. Eles provavelmente terão esta aparência:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Você pode navegar até essas entradas usando as teclas de cursor e, em seguida, excluí-las usando as teclas normais `del` ou `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        A nova versão ficará assim:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Siga as etapas acima para salvar esse arquivo e sair do nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. No terminal, crie uma nova pasta no diretório `pi` pessoal do usuário chamada `gps-sensor`. Crie um arquivo nessa pasta chamado `app.py`.

1. Abra essa pasta no VS Code

1. O módulo GPS envia dados UART por uma porta serial. Instale o pacote `pyserial` Pip para se comunicar com a porta serial pelo seu código Python:

    ```sh
    pip3 install pyserial
    ```

1. Adicione o código a seguir ao seu arquivo `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Este código importa o módulo `serial` do pacote `pyserial` Pip. Em seguida, ele se conecta à porta serial `/dev/ttyAMA0` — este é o endereço da porta serial que o Grove Pi Base Hat usa para a porta UART. Depois, ele limpa todos os dados existentes nessa conexão serial.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Execute este código. Você verá a saída bruta do sensor GPS, semelhante à seguinte:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Se ocorrer um dos erros a seguir ao interromper e reiniciar o código, adicione um bloco `try - except` ao seu loop while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Você encontra este código na pasta [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 O programa do sensor GPS foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->