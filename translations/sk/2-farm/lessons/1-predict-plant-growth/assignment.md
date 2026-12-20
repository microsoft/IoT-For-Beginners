# Vizualizujte údaje GDD pomocou zápisníka Jupyter

## Pokyny

V tejto lekcii ste zhromažďovali údaje GDD pomocou snímača IoT. Ak chcete získať kvalitné údaje GDD, musíte ich zhromažďovať počas viacerých dní. Na vizualizáciu údajov o teplote a výpočet GDD môžete použiť nástroje, ako sú [zápisníky Jupyter](https://jupyter.org) na analýzu údajov.

Začnite zhromažďovaním údajov počas niekoľkých dní. Zabezpečte, aby kód servera bežal po celý čas, keď je vaše zariadenie IoT zapnuté, a to buď úpravou nastavení správy napájania, alebo spustením niečoho, ako je [tento skript Pythonu na udržanie systému aktívnym](https://github.com/jaqsparow/keep-system-active).

Keď budete mať údaje o teplote, môžete ich vizualizovať a vypočítať GDD pomocou zápisníka Jupyter v tomto repozitári. Zápisníky Jupyter kombinujú kód a pokyny v blokoch nazývaných *bunky*, ktoré často obsahujú kód v jazyku Python. Môžete si prečítať pokyny a potom spúšťať jednotlivé bloky kódu, jeden po druhom. Kód môžete aj upravovať. V tomto zápisníku môžete napríklad upraviť základnú teplotu, ktorá sa používa na výpočet GDD pre vašu rastlinu.

1. Vytvorte priečinok s názvom `gdd-calculation`

1. Stiahnite si súbor [gdd.ipynb](./code-notebook/gdd.ipynb) a skopírujte ho do priečinka `gdd-calculation` .

1. Skopírujte súbor `temperature.csv` vytvorený serverom MQTT

1. Vytvorte nové virtuálne prostredie Pythonu v `gdd-calculation` priečinku.

1. Nainštalujte niekoľko balíkov pip pre zápisníky Jupyter spolu s knižnicami potrebnými na správu a vykresľovanie údajov:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Spustite zápisník v Jupyteri:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter sa spustí a otvorí zápisník v prehliadači. Postupujte podľa pokynov v zápisníku, aby ste vizualizovali namerané teploty a vypočítali sumy efektívnych teplôt.

    ![The jupyter notebook](../../../../../translated_images/sk/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Hodnotiace kritériá

| Kritériá | Vynikajúce | Dostatočné | Vyžaduje zlepšenie |
| -------- | --------- | -------- | ----------------- |
| Zaznamenávanie údajov | Zaznamenajte údaje za aspoň 2 celé dni | Zaznamenajte údaje aspoň za 1 celý deň | Zaznamenajte nejaké údaje |
| Výpočet GDD | Úspešne spustite zápisník a vypočítajte GDD | Úspešne spustite zápisník | Zápisník sa nepodarilo spustiť |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->