# Definir um temporizador - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você chamará seu código sem servidor para interpretar a fala e definir um temporizador no seu dispositivo IoT virtual ou Raspberry Pi com base nos resultados.

## Definir um temporizador

O texto retornado pela chamada de conversão de fala em texto precisa ser enviado ao seu código sem servidor para ser processado pelo LUIS, que retornará o número de segundos do temporizador. Esse número de segundos pode ser usado para definir um temporizador.

Para definir temporizadores, use a classe `threading.Timer` do Python. Essa classe recebe um tempo de espera e uma função. Após o tempo de espera, a função é executada.

### Tarefa - enviar o texto para a função sem servidor

1. Abra o projeto `smart-timer` no VS Code e verifique se o ambiente virtual está carregado no terminal, caso esteja usando um dispositivo IoT virtual.

1. Acima da `process_text` função, declare uma função chamada `get_timer_time` para chamar o endpoint REST que você criou:

    ```python
    def get_timer_time(text):
    ```

1. Adicione o código a seguir a essa função para definir a URL a ser chamada:

    ```python
    url = '<URL>'
    ```

    Substitua `<URL>` pela URL do endpoint REST criado na lição anterior, seja no seu computador ou na nuvem.

1. Adicione o código a seguir para definir o texto como uma propriedade passada como JSON na chamada:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Abaixo disso, recupere o `seconds` da carga útil da resposta, retornando 0 se a chamada falhar:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Chamadas HTTP bem-sucedidas retornam um código de status na faixa dos 200, e seu código sem servidor retorna 200 se o texto foi processado e reconhecido como a intenção de definir um temporizador.

### Tarefa - definir um temporizador em uma thread em segundo plano

1. Adicione a instrução de importação a seguir no início do arquivo para importar a biblioteca threading do Python:

    ```python
    import threading
    ```

1. Acima da `process_text` função, adicione uma função para falar uma resposta. Por enquanto, ela apenas escreverá no console, mas mais adiante nesta lição falará o texto.

    ```python
    def say(text):
        print(text)
    ```

1. Abaixo disso, adicione uma função que será chamada por um temporizador para anunciar que o temporizador terminou:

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

    Essa função recebe o número de minutos e segundos do temporizador e cria uma frase para dizer que o temporizador terminou. Ela verificará o número de minutos e segundos e incluirá cada unidade de tempo somente se ela tiver um valor. Por exemplo, se o número de minutos for 0, somente os segundos serão incluídos na mensagem. Em seguida, essa frase é enviada à função `say` .

1. Abaixo disso, adicione a seguinte função `create_timer` para criar um temporizador:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Essa função recebe o total de segundos do temporizador que será enviado no comando e converte esse valor em minutos e segundos. Em seguida, ela cria e inicia um objeto de temporizador usando o total de segundos e passando a função `announce_timer` e uma lista que contém os minutos e os segundos. Quando o temporizador terminar, ele chamará a função `announce_timer` e passará o conteúdo dessa lista como parâmetros: assim, o primeiro item da lista será passado como parâmetro `minutes` e o segundo item como parâmetro `seconds` .

1. Ao final da função `create_timer` , adicione um código para criar uma mensagem a ser falada ao usuário, anunciando que o temporizador está começando:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Novamente, isso inclui somente a unidade de tempo que tem um valor. Em seguida, essa frase é enviada à função `say` .

1. Adicione o código a seguir ao final da função `process_text` para obter do texto o tempo do temporizador e, em seguida, criá-lo:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    O temporizador só é criado se o número de segundos for maior que 0.

1. Execute o aplicativo e verifique se o aplicativo de funções também está em execução. Defina alguns temporizadores. A saída mostrará quando cada temporizador for definido e, em seguida, quando terminar:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Você pode encontrar este código na pasta [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ou na pasta [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Seu programa de temporizador funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->