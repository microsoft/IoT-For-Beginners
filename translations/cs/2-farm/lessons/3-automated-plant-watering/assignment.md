# Vytvořte efektivnější zavlažovací cyklus

## Pokyny

V této lekci jste se naučili ovládat relé pomocí dat ze senzoru. Relé pak může ovládat čerpadlo zavlažovacího systému. U daného objemu půdy by mělo spuštění čerpadla na pevně stanovenou dobu vždy stejně ovlivnit vlhkost půdy. Díky tomu můžete zjistit, kolik sekund zavlažování odpovídá určitému poklesu naměřené vlhkosti půdy. Pomocí těchto údajů můžete vytvořit lépe řízený zavlažovací systém.

V tomto úkolu vypočítáte, jak dlouho má čerpadlo běžet, aby se vlhkost půdy zvýšila o určitou hodnotu.

> ⚠️ Pokud používáte virtuální hardware IoT, můžete tímto postupem projít, ale výsledky simulujte tak, že budete ručně zvyšovat naměřenou vlhkost půdy o pevně stanovenou hodnotu za každou sekundu, kdy je relé zapnuté.

1. Začněte se suchou půdou. Změřte její vlhkost.

1. Přidejte pevně stanovené množství vody, buď spuštěním čerpadla na 1 sekundu, nebo nalitím pevně stanoveného množství vody.

    > Čerpadlo by mělo vždy běžet konstantní rychlostí, takže za každou sekundu jeho chodu by mělo dodat stejné množství vody.

1. Počkejte, až se úroveň vlhkosti půdy ustálí, a proveďte měření.

1. Tento postup několikrát zopakujte a vytvořte tabulku výsledků. Příklad takové tabulky je uveden níže.

    | Celková doba chodu čerpadla | Vlhkost půdy | Pokles |
    | --- | --: | -: |
    | Suchá | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Vypočítejte průměrný nárůst vlhkosti půdy na každou sekundu zavlažování. Ve výše uvedeném příkladu se naměřená hodnota s každou sekundou zavlažování sníží v průměru o 20,3.

1. Pomocí těchto údajů zvyšte efektivitu kódu serveru: nechte čerpadlo běžet po potřebnou dobu, aby vlhkost půdy dosáhla požadované úrovně.

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostatečné | Vyžaduje zlepšení |
| -------- | --------- | -------- | ----------------- |
| Zaznamenávání údajů o vlhkosti půdy | Dokáže zaznamenat více měření po přidání pevně stanoveného množství vody | Dokáže zaznamenat několik měření při přidávání pevně stanoveného množství vody | Dokáže zaznamenat pouze jedno nebo dvě měření nebo nedokáže použít pevně stanovené množství vody |
| Kalibrace kódu serveru | Dokáže vypočítat průměrný pokles naměřené vlhkosti půdy a aktualizovat kód serveru tak, aby tuto hodnotu využíval | Dokáže vypočítat průměrný pokles, ale nedokáže aktualizovat kód serveru, nebo nedokáže správně vypočítat průměr, ale dokáže tuto hodnotu správně použít při aktualizaci kódu serveru | Nedokáže vypočítat průměr ani aktualizovat kód serveru |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->