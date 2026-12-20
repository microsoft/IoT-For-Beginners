# Adicionar controlo manual do relé

## Instruções

O código sem servidor pode ser acionado por vários eventos, incluindo pedidos HTTP. Pode utilizar acionadores HTTP para adicionar uma substituição manual ao controlo do relé, permitindo que alguém ligue ou desligue o relé através de um pedido Web.

Para esta tarefa, tem de adicionar dois acionadores HTTP à sua aplicação do Functions para ligar e desligar o relé, reutilizando o que aprendeu nesta lição para enviar comandos ao dispositivo.

Algumas sugestões:

* Pode adicionar um acionador HTTP à sua aplicação do Functions existente com o seguinte comando:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Substitua `<trigger name>` pelo nome do seu acionador HTTP. Utilize algo como `relay_on` e `relay_off`

* Os acionadores HTTP podem ter controlo de acesso. Por predefinição, requerem que seja fornecida uma chave de API específica da função no URL para a executar. Para esta tarefa, pode remover esta restrição para que qualquer pessoa possa executar a função. Para o fazer, atualize a `authLevel` definição no ficheiro `function.json` para os acionadores HTTP, da seguinte forma:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Pode saber mais sobre este controlo de acesso na [documentação sobre chaves de acesso a funções](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Por predefinição, os acionadores HTTP suportam pedidos GET e POST. Isto significa que pode chamá-los utilizando o seu navegador Web — os navegadores Web fazem pedidos GET.

    Quando executar localmente a sua aplicação do Functions, verá o URL do acionador:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Cole o URL no navegador e prima `return`, ou `Ctrl+click` (`Cmd+click` no macOS) clique na ligação na janela do terminal do VS Code para a abrir no seu navegador predefinido. Isto executará o acionador.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Quando implementar a aplicação do Functions, o URL do acionador HTTP será:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Em que `<functions app name>` é o nome da sua aplicação do Functions e `<trigger name>` é o nome do seu acionador.

## Grelha de avaliação

| Critérios | Excelente | Adequado | A melhorar |
| -------- | --------- | -------- | ----------------- |
| Criar acionadores HTTP | Criou 2 acionadores para ligar e desligar o relé, com nomes adequados | Criou um acionador com um nome adequado | Não conseguiu criar nenhum acionador |
| Controlar o relé a partir dos acionadores HTTP | Conseguiu ligar ambos os acionadores ao IoT Hub e controlar o relé de forma adequada | Conseguiu ligar um acionador ao IoT Hub e controlar o relé de forma adequada | Não conseguiu ligar os acionadores ao IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->