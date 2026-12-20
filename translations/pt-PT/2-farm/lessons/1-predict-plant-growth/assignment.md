# Visualizar dados de GDD utilizando um Jupyter Notebook

## Instruções

Nesta lição, recolheu dados de GDD utilizando um sensor IoT. Para obter bons dados de GDD, é necessário recolher dados durante vários dias. Para ajudar a visualizar os dados de temperatura e calcular o GDD, pode utilizar ferramentas como [Jupyter Notebooks](https://jupyter.org) para analisar os dados.

Comece por recolher dados durante alguns dias. Terá de garantir que o código do servidor está sempre em execução enquanto o dispositivo IoT estiver a funcionar, ajustando as definições de gestão de energia ou executando algo como [este script Python para manter o sistema ativo](https://github.com/jaqsparow/keep-system-active).

Depois de ter dados de temperatura, pode utilizar o Jupyter Notebook deste repositório para os visualizar e calcular o GDD. Os notebooks Jupyter combinam código e instruções em blocos chamados *células*, que muitas vezes contêm código Python. Pode ler as instruções e, em seguida, executar cada bloco de código, um de cada vez. Também pode editar o código. Neste notebook, por exemplo, pode editar a temperatura base utilizada para calcular o GDD da sua planta.

1. Crie uma pasta chamada `gdd-calculation`

1. Transfira o ficheiro [gdd.ipynb](./code-notebook/gdd.ipynb) e copie-o para a `gdd-calculation` pasta.

1. Copie o ficheiro `temperature.csv` criado pelo servidor MQTT

1. Crie um novo ambiente virtual Python em `gdd-calculation` pasta.

1. Instale alguns pacotes pip para os notebooks Jupyter, juntamente com as bibliotecas necessárias para gerir e representar graficamente os dados:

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

    ![The jupyter notebook](../../../../../translated_images/pt-PT/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Grelha de avaliação

| Critérios | Exemplar | Adequado | A melhorar |
| -------- | --------- | -------- | ----------------- |
| Recolha de dados | Recolher pelo menos 2 dias completos de dados | Recolher pelo menos 1 dia completo de dados | Recolher alguns dados |
| Calcular o GDD | Executar o notebook com êxito e calcular o GDD | Executar o notebook com êxito | Não conseguir executar o notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->