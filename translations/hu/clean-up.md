# A projekt tisztítása

Miután befejezett egy projektet, érdemes törölni a felhőbeli erőforrásait.

Az egyes projektek leckéi során létrehozhatta az alábbiak valamelyikét:

* Egy erőforráscsoport
* Egy IoT Hub
* IoT-eszközök regisztrációi
* Egy Storage-fiók
* Egy Functions-alkalmazás
* Egy Azure Maps-fiók
* Egy Custom Vision-projekt
* Egy Azure Container Registry
* Egy Cognitive Services-erőforrás

Ezen erőforrások többsége nem jár költséggel – vagy teljesen ingyenes, vagy az ingyenes csomagot használja. A fizetős csomagot igénylő szolgáltatásokat az ingyenes keretbe tartozó mértékben használta, vagy csak néhány centbe kerülnek.

A viszonylag alacsony költségek ellenére érdemes törölni ezeket az erőforrásokat, amikor már nincs rájuk szüksége. Például az ingyenes csomaggal csak egy IoT Hubot használhat, ezért ha egy másikat szeretne létrehozni, fizetős csomagot kell igénybe vennie.

Minden szolgáltatása erőforráscsoportokban jött létre, ami megkönnyíti a kezelésüket. Törölheti az erőforráscsoportot, és vele együtt az abban található összes szolgáltatást is.

Az erőforráscsoport törléséhez futtassa a következő parancsot a terminálban vagy a parancssorban:

```sh
az group delete --name <resource-group-name>
```

Cserélje le `<resource-group-name>` az Ön által törölni kívánt erőforráscsoport nevére.

Egy megerősítést kérő üzenet jelenik meg:

```output
Are you sure you want to perform this operation? (y/n): 
```

Írja be `y` a megerősítéshez és az erőforráscsoport törléséhez.

Az összes szolgáltatás törlése eltarthat egy ideig.

> 💁 További információt az erőforráscsoportok törléséről az alábbi dokumentációban talál: [Az Azure Resource Manager erőforráscsoportjainak és erőforrásainak törléséről szóló dokumentáció a Microsoft Docs webhelyén](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->