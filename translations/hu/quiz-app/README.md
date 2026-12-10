# Kvízek

Ezek az előadások előtti és utáni kvízek a(z) [IoT for Beginners](https://aka.ms/iot-beginners). Az alkalmazás Vue 3-at, Vue Router 4-et és Vue I18n 11-et használ, a fejlesztési és éles verziók összeállításához pedig a Vite-ot.

A kvízkérdések innen származnak: `src/assets/translations`. A kérdések szerkesztésekor őrizze meg a meglévő JSON-formátumot; a kérdésszöveg egyszerű szövegként jelenik meg, nem HTML-ként vagy fordítási üzenetkifejezésként.

## A projekt beállítása

Telepítse a Node.js 22.12-es vagy újabb verzióját a Node 22-es ágon, vagy a Node 24-es vagy újabb verzióját. A `quiz-app` mappából telepítse a lockfájlban rögzített pontos verziókat:

```sh
npm ci
```

Indítsa el a fejlesztőkiszolgálót, majd nyissa meg a terminálon megjelenő localhost URL-t:

```sh
npm run serve
```

A fejlesztőkiszolgáló ezen a címen figyel: `127.0.0.1`. Csak helyi használatra tartsa: ez nem éles kiszolgáló, és nem szabad kitenni az internetre.

## Összeállítás és ellenőrzés

Készítse el a statikus éles fájlokat ebben: `dist`, majd ellenőrizze a forráskódot az ESLinttel:

```sh
npm run build
npm run lint
```

Az éles összeállítás helyi kipróbálásához futtassa ezt: `npm run preview`. Mindkét parancs kizárólag helyi használatra való.

A böngészős regressziós tesztek mind a négy támogatott nyelvterületet, a kvízválaszokat és a befejezést, a navigációt, valamint a nem támogatott nyelvterület-bemeneteket ellenőrzik. A fenti kvízalkalmazás összeállítása után futtassa ezeket a parancsokat a tároló gyökérkönyvtárából a tesztfüggőségek és a böngésző telepítéséhez, majd a tesztek futtatásához:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Telepítés az Azure-ba

Telepítse ennek a tartalmát: `quiz-app/dist`, ne a forrásfát vagy a fejlesztőkiszolgálót. Az [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)szolgáltatásban csatlakoztassa a saját forkját, és használja ezeket az összeállítási beállításokat:

| Beállítás | Érték |
| --- | --- |
| Alkalmazás helye | `quiz-app` |
| API helye | Hagyja üresen |
| Kimeneti hely | `dist` |
| Node.js | A(z) által támogatott verzió `package.json` |

Hagyja, hogy az Azure létrehozza a telepítési munkafolyamatot, és tárolja a telepítési tokent GitHub Actions-titokként. Soha ne tegye a tokent a forráskódba.

A mellékelt `public/staticwebapp.config.json` olyan kliensoldali útvonalakat ír át, mint például `/quiz/1` erre: `index.html`, így egy kvíz URL-jének frissítése is működik. Más statikus tárhelyeken is szükség van ugyanerre az előzményútvonal-visszaállításra. Alkatalógusba történő telepítéshez állítsa be a Vite `base` beállítását ebben: `vite.config.mjs`; az útválasztó automatikusan ezt az alapútvonalat használja.

Köszönet: A(z) [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->