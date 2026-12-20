# Zbadaj powiązania funkcji

## Instrukcje

Powiązania funkcji umożliwiają kodowi zapisywanie obiektów blob w usłudze Blob Storage przez zwracanie ich z `main` funkcji. Konto usługi Azure Storage, kontener i inne szczegóły są konfigurowane w `function.json` pliku.

Podczas pracy z platformą Azure lub innymi technologiami firmy Microsoft najlepszym źródłem informacji jest [dokumentacja firmy Microsoft dostępna pod adresem docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). W tym zadaniu musisz zapoznać się z dokumentacją powiązań usługi Azure Functions, aby dowiedzieć się, jak skonfigurować powiązanie wyjściowe.

Na początek warto zajrzeć na następujące strony:

* [Omówienie koncepcji wyzwalaczy i powiązań w usłudze Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Omówienie powiązań usługi Azure Blob Storage dla usługi Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Powiązanie wyjściowe usługi Azure Blob Storage dla usługi Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Skonfigurowanie wyjściowego powiązania usługi Blob Storage | Udało się skonfigurować powiązanie wyjściowe, zwrócić obiekt blob i pomyślnie zapisać go w usłudze Blob Storage | Udało się skonfigurować powiązanie wyjściowe lub zwrócić obiekt blob, ale nie udało się pomyślnie zapisać go w usłudze Blob Storage |  Nie udało się skonfigurować powiązania wyjściowego |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->