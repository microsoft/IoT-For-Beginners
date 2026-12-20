# Visualize dados de GDD usando um Jupyter Notebook

## Instruções

Nesta lição, você coletou dados de GDD usando um sensor de IoT. Para obter bons dados de GDD, é preciso coletar dados durante vários dias. Para ajudar a visualizar os dados de temperatura e calcular o GDD, você pode usar ferramentas como [Jupyter Notebooks](https://jupyter.org) para analisar os dados.

Comece coletando dados por alguns dias. Você precisará garantir que o código do servidor esteja em execução durante todo o tempo em que o dispositivo IoT estiver ligado, ajustando as configurações de gerenciamento de energia ou executando algo como [este script Python para manter o sistema ativo](https://github.com/jaqsparow/keep-system-active).

Depois de obter os dados de temperatura, você pode usar o Jupyter Notebook neste repositório para visualizá-los e calcular o GDD. Os notebooks Jupyter combinam código e instruções em blocos chamados *células*, que geralmente contêm código em Python. Você pode ler as instruções e, em seguida, executar cada bloco de código, um por vez. Também é possível editar o código. Neste notebook, por exemplo, você pode editar a temperatura-base usada para calcular o GDD da sua planta.

1. Crie uma pasta chamada `gdd-calculation`

1. Baixe o arquivo [gdd.ipynb](./code-notebook/gdd.ipynb) e copie-o para a pasta `gdd-calculation` .

1. Copie o arquivo `temperature.csv` criado pelo servidor MQTT

1. Crie um novo ambiente virtual Python na pasta `gdd-calculation` .

1. Instale alguns pacotes pip para notebooks Jupyter, além das bibliotecas necessárias para gerenciar e plotar os dados:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Execute o notebook no Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    O Jupyter será iniciado e abrirá o notebook no seu navegador. Siga as instruções do notebook para visualizar as temperaturas medidas e calcular os graus-dia de crescimento.

    ![The jupyter notebook](../../../../../translated_images/pt-BR/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rubrica

| Critérios | Excelente | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Coletar dados | Coletar dados de pelo menos 2 dias completos | Coletar dados de pelo menos 1 dia completo | Coletar alguns dados |
| Calcular o GDD | Executar o notebook com sucesso e calcular o GDD | Executar o notebook com sucesso | Não conseguir executar o notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->