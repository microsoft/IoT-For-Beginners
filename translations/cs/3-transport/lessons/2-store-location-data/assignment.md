# Prozkoumejte vazby funkcí

## Pokyny

Vazby funkcí umožňují vašemu kódu ukládat objekty blob do úložiště blobů tím, že je vrací z `main` funkce. Účet Azure Storage, kolekce a další podrobnosti se konfigurují v souboru `function.json` .

Při práci s Azure nebo jinými technologiemi Microsoftu je nejlepším zdrojem informací [dokumentace Microsoftu na docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). V tomto zadání si budete muset přečíst dokumentaci k vazbám Azure Functions, abyste zjistili, jak nastavit výstupní vazbu.

Na začátek se můžete podívat na tyto stránky:

* [Koncepty triggerů a vazeb Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Přehled vazeb Azure Blob Storage pro Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Výstupní vazba Azure Blob Storage pro Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Hodnoticí kritéria

| Kritéria | Vynikající | Dostačující | Je třeba zlepšit |
| -------- | --------- | -------- | ----------------- |
| Nakonfigurujte výstupní vazbu úložiště blobů | Podařilo se nakonfigurovat výstupní vazbu, vrátit objekt blob a úspěšně jej uložit do úložiště blobů | Podařilo se nakonfigurovat výstupní vazbu nebo vrátit objekt blob, ale nepodařilo se jej úspěšně uložit do úložiště blobů |  Nepodařilo se nakonfigurovat výstupní vazbu |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->