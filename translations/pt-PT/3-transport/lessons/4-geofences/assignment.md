# Enviar notificações utilizando Twilio

## Instruções

Até agora, no seu código, limitou-se a registar a distância até à geocerca. Nesta tarefa, terá de adicionar uma notificação, por mensagem de texto ou por e-mail, quando as coordenadas GPS estiverem dentro da geocerca.

O Azure Functions disponibiliza muitas opções de associações, incluindo a serviços de terceiros, como o Twilio, uma plataforma de comunicações.

* Crie uma conta gratuita em [Twilio.com](https://www.twilio.com)
* Leia a documentação sobre a associação do Azure Functions ao Twilio SMS na [página da documentação da Microsoft sobre a associação do Twilio ao Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Leia a documentação sobre a associação do Azure Functions ao Twilio SendGrid para enviar e-mails na [página da documentação da Microsoft sobre as associações do SendGrid ao Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Adicione a associação à sua aplicação Functions para receber uma notificação quando as coordenadas GPS estiverem dentro ou fora da geocerca — não em ambas as situações.

## Grelha de avaliação

| Critérios | Excelente | Adequado | A melhorar |
| -------- | --------- | -------- | ----------------- |
| Configurar as associações das funções e receber um e-mail ou SMS | Conseguiu configurar as associações das funções e receber um e-mail ou SMS quando as coordenadas estavam dentro ou fora da geocerca, mas não em ambas as situações | Conseguiu configurar as associações, mas não conseguiu enviar o e-mail ou SMS, ou só conseguiu enviar quando as coordenadas estavam dentro e fora da geocerca | Não conseguiu configurar as associações nem enviar um e-mail ou SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->