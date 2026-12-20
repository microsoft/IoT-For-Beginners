# Definir um temporizador — hardware IoT virtual e Raspberry Pi

Nesta parte da aula, irá chamar o seu código sem servidor para interpretar a fala e definir um temporizador no seu dispositivo IoT virtual ou Raspberry Pi com base nos resultados.

## Definir um temporizador

O texto devolvido pela chamada de conversão de voz em texto tem de ser enviado para o seu código sem servidor para ser processado pelo LUIS, que devolverá o número de segundos do temporizador. Este número de segundos pode ser utilizado para definir um temporizador.

Os temporizadores podem ser definidos utilizando Python `threading.Timer` , uma classe que recebe um tempo de espera e uma função e que executa a função após esse tempo.

### Tarefa — enviar o texto para a função sem servidor

1. Abra o `smart-timer` projeto no VS Code e certifique-se de que o ambiente virtual está carregado no terminal, se estiver a utilizar um dispositivo IoT virtual.

1. Acima da `process_text` função, declare uma função chamada `get_timer_time` para chamar o ponto final REST que criou:

    ```python
    def get_timer_time(text):
    ```

1. Adicione o seguinte código a esta função para definir o URL a chamar:

    ```python
    url = '<URL>'
    ```

    Substitua `<URL>` pelo URL do ponto final REST que criou na aula anterior, no seu computador ou na nuvem.

1. Adicione o seguinte código para definir o texto como uma propriedade transmitida em formato JSON na chamada:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Abaixo disto, obtenha o `seconds` do payload da resposta, devolvendo 0 se a chamada falhar:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    As chamadas HTTP bem-sucedidas devolvem um código de estado no intervalo 200, e o seu código sem servidor devolve 200 se o texto tiver sido processado e reconhecido como a intenção de definir um temporizador.

### Tarefa — definir um temporizador numa thread em segundo plano

1. Adicione a seguinte instrução de importação ao início do ficheiro para importar a biblioteca Python threading:

    ```python
    import threading
    ```

1. Acima da `process_text` função, adicione uma função para apresentar uma resposta por voz. Por agora, esta apenas escreverá na consola, mas mais adiante nesta aula irá pronunciar o texto.

    ```python
    def say(text):
        print(text)
    ```

1. Abaixo disto, adicione uma função que será chamada por um temporizador para anunciar que o temporizador terminou:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Esta função recebe o número de minutos e segundos do temporizador e cria uma frase para anunciar que o temporizador terminou. Verifica o número de minutos e segundos e só inclui cada unidade de tempo se tiver um valor. Por exemplo, se o número de minutos for 0, a mensagem incluirá apenas os segundos. Esta frase é então enviada para a `say` função.

1. Abaixo disto, adicione a seguinte função `create_timer` para criar um temporizador:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Esta função recebe o número total de segundos do temporizador, que será enviado no comando, e converte-o em minutos e segundos. Em seguida, cria e inicia um objeto de temporizador usando o número total de segundos, passando a função `announce_timer` e uma lista que contém os minutos e os segundos. Quando o temporizador terminar, chamará a `announce_timer` função e passará o conteúdo desta lista como parâmetros: o primeiro elemento da lista é passado como o `minutes` parâmetro e o segundo elemento como o `seconds` parâmetro.

1. No final da função `create_timer` , adicione código para criar uma mensagem a dizer ao utilizador que o temporizador está a iniciar:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Mais uma vez, isto inclui apenas a unidade de tempo que tem um valor. Esta frase é então enviada para a `say` função.

1. Adicione o seguinte ao final da função `process_text` , para obter o tempo do temporizador a partir do texto e, em seguida, criar o temporizador:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    O temporizador só é criado se o número de segundos for superior a 0.

1. Execute a aplicação e certifique-se de que a aplicação da função também está em execução. Defina alguns temporizadores: o resultado mostrará quando o temporizador é definido e, em seguida, quando termina:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Pode encontrar este código na pasta [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ou na pasta [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 O seu programa de temporizador foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->