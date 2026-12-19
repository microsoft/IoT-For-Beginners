# Építs egy új IoT-eszközt

## Utasítások

Az elmúlt 6 leckében megismerkedtél a digitális mezőgazdasággal, valamint azzal, hogyan használhatók IoT-eszközök adatgyűjtésre a növények növekedésének előrejelzéséhez, és az öntözés automatizálására a talajnedvesség mérési adatai alapján.

Használd fel a tanultakat egy új IoT-eszköz építéséhez, az általad választott érzékelővel és aktuátorral. Küldj telemetriai adatokat egy IoT Hubba, majd használd ezeket az adatok alapján egy aktuátor vezérlésére kiszolgáló nélküli kóddal. Használhatsz olyan érzékelőt és aktuátort, amelyet már használtál ebben vagy az előző projektben, de ha van más hardvered, próbálj ki valami újat.

## Értékelési szempontok

| Szempontok | Kiváló | Megfelelő | Fejlesztendő |
| -------- | --------- | -------- | ----------------- |
| IoT-eszköz kódolása érzékelő és aktuátor használatára | Olyan IoT-eszközt kódolt, amely érzékelővel és aktuátorral is működik | Olyan IoT-eszközt kódolt, amely érzékelővel vagy aktuátorral működik | Nem tudott olyan IoT-eszközt kódolni, amely érzékelőt vagy aktuátort használ |
| Az IoT-eszköz csatlakoztatása az IoT Hubhoz | Üzembe tudott helyezni egy IoT Hubot, telemetriai adatokat küldött neki, és parancsokat fogadott tőle | Üzembe tudott helyezni egy IoT Hubot, és vagy telemetriai adatokat küldött neki, vagy parancsokat fogadott tőle | Nem tudott üzembe helyezni egy IoT Hubot, és IoT-eszközről kommunikálni vele |
| Az aktuátor vezérlése kiszolgáló nélküli kóddal | Üzembe tudott helyezni egy Azure Functiont, amely telemetriai események hatására vezérli az eszközt | Üzembe tudott helyezni egy Azure Functiont, amely telemetriai események hatására fut le, de nem tudta vezérelni az aktuátort | Nem tudott üzembe helyezni egy Azure Functiont |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->