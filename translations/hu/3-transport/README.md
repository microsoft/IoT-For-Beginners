# Farmtól a gyárig – IoT az élelmiszer-szállítások nyomon követésére

Sok gazda termeszt eladásra élelmiszert: vannak, akik árutermelő gazdálkodók, és mindent eladnak, amit megtermelnek, míg mások önellátó gazdálkodók, akik a felesleget adják el, hogy beszerezhessék a szükséges dolgokat. Az élelmiszernek valahogyan el kell jutnia a gazdaságból a fogyasztóhoz; ehhez általában nagy tételben szállítják a terményeket a gazdaságokból elosztóközpontokba vagy feldolgozóüzemekbe, majd az üzletekbe. Például egy paradicsomtermesztő leszüreteli a paradicsomot, dobozokba csomagolja, a dobozokat teherautóra rakja, majd elszállítja őket egy feldolgozóüzembe. Ott a paradicsomot szétválogatják, majd feldolgozott élelmiszerként vagy kiskereskedelmi termékként eljuttatják a fogyasztókhoz, illetve éttermekben használják fel.

Az IoT segíthet ebben az ellátási láncban az élelmiszer szállítás közbeni nyomon követésével: biztosítja, hogy a sofőrök a megfelelő útvonalon haladjanak, figyeli a járművek helyzetét, és értesítést küld, amikor a járművek megérkeznek, így az élelmiszert le lehet rakodni, és a lehető leghamarabb megkezdődhet a feldolgozása.

> 🎓 Az *ellátási lánc* a tevékenységek sorozata, amelynek során valamit előállítanak és eljuttatnak a fogyasztóhoz. A paradicsomtermesztés esetében például a vetőmag, a talaj, a műtrágya és a víz biztosításától kezdve a paradicsom termesztésén és egy központi elosztóközpontba szállításán át a szupermarket helyi elosztóközpontjába, majd magába az üzletbe történő szállításig tart. Ezt követi a termék kihelyezése, eladása a fogyasztónak, majd hazavitele és elfogyasztása. Minden lépés olyan, mint a lánc egy-egy szeme.

> 🎓 Az ellátási lánc szállítással foglalkozó részét *logisztikának nevezik*.

Ebben a 4 leckében megtanulod, hogyan alkalmazhatod a dolgok internetét az ellátási lánc fejlesztésére azáltal, hogy nyomon követed az élelmiszert, miközben egy (virtuális) teherautóra rakják, amelyet az útja során a célállomásig követnek. Megtanulod, hogyan működik a GPS-alapú nyomon követés, hogyan tárolhatod és jelenítheted meg a GPS-adatokat, valamint hogyan kaphatsz értesítést, amikor egy teherautó megérkezik a célállomására.

> 💁 Ezek a leckék felhő-erőforrásokat használnak. Ha nem végzed el a projekt összes leckéjét, mindenképpen [takarítsd el a projekted erőforrásait](../clean-up.md).

## Témakörök

1. [Helyadatok követése](lessons/1-location-tracking/README.md)
1. [Helyadatok tárolása](lessons/2-store-location-data/README.md)
1. [Helyadatok megjelenítése](lessons/3-visualize-location-data/README.md)
1. [Geokerítések](lessons/4-geofences/README.md)

## Köszönetnyilvánítás

Az összes leckét ♥️-tel írta [Jen Looper](https://github.com/jlooper) és [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->