# Hatékonyabb öntözési ciklus kialakítása

## Utasítások

Ebben a leckében azt tanultad meg, hogyan vezérelhetsz egy relét érzékelőadatok segítségével. A relé pedig egy öntözőrendszer szivattyúját is vezérelheti. Egy adott talajmennyiség esetén a szivattyú azonos ideig történő működtetése mindig ugyanolyan hatással kell legyen a talajnedvességre. Ez azt jelenti, hogy meg tudod becsülni, hány másodperc öntözés felel meg a talajnedvesség-érték bizonyos mértékű csökkenésének. Ezeket az adatokat felhasználva szabályozottabb öntözőrendszert építhetsz.

Ehhez a feladathoz számítsd ki, mennyi ideig kell működnie a szivattyúnak ahhoz, hogy a talajnedvesség egy adott mértékben növekedjen.

> ⚠️ Ha virtuális IoT-hardvert használsz, végigcsinálhatod ezt a folyamatot, de az eredményeket úgy szimuláld, hogy kézzel, másodpercenként rögzített mértékben növeled a talajnedvesség értékét, amíg a relé be van kapcsolva.

1. Kezdd száraz talajjal. Mérd meg a talajnedvességet.

1. Adj hozzá rögzített mennyiségű vizet: működtesd a szivattyút 1 másodpercig, vagy önts bele egy rögzített mennyiséget.

    > A szivattyúnak mindig állandó sebességgel kell működnie, így minden működési másodpercben ugyanannyi vizet kell adagolnia.

1. Várd meg, amíg a talajnedvesség szintje stabilizálódik, majd végezz mérést.

1. Ismételd ezt meg többször, és készíts táblázatot az eredményekről. Az alábbiakban látható egy példa ilyen táblázatra.

    | A szivattyú működési ideje összesen | Talajnedvesség | Csökkenés |
    | --- | --: | -: |
    | Száraz | 643 |  0 |
    | 1 mp  | 621 | 22 |
    | 2 mp  | 601 | 20 |
    | 3 mp  | 579 | 22 |
    | 4 mp  | 560 | 19 |
    | 5 mp  | 539 | 21 |
    | 6 mp  | 521 | 18 |

1. Számítsd ki, hogy másodpercenként átlagosan mennyivel nő a talajnedvesség a hozzáadott víz hatására. A fenti példában a víz minden másodperce átlagosan 20,3-mal csökkenti a mért értéket.

1. Használd ezeket az adatokat a szerverkód hatékonyabbá tételéhez: működtesd a szivattyút a szükséges ideig, hogy a talajnedvesség elérje a kívánt szintet.

## Értékelési szempontok

| Szempontok | Kiemelkedő | Megfelelő | Fejlesztendő |
| -------- | --------- | -------- | ----------------- |
| Talajnedvesség-adatok rögzítése | Több mérést is képes rögzíteni rögzített mennyiségű víz hozzáadása után | Néhány mérést képes rögzíteni rögzített mennyiségű víz hozzáadása után | Csak egy vagy két mérést képes rögzíteni, vagy nem tud rögzített mennyiségű vizet használni |
| A szerverkód kalibrálása | Képes kiszámítani a talajnedvesség-érték átlagos csökkenését, és ennek megfelelően módosítani a szerverkódot | Képes kiszámítani az átlagos csökkenést, de nem tudja módosítani a szerverkódot; vagy nem tudja helyesen kiszámítani az átlagot, de az értéket felhasználva helyesen módosítja a szerverkódot | Nem tudja kiszámítani az átlagot vagy módosítani a szerverkódot |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->