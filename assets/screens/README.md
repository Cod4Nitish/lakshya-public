# App screenshots (replace the placeholders)

The website shows six screenshots. Each file here is a placeholder WebP. Replace each one with a real
screenshot of **Lakshya Public** (the `pub` build), keeping the **same file name**.

| File | Screen to capture |
|---|---|
| `aaj.webp` | Aaj tab (top of the screen: screen time, steps, water, study) |
| `exam-mode.webp` | Exam mode card / screen (countdown + revision list) |
| `paani-khana.webp` | Water + food (paani / khana) screen |
| `setup-status.webp` | Settings → Setup status card |
| `phone-suraksha.webp` | Phone suraksha result screen |
| `nitish-reminder.webp` | A "Nitish" reminder notification (pull down the notification shade) |

Rules:
- Use a **test / demo phone with demo data only**. No real names, contacts, phone numbers, app names you do not
  want public, GitHub usernames, locations, or anything from the personal Lakshya app.
- Hide the status bar clock / carrier if possible (Android demo mode).
- Portrait, 9:20 ratio (e.g. 720 x 1600). The page shows them at 162 x 360 CSS px, so 720 x 1600 is plenty.
- Convert to WebP at quality ~75, target **< 60 KB each**, e.g.
  `cwebp -q 75 -resize 360 800 in.png -o aaj.webp` (or squoosh.app offline).
- If you change the size ratio, update `width`/`height` in `index.html` to avoid layout shift.
- Optionally also replace `../og-image.png` (1200 x 630, PNG or JPG, < 300 KB) used for link previews.
