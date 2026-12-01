# Lakshya Public: privacy policy

Last updated: 1 December 2026 · App version 1.5.4 aur uske baad
Web version: https://cod4nitish.github.io/lakshya-public/privacy.html

**Saar:** Lakshya Public aapka data aapke phone pe hi rakhta hai. Koi account nahi, koi Lakshya server nahi, koi analytics, ads ya tracker nahi. Internet sirf 4 kaamon ke liye: apni key se AI (aapki marzi pe), update check aur naye APK ka download, signed content update, aur Connections (agar aap jodo).

## 1. Kaunsa data banta hai (sirf phone pe)
- Screen time: app-wise time, phone kitni baar khola, raat ka use, distraction score
- Kadam; Health Connect se steps / neend / exercise / calories / heart rate / SpO2 / weight / paani / khana (aapki ijazat se)
- Paani, khana, focus timer, padhai ke minute (study apps, document viewer, timer)
- Goals, Level, exam dates, tuition slots, apne trackers
- Phone suraksha ka result
- Chhota app log / crash log (bina personal data ke), sirf "Problem batao" me aapke share karne pe jaata hai

## 2. Data kahan rehta hai
- App ke private storage me, sirf aapke phone pe. Koi server ya cloud copy nahi.
- Version 1.5.3 se app call log, Accessibility ya Notification access nahi maangta (ye modules hata diye gaye).

## 3. Internet kab use hota hai
Sirf in 4 cases me, seedha us service ko:
- **AI (optional):** aapki apni key (OpenAI-compatible, Anthropic, Gemini) + consent, sirf aapke tap pe (ya aapka schedule). Summary me sirf numbers (~4 KB); "AI se samjhao" me sirf chuna hua paragraph (max 4 000 akshar, file ka naam nahi); date sheet ki photo sirf aapke tap pe (choti karke, jodne se pehle aap check karte ho); flashcards me sirf subject + topic. App timeline, contacts, calls, notes, app list kabhi nahi. "Kya bheja" log dikhta hai. "AI sirf Wi-Fi pe" option. Provider apni privacy policy ke hisaab se handle karta hai.
- **App update (check + download):** app is website ki `release.json` (https://cod4nitish.github.io/lakshya-public/release.json) se naya version dekhta hai (har 6 ghante me max ek baar, ya aapke "Naya version check karo" pe), aur naya APK GitHub Releases se download karta hai (default sirf Wi-Fi pe). Sirf download, aapka koi data nahi jaata. Install se pehle SHA-256, size, package naam, bada version aur wahi signing certificate check hota hai; kuch galat = file delete. Settings → Updates me band kar sakte ho.
- **Content update:** din me max ek baar is website (GitHub Pages) se signed content pack (lists, persona lines, syllabus fixes, Phone suraksha list). Sirf GET, aapka koi data nahi jaata; signature galat = pack use nahi hota.
- **Connections (optional):** consent ke baad GitHub / Codeforces ki API se aapki activity (sirf username / handle, GitHub ke liye optional read-only token). Disconnect = us ka data phone se delete.

In requests me aapka IP address us service ko dikhta hai, jaise har internet request me.

## 4. Keys aur token
Android Keystore (AES-GCM) se encrypted, phone pe. Export, log ya report me kabhi nahi. Settings se kabhi bhi hatao.

## 5. Phone suraksha
Phone ke apps ki list (naam, icon hai ya nahi, kahan se install hua, kaunsi ijazat hai) phone pe hi check hoti hai, taaki chhupe hue ya jasoosi (tracking) apps pakde ja sakein. Ye list kahin nahi bheji jaati, kisi AI ko nahi jaati, export me nahi aati. App khud kuch uninstall nahi karta.

Agar aapko shak hai ki koi aap pe nazar rakh raha hai: app hatane se us insaan ko pata chal sakta hai. Pehle kisi bharosemand insaan se baat karein. Bharat me madad: women helpline 181, emergency 112.

## 6. Permissions
Har permission optional hai aur setup me samjhayi jaati hai. List: https://cod4nitish.github.io/lakshya-public/#privacy

| Permission | Kyun |
|---|---|
| Usage access | App-wise screen time, unlocks |
| Notifications | Reminders, nudges, Phone suraksha alerts |
| Physical activity | Step sensor se kadam |
| Health Connect | Steps / neend / exercise / calories / heart rate / resting heart rate / SpO2 / weight / paani / khana padhna; paani / khana likhna; purana + background padhna (sab optional, jo aap allow karo) |
| Saare apps ki list (QUERY_ALL_PACKAGES) | Sirf Phone suraksha jaanch (phone pe hi) |
| Display over other apps | Travel mode / focus lock / app limit ki block screen (optional) |
| Internet + network state | Sirf section 3 ke 4 kaam |
| Install unknown apps (REQUEST_INSTALL_PACKAGES) | Sirf Lakshya ke apne update install karna, Android ke installer se. Ek baar allow karna hota hai. Auto-update off ho to use nahi hota |
| Alarm app kholna (SET_ALARM) | Sone ke time pe alarm sujhaav; alarm aap khud save karte ho |
| Startup, battery, foreground service, exact alarm, wake lock | Restart ke baad tracking, focus timer, travel mode, pedometer, time pe reminders |
| Uninstall request | Aapke tap pe system ka "Uninstall?" dialog |

## 7. Export, backup, delete
- Export: JSON / CSV / hafte ki HTML report, Android share sheet se jahan aap chaho.
- Delete: Settings → "Saara data delete karo" (data, keys, token sab).
- Uninstall: Android app ka saara data mita deta hai (aapke export kiye files chhod ke).

## 8. Website
GitHub Pages pe; koi cookie, analytics, tracker ya bahar ka font / script nahi. GitHub server logs (jaise IP) rakh sakta hai: [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## 9. GitHub Issues
Public hain. Naam, phone number ya personal screenshot mat daalein.

## 10. Bachche
App kisi ka personal data collect ya bahar nahi bhejta. Chhote bachche parents ke saath use karein.

## 11. Badlaav
Policy badli to yahan nayi date ke saath, aur release notes me.

## 12. Credits
Phone suraksha stalkerware list: Echap "stalkerware-indicators", CC BY 4.0.

Sawaal: [GitHub Issues](https://github.com/Cod4Nitish/lakshya-public/issues) (public).
