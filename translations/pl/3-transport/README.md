# Transport z gospodarstwa do fabryki — wykorzystanie IoT do śledzenia dostaw żywności

Wielu rolników uprawia żywność na sprzedaż — jedni to farmerzy komercyjni, którzy sprzedają wszystko, co wyhodują, a inni to rolnicy utrzymujący się z własnych upraw, którzy sprzedają nadwyżki, aby kupić niezbędne produkty. Żywność musi jakoś trafić z gospodarstwa do konsumenta, a zwykle odbywa się to dzięki transportowi dużych ilości produktów z gospodarstw do centrów przeładunkowych lub zakładów przetwórczych, a następnie do sklepów. Na przykład plantator pomidorów zbiera pomidory, pakuje je do skrzynek, ładuje skrzynki na ciężarówkę, a następnie dostarcza je do zakładu przetwórczego. Tam pomidory są sortowane, a następnie trafiają do konsumentów jako przetworzona żywność, są sprzedawane w sklepach lub spożywane w restauracjach.

IoT może pomóc w tym łańcuchu dostaw, śledząc żywność podczas transportu — upewniając się, że kierowcy jadą tam, gdzie powinni, monitorując lokalizację pojazdów i wysyłając powiadomienia o ich przyjeździe, dzięki czemu można rozładować żywność i jak najszybciej przygotować ją do przetworzenia.

> 🎓 Łańcuch *dostaw* to sekwencja działań niezbędnych do wytworzenia i dostarczenia czegoś. Na przykład w uprawie pomidorów obejmuje ona dostawę nasion, gleby, nawozu i wody, uprawę pomidorów, dostarczenie ich do centralnego centrum przeładunkowego, przewiezienie do lokalnego centrum dystrybucyjnego supermarketu, transport do konkretnego supermarketu, wyłożenie na półki, sprzedaż konsumentowi i zabranie do domu, aby je zjeść. Każdy etap jest jak ogniwo łańcucha.

> 🎓 Część transportowa łańcucha dostaw jest znana jako *logistyka*.

W tych 4 lekcjach dowiesz się, jak zastosować Internet rzeczy do usprawnienia łańcucha dostaw, monitorując żywność podczas załadunku na (wirtualną) ciężarówkę, której trasa jest śledzona aż do miejsca docelowego. Dowiesz się o śledzeniu GPS, przechowywaniu i wizualizacji danych GPS oraz o tym, jak otrzymywać powiadomienia o dotarciu ciężarówki do celu.

> 💁 W tych lekcjach będą wykorzystywane zasoby w chmurze. Jeśli nie ukończysz wszystkich lekcji w tym projekcie, pamiętaj, aby [usunąć zasoby projektu](../clean-up.md).

## Tematy

1. [Śledzenie lokalizacji](lessons/1-location-tracking/README.md)
1. [Przechowywanie danych o lokalizacji](lessons/2-store-location-data/README.md)
1. [Wizualizacja danych o lokalizacji](lessons/3-visualize-location-data/README.md)
1. [Geostrefy](lessons/4-geofences/README.md)

## Autorzy

Wszystkie lekcje zostały napisane z ♥️ przez [Jen Looper](https://github.com/jlooper) i [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->