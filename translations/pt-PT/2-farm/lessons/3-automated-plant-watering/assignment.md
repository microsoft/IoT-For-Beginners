# Crie um ciclo de rega mais eficiente

## Instruções

Nesta lição, aprendeu a controlar um relé através dos dados de um sensor. Por sua vez, esse relé podia controlar uma bomba para um sistema de rega. Para uma determinada quantidade de solo, pôr uma bomba a funcionar durante um período fixo deverá ter sempre o mesmo efeito na humidade do solo. Isto significa que pode calcular quantos segundos de rega correspondem a uma determinada diminuição na leitura da humidade do solo. Com estes dados, pode criar um sistema de rega mais controlado.

Nesta atividade, irá calcular durante quanto tempo a bomba deve funcionar para obter um determinado aumento da humidade do solo.

> ⚠️ Se estiver a utilizar hardware IoT virtual, pode seguir este processo, mas simule os resultados aumentando manualmente a leitura da humidade do solo num valor fixo por cada segundo em que o relé estiver ligado.

1. Comece com solo seco. Meça a humidade do solo.

1. Adicione uma quantidade fixa de água, ligando a bomba durante 1 segundo ou deitando uma quantidade fixa de água.

    > A bomba deve funcionar sempre a um ritmo constante, por isso deve fornecer a mesma quantidade de água por cada segundo em que estiver a funcionar.

1. Aguarde até o nível de humidade do solo estabilizar e faça uma leitura.

1. Repita este processo várias vezes e crie uma tabela com os resultados. Abaixo, encontra um exemplo desta tabela.

    | Tempo total de funcionamento da bomba | Humidade do solo | Diminuição |
    | --- | --: | -: |
    | Seco | 643 |  0 |
    | 1s  | 621 | 22 |
    | 2s  | 601 | 20 |
    | 3s  | 579 | 22 |
    | 4s  | 560 | 19 |
    | 5s  | 539 | 21 |
    | 6s  | 521 | 18 |

1. Calcule o aumento médio da humidade do solo por segundo de rega. No exemplo acima, cada segundo de rega diminui a leitura, em média, 20,3 unidades.

1. Utilize estes dados para melhorar a eficiência do código do servidor, fazendo a bomba funcionar durante o tempo necessário para que a humidade do solo atinja o nível pretendido.

## Grelha de avaliação

| Critérios | Excelente | Adequado | A melhorar |
| -------- | --------- | -------- | ----------------- |
| Registar os dados da humidade do solo | Consegue registar várias leituras após adicionar quantidades fixas de água | Consegue registar algumas leituras com quantidades fixas de água | Só consegue registar uma ou duas leituras ou não consegue utilizar quantidades fixas de água |
| Calibrar o código do servidor | Consegue calcular a diminuição média da leitura da humidade do solo e atualizar o código do servidor para a utilizar | Consegue calcular uma diminuição média, mas não consegue atualizar o código do servidor; ou não consegue calcular corretamente uma média, mas utiliza esse valor para atualizar corretamente o código do servidor | Não consegue calcular uma média nem atualizar o código do servidor |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->