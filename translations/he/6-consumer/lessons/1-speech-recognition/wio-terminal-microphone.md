# הגדרת המיקרופון והרמקולים שלך - Wio Terminal

בחלק זה של השיעור תוסיפו רכיבים ורמקולים ל-Wio Terminal. ב-Wio Terminal כבר מובנה מיקרופון, ואפשר להשתמש בו כדי ללכוד דיבור.

## חומרה

ב-Wio Terminal כבר מובנה מיקרופון, ואפשר להשתמש בו כדי ללכוד שמע לצורך זיהוי דיבור.

![המיקרופון ב-Wio Terminal](../../../../../translated_images/he/wio-mic.3f8c843dbe8ad917.webp)

כדי להוסיף רמקול, אפשר להשתמש ב־ [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). זהו לוח חיצוני הכולל שני מיקרופונים מסוג MEMS, וכן מחבר לרמקול ושקע לאוזניות.

![ה-ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/he/respeaker.f5d19d1c6b14ab16.webp)

תצטרכו להוסיף אוזניות, רמקול עם תקע 3.5 מ״מ או רמקול עם חיבור JST, כגון ה־ [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

כדי לחבר את ReSpeaker 2-Mics Pi Hat, תצטרכו כבלי גישור מסוג 40 pin-to-pin (המכונים גם male-to-male) .

> 💁 אם נוח לכם להלחים, תוכלו להשתמש ב־ [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) כדי לחבר את ה-ReSpeaker.

תצטרכו גם כרטיס SD כדי להוריד ולהפעיל שמע. Wio Terminal תומך רק בכרטיסי SD בנפח של עד 16GB, ויש לפרמט אותם כ-FAT32 או exFAT.

### משימה - חיבור ReSpeaker Pi Hat

1. כשה-Wio Terminal כבוי, חברו את ReSpeaker 2-Mics Pi Hat ל-Wio Terminal באמצעות כבלי הגישור ושקעי GPIO בגב ה-Wio Terminal:

    יש לחבר את הפינים באופן הבא:

    ![תרשים פינים](../../../../../translated_images/he/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. הניחו את ה-ReSpeaker ואת Wio Terminal כך ששקעי GPIO פונים כלפי מעלה ונמצאים בצד שמאל.

1. התחילו בשקע השמאלי העליון של שקעי GPIO ב-ReSpeaker. חברו כבל גישור מסוג pin-to-pin מהשקע השמאלי העליון של ה-ReSpeaker לשקע השמאלי העליון של Wio Terminal.

1. חזרו על הפעולה לאורך שקעי GPIO בצד שמאל. ודאו שהפינים מחוברים היטב.

    ![ReSpeaker שבו הפינים השמאליים מחוברים לפינים השמאליים של Wio Terminal](../../../../../translated_images/he/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker שבו הפינים השמאליים מחוברים לפינים השמאליים של Wio Terminal](../../../../../translated_images/he/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 אם כבלי הגישור שלכם מחוברים לסרט, השאירו אותם יחד — כך קל יותר לוודא שחיברתם את כל הכבלים לפי הסדר.

1. חזרו על התהליך באמצעות שקעי GPIO הימניים ב-ReSpeaker וב-Wio Terminal. יש להעביר את הכבלים האלה מסביב לכבלים שכבר חיברתם.

    ![ReSpeaker שבו הפינים הימניים מחוברים לפינים הימניים של Wio Terminal](../../../../../translated_images/he/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker שבו הפינים הימניים מחוברים לפינים הימניים של Wio Terminal](../../../../../translated_images/he/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 אם כבלי הגישור שלכם מחוברים לסרטים, הפרידו אותם לשני סרטים. העבירו סרט אחד מכל צד של הכבלים הקיימים.

    > 💁 אפשר להשתמש בסרט דביק כדי לקבע את הפינים במבנה של בלוק וכך למנוע מהם לצאת בזמן חיבורם.
    >
    > ![הפינים מקובעים באמצעות סרט דביק](../../../../../translated_images/he/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. תצטרכו להוסיף רמקול.

    * אם אתם משתמשים ברמקול עם כבל JST, חברו אותו לשקע JST ב-ReSpeaker.

      ![רמקול המחובר ל-ReSpeaker באמצעות כבל JST](../../../../../translated_images/he/respeaker-jst-speaker.a441d177809df945.webp)

    * אם אתם משתמשים ברמקול עם תקע 3.5 מ״מ או באוזניות, חברו אותם לשקע 3.5 מ״מ.

      ![רמקול המחובר ל-ReSpeaker דרך שקע 3.5 מ״מ](../../../../../translated_images/he/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### משימה - הכנת כרטיס SD

1. חברו את כרטיס ה-SD למחשב, באמצעות קורא חיצוני אם אין במחשב חריץ לכרטיס SD.

1. פרמטו את כרטיס ה-SD באמצעות הכלי המתאים במחשב, והקפידו לבחור במערכת הקבצים FAT32 או exFAT.

1. הכניסו את כרטיס ה-SD לחריץ כרטיס ה-SD שבצד שמאל של Wio Terminal, ממש מתחת ללחצן ההפעלה. ודאו שהכרטיס נכנס עד הסוף וננעל בקליק — ייתכן שתצטרכו כלי דק או כרטיס SD אחר כדי לדחוף אותו פנימה עד הסוף.

    ![הכנסת כרטיס SD לחריץ שמתחת למתג ההפעלה](../../../../../translated_images/he/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 כדי להוציא את כרטיס ה-SD, דחפו אותו מעט פנימה והוא יקפוץ החוצה. לשם כך תצטרכו כלי דק, כגון מברג שטוח או כרטיס SD אחר.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->