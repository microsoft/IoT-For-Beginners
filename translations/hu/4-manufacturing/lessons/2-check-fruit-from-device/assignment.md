# Reagálás az osztályozási eredményekre

## Utasítások

Az eszközöd osztályozta a képeket, és rendelkezik az előrejelzések értékeivel. Az eszközöd felhasználhatja ezeket az információkat valamire – elküldheti őket az IoT Hubnak, hogy más rendszerek feldolgozzák, vagy vezérelhet egy működtetőelemet, például felkapcsolhat egy LED-et, ha a gyümölcs éretlen.

Bővítsd az eszközöd kódját úgy, hogy az általad választott módon reagáljon: küldjön adatokat egy IoT Hubnak, vezéreljen egy működtetőelemet, vagy tegye mindkettőt. Az utóbbi esetben küldje el az adatokat egy IoT Hubnak, ahol némi szerver nélküli kód megállapítja, hogy a gyümölcs érett-e, majd visszaküld egy parancsot a működtetőelem vezérlésére.

## Értékelési szempontok

| Kritériumok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| Reagálás az előrejelzésekre | Sikerült olyan reakciót megvalósítani az előrejelzésekre, amely azonos értékű előrejelzések esetén következetesen működik. | Sikerült olyan reakciót megvalósítani, amely nem függ az előrejelzésektől, például csak nyers adatokat küld egy IoT Hubnak. | Nem sikerült úgy programozni az eszközt, hogy reagáljon az előrejelzésekre. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->