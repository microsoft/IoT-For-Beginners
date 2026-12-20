# Porządkowanie projektu

Po ukończeniu każdego projektu warto usunąć zasoby w chmurze.

W lekcjach dotyczących poszczególnych projektów mogłeś utworzyć niektóre z poniższych zasobów:

* Grupę zasobów
* IoT Hub
* Rejestracje urządzeń IoT
* Konto magazynu
* Aplikację Functions
* Konto Azure Maps
* Projekt Custom Vision
* Rejestr Azure Container Registry
* Zasób usług kognitywnych

Większość z tych zasobów nic nie kosztuje — są całkowicie bezpłatne albo korzystasz z bezpłatnej warstwy. W przypadku usług wymagających płatnej warstwy używasz ich w zakresie objętym bezpłatnym limitem lub ich koszt wyniesie zaledwie kilka centów.

Mimo stosunkowo niskich kosztów warto usunąć te zasoby po zakończeniu pracy. Możesz na przykład mieć tylko jeden IoT Hub w bezpłatnej warstwie, więc jeśli chcesz utworzyć kolejny, musisz skorzystać z płatnej warstwy.

Wszystkie usługi zostały utworzone w grupach zasobów, co ułatwia zarządzanie nimi. Możesz usunąć grupę zasobów, a wraz z nią zostaną usunięte wszystkie zawarte w niej usługi.

Aby usunąć grupę zasobów, uruchom w terminalu lub wierszu polecenia następujące polecenie:

```sh
az group delete --name <resource-group-name>
```

Zastąp `<resource-group-name>` nazwą grupy zasobów, którą chcesz usunąć.

Pojawi się prośba o potwierdzenie:

```output
Are you sure you want to perform this operation? (y/n): 
```

Wpisz `y` aby potwierdzić i usunąć grupę zasobów.

Usunięcie wszystkich usług może chwilę potrwać.

> 💁 Więcej informacji o usuwaniu grup zasobów znajdziesz w dokumentacji dotyczącej [usuwania grup zasobów i zasobów w Azure Resource Manager w witrynie Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->