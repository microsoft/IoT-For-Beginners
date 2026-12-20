# Clean up ya project

After you finish each project, e good make you delete ya cloud resources.

For the lessons for each project, you fit don create some of these things:

* One Resource Group
* One IoT Hub
* IoT device registrations
* One Storage Account
* One Functions App
* One Azure Maps account
* One custom vision project
* One Azure Container Registry
* One cognitive services resource

Most of these resources no go cost anything—either dem dey completely free, or you dey use free tier. For services wey need paid tier, you go don use dem for level wey free allowance cover, or dem go cost only small change.

Even though the costs no too high, e good make you delete these resources when you don finish. For example, you fit get only one IoT Hub for free tier, so if you wan create another one, you go need use paid tier.

You create all ya services inside Resource Groups, and this one make am easier to manage. You fit delete the Resource Group, and dem go delete all the services inside that Resource Group too.

To delete the Resource Group, run this command for ya terminal or command prompt:

```sh
az group delete --name <resource-group-name>
```

Replace `<resource-group-name>` with the name of the Resource Group wey you wan use.

You go see confirmation:

```output
Are you sure you want to perform this operation? (y/n): 
```

Press Enter `y` to confirm and delete the Resource Group.

E go take small time to delete all the services.

> 💁 You fit read more about how to delete resource groups for [Azure Resource Manager resource group and resource deletion documentation for Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->