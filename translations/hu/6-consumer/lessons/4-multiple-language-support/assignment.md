# Építs univerzális fordítót

## Utasítások

Az univerzális fordító olyan eszköz, amely több nyelv között képes fordítani, így a különböző nyelveket beszélő emberek kommunikálhatnak egymással. Az elmúlt néhány leckében tanultak felhasználásával építs univerzális fordítót 2 IoT-eszköz segítségével.

> Ha nincs 2 eszközöd, kövesd az előző néhány leckében leírt lépéseket, és állíts be egy virtuális IoT-eszközt a két IoT-eszköz egyikeként.

Az egyik eszközt állítsd be az egyik nyelvre, a másikat pedig egy másikra. Mindkét eszköz fogadjon beszédet, alakítsa szöveggé, küldje el a másik eszköznek az IoT Hubon és egy Functions-alkalmazáson keresztül, majd fordítsa le, és játssza le a lefordított beszédet.

> 💁 Tipp: Amikor az egyik eszközről a másikra küldöd a beszédet, küldd el azt a nyelvet is, amelyen elhangzott, így könnyebb lesz lefordítani. Akár azt is megteheted, hogy először mindegyik eszközt regisztrálod az IoT Hubon és egy Functions-alkalmazásban, és átadod a támogatott nyelvet, amelyet az Azure Storage tárol. Ezután egy Functions-alkalmazással elvégezheted a fordításokat, majd elküldheted a lefordított szöveget az IoT-eszközre.

## Értékelési szempontok

| Szempont | Kiemelkedő | Megfelelő | Fejlesztendő |
| -------- | --------- | -------- | ----------------- |
| Univerzális fordító létrehozása | Sikerült univerzális fordítót építenie, amely az egyik eszköz által érzékelt beszédet egy másik eszközön, egy másik nyelven lejátssza | Sikerült néhány összetevőt működésre bírnia, például a beszéd rögzítését vagy a fordítást, de nem sikerült végpontok közötti megoldást készítenie | Nem sikerült az univerzális fordító működő részeit megépítenie |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->