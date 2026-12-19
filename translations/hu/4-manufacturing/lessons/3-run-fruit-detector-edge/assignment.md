# Más szolgáltatások futtatása az edge-en

## Utasítások

Nem csak képosztályozók futtathatók az edge-en: bármi telepíthető IoT Edge-eszközre, ami konténerbe csomagolható. A kiszolgáló nélküli kódként, például Azure Functions-függvényekként futó alkalmazások – köztük a korábbi leckékben létrehozott triggerek – konténerekben, így IoT Edge-en is futtathatók.

Válassz ki egy korábbi leckét, és próbáld meg az Azure Functions-alkalmazást IoT Edge-konténerben futtatni. Azt, hogy ezt hogyan teheted meg egy másik Functions-alkalmazásprojekt használatával, az alábbi útmutató mutatja be: [Oktatóanyag: Azure Functions telepítése IoT Edge-modulként a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Értékelési szempontok

| Szempont | Kiemelkedő | Megfelelő | Fejlesztendő |
| -------- | --------- | -------- | ----------------- |
| Azure Functions-alkalmazás telepítése IoT Edge-re | Sikerült Azure Functions-alkalmazást telepíteni IoT Edge-re, és IoT-eszközzel használni egy IoT-adatok által kiváltott trigger futtatására | Sikerült Functions-alkalmazást telepíteni IoT Edge-re, de a triggert nem sikerült működésbe hozni | Nem sikerült Functions-alkalmazást telepíteni IoT Edge-re |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->