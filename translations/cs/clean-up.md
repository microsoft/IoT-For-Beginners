# Vyčištění projektu

Po dokončení každého projektu je vhodné odstranit cloudové prostředky.

V lekcích k jednotlivým projektům jste možná vytvořili některé z následujících prostředků:

* Skupinu prostředků
* IoT Hub
* Registrace zařízení IoT
* Účet úložiště
* Aplikaci Functions
* Účet Azure Maps
* Projekt Custom Vision
* Azure Container Registry
* Prostředek služby Cognitive Services

Většina těchto prostředků nebude nic stát – buď jsou zcela zdarma, nebo využíváte bezplatnou úroveň. U služeb, které vyžadují placenou úroveň, jste je používali v rozsahu zahrnutém v bezplatném limitu, případně vás budou stát jen několik centů.

I přes poměrně nízké náklady se vyplatí tyto prostředky po dokončení odstranit. Například můžete mít v bezplatné úrovni jen jeden IoT Hub, takže pokud chcete vytvořit další, budete muset použít placenou úroveň.

Všechny vaše služby byly vytvořeny ve skupinách prostředků, což usnadňuje jejich správu. Skupinu prostředků můžete odstranit a spolu s ní se odstraní i všechny služby v této skupině.

Skupinu prostředků odstraníte spuštěním následujícího příkazu v terminálu nebo příkazovém řádku:

```sh
az group delete --name <resource-group-name>
```

Nahraďte `<resource-group-name>` názvem skupiny prostředků, kterou chcete odstranit.

Zobrazí se potvrzovací výzva:

```output
Are you sure you want to perform this operation? (y/n): 
```

Zadejte `y` pro potvrzení a odstranění skupiny prostředků.

Odstranění všech služeb chvíli potrvá.

> 💁 Další informace o odstraňování skupin prostředků najdete v dokumentaci k [odstraňování skupin prostředků a prostředků Azure Resource Manageru na webu Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->