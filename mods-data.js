/* ==========================================================
   KrishCraft.minecraft - MODS LIST (yahan se sab cards bante hain)
   ==========================================================

   Naya mod jodna ho to neeche wala TEMPLATE copy karke upar/neeche paste karein.
   Har mod ke beech mein comma (,) zaroor lagayein.
   Quotes " " ke andar ki cheez badalein, quotes na hatayein.
   Poori step-by-step guide: HOW-TO-ADD-MODS.md

   Fields ka matlab:
   - name         : card par bada naam
   - type         : "Add-on", "Behavior Pack", "Resource Pack" (kya hai)
   - edition      : hamesha "Bedrock" (ye site sirf Bedrock ke liye hai)
   - minEngine    : Minecraft version jo card par dikhta hai. Version filter isi se chalta hai.
                    Abhi sab files par "26.62" hai (malik ke kehne par).
   - engineNote   : ab card par nahi dikhta. Khali ("") rakhein.
   - packVersion  : pack ka apna version (manifest.json ke version se, jaise "1.8.0")
   - icon         : card ki photo, images/ folder ka path (video wale card par ye poster frame bhi hai)
   - imageAlt     : photo ka chhota vivran (screen reader ke liye)
   - imagePosition: photo kis hisse par focus kare ("center" ya "center top")
   - video        : (optional) chhota loop video, images/ folder mein, jaise "images/naam.mp4".
                    Muted aur loop chalta hai. Jinke phone par "reduced motion" on ho, unhe sirf photo dikhti hai.
                    Nahi chahiye to khali "" rakhein.
   - description  : chhota vivran. Manifest.json mein jo likha ho, usi ke hisaab se likhein.
   - creator      : creator ka naam, sirf manifest.json mein ho to. Nahi pata to "—" (dash)
   - file         : download file ka path, mods/ folder se (site ki apni file)
   - size         : file ka size, jaise "2.6 MB" (sirf dikhane ke liye)
   - externalUrl  : agar file kisi aur site par hai (Modrinth / CurseForge) to uska link.
                    Nahi to "" (khali). Agar "file" bhari hai to ye use nahi hota.
                    Button par likha aayega "Download on Modrinth" (ya CurseForge wala label).
   - buttonLabel  : (optional) externalUrl wale button ka label. Nahi chahiye to khali "" ya ye line hi na rakhein.
   - source       : original page ka link, agar hai. Nahi to "" (khali)
   - date         : file ki date, YYYY-MM-DD format mein (pack ke andar ki sabse nayi file ki date).
                    Sabse nayi date wala pehle dikhta hai.
   - category     : "Add-ons", "Behavior Packs", "Resource Packs", "Shaders", "Maps", "Other Content"
   - format       : ".mcaddon" ya ".mcpack"

   Ye file site ke andar sirf data hai. Yahan kuch bhi galat ho to page khali dikh sakta hai.
   ========================================================== */

const mods = [

  {
    name: "Villages Plus for Minecraft Bedrock",
    type: "Add-on",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.0.2",
    icon: "images/villages-plus.jpg",
    imageAlt: "Villages Plus ka card image: gulabi sunset mein Minecraft village, Add-On label ke saath",
    imagePosition: "center",
    description: "Minecraft mein bahut saare naye villages add karta hai. Ek file mein normal villages, Classic villages aur Increased rates wale packs hain. Increased rates wala pack original ke saath use na karein.",
    creator: "JERA",
    file: "mods/villages-plus.mcaddon",
    size: "4.8 MB",
    externalUrl: "",
    source: "",
    date: "2026-11-12",
    category: "Add-ons",
    format: ".mcaddon"
  },

  {
    name: "Create mod for Minecraft bedrock",
    type: "Add-on",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.8.0",
    icon: "images/createplus.jpg",
    imageAlt: "Create Bedrock Edition ka screenshot: lakdi ke gears, machines aur chests",
    imagePosition: "center",
    description: "Steel, naye machines aur bahut kuch Create mod ke liye (Bedrock). Ek file mein behavior pack aur resource pack dono hain.",
    creator: "ERYILMAZ",
    file: "mods/createplus.mcaddon",
    size: "2.6 MB",
    externalUrl: "",
    source: "",
    date: "2026-11-01",
    category: "Add-ons",
    format: ".mcaddon"
  },

  {
    name: "Auto Enchantment for Minecraft Bedrock",
    type: "Behavior Pack",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.1.0",
    icon: "images/auto-enchantment.jpg",
    imageAlt: "Auto Enchantment ka artwork: enchanted talwar, pickaxe, bow aur magic book",
    imagePosition: "center",
    description: "Weapons, spears (Lunge), tools aur armor (Thorns) par max-level enchantments apne aap lag jaate hain. Game ke andar menu se Silk Touch aur No Silk Touch choose kar sakte hain.",
    creator: "EverGlint Creator",
    file: "mods/auto-enchantment.mcpack",
    size: "39 KB",
    externalUrl: "",
    source: "",
    date: "2026-10-25",
    category: "Behavior Packs",
    format: ".mcpack"
  },

  {
    name: "Senpai Spider PvP Texture Pack for Minecraft Bedrock",
    type: "Resource Pack",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.0.0",
    icon: "images/senpai-spider.jpg",
    imageAlt: "SenpaiSpider ka character art: crown wala character, neeli aur baingani raushni mein",
    imagePosition: "center top",
    description: "SenpaiSpider 2M PvP ka Bedrock texture pack. Textures aur kuch particle effects is pack mein hain.",
    creator: "NotFoxyPie (original), VortexSpiky (Bedrock edit)",
    file: "mods/senpai-spider-pvp.mcpack",
    size: "481 KB",
    externalUrl: "",
    source: "",
    date: "2026-10-23",
    category: "Resource Packs",
    format: ".mcpack"
  },

  {
    name: "Real Graphics V1 Shader for Minecraft Bedrock",
    type: "Resource Pack",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.0.0",
    icon: "images/real-graphics-image.jpg",
    imageAlt: "Real Graphics V1 ka banner: Minecraft ka jungle scene, dhundli roshni aur bada Real Graphics V1 likha hua",
    imagePosition: "center",
    description: "Real Graphics v1 shader pack. Isme fog settings, particles aur block textures ke changes hain.",
    creator: "XYZDeveloper",
    file: "mods/real-graphics-v1.mcpack",
    size: "6.8 MB",
    externalUrl: "",
    source: "",
    date: "2026-12-22",
    category: "Shaders",
    format: ".mcpack"
  },

  {
    name: "SFRD Shader for Minecraft Bedrock",
    type: "Resource Pack",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.2.0",
    icon: "images/sfrd-image.jpg",
    imageAlt: "SFRD Shader ka comparison: Minecraft Bedrock Edition ka subah jaisa aur raat jaisa sky, SFRD aur Shader likha hua",
    imagePosition: "center",
    description: "SFRD Shader v1.2 shader pack. Manifest mein likha hai: 'Shader For Render Dragon Support'. Isme fog settings aur block textures ke changes hain.",
    creator: "GuaNbWoi",
    file: "mods/sfrd-shader.mcpack",
    size: "6.2 MB",
    externalUrl: "",
    source: "",
    date: "2026-12-22",
    category: "Shaders",
    format: ".mcpack"
  },

  {
    name: "Actions & Stuff Texture Pack for Minecraft Bedrock",
    type: "Resource Pack",
    edition: "Bedrock",
    minEngine: "26.62",
    engineNote: "",
    packVersion: "1.1.24",
    icon: "images/actions-and-stuff.jpg",
    imageAlt: "Actions & Stuff ka banner: bada peela 'ACTIONS & STUFF' likha hai, neeche cat aur murgi, dono taraf Minecraft characters",
    imagePosition: "center",
    description: "Oreville Studios ka Bedrock pack. Players aur mobs ke liye naye animations aur 3D item models isme hain. Ye paid pack hai, Marketplace pe milega.",
    creator: "Oreville Studios Ltd",
    file: "",
    size: "21 MB",
    externalUrl: "https://www.minecraft.net/en-us/marketplace/pdp/oreville-studios/actions--stuff-1.13/61c7a786-d7ad-49e0-a710-817121cd9795",
    buttonLabel: "Download",
    source: "",
    date: "2025-12-24",
    category: "Resource Packs",
    format: ".mcpack"
  }

  /* ----------------------------------------------------------
     TEMPLATE (naya mod jodne ke liye neeche ka poora block copy karein,
     upar wale mods ki list mein paste karein, aur sab values badal dein.
     Ye dash-line wala poora hissa copy na karein.)

  {
    name: "Mod ka naam",
    type: "Add-on",                      // ya "Behavior Pack" / "Resource Pack"
    edition: "Bedrock",                  // ise mat badlein
    minEngine: "1.21.0",                 // manifest.json ka min_engine_version
    engineNote: "",                      // extra version ka note, nahi to ""
    packVersion: "1.0.0",                // manifest.json ka version
    icon: "images/naam.jpg",             // photo images/ folder mein
    imageAlt: "Photo ka chhota vivran",
    imagePosition: "center",             // ya "center top"
    video: "",                           // optional: chhota loop video (images/ mein), nahi to ""
    description: "Mod kya karta hai, simple shabdon mein.",
    creator: "—",                        // manifest.json mein naam ho to wahi, nahi to "—"
    file: "mods/naam.mcaddon",           // file mods/ folder mein
    size: "3.0 MB",
    externalUrl: "",                     // Modrinth / CurseForge ka link, nahi to ""
    source: "",                          // original page, nahi to ""
    date: "2026-12-22",                  // YYYY-MM-DD
    category: "Add-ons",                 // ya "Behavior Packs", "Resource Packs", "Shaders", "Maps", "Other Content"
    format: ".mcaddon"                   // ya ".mcpack"
  },

  ---------------------------------------------------------- */

  /* FUTURE (abhi site par nahi hai, sirf yaad ke liye):
     rating, featured, popular, gallery, version history, creator profile.
     Inke liye pehle ek database chahiye, dekhein README.md */

];
