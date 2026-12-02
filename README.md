# Lakshya Public: Track · Seekho · Badho

[![Release](https://img.shields.io/github/v/release/Cod4Nitish/lakshya-public?include_prereleases&label=release)](https://github.com/Cod4Nitish/lakshya-public/releases/latest)
![Android 8.0+](https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/badge/license-All%20rights%20reserved-lightgrey)](LICENSE)
[![Website](https://img.shields.io/badge/website-live-0A66C2)](https://cod4nitish.github.io/lakshya-public/)

Lakshya Public ek free Android app hai: screen time, kadam (steps), paani-khana, padhai, exam mode aur aapke goals, sab ek jagah. **Saara data sirf aapke phone pe rehta hai.**

*A free Android app for screen time, steps, water and food, study, exam prep and goals. All data stays on your phone.*

Website: https://cod4nitish.github.io/lakshya-public/

<!-- TODO: add app screenshots here once the placeholder WebPs in assets/screens/ are replaced with real captures (see assets/screens/README.md). -->

## Download

**[LakshyaPublic.apk download karo](https://github.com/Cod4Nitish/lakshya-public/releases/latest/download/LakshyaPublic.apk)** (latest version)

- Android 8.0 ya naya, size ~3.8 MB (v1.6.0)
- Purane versions: [Releases](https://github.com/Cod4Nitish/lakshya-public/releases) · kya badla: [RELEASE_NOTES.md](RELEASE_NOTES.md)
- Install kaise karein (Hinglish, step by step): [INSTALL.md](INSTALL.md)
- Update: 1.5.4 se app khud update hota hai (Settings → Updates se band kar sakte ho); 1.6.0 se mobile data pe bhi (15 MB tak), focus session ke beech kabhi nahi. 1.5.3 se 1.5.4 ek baar haath se: naya APK purane ke upar install karo, data bacha rahega.

## Kya karta hai

- Screen time har app ka, phone kitni baar khola, distraction score, focus timer
- Phone ke sensor se step counter (watch zaroori nahi)
- Paani / khana log, roz ka target
- Padhai ke minute auto-track, exam mode (countdown + revision), hafte ka timetable
- Tuition schedule, dost jaise "Nitish reminders" (naam / tone badal sakte ho, ya band karo)
- Goals, Level, Mission: Diploma CS, govt exams (SSC, Bank, Railway, State PSC), padhai, fitness, digital detox, custom
- Connections: GitHub, Codeforces, apne trackers
- PDF / PPT / DOCX viewer
- Phone suraksha: chhupe hue / tracking apps ki jaanch, phone pe hi
- Optional AI, sirf aapki apni API key se
- Khud update: naya version GitHub Releases se, SHA-256 + signature check ke baad, Android ke installer se (focus / exam ke beech kabhi nahi)
- "Aapse kaise baat karein": Ladki (Female) / Ladka (Male) / Nahi batana (Neutral)
- Halke phones aur 4G ke liye bana

## Privacy (saar)

- Data phone pe hi. Koi account nahi, koi Lakshya server nahi, koi analytics / ads / tracker nahi.
- Internet sirf 4 kaam: aapka AI provider (aapki key + consent, sirf summary numbers / chuna hua text), update check + naye APK ka download (is website + GitHub Releases, sirf download), signed content update (is website se, sirf download), aur Connections jo aap jodo.
- Keys / token Android Keystore me encrypted.
- Export (JSON / CSV / HTML report) aur "Saara data delete karo" kabhi bhi.

Poori policy: [PRIVACY.md](PRIVACY.md) · [privacy page](https://cod4nitish.github.io/lakshya-public/privacy.html)

## Problem ya idea?

- App me: **Settings → Help → Problem batao** (report pehle aap dekhte ho, phir khud share karte ho)
- Ya [GitHub Issue kholo](https://github.com/Cod4Nitish/lakshya-public/issues). Issues **public** hain: naam, phone number ya personal screenshot mat daalo.
- Security issue: [SECURITY.md](SECURITY.md)

## Is repo me kya hai

App ka source code yahan nahi hai. Ye repo website aur release channel hai:

| Path | Kaam |
|---|---|
| `index.html`, `privacy.html`, `padho/` | Website (GitHub Pages) |
| `release.json` | Latest version, size, SHA-256 aur signer: app isi se update check karta hai |
| `content/` | Signed content pack (`pack.json` + `pack.sig`): syllabus, tips, goal templates |
| `assets/` | Icons, site CSS, screenshots |
| `INSTALL.md`, `PRIVACY.md`, `RELEASE_NOTES.md` | Install guide, privacy policy, release notes |

## License

All rights reserved. Dekho [LICENSE](LICENSE).

---

powered by Nitish · co-powered by Shivani
