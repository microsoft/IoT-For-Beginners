# Adicionar controle manual do relé

## Instruções

O código sem servidor pode ser acionado por muitos eventos diferentes, incluindo solicitações HTTP. Você pode usar gatilhos HTTP para adicionar uma substituição manual ao controle do relé, permitindo que alguém ligue ou desligue o relé por meio de uma solicitação da web.

Neste exercício, você precisa adicionar dois gatilhos HTTP ao seu aplicativo do Functions para ligar e desligar o relé, reutilizando o que aprendeu nesta lição para enviar comandos ao dispositivo.

Algumas dicas:

* Você pode adicionar um gatilho HTTP ao seu aplicativo do Functions existente com o seguinte comando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Substitua `<trigger name>` pelo nome do seu gatilho HTTP. Use algo como `relay_on` e `relay_off`

* Os gatilhos HTTP podem ter controle de acesso. Por padrão, eles exigem que uma chave de API específica da função seja passada com a URL para executá-la. Neste exercício, você pode remover essa restrição para que qualquer pessoa possa executar a função. Para fazer isso, atualize a `authLevel` configuração no `function.json` arquivo dos gatilhos HTTP para o seguinte:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Você pode ler mais sobre esse controle de acesso na [documentação sobre chaves de acesso de funções](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Por padrão, os gatilhos HTTP oferecem suporte a solicitações GET e POST. Isso significa que você pode chamá-los usando seu navegador da web — os navegadores fazem solicitações GET.

    Quando você executar seu aplicativo do Functions localmente, verá a URL do gatilho:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Cole a URL no navegador e pressione `return`, ou `Ctrl+click` (`Cmd+click` no macOS) o link na janela do terminal no VS Code para abri-lo no navegador padrão. Isso executará o gatilho.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Quando você implantar o aplicativo do Functions, a URL do gatilho HTTP será:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Em que `<functions app name>` é o nome do seu aplicativo do Functions, e `<trigger name>` é o nome do seu gatilho.

## Rubrica

| Critérios | Exemplar | Adequado | Precisa melhorar |
| -------- | --------- | -------- | ----------------- |
| Criar gatilhos HTTP | Criou 2 gatilhos para ligar e desligar o relé, com nomes apropriados | Criou um gatilho com um nome apropriado | Não conseguiu criar nenhum gatilho |
| Controlar o relé pelos gatilhos HTTP | Conseguiu conectar os dois gatilhos ao IoT Hub e controlar o relé adequadamente | Conseguiu conectar um gatilho ao IoT Hub e controlar o relé adequadamente | Não conseguiu conectar os gatilhos ao IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->