# Criar um detector de qualidade de frutas

## Instruções

Crie o detector de qualidade de frutas!

Use tudo o que aprendeu até agora e crie o protótipo do detector de qualidade de frutas. Acione a classificação de imagens com base na proximidade usando um modelo de IA executado na borda, armazene os resultados da classificação e controle um LED de acordo com o grau de maturação da fruta.

Você deve conseguir juntar tudo isso usando o código que escreveu nas aulas anteriores.

## Critérios de avaliação

| Critérios | Excelente | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Configurar todos os serviços | Conseguiu configurar um IoT Hub, um aplicativo do Azure Functions e o Azure Storage | Conseguiu configurar o IoT Hub, mas não o aplicativo do Azure Functions nem o Azure Storage | Não conseguiu configurar nenhum serviço de IoT pela internet |
| Monitorar a proximidade e enviar os dados ao IoT Hub se um objeto estiver mais perto do que uma distância predefinida, além de acionar a câmera por meio de um comando | Conseguiu medir a distância e enviar uma mensagem ao IoT Hub quando um objeto estava perto o suficiente, além de enviar um comando para acionar a câmera | Conseguiu medir a proximidade e enviar os dados ao IoT Hub, mas não conseguiu enviar um comando para a câmera | Não conseguiu medir a distância e enviar uma mensagem ao IoT Hub nem acionar um comando  |
| Capturar uma imagem, classificá-la e enviar os resultados ao IoT Hub | Conseguiu capturar uma imagem, classificá-la usando um dispositivo de borda e enviar os resultados ao IoT Hub | Conseguiu classificar a imagem, mas não usando um dispositivo de borda, ou não conseguiu enviar os resultados ao IoT Hub | Não conseguiu classificar uma imagem |
| Acender ou apagar o LED de acordo com os resultados da classificação, usando um comando enviado a um dispositivo | Conseguiu acender um LED por meio de um comando quando a fruta estava verde | Conseguiu enviar o comando ao dispositivo, mas não controlar o LED | Não conseguiu enviar um comando para controlar o LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->