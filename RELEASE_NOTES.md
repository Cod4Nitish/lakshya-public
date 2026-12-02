# Release notes

## v1.6.0 (beta)

- Date: 2 December 2026
- APK: `LakshyaPublic.apk` · size: 3.8 MB (3,840,515 bytes) · Android 8.0 ya naya
- SHA-256: `d925cf9a61686cc7ffcc060ac270ed9972449bd0e6618ef1960b64ffa4fa4bd7`
- Install kaise karein (step by step): https://github.com/Cod4Nitish/lakshya-public/blob/main/INSTALL.md

Is release me badla (1.6.0):
- **Naya design:** saaf, kam text wala UI; Aaj pe ek "Abhi zaroori" card, summary tiles aur kadam card.
- **Padhai:** exam date sheet (Hinglish dates), agla paper, Dobara padho (revision), Taiyaari, chhota session, doubt diary, practice + mock, Padho notebook.
- **Health + Madad:** Madad card Health ke upar; helplines (112, 181, 1930, 14416), blackmail / account security / UPI help; aaj ki exercise.
- **Search:** poore app me khojo (Hinglish shabd bhi chalte hain).
- **Settings:** 7 tiles, har ek pe abhi ka status.
- **Free AI + Lakshya code:** code daalo to extra cheezein khulti hain.
- **Updates ab mobile data pe bhi** (15 MB tak); focus session ke beech kabhi nahi.
- **Permissions ek hi jagah:** "Sab chalu karo (1 baar)". Android 11 pe beech me app band hone wali dikkat theek ki; "Install unknown apps" ab sirf update aane pe poocha jaata hai.
- Aapka data sirf aapke phone pe; update me kuch nahi jaata. 1.5.4 ke upar install karo: data bacha rahega.

## v1.5.4 (beta)

> **Beta:** testing chal rahi hai; jo dikkat milegi uska fix agle update me. Koi dikkat mile to app me Settings → Help → "Problem batao" ya GitHub Issue.

- Date: 1 December 2026
- APK: `LakshyaPublic.apk` · size: 3.3 MB (3,278,328 bytes) · Android 8.0 ya naya
- SHA-256: `d95b1d86bcd040e1a62b53448c5666661482810723150266df07d51c33d2bd97`
- Install kaise karein (step by step): https://github.com/Cod4Nitish/lakshya-public/blob/main/INSTALL.md

Is release me badla (1.5.4):
- **App ab khud update hota hai:** app is website ki `release.json` (https://cod4nitish.github.io/lakshya-public/release.json) se naya version dekhta hai aur APK GitHub Releases se download karta hai. Default me sirf Wi-Fi pe.
- **Install se pehle poori jaanch:** file ka SHA-256 aur size, package naam, version pehle se bada, aur signing certificate wahi jo aapke app ka hai. Kuch bhi galat = file delete, install nahi.
- **Install Android ke apne installer se hota hai:** Android 8–11 pe har update pe Android ka apna "Update?" dialog aata hai, "Install" dabao. Android 12+ pe pehle self-update ke baad agle updates bina dialog ke ho jaate hain.
- **Kabhi focus session ya exam slot ke beech me nahi:** update tab tak rukta hai.
- **Band kar sakte ho:** Settings → Updates me auto-update off karo (phir app sirf batayega ki naya version aaya hai). "Sirf Wi-Fi" bhi wahin.
- **Nayi permission: "Install unknown apps"** (REQUEST_INSTALL_PACKAGES), sirf Lakshya ke apne update install karne ke liye. Ek baar allow karna hota hai.
- Update me aapka koi personal data nahi jaata: sirf download hote hain.
- **"Aapse kaise baat karein"** ab icon ke saath: Ladki (Female) / Ladka (Male) / Nahi batana (Neutral).
- **Focus lock theek kiya:** kabhi kabhi social app block nahi hota tha, ya block screen Lakshya ke upar atki reh jaati thi.
- Agar pehle app sirf notification / widget se khola tha aur setup poora nahi kiya tha, to update ke baad setup (consent) screen ek baar dikhegi. Data bacha rahega.
- 1.5.3 ke upar install karo: aapka data bacha rahega.

Kya hai:
- **Aaj**: day score, streak, focus timer, screen time, kadam, paani aur padhai ek nazar me
- **Screen time + distraction**: har app ka time, phone kitni baar khola, focus lock aur app limits (optional)
- **Kadam (steps)**: phone ke sensor se, watch zaroori nahi; Health Connect optional
- **Paani / khana**: glass jodo, meal log karo, roz ka target
- **Padhai**: auto-track, exam mode (date sheet, countdown, revision plan), timetable, tuition schedule
- **Nitish reminders**: dost jaise Hinglish reminders; naam / tone badlo ya band karo
- **Goals, Level, Mission**: Diploma CS, govt exams, padhai, fitness, digital detox, custom
- **Connections**: GitHub, Codeforces, apne trackers
- **PDF / PPT / DOCX viewer**, **Phone suraksha** (chhupe hue / tracking apps ki jaanch, phone pe hi), optional AI
- **Khud update** (Settings → Updates se band kar sakte ho)
- Saara data sirf aapke phone pe: koi account, analytics ya ads nahi

Update kaise: **1.5.3 se 1.5.4 ek baar haath se** karna hai (1.5.3 me self-updater nahi hai): naya APK purane ke upar install karo, uninstall mat karo, data bacha rahega. Uske baad ke updates app khud laayega.

File check: Windows `certutil -hashfile LakshyaPublic.apk SHA256`, Linux / Mac `sha256sum LakshyaPublic.apk`.

## v1.5.3 Lite (beta)

> **Beta:** testing chal rahi hai; jo dikkat milegi uska fix agle update me. Koi dikkat mile to app me Settings → Help → "Problem batao" ya GitHub Issue. Fix aate hi app khud update batayega.

- Date: 1 December 2026
- APK: `LakshyaPublic.apk` · size: 3.3 MB (3,261,840 bytes) · Android 8.0 ya naya
- SHA-256: `21d16638897d4111b9620201df4e39886f08810d15bf83fa93281d17908dc14d`
- Install kaise karein (step by step): https://github.com/Cod4Nitish/lakshya-public/blob/main/INSTALL.md

Is release me badla (1.5.3 Lite):
- **Play Protect ki rukawat ki wajah hatayi:** call log, Accessibility aur Notification access wale optional modules hata diye. Inhi ki wajah se Google Play Protect kuch phones pe install rok raha tha.
- Iska asar: reels / feed ka alag time ab nahi dikhega (Instagram / YouTube ka kul screen time pehle jaisa milta rahega); gaana / call chal raha hai wali pehchaan ab sirf phone ki audio mode se; calls ka time (Baat-cheet) module nahi.
- 1.5.2 ke AI fixes bhi isme hain (naye default models, saaf error message).
- 1.5.2 ke upar install karo: aapka data bacha rahega.

Kya hai:
- **Aaj**: day score, streak, focus timer, screen time, kadam, paani aur padhai ek nazar me
- **Screen time + distraction**: har app ka time, phone kitni baar khola, focus lock aur app limits (optional)
- **Kadam (steps)**: phone ke sensor se, watch zaroori nahi; Health Connect optional
- **Paani / khana**: glass jodo, meal log karo, roz ka target
- **Padhai**: auto-track, exam mode (date sheet, countdown, revision plan), timetable, tuition schedule
- **Nitish reminders**: dost jaise Hinglish reminders; naam / tone badlo ya band karo
- **Goals, Level, Mission**: Diploma CS, govt exams, padhai, fitness, digital detox, custom
- **Connections**: GitHub, Codeforces, apne trackers
- **PDF / PPT / DOCX viewer**, **Phone suraksha** (chhupe hue / tracking apps ki jaanch, phone pe hi), optional AI (sirf aapki apni key se)
- Saara data sirf aapke phone pe: koi account, server, analytics ya ads nahi

Update kaise: aage ke updates app ke andar aayenge (Settings → Help). Naya APK purane ke upar install karo, data bacha rahega.

File check: Windows `certutil -hashfile LakshyaPublic.apk SHA256`, Linux / Mac `sha256sum LakshyaPublic.apk`.
