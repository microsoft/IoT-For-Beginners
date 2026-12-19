# Crie um ciclo de irrigação mais eficiente

## Instruções

Esta lição abordou como controlar um relé por meio de dados de sensores e como esse relé pode, por sua vez, controlar uma bomba para um sistema de irrigação. Para uma quantidade definida de solo, deixar a bomba ligada por um período fixo deve sempre ter o mesmo impacto na umidade do solo. Isso significa que você pode descobrir quantos segundos de irrigação correspondem a uma determinada redução na leitura da umidade do solo. Com esses dados, você pode criar um sistema de irrigação mais controlado.

Nesta atividade, você vai calcular por quanto tempo a bomba deve funcionar para obter um determinado aumento na umidade do solo.

> ⚠️ Se estiver usando hardware virtual de IoT, você pode seguir este processo, mas simule os resultados aumentando manualmente a leitura da umidade do solo em uma quantidade fixa para cada segundo em que o relé ficar ligado.

1. Comece com o solo seco. Meça a umidade do solo.

1. Adicione uma quantidade fixa de água, ligando a bomba por 1 segundo ou despejando uma quantidade fixa.

    > A bomba deve funcionar sempre em uma vazão constante; assim, a cada segundo em que funcionar, deve fornecer a mesma quantidade de água.

1. Aguarde até que o nível de umidade do solo se estabilize e faça uma leitura.

1. Repita esse processo várias vezes e crie uma tabela com os resultados. Veja abaixo um exemplo dessa tabela.

    | Tempo total da bomba | Umidade do solo | Redução |
    | --- | --: | -: |
    | Seco | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Calcule o aumento médio da umidade do solo por segundo de irrigação. No exemplo acima, a cada segundo de irrigação, a leitura diminui em média 20,3.

1. Use esses dados para melhorar a eficiência do código do servidor, fazendo a bomba funcionar pelo tempo necessário para atingir o nível de umidade desejado no solo.

## Rubrica

| Critérios | Excelente | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Registrar dados de umidade do solo | Consegue registrar várias leituras após adicionar quantidades fixas de água | Consegue registrar algumas leituras usando quantidades fixas de água | Consegue registrar apenas uma ou duas leituras ou não consegue usar quantidades fixas de água |
| Calibrar o código do servidor | Consegue calcular a redução média na leitura da umidade do solo e atualizar o código do servidor para usar esse valor | Consegue calcular a redução média, mas não consegue atualizar o código do servidor; ou não consegue calcular corretamente a média, mas usa esse valor para atualizar corretamente o código do servidor | Não consegue calcular a média nem atualizar o código do servidor |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->