# Produkcja i przetwarzanie — wykorzystanie IoT do usprawnienia przetwarzania żywności

Gdy żywność trafia do centralnego punktu dystrybucji lub zakładu przetwórczego, nie zawsze jest od razu wysyłana do supermarketów. Często przechodzi przez kilka etapów przetwarzania, takich jak sortowanie według jakości. Kiedyś była to praca wykonywana ręcznie — zaczynała się na polu, gdzie zbieracze wybierali tylko dojrzałe owoce, a następnie w fabryce owoce przesuwały się na taśmie, zaś pracownicy ręcznie usuwali te obite lub zgniłe. Samodzielnie zbierałem i sortowałem truskawki podczas wakacyjnej pracy w szkole, więc mogę zaświadczyć, że nie jest to przyjemne zajęcie.

Nowocześniejsze rozwiązania wykorzystują IoT do sortowania. Niektóre z pierwszych urządzeń, takie jak sortowniki firmy [Weco](https://wecotek.com) wykorzystują czujniki optyczne do wykrywania jakości produktów, na przykład odrzucając zielone pomidory. Można je instalować w kombajnach na samych farmach lub w zakładach przetwórczych.

Wraz z postępem w dziedzinie sztucznej inteligencji (AI) i uczenia maszynowego (ML), maszyny te mogą stawać się coraz bardziej zaawansowane i wykorzystywać modele ML wytrenowane do odróżniania owoców od obiektów obcych, takich jak kamienie, ziemia czy owady. Modele te można również trenować do wykrywania jakości owoców — nie tylko tych obitych, lecz także wczesnych oznak chorób lub innych problemów z uprawami.

> 🎓 Termin *model ML* oznacza wynik trenowania oprogramowania do uczenia maszynowego na zbiorze danych. Możesz na przykład wytrenować model ML, aby odróżniał dojrzałe pomidory od niedojrzałych, a następnie używać go na nowych obrazach, by sprawdzić, czy pomidory są dojrzałe.

W tych 4 lekcjach dowiesz się, jak trenować modele AI analizujące obrazy, aby wykrywały jakość owoców, jak korzystać z nich za pomocą urządzenia IoT oraz jak uruchamiać je na brzegu sieci — czyli na urządzeniu IoT, a nie w chmurze.

> 💁 W tych lekcjach będą wykorzystywane zasoby chmurowe. Jeśli nie ukończysz wszystkich lekcji w tym projekcie, pamiętaj, aby [usunąć zasoby projektu](../clean-up.md).

## Tematy

1. [Wytrenuj detektor jakości owoców](./lessons/1-train-fruit-detector/README.md)
1. [Sprawdzaj jakość owoców za pomocą urządzenia IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Uruchom detektor owoców na brzegu sieci](./lessons/3-run-fruit-detector-edge/README.md)
1. [Uruchamiaj wykrywanie jakości owoców za pomocą czujnika](./lessons/4-trigger-fruit-detector/README.md)

## Podziękowania

Wszystkie lekcje napisał z ♥️ [Jen Fox](https://github.com/jenfoxbot) i [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->