# Kvízek

Ezek az előadás előtti és utáni kvízek a [IoT for Beginners](https://aka.ms/iot-beginners). Az alkalmazás Vue 3-at, Vue Router 4-et és Vue I18n 11-et használ, a fejlesztéshez és az éles buildhez pedig a Vite-ot.

A kvízkérdések forrása a `src/assets/translations`fájl. A kérdések szerkesztésekor őrizd meg a meglévő JSON-formátumot; a kérdésszöveg egyszerű szövegként jelenik meg, nem HTML-ként vagy fordítási üzenetkifejezésként.

## A projekt beállítása

A `quiz-app` mappából telepítsd a lockfájlban rögzített pontos verziókat:

```sh
npm ci
```

Indítsd el a fejlesztőkiszolgálót, majd nyisd meg a terminálban megjelenő localhost URL-t:

```sh
npm run serve
```

A fejlesztőkiszolgáló a `127.0.0.1`címen figyel. Csak helyben használd: ez nem éles kiszolgáló, ezért ne tedd elérhetővé az interneten.

## Buildelés és ellenőrzés

Készítsd el a statikus éles fájlokat a `dist`mappában, majd ellenőrizd a forráskódot az ESLinttel:

```sh
npm run build
npm run lint
```

Az éles build helyi kipróbálásához futtasd a következőt: `npm run preview`. A fejlesztői és az előnézeti parancsok is csak helyben használhatók.

A böngészős regressziós tesztek lefedik mind a négy támogatott területi beállítást, a kvízválaszokat és a befejezést, a navigációt, valamint a nem támogatott területi beállításokat. A fenti kvízalkalmazás buildelése után futtasd ezeket a parancsokat a tároló gyökérkönyvtárából a tesztfüggőségek és a böngésző telepítéséhez, majd indítsd el a teszteket:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Telepítés az Azure-ba

Telepítsd a `quiz-app/dist`tartalmát, ne a forrásfát vagy a fejlesztőkiszolgálót. Az [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)szolgáltatásban csatlakoztasd a forkodat, és add meg ezeket a buildbeállításokat:

| Beállítás | Érték |
| --- | --- |
| Alkalmazás helye | `quiz-app` |
| API helye | Hagyd üresen |
| Kimenet helye | `dist` |
| Node.js | Az általa támogatott verzió: `package.json` |

Engedd, hogy az Azure létrehozza a telepítési munkafolyamatot, és tárold a telepítési tokent GitHub Actions-titokként. Soha ne tedd a tokent a forráskódba.

A mellékelt `public/staticwebapp.config.json` átírja az olyan kliensoldali útvonalakat, mint a `/quiz/1` útvonalra `index.html`, így a kvíz URL-jének frissítése működik. Más statikus tárhelyszolgáltatóknál is szükség van ugyanilyen előzmény-visszaállításra. Alkönyvtárba történő telepítéshez állítsd be a Vite `base` beállítását a `vite.config.mjs`fájlban; az útválasztó automatikusan ezt az alapútvonalat használja.

Köszönet: alapja a [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->