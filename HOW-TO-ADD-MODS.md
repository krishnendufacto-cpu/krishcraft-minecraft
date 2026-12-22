# Naya mod kaise jodein (Hinglish guide)

Ye guide Android phone, Acode app aur GitHub browser ke liye hai.

## Pehle ye jaan lein

- Ek file (mod ya pack) = ek `.mcaddon` ya `.mcpack` file.
- Ek photo = `images/` folder mein.
- Site ki list `mods-data.js` file se banti hai. Yahan ek naya block copy karke values badalni hain.
- GitHub ke browser upload mein **ek file 25 MB se badi nahi honi chahiye**. GitHub par kisi bhi file ki **hard limit 100 MB** hai.
- 25 MB se badi file ke liye neeche "Bahut badi file" wala section dekhein.

## Step 1: File ka naam chhota aur saaf rakhein

Spaces ki jagah `-` lagayein, jaise `villages-plus.mcaddon`. Capital letters avoid karein.

## Step 2: Mod file `mods/` folder mein daalein

- GitHub repository kholein, phir `mods` folder par tap karein.
- **Add file > Upload files** dabayein, file chunein, phir **Commit changes** dabayein.
- Phone par upload page thoda tricky ho sakta hai. Chrome mein menu se **Desktop site** chunein, phir try karein.

## Step 3: Photo `images/` folder mein daalein

Upar wale jaisa hi karein, bas `images` folder mein. Photo ka size chhota rakhein (lagbhag 1280 px chauda, jpg).

## Step 4: `mods-data.js` mein naya block jodein

1. `mods-data.js` file kholein (Acode mein ya GitHub par pencil icon se).
2. File ke neeche wale **TEMPLATE** wala poora block copy karein (`{` se `}` tak).
3. Upar wale mods ke block ke baad paste karein. Dono ke beech **comma (,)** zaroor lagayein.
4. Values badlein. Quotes `" "` ke andar ki cheez badalein, quotes na hatayein.

Kaam ki values ka matlab:

| Field | Kya likhein |
| --- | --- |
| name | Card par dikhne wala naam |
| type | "Add-on", "Behavior Pack" ya "Resource Pack" |
| minEngine | Minecraft version jo card par dikhta hai aur version filter mein chalta hai. Abhi sab files par `26.62` hai (malik ke kehne par) |
| packVersion | Pack ka version (manifest.json mein `version`) |
| icon | `images/photo-naam.jpg` |
| video | (optional) chhota loop video, jaise `images/naam.mp4`. Muted aur loop chalta hai. Nahi chahiye to `""` (khali) rakhein |
| creator | Creator ka naam, sirf agar manifest.json mein ho. Nahi to `"—"` |
| file | `mods/file-naam.mcaddon` |
| size | Jaise `"3.0 MB"` |
| date | `2026-12-22` jaisa format (YYYY-MM-DD) |
| category | "Add-ons", "Behavior Packs", "Resource Packs", "Shaders", "Maps", "Other Content" |
| format | `".mcaddon"` ya `".mcpack"` |

**Zaroori:** creator aur description wahi likhein jo pack ki manifest.json file mein likha hai. Kuch bhi andaaza se na likhein.

**Shaders:** category `Shaders` chunein, format `.mcpack`. Type wahi rakhein jo manifest.json mein ho (shader packs ke manifest mein `resources` hota hai, isliye type `Resource Pack`). Video wala card ho to `video` mein `.mp4` ka path likhein aur `icon` mein uska poster photo.

## Step 5: Save aur Commit karein

- Acode mein: file save karein, phir GitHub wale folder mein changes bhejein.
- GitHub browser mein: file ke upar **pencil** icon > changes karein > **Commit changes**.
- 1-2 minute baad site refresh karein. Naya card dikhna chahiye.

## Agar page khali dikhe

Iska matlab `mods-data.js` mein koi comma, quote ya bracket galat hai.

- Har block ke baad comma ho (aakhri block ke baad nahi).
- Har `"` ka jodi wala `"` ho.
- Ek naya block jodne se pehle purana wala copy karke rakh lein. Galti ho to wahi wapas paste karein.

## Bahut badi file (25 MB se upar)

1. Repository ke right side mein **Releases** kholein, phir **Create a new release** dabayein.
2. File ko release ke **Attach binaries** wale hisse mein upload karein (bade files chal jaati hain), phir **Publish release**.
3. Upload hone ke baad file par right-click karke link copy karein. Wo link ek `https://github.com/...` jaisa hoga.
4. `mods-data.js` mein `file` ki jagah `externalUrl` mein ye link likhein, aur `file: ""` khali rakhein.
   Button par "Download on ..." jaisa label apne aap aayega, aur link naye tab mein khulega.

## Bina file ke site par dikhana

`file` aur `externalUrl` dono `""` (khali) rakhein. Card par "Jaldi aayega" aayega.
