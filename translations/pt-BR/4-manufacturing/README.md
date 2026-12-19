# Fabricação e processamento: usando a IoT para melhorar o processamento de alimentos

Quando os alimentos chegam a um centro de distribuição ou a uma unidade de processamento, nem sempre são enviados diretamente aos supermercados. Muitas vezes, os alimentos passam por várias etapas de processamento, como a classificação por qualidade. Esse processo costumava ser manual: começava no campo, onde os colhedores escolhiam apenas as frutas maduras; depois, na fábrica, as frutas passavam por uma esteira, e os funcionários removiam manualmente as frutas amassadas ou estragadas. Como já colhi e classifiquei morangos durante um trabalho de verão na época da escola, posso afirmar que esse não é um trabalho divertido.

Soluções mais modernas recorrem à IoT para fazer a classificação. Alguns dos primeiros dispositivos, como os classificadores da [Weco](https://wecotek.com) usam sensores ópticos para detectar a qualidade dos produtos, rejeitando, por exemplo, tomates verdes. Eles podem ser instalados nas próprias colheitadeiras da fazenda ou em unidades de processamento.

Com os avanços na Inteligência Artificial (AI) e no aprendizado de máquina (ML), essas máquinas podem se tornar mais avançadas, usando modelos de ML treinados para distinguir frutas de objetos estranhos, como pedras, terra ou insetos. Esses modelos também podem ser treinados para detectar a qualidade das frutas, identificando não apenas frutas amassadas, mas também sinais precoces de doenças ou outros problemas nas plantações.

> 🎓 O termo *modelo de ML* refere-se ao resultado do treinamento de um software de aprendizado de máquina com um conjunto de dados. Por exemplo, você pode treinar um modelo de ML para distinguir tomates maduros de tomates verdes e, em seguida, usar o modelo em novas imagens para verificar se os tomates estão maduros ou não.

Nestas 4 aulas, você aprenderá a treinar modelos de IA baseados em imagens para detectar a qualidade das frutas, a usá-los em um dispositivo IoT e a executá-los na borda, ou seja, em um dispositivo IoT, em vez de na nuvem.

> 💁 Estas aulas usarão alguns recursos de nuvem. Se você não concluir todas as aulas deste projeto, lembre-se de [limpar seu projeto](../clean-up.md).

## Tópicos

1. [Treinar um detector de qualidade de frutas](./lessons/1-train-fruit-detector/README.md)
1. [Verificar a qualidade das frutas usando um dispositivo IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Executar seu detector de frutas na borda](./lessons/3-run-fruit-detector-edge/README.md)
1. [Acionar a detecção da qualidade das frutas por meio de um sensor](./lessons/4-trigger-fruit-detector/README.md)

## Créditos

Todas as aulas foram escritas com ♥️ por [Jen Fox](https://github.com/jenfoxbot) e [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->