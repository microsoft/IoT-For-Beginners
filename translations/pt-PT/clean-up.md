# Limpar o projeto

Depois de concluir cada projeto, é recomendável eliminar os recursos na cloud.

Nas lições de cada projeto, poderá ter criado alguns dos seguintes recursos:

* Um grupo de recursos
* Um IoT Hub
* Registos de dispositivos IoT
* Uma conta de armazenamento
* Uma aplicação do Functions
* Uma conta do Azure Maps
* Um projeto do Custom Vision
* Um Azure Container Registry
* Um recurso dos serviços cognitivos

A maioria destes recursos não terá custos: ou são totalmente gratuitos ou está a utilizar um escalão gratuito. No caso dos serviços que exigem um escalão pago, terá utilizado um nível incluído na quota gratuita ou o custo será de apenas alguns cêntimos.

Mesmo com custos relativamente baixos, vale a pena eliminar estes recursos quando terminar. Por exemplo, só pode ter um IoT Hub no escalão gratuito, pelo que, se quiser criar outro, terá de utilizar um escalão pago.

Todos os seus serviços foram criados dentro de grupos de recursos, o que facilita a gestão. Pode eliminar o grupo de recursos e todos os serviços que contém serão eliminados juntamente com ele.

Para eliminar o grupo de recursos, execute o seguinte comando no terminal ou na linha de comandos:

```sh
az group delete --name <resource-group-name>
```

Substitua `<resource-group-name>` pelo nome do grupo de recursos que pretende utilizar.

Será apresentada uma mensagem de confirmação:

```output
Are you sure you want to perform this operation? (y/n): 
```

Introduza `y` para confirmar e eliminar o grupo de recursos.

A eliminação de todos os serviços poderá demorar algum tempo.

> 💁 Pode saber mais sobre a eliminação de grupos de recursos na [documentação sobre a eliminação de grupos de recursos e recursos do Azure Resource Manager no Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->