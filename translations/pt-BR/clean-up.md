# Limpe seu projeto

Depois de concluir cada projeto, é recomendável excluir os recursos de nuvem.

Nas aulas de cada projeto, talvez você tenha criado alguns dos seguintes recursos:

* Um Grupo de Recursos
* Um Hub IoT
* Registros de dispositivos IoT
* Uma Conta de Armazenamento
* Um Aplicativo do Functions
* Uma conta do Azure Maps
* Um projeto de visão personalizada
* Um Registro de Contêiner do Azure
* Um recurso dos Serviços Cognitivos

A maioria desses recursos não terá custo: ou são totalmente gratuitos ou você está usando um nível gratuito. Nos serviços que exigem um nível pago, você os terá usado em um nível incluído na franquia gratuita ou eles custarão apenas alguns centavos.

Mesmo com os custos relativamente baixos, vale a pena excluir esses recursos quando terminar. Por exemplo, você só pode ter um Hub IoT usando o nível gratuito; portanto, se quiser criar outro, precisará usar um nível pago.

Todos os seus serviços foram criados dentro de Grupos de Recursos, o que facilita o gerenciamento. Você pode excluir o Grupo de Recursos, e todos os serviços desse Grupo de Recursos também serão excluídos.

Para excluir o Grupo de Recursos, execute o seguinte comando no terminal ou no prompt de comando:

```sh
az group delete --name <resource-group-name>
```

Substitua `<resource-group-name>` pelo nome do Grupo de Recursos que você quer excluir.

Uma confirmação será exibida:

```output
Are you sure you want to perform this operation? (y/n): 
```

Digite `y` para confirmar e excluir o Grupo de Recursos.

A exclusão de todos os serviços levará algum tempo.

> 💁 Você pode ler mais sobre a exclusão de grupos de recursos na [documentação sobre exclusão de grupos de recursos e recursos do Azure Resource Manager no Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->