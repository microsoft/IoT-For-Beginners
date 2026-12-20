# Wysyłanie powiadomień za pomocą Twilio

## Instrukcje

Dotychczas kod jedynie rejestrował odległość od geofence. W tym zadaniu musisz dodać powiadomienie — wiadomość tekstową lub e-mail — wysyłane, gdy współrzędne GPS znajdują się wewnątrz geofence.

Azure Functions oferuje wiele opcji powiązań, w tym z usługami innych firm, takimi jak Twilio — platforma komunikacyjna.

* Załóż bezpłatne konto na stronie [Twilio.com](https://www.twilio.com)
* Przeczytaj dokumentację dotyczącą powiązania Azure Functions z Twilio SMS na stronie [Microsoft Docs — powiązanie Twilio z Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Przeczytaj dokumentację dotyczącą powiązania Azure Functions z Twilio SendGrid w celu wysyłania wiadomości e-mail na stronie [Microsoft Docs — powiązania SendGrid w Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Dodaj powiązanie do aplikacji Functions, aby otrzymywać powiadomienia, gdy współrzędne GPS znajdują się wewnątrz albo na zewnątrz geofence — nie w obu przypadkach.

## Kryteria oceny

| Kryteria | Wzorowo | Zadowalająco | Wymaga poprawy |
| -------- | --------- | -------- | ----------------- |
| Skonfiguruj powiązania funkcji i odbieraj wiadomości e-mail lub SMS | Udało się skonfigurować powiązania funkcji i odbierać wiadomości e-mail lub SMS, gdy współrzędne znajdowały się wewnątrz albo na zewnątrz geofence, ale nie w obu przypadkach | Udało się skonfigurować powiązania, ale nie udało się wysłać wiadomości e-mail ani SMS albo udało się je wysłać tylko wtedy, gdy współrzędne znajdowały się jednocześnie wewnątrz i na zewnątrz geofence | Nie udało się skonfigurować powiązań ani wysłać wiadomości e-mail lub SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->