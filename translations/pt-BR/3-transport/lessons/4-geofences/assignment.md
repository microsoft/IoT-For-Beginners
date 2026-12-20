# Enviar notificações usando o Twilio

## Instruções

Até agora, no seu código, você apenas registrou a distância até a geocerca. Nesta atividade, será necessário adicionar uma notificação, seja por mensagem de texto ou por e-mail, quando as coordenadas GPS estiverem dentro da geocerca.

O Azure Functions oferece muitas opções de associações, inclusive com serviços de terceiros, como o Twilio, uma plataforma de comunicação.

* Crie uma conta gratuita em [Twilio.com](https://www.twilio.com)
* Leia a documentação sobre como associar o Azure Functions ao Twilio SMS na página [de associações do Twilio para Azure Functions na documentação da Microsoft](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Leia a documentação sobre como associar o Azure Functions ao Twilio SendGrid para enviar e-mails na página [de associações do SendGrid para Azure Functions na documentação da Microsoft](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Adicione a associação ao seu aplicativo do Functions para receber notificações quando as coordenadas GPS estiverem dentro ou fora da geocerca — não em ambas as situações.

## Critérios de avaliação

| Critérios | Excelente | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Configurar as associações das funções e receber um e-mail ou SMS | Conseguiu configurar as associações das funções e receber um e-mail ou SMS quando as coordenadas estavam dentro ou fora da geocerca, mas não em ambas as situações | Conseguiu configurar as associações, mas não conseguiu enviar o e-mail ou SMS, ou só conseguiu enviar quando as coordenadas estavam dentro e fora da geocerca | Não conseguiu configurar as associações nem enviar um e-mail ou SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->