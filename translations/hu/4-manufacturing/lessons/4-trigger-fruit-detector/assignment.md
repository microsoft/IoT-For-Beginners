# Gyümölcsminőség-érzékelő készítése

## Útmutató

Készítsd el a gyümölcsminőség-érzékelőt!

Használd fel mindazt, amit eddig tanultál, és készítsd el a gyümölcsminőség-érzékelő prototípusát. A közelség alapján indítsd el a képosztályozást egy peremeszközön futó AI-modellel, tárold az osztályozás eredményeit, és a gyümölcs érettsége alapján vezérelj egy LED-et.

Ezt a korábbi leckék során írt kódok felhasználásával össze tudod állítani.

## Értékelési szempontok

| Szempontok | Kiváló | Megfelelő | Fejlesztésre szorul |
| -------- | --------- | -------- | ----------------- |
| Az összes szolgáltatás konfigurálása | Sikerült beállítani egy IoT Hubot, egy Azure Functions-alkalmazást és az Azure Storage-t | Sikerült beállítani az IoT Hubot, de sem az Azure Functions-alkalmazást, sem az Azure Storage-t nem | Nem sikerült beállítani egyetlen internetes IoT-szolgáltatást sem |
| Figyeld a közelséget, és küldd el az adatokat az IoT Hubnak, ha egy objektum az előre meghatározott távolságnál közelebb kerül, majd paranccsal indítsd el a kamerát | Sikerült megmérni a távolságot, és üzenetet küldeni az IoT Hubnak, amikor egy objektum kellően közel került, valamint paranccsal elindítani a kamerát | Sikerült mérni a közelséget és adatot küldeni az IoT Hubnak, de nem sikerült parancsot küldeni a kamerának | Nem sikerült megmérni a távolságot és üzenetet küldeni az IoT Hubnak, vagy parancsot indítani  |
| Készíts képet, osztályozd, majd küldd el az eredményeket az IoT Hubnak | Sikerült képet készíteni, azt egy peremeszközzel osztályozni, majd az eredményeket elküldeni az IoT Hubnak | Sikerült osztályozni a képet, de nem peremeszközzel, vagy nem sikerült elküldeni az eredményeket az IoT Hubnak | Nem sikerült képet osztályozni |
| Az osztályozás eredménye alapján, az eszköznek küldött paranccsal kapcsold be vagy ki a LED-et | Sikerült paranccsal bekapcsolni a LED-et, ha a gyümölcs éretlen volt | Sikerült elküldeni a parancsot az eszköznek, de nem sikerült vezérelni a LED-et | Nem sikerült a LED vezérléséhez parancsot küldeni |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->