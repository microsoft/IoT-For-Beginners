# Nettoyer votre projet

Une fois chaque projet terminé, il est conseillé de supprimer vos ressources cloud.

Dans les leçons de chaque projet, vous avez peut-être créé certaines des ressources suivantes :

* Un groupe de ressources
* Un IoT Hub
* Des inscriptions d’appareils IoT
* Un compte de stockage
* Une application Functions
* Un compte Azure Maps
* Un projet Custom Vision
* Un registre Azure Container Registry
* Une ressource Cognitive Services

La plupart de ces ressources n’occasionneront aucun coût : elles sont soit entièrement gratuites, soit vous utilisez une offre gratuite. Pour les services nécessitant une offre payante, vous les aurez utilisés à un niveau compris dans l’allocation gratuite, ou ils ne vous coûteront que quelques centimes.

Même si les coûts sont relativement faibles, il vaut la peine de supprimer ces ressources lorsque vous avez terminé. Par exemple, vous ne pouvez avoir qu’un seul IoT Hub avec l’offre gratuite ; si vous souhaitez en créer un autre, vous devrez utiliser une offre payante.

Tous vos services ont été créés dans des groupes de ressources, ce qui facilite leur gestion. Vous pouvez supprimer le groupe de ressources, et tous les services qu’il contient seront supprimés en même temps.

Pour supprimer le groupe de ressources, exécutez la commande suivante dans votre terminal ou votre invite de commandes :

```sh
az group delete --name <resource-group-name>
```

Remplacez `<resource-group-name>` par le nom du groupe de ressources qui vous intéresse.

Une confirmation s’affichera :

```output
Are you sure you want to perform this operation? (y/n): 
```

Saisissez `y` pour confirmer et supprimer le groupe de ressources.

La suppression de tous les services prendra un certain temps.

> 💁 Vous pouvez en savoir plus sur la suppression des groupes de ressources dans la [documentation Microsoft Docs sur la suppression des groupes de ressources et des ressources Azure Resource Manager](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->