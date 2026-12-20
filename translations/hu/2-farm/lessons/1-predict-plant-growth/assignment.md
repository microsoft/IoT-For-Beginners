# GDD-adatok megjelenítése Jupyter Notebook használatával

## Útmutató

Ebben a leckében IoT-érzékelővel gyűjtött GDD-adatokat. A megfelelő GDD-adatokhoz több napon keresztül kell adatokat gyűjtenie. A hőmérsékleti adatok megjelenítéséhez és a GDD kiszámításához olyan eszközöket használhat, mint például [a Jupyter Notebook](https://jupyter.org) az adatok elemzésére.

Kezdje azzal, hogy néhány napon keresztül adatokat gyűjt. Gondoskodnia kell arról, hogy a kiszolgálókód az IoT-eszköz működésének teljes ideje alatt fusson; ezt megteheti az energiagazdálkodási beállítások módosításával, vagy valami ilyesmi futtatásával: [ezt a rendszert aktívan tartó Python-szkript](https://github.com/jaqsparow/keep-system-active).

Miután rendelkezik hőmérsékleti adatokkal, az ebben a repóban található Jupyter Notebook segítségével megjelenítheti azokat és kiszámíthatja a GDD-t. A Jupyter-notebookok a kódot és az útmutatásokat úgynevezett *celláknak*, nevezik; ezek gyakran Python-kódot tartalmaznak. Elolvashatja az útmutatásokat, majd blokkonként végrehajthatja az egyes kódblokkokat. A kódot is szerkesztheti. Ebben a notebookban például módosíthatja a növény GDD-jének kiszámításához használt alap-hőmérsékletet.

1. Hozzon létre egy nevű mappát `gdd-calculation`

1. Töltse le a [gdd.ipynb](./code-notebook/gdd.ipynb) fájlt, és másolja a `gdd-calculation` mappába.

1. Másolja a `temperature.csv` az MQTT-kiszolgáló által létrehozott fájlt

1. Hozzon létre egy új Python virtuális környezetet a `gdd-calculation` mappában.

1. Telepítsen néhány pip-csomagot a Jupyter-notebookokhoz, valamint az adatok kezeléséhez és ábrázolásához szükséges könyvtárakat:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Futtassa a notebookot Jupyterben:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    A Jupyter elindul, és megnyitja a notebookot a böngészőben. Kövesse végig a notebook útmutatásait a mért hőmérsékletek megjelenítéséhez és a növekedési foknapok kiszámításához.

    ![The jupyter notebook](../../../../../translated_images/hu/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Értékelési szempontok

| Szempontok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| Adatok rögzítése | Legalább 2 teljes napnyi adat rögzítése | Legalább 1 teljes napnyi adat rögzítése | Néhány adat rögzítése |
| GDD kiszámítása | A notebook sikeres futtatása és a GDD kiszámítása | A notebook sikeres futtatása | A notebook nem futtatható |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->