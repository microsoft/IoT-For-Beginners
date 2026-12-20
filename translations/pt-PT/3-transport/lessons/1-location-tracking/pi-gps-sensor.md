# Ler dados GPS — Raspberry Pi

Nesta parte da lição, vai adicionar um sensor GPS ao Raspberry Pi e ler os valores fornecidos por este.

## Hardware

O Raspberry Pi precisa de um sensor GPS.

O sensor que vai utilizar é um [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Este sensor pode ligar-se a vários sistemas GPS, permitindo obter uma localização rápida e precisa. O sensor é composto por 2 partes: os componentes eletrónicos principais e uma antena externa ligada por um fio fino, que capta as ondas de rádio dos satélites.

Este é um sensor UART, pelo que envia dados GPS através de UART.

## Ligar o sensor GPS

O sensor GPS Grove pode ser ligado ao Raspberry Pi.

### Tarefa — ligar o sensor GPS

Ligue o sensor GPS.

![Um sensor GPS Grove](../../../../../translated_images/pt-PT/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor GPS. Só pode ser inserida numa posição.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada UART identificada como **UART** na Grove Base hat ligada ao Pi. Esta tomada encontra-se na fila do meio, do lado mais próximo da ranhura do cartão SD, na extremidade oposta às portas USB e à tomada Ethernet.

    ![O sensor GPS Grove ligado à tomada UART](../../../../../translated_images/pt-PT/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Posicione o sensor GPS de modo a que a antena ligada tenha visibilidade do céu — idealmente, junto a uma janela aberta ou no exterior. É mais fácil obter um sinal nítido quando não há nada a obstruir a antena.

## Programar o sensor GPS

Agora, o Raspberry Pi pode ser programado para utilizar o sensor GPS ligado.

### Tarefa — programar o sensor GPS

Programe o dispositivo.

1. Ligue o Pi e aguarde que arranque

1. O sensor GPS tem 2 LEDs: um LED azul que pisca quando são transmitidos dados e um LED verde que pisca a cada segundo quando são recebidos dados dos satélites. Certifique-se de que o LED azul está a piscar quando liga o Pi. Após alguns minutos, o LED verde começará a piscar; caso contrário, poderá ter de reposicionar a antena.

1. Inicie o VS Code diretamente no Pi ou ligue-se através da extensão Remote SSH.

    > ⚠️ Pode consultar [as instruções para configurar e iniciar o VS Code na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Nas versões mais recentes do Raspberry Pi com suporte para Bluetooth, existe um conflito entre a porta série utilizada pelo Bluetooth e a utilizada pela porta Grove UART. Para resolver este problema, faça o seguinte:

    1. No terminal do VS Code, edite o ficheiro `/boot/config.txt` utilizando `nano`, um editor de texto integrado no terminal, com o seguinte comando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Este ficheiro não pode ser editado no VS Code, pois tem de o editar com o comando `sudo` para obter permissões elevadas. O VS Code não é executado com estas permissões.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Pode colar utilizando os atalhos de teclado habituais do seu dispositivo (`Ctrl+v` no Windows, Linux ou Raspberry Pi OS, `Cmd+v` no macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Este ficheiro contém vários pares de chave-/valor separados por espaços. Remova quaisquer pares de chave-/valor da chave `console`. Provavelmente terão um aspeto semelhante a este:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Pode navegar até estas entradas com as teclas de cursor e, em seguida, eliminá-las com as teclas habituais `del` ou `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        A nova versão ficará assim:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Siga os passos acima para guardar este ficheiro e sair do nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. No terminal, crie uma nova pasta na `pi` pasta pessoal do utilizador, com o nome `gps-sensor`. Crie nesta pasta um ficheiro com o nome `app.py`.

1. Abra esta pasta no VS Code

1. O módulo GPS envia dados UART através de uma porta série. Instale o pacote `pyserial` Pip para comunicar com a porta série a partir do seu código Python:

    ```sh
    pip3 install pyserial
    ```

1. Adicione o seguinte código ao seu ficheiro `app.py` :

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

    Este código importa o `serial` módulo do pacote `pyserial` Pip. Em seguida, liga-se à porta `/dev/ttyAMA0` série — este é o endereço da porta série que a Grove Pi Base Hat utiliza para a respetiva porta UART. Depois, limpa todos os dados existentes nesta ligação série.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Execute este código. Verá os dados em bruto do sensor GPS, semelhantes aos seguintes:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Se obtiver um dos seguintes erros ao parar e reiniciar o código, adicione um bloco `try - except` ao seu ciclo while.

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

> 💁 Pode encontrar este código na pasta [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 O programa do sensor GPS foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->