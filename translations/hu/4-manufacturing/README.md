# Gyártás és feldolgozás – az IoT használata az élelmiszer-feldolgozás javítására

Amikor az élelmiszer eljut egy központi elosztóközpontba vagy feldolgozóüzembe, nem mindig szállítják egyenesen a szupermarketekbe. Gyakran több feldolgozási lépésen is átesik, például minőség szerinti válogatáson. Régebben ezt kézzel végezték: a folyamat már a földeken elkezdődött, ahol a szedők csak az érett gyümölcsöt szedték le, majd a gyárban a gyümölcs futószalagon haladt, az alkalmazottak pedig kézzel eltávolították a sérült vagy rothadt darabokat. Mivel diákként egy nyári munkám során magam is szedtem és válogattam epret, tanúsíthatom, hogy ez nem valami szórakoztató munka.

A modernebb rendszerek az IoT-t használják a válogatáshoz. A legkorábbi ilyen eszközök közé tartoznak például a [Weco](https://wecotek.com) válogatógépei, amelyek optikai érzékelőkkel állapítják meg a termény minőségét, és például kiszűrik a zöld paradicsomot. Ezeket a betakarítógépekbe, magukra a gazdaságokra vagy a feldolgozóüzemekbe is telepíthetik.

A mesterséges intelligencia (AI) és a gépi tanulás (ML)terén elért fejlődéssel ezek a gépek egyre fejlettebbé válhatnak: olyan ML-modelleket használhatnak, amelyeket arra tanítottak be, hogy különbséget tegyenek a gyümölcsök és az idegen tárgyak, például a kövek, a föld vagy a rovarok között. Ezeket a modelleket arra is be lehet tanítani, hogy felismerjék a gyümölcs minőségét, ne csak a sérült gyümölcsöt, hanem a betegségek vagy más terményproblémák korai jeleit is.

> 🎓 Az *ML-modell* kifejezés a gépi tanulási szoftver adatokon történő betanításának eredményére utal. Például betaníthatsz egy ML-modellt arra, hogy megkülönböztesse az érett és az éretlen paradicsomot, majd új képeken is használhatod a modellt annak megállapítására, hogy érettek-e a paradicsomok.

Ebben a 4 leckében megtanulod, hogyan taníthatsz be képalapú AI-modelleket a gyümölcs minőségének felismerésére, hogyan használhatod ezeket egy IoT-eszközről, és hogyan futtathatod őket az eszköz peremén – vagyis egy IoT-eszközön, nem pedig a felhőben.

> 💁 Ezekben a leckékben néhány felhőszolgáltatást is használunk. Ha nem végzed el a projekt összes leckéjét, ne felejtsd el [törölni a projekt erőforrásait](../clean-up.md).

## Témakörök

1. [Gyümölcsminőség-érzékelő betanítása](./lessons/1-train-fruit-detector/README.md)
1. [A gyümölcs minőségének ellenőrzése IoT-eszközről](./lessons/2-check-fruit-from-device/README.md)
1. [A gyümölcsfelismerő futtatása az eszköz peremén](./lessons/3-run-fruit-detector-edge/README.md)
1. [A gyümölcsminőség felismerésének elindítása érzékelőről](./lessons/4-trigger-fruit-detector/README.md)

## Készítők

Az összes leckét ♥️-tel írta [Jen Fox](https://github.com/jenfoxbot) és [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->