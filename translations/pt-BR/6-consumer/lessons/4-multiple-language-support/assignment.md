# Criar um tradutor universal

## Instruções

Um tradutor universal é um dispositivo que pode traduzir entre vários idiomas, permitindo que pessoas que falam idiomas diferentes consigam se comunicar. Use o que você aprendeu nas últimas lições para criar um tradutor universal usando 2 dispositivos IoT.

> Se você não tiver 2 dispositivos, siga as etapas das últimas lições para configurar um dispositivo IoT virtual como um dos dispositivos IoT.

Você deve configurar um dispositivo para um idioma e o outro para outro idioma. Cada dispositivo deve aceitar fala, convertê-la em texto, enviá-la ao outro dispositivo por meio do IoT Hub e de um aplicativo Functions, traduzi-la e reproduzir a fala traduzida.

> 💁 Dica: ao enviar a fala de um dispositivo para outro, envie também o idioma em que ela está, para facilitar a tradução. Você pode até fazer com que cada dispositivo se registre primeiro usando o IoT Hub e um aplicativo Functions, passando o idioma que ele aceita para ser armazenado no Azure Storage. Depois, você pode usar um aplicativo Functions para fazer as traduções, enviando o texto traduzido ao dispositivo IoT.

## Critérios de avaliação

| Critérios | Excelente | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Criar um tradutor universal | Conseguiu criar um tradutor universal, convertendo a fala detectada por um dispositivo em fala reproduzida por outro dispositivo em um idioma diferente | Conseguiu fazer alguns componentes funcionarem, como capturar a fala ou traduzi-la, mas não conseguiu criar a solução completa de ponta a ponta | Não conseguiu criar nenhuma parte de um tradutor universal funcional |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->