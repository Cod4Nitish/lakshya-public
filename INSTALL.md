# Lakshya Public install kaise karein

Zaroorat: Android 8.0 ya naya, ~3.3 MB jagah. Internet sirf download ke liye.

1. **Download karo**: [LakshyaPublic.apk](https://github.com/Cod4Nitish/lakshya-public/releases/latest/download/LakshyaPublic.apk). Chrome "file harmful ho sakti hai" bole to **Download anyway** (Play Store ke bahar ki har APK pe ye aata hai).
2. **Unknown apps install allow karo** (ek baar): Settings → Apps → Chrome → Install unknown apps → "Allow from this source" on. Kai phones khud poochh lete hain: "Settings" dabao aur on karo.
3. **APK kholo**: notification me file dabao, ya Files → Downloads me "LakshyaPublic.apk".
4. **Install dabao**. Play Protect poochhe to "More details → Install anyway". Phir **Open**.
5. **Pehli baar ka setup**: apna goal chuno, permissions ka kaam padho. Har permission optional hai; kam se kam **Usage access** aur **Notifications** do.
6. **Background me chalne do** (neeche apna phone dekho). App me **Setup status** batata hai kya baaki hai.

## Phone ke hisaab se background setting

**realme / OPPO**: Settings → Apps → App management → Lakshya Public → Battery usage → "Allow background activity" + "Allow auto launch" on. Recent apps me app ko lock karo.

**Xiaomi / Redmi / POCO**: Settings → Apps → Manage apps → Lakshya Public → Autostart on, Battery saver → "No restrictions". Recent apps me card long-press karke lock karo.

**Samsung**: Settings → Apps → Lakshya Public → Battery → "Unrestricted". Settings → Battery → Background usage limits: "Sleeping apps" se hatao / "Never sleeping apps" me daalo.

**Baaki phones**: App info → Battery → "Unrestricted" / "Don't optimise", auto-start ho to on. Guide: https://dontkillmyapp.com/

## Update

Naya APK purane ke upar install karo (uninstall mat karo), data bacha rahega. App khud batata hai jab naya version aaye (Settings → Help me abhi check bhi kar sakte ho).

## File check (optional)

Har release ke notes me APK ka SHA-256 hota hai. Windows: `certutil -hashfile LakshyaPublic.apk SHA256`, Linux / Mac: `sha256sum LakshyaPublic.apk`.
