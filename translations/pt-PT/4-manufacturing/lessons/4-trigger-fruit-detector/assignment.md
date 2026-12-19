# Criar um detetor da qualidade da fruta

## Instruções

Criar o detetor da qualidade da fruta!

Utilize tudo o que aprendeu até agora para criar o protótipo de um detetor da qualidade da fruta. Acione a classificação de imagens com base na proximidade, utilizando um modelo de IA executado na periferia, armazene os resultados da classificação e controle um LED consoante o grau de maturação da fruta.

Deverá conseguir juntar tudo isto utilizando código que escreveu anteriormente nas lições até agora.

## Critérios de avaliação

| Critérios | Excelente | Adequado | A melhorar |
| -------- | --------- | -------- | ----------------- |
| Configurar todos os serviços | Conseguiu configurar um IoT Hub, uma aplicação Azure Functions e o Azure Storage | Conseguiu configurar o IoT Hub, mas não a aplicação Azure Functions nem o Azure Storage | Não conseguiu configurar nenhum serviço IoT na Internet |
| Monitorizar a proximidade e enviar os dados para o IoT Hub se um objeto estiver a uma distância inferior a uma distância predefinida, e acionar a câmara através de um comando | Conseguiu medir a distância e enviar uma mensagem para um IoT Hub quando um objeto estava suficientemente próximo, e enviar um comando para acionar a câmara | Conseguiu medir a proximidade e enviar os dados para o IoT Hub, mas não conseguiu enviar um comando para a câmara | Não conseguiu medir a distância e enviar uma mensagem para o IoT Hub, nem acionar um comando  |
| Capturar uma imagem, classificá-la e enviar os resultados para o IoT Hub | Conseguiu capturar uma imagem, classificá-la utilizando um dispositivo de periferia e enviar os resultados para o IoT Hub | Conseguiu classificar a imagem, mas não utilizando um dispositivo de periferia, ou não conseguiu enviar os resultados para o IoT Hub | Não conseguiu classificar uma imagem |
| Acender ou apagar o LED consoante os resultados da classificação, utilizando um comando enviado para um dispositivo | Conseguiu acender um LED através de um comando se a fruta não estivesse madura | Conseguiu enviar o comando para o dispositivo, mas não controlar o LED | Não conseguiu enviar um comando para controlar o LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->