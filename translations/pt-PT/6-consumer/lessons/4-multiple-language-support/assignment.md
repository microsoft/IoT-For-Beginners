# Criar um tradutor universal

## Instruções

Um tradutor universal é um dispositivo que consegue traduzir entre vários idiomas, permitindo que pessoas que falam idiomas diferentes comuniquem entre si. Utilize o que aprendeu nas últimas lições para criar um tradutor universal com 2 dispositivos IoT.

> Se não tiver 2 dispositivos, siga os passos das últimas lições para configurar um dispositivo IoT virtual como um dos dispositivos IoT.

Deve configurar um dispositivo para um idioma e o outro para um idioma diferente. Cada dispositivo deve aceitar fala, convertê-la em texto, enviá-la para o outro dispositivo através do IoT Hub e de uma aplicação Functions, traduzi-la e reproduzir a fala traduzida.

> 💁 Sugestão: Ao enviar a fala de um dispositivo para outro, envie também o idioma em que está, para facilitar a tradução. Pode até fazer com que cada dispositivo se registe primeiro através do IoT Hub e de uma aplicação Functions, indicando os idiomas que suporta, para que estes sejam armazenados no Azure Storage. Depois, pode utilizar uma aplicação Functions para efetuar as traduções e enviar o texto traduzido para o dispositivo IoT.

## Critérios de avaliação

| Critérios | Excelente | Adequado | Precisa de melhorar |
| -------- | --------- | -------- | ----------------- |
| Criar um tradutor universal | Conseguiu criar um tradutor universal, convertendo a fala detetada por um dispositivo em fala reproduzida por outro dispositivo num idioma diferente | Conseguiu pôr alguns componentes a funcionar, como a captação de fala ou a tradução, mas não conseguiu criar uma solução completa, de ponta a ponta | Não conseguiu criar nenhuma parte de um tradutor universal funcional |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->