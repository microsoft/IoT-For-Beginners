# Vizualizace dat GDD pomocí Jupyter Notebooku

## Pokyny

V této lekci jste pomocí senzoru IoT shromažďovali data GDD. Abyste získali kvalitní data GDD, musíte shromažďovat údaje po několik dní. K vizualizaci teplotních údajů a výpočtu GDD můžete použít nástroje, jako jsou [Jupyter Notebooks](https://jupyter.org) k analýze dat.

Nejprve několik dní shromažďujte data. Musíte zajistit, aby kód serveru běžel po celou dobu, kdy je vaše zařízení IoT v provozu, a to buď úpravou nastavení správy napájení, nebo spuštěním něčeho jako [tento skript v Pythonu, který udržuje systém aktivní](https://github.com/jaqsparow/keep-system-active).

Jakmile budete mít údaje o teplotě, můžete je vizualizovat a vypočítat GDD pomocí Jupyter Notebooku v tomto repozitáři. Jupyter Notebooky kombinují kód a pokyny do bloků zvaných *buňky*, které často obsahují kód v Pythonu. Přečtěte si pokyny a poté postupně spouštějte jednotlivé bloky kódu. Kód můžete také upravovat. V tomto notebooku můžete například upravit základní teplotu používanou k výpočtu GDD pro vaši rostlinu.

1. Vytvořte složku s názvem `gdd-calculation`

1. Stáhněte [gdd.ipynb](./code-notebook/gdd.ipynb) soubor a zkopírujte jej do složky `gdd-calculation` .

1. Zkopírujte `temperature.csv` soubor vytvořený serverem MQTT

1. Vytvořte nové virtuální prostředí Pythonu ve složce `gdd-calculation` .

1. Nainstalujte několik balíčků pip pro Jupyter Notebook spolu s knihovnami potřebnými ke správě a vykreslování dat:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Spusťte notebook v Jupyteru:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter se spustí a otevře notebook ve vašem prohlížeči. Projděte pokyny v notebooku, abyste vizualizovali naměřené teploty a vypočítali sumu efektivních teplot (GDD).

    ![The jupyter notebook](../../../../../translated_images/cs/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Hodnocení

| Kritéria | Výborně | Dostatečně | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Zaznamenávání dat | Zaznamenat alespoň 2 úplné dny dat | Zaznamenat alespoň 1 úplný den dat | Zaznamenat některá data |
| Výpočet GDD | Úspěšně spustit notebook a vypočítat GDD | Úspěšně spustit notebook | Nepodařilo se spustit notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->