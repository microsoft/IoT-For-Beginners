# Vizsgálj meg más GPS-adatokat

## Útmutató

A GPS-érzékelőből érkező NMEA-mondatok a helyadatokon kívül más adatokat is tartalmaznak. Vizsgáld meg ezeket a további adatokat, és használd fel őket az IoT-eszközödben.

Például le tudod kérni az aktuális dátumot és időt? Ha mikrokontrollert használsz, be tudod állítani az órát GPS-adatokkal, ugyanúgy, ahogy az előző projektben NTP-jelekkel állítottad be? Le tudod kérni a magasságot (a tengerszint feletti magasságodat), vagy az aktuális sebességedet?

Ha virtuális IoT-eszközt használsz, akkor ezek közül néhány adatot az eszközökkel generált NMEA-mondatok elküldésével kérhetsz le [nmeagen.org](https://www.nmeagen.org).

## Értékelési szempontok

| Kritériumok | Kiváló | Megfelelő | Fejlesztendő |
| -------- | --------- | -------- | ----------------- |
| További GPS-adatok lekérése | További GPS-adatokat tud lekérni és felhasználni telemetriai adatként vagy az IoT-eszköz beállításához | További GPS-adatokat tud lekérni, de nem tudja felhasználni őket | Nem tud további GPS-adatokat lekérni |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->