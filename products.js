// ─── נתוני מוצרים ──────────────────────────────────────────────────────────
const products = [
  // ── סמארטפונים ──
  {
    id: 1, category: "סמארטפון", brand: "Apple", badge: "new",
    name: "Apple iPhone 17e 256GB",
    img: "imgs/iphone_17e.webp",
    images: ["imgs/iphone_17e.webp", "imgs/iphone_17e.svg"],
    shortDesc: "256GB · יבואן רשמי · זמין במלאי",
    fullDesc: "ה-iPhone 17e מציג את שבב A18, מצלמה משופרת ועיצוב מוחלק. יבואן רשמי Apple ישראל, זמין במלאי.",
    price: 2560, oldPrice: null,
    connectivity: ["5G", "Wi-Fi 6E", "NFC", "Bluetooth 5.3"],
    screenSize: '6.1"', storage: "256GB",
    specs: {
      "אחסון": "256GB",
      "מסך": "6.1\" Super Retina XDR",
      "מעבד": "Apple A18",
      "מצלמה": "48MP",
      "מערכת הפעלה": "iOS 18",
      "כרטיס SIM": "eSIM",
      "יבואן": "רשמי"
    },
    rating: 4.8, reviews: 124, inStock: true
  },
  {
    id: 2, category: "סמארטפון", brand: "Apple", badge: "hot",
    name: "Apple iPhone 17 256GB",
    img: "imgs/iphone_17.jpg",
    images: ["imgs/iphone_17.jpg", "imgs/iphone_17.svg"],
    shortDesc: "256GB · מסך 6.1\" · A18 Pro · יבואן רשמי",
    fullDesc: "ה-iPhone 17 עם שבב A18 Pro, מצלמה 48MP משופרת ועיצוב חדשני. זמין בצבעים מגוונים. יבואן רשמי Apple ישראל.",
    price: 3140, oldPrice: 3490,
    connectivity: ["5G", "Wi-Fi 7", "NFC", "Bluetooth 5.3", "UWB"],
    screenSize: '6.1"', storage: "256GB",
    specs: {
      "אחסון": "256GB",
      "מסך": "6.1\" Super Retina XDR 120Hz",
      "מעבד": "Apple A18 Pro",
      "מצלמה": "48MP + 12MP Ultra Wide",
      "מערכת הפעלה": "iOS 18",
      "כרטיס SIM": "eSIM",
      "יבואן": "רשמי"
    },
    rating: 4.9, reviews: 213, inStock: true
  },
  {
    id: 3, category: "סמארטפון", brand: "Apple", badge: "new",
    name: "Apple iPhone Air 256GB",
    img: "imgs/iphone_air.jpg",
    images: ["imgs/iphone_air.jpg", "imgs/iphone_air.svg"],
    shortDesc: "256GB · 6.5\" · הדק בהיסטוריה של Apple",
    fullDesc: "ה-iPhone Air הוא הטלפון הדק ביותר ש-Apple יצרה אי פעם. מסך 6.5\", שבב A18 ועיצוב אלגנטי שלא תשכחו.",
    price: 3380, oldPrice: null,
    connectivity: ["5G", "Wi-Fi 7", "NFC", "Bluetooth 5.3", "UWB"],
    screenSize: '6.5"', storage: "256GB",
    specs: {
      "אחסון": "256GB",
      "מסך": "6.5\" Super Retina XDR",
      "מעבד": "Apple A18",
      "עובי": "5.5 מ\"מ בלבד",
      "מערכת הפעלה": "iOS 18",
      "כרטיס SIM": "eSIM",
      "יבואן": "רשמי"
    },
    rating: 4.8, reviews: 87, inStock: true
  },
  {
    id: 4, category: "סמארטפון", brand: "Samsung", badge: "new",
    name: "Samsung Galaxy S26 256GB",
    img: "imgs/galaxy_s26.webp",
    images: ["imgs/galaxy_s26.webp", "imgs/galaxy_s26.svg"],
    shortDesc: "256GB · 12GB RAM · SM-S942BDS · יבואן רשמי",
    fullDesc: "ה-Galaxy S26 מגיע עם מעבד Snapdragon 8 Elite, מסך Dynamic AMOLED 6.2\" ו-12GB RAM. יבואן רשמי סמסונג ישראל.",
    price: 2780, oldPrice: null,
    connectivity: ["5G", "Wi-Fi 7", "NFC", "Bluetooth 5.4"],
    screenSize: '6.2"', storage: "256GB",
    specs: {
      "דגם": "SM-S942BDS",
      "אחסון": "256GB",
      "זיכרון": "12GB RAM",
      "מסך": "6.2\" Dynamic AMOLED 120Hz",
      "מעבד": "Snapdragon 8 Elite",
      "מצלמה": "50MP + 12MP + 10MP",
      "יבואן": "רשמי"
    },
    rating: 4.8, reviews: 156, inStock: true
  },
  {
    id: 5, category: "סמארטפון", brand: "Samsung", badge: "hot",
    name: "Samsung Galaxy S26 Ultra 256GB",
    img: "imgs/galaxy_s26_ultra.webp",
    images: ["imgs/galaxy_s26_ultra.webp", "imgs/galaxy_s26_ultra.svg"],
    shortDesc: "256GB · 12GB RAM · S Pen · יבואן רשמי",
    fullDesc: "ה-Galaxy S26 Ultra — הפסגה של Samsung. S Pen משולב, מצלמה 200MP, מסך 6.9\" QHD+ ו-12GB RAM. יבואן רשמי.",
    price: 4060, oldPrice: null,
    connectivity: ["5G", "Wi-Fi 7", "NFC", "Bluetooth 5.4", "UWB"],
    screenSize: '6.9"', storage: "256GB",
    specs: {
      "דגם": "SM-S948BDS",
      "אחסון": "256GB",
      "זיכרון": "12GB RAM",
      "מסך": "6.9\" QHD+ Dynamic AMOLED 120Hz",
      "מעבד": "Snapdragon 8 Elite",
      "מצלמה": "200MP + 50MP + 10MP + 12MP",
      "יבואן": "רשמי"
    },
    rating: 4.9, reviews: 98, inStock: true
  },
  // ── מחשבים ניידים ──
  {
    id: 6, category: "מחשב נייד", brand: "Apple", badge: null,
    name: "Apple MacBook Air 13.6\" M2 256GB",
    img: "imgs/macbook_air_m2.jpg",
    shortDesc: "M2 · 16GB RAM · 256GB · 13.6\" Liquid Retina",
    fullDesc: "ה-MacBook Air עם שבב M2, 16GB RAM ומסך Liquid Retina 13.6\". קל, שקט לחלוטין ועם סוללה של עד 18 שעות.",
    price: 3360, oldPrice: null,
    connectivity: ["Wi-Fi 6", "Bluetooth 5.0", "USB-C x2", "MagSafe 3"],
    screenSize: '13.6"', storage: "256GB",
    specs: {
      "מסך": "13.6\" Liquid Retina 2560×1664",
      "מעבד": "Apple M2 (8-core CPU)",
      "זיכרון": "16GB RAM",
      "אחסון": "256GB SSD",
      "סוללה": "עד 18 שעות",
      "משקל": "1.24 ק\"ג",
      "מערכת הפעלה": "macOS"
    },
    rating: 4.9, reviews: 341, inStock: true
  },
  {
    id: 7, category: "מחשב נייד", brand: "Lenovo", badge: "sale",
    name: "Lenovo IdeaPad 1 15AMN7 Ryzen 5",
    img: "imgs/lenovo_ideapad.jpg",
    shortDesc: "Ryzen 5 · 8GB RAM · 256GB · 15.6\" FHD",
    fullDesc: "מחשב נייד Lenovo IdeaPad עם מעבד AMD Ryzen 5, מסך FHD 15.6\" ו-8GB RAM. ביצועים מעולים למחיר נגיש.",
    price: 1880, oldPrice: 2200,
    connectivity: ["Wi-Fi 5", "Bluetooth 5.1", "USB-A x2", "USB-C", "HDMI"],
    screenSize: '15.6"', storage: "256GB",
    specs: {
      "מסך": "15.6\" FHD 1920×1080",
      "מעבד": "AMD Ryzen 5 7520U",
      "זיכרון": "8GB RAM",
      "אחסון": "256GB SSD",
      "כרטיס גרפי": "AMD Radeon",
      "מערכת הפעלה": "Windows 11",
      "סוללה": "עד 8 שעות"
    },
    rating: 4.4, reviews: 178, inStock: true
  },
  {
    id: 8, category: "מחשב נייד", brand: "Asus", badge: null,
    name: "Asus Vivobook 15 i5-1334U 512GB",
    img: "imgs/asus_vivobook_i5.jpg",
    shortDesc: "i5-1334U · 8GB RAM · 512GB · 15.6\" FHD",
    fullDesc: "Asus Vivobook 15 עם מעבד Intel Core i5-1334U, 512GB SSD ו-8GB RAM. מחשב נייד יעיל לעבודה ולימודים.",
    price: 1890, oldPrice: null,
    connectivity: ["Wi-Fi 6", "Bluetooth 5.1", "USB-A x2", "USB-C", "HDMI", "SD Card"],
    screenSize: '15.6"', storage: "512GB",
    specs: {
      "מסך": "15.6\" FHD 1920×1080",
      "מעבד": "Intel Core i5-1334U",
      "זיכרון": "8GB RAM",
      "אחסון": "512GB SSD",
      "כרטיס גרפי": "Intel Iris Xe",
      "מערכת הפעלה": "Windows 11",
      "סוללה": "עד 10 שעות"
    },
    rating: 4.5, reviews: 203, inStock: true
  },
  {
    id: 9, category: "מחשב נייד", brand: "Dell", badge: null,
    name: "Dell Inspiron 15.6\"",
    img: "imgs/dell_inspiron.jpg",
    shortDesc: "15.6\" · 8GB RAM · SSD · Windows 11 כולל",
    fullDesc: "Dell Inspiron 15.6\" אמין ומוכח עם מסך FHD, SSD מהיר ו-Windows 11 מותקן. אידיאלי לסטודנטים ולמשרד.",
    price: 1880, oldPrice: null,
    connectivity: ["Wi-Fi 5", "Bluetooth 5.0", "USB-A x3", "HDMI", "SD Card"],
    screenSize: '15.6"', storage: "256GB",
    specs: {
      "מסך": "15.6\" FHD Anti-Glare",
      "זיכרון": "8GB RAM",
      "אחסון": "256GB SSD",
      "מערכת הפעלה": "Windows 11 Home",
      "פורטים": "USB-A x3, HDMI, SD",
      "אחריות": "שנה"
    },
    rating: 4.3, reviews: 119, inStock: true
  },
  // ── טאבלטים ──
  {
    id: 10, category: "טאבלט", brand: "Apple", badge: "new",
    name: "Apple iPad Air 13\" M4 128GB Wi-Fi",
    img: "imgs/ipad_air_13.jpg",
    shortDesc: "13\" · M4 · 128GB · Wi-Fi · יבואן רשמי",
    fullDesc: "ה-iPad Air 13\" עם שבב M4 הוא הטאבלט האידיאלי ליצירה וצריכת תוכן. מסך Liquid Retina ענק, 128GB ו-Wi-Fi 6E.",
    price: 3080, oldPrice: null,
    connectivity: ["Wi-Fi 6E", "Bluetooth 5.3", "USB-C"],
    screenSize: '13"', storage: "128GB",
    specs: {
      "מסך": "13\" Liquid Retina 2732×2048",
      "מעבד": "Apple M4",
      "אחסון": "128GB",
      "קישוריות": "Wi-Fi 6E",
      "מצלמה": "12MP",
      "מערכת הפעלה": "iPadOS 18",
      "יבואן": "רשמי"
    },
    rating: 4.9, reviews: 76, inStock: true
  },
  {
    id: 11, category: "טאבלט", brand: "Apple", badge: null,
    name: "Apple iPad Air 11\" M4 256GB Wi-Fi",
    img: "imgs/ipad_air_11_256.jpg",
    shortDesc: "11\" · M4 · 256GB · Wi-Fi · יבואן רשמי",
    fullDesc: "iPad Air 11\" עם שבב M4 ו-256GB אחסון. קומפקטי, עוצמתי ומושלם לניידות. תואם Apple Pencil Pro.",
    price: 2680, oldPrice: null,
    connectivity: ["Wi-Fi 6E", "Bluetooth 5.3", "USB-C"],
    screenSize: '11"', storage: "256GB",
    specs: {
      "מסך": "11\" Liquid Retina 2360×1640",
      "מעבד": "Apple M4",
      "אחסון": "256GB",
      "קישוריות": "Wi-Fi 6E",
      "מצלמה": "12MP",
      "מערכת הפעלה": "iPadOS 18",
      "יבואן": "רשמי"
    },
    rating: 4.8, reviews: 92, inStock: true
  },
  {
    id: 12, category: "טאבלט", brand: "Apple", badge: "sale",
    name: "Apple iPad Air 11\" M4 128GB Wi-Fi",
    img: "imgs/ipad_air_11_128.jpg",
    shortDesc: "11\" · M4 · 128GB · Wi-Fi · יבואן רשמי",
    fullDesc: "iPad Air 11\" עם שבב M4 ו-128GB — נקודת הכניסה האידיאלית לעולם iPad Air. יבואן רשמי Apple ישראל.",
    price: 2380, oldPrice: 2580,
    connectivity: ["Wi-Fi 6E", "Bluetooth 5.3", "USB-C"],
    screenSize: '11"', storage: "128GB",
    specs: {
      "מסך": "11\" Liquid Retina 2360×1640",
      "מעבד": "Apple M4",
      "אחסון": "128GB",
      "קישוריות": "Wi-Fi 6E",
      "מצלמה": "12MP",
      "מערכת הפעלה": "iPadOS 18",
      "יבואן": "רשמי"
    },
    rating: 4.8, reviews: 143, inStock: true
  },
  // ── גיימינג ──
  {
    id: 13, category: "גיימינג", brand: "Meta", badge: "hot",
    name: "Meta Quest 3 VR 512GB",
    img: "imgs/meta_quest3.jpg",
    shortDesc: "VR · 512GB · Mixed Reality · Snapdragon XR2 Gen 2",
    fullDesc: "ה-Meta Quest 3 הוא המשקפי VR/MR הטובים בעולם. 512GB אחסון, מציאות מעורבת מלאה ואלפי משחקים וחוויות.",
    price: 2160, oldPrice: null,
    connectivity: ["Wi-Fi 6E", "Bluetooth 5.2", "USB-C"],
    screenSize: null, storage: "512GB",
    specs: {
      "אחסון": "512GB",
      "מסך": "2 × LCD 2064×2208",
      "מעבד": "Snapdragon XR2 Gen 2",
      "זיכרון": "8GB RAM",
      "סוללה": "עד 3 שעות",
      "קישוריות": "Wi-Fi 6E",
      "משקל": "515 גרם"
    },
    rating: 4.7, reviews: 234, inStock: true
  },
  {
    id: 14, category: "גיימינג", brand: "Nintendo", badge: "new",
    name: "Nintendo Switch 2 256GB",
    img: "imgs/nintendo_switch2.jpg",
    shortDesc: "256GB · 8\" LCD · Joy-Con משופרים",
    fullDesc: "Nintendo Switch 2 — הדור הבא של קונסולת ה-Nintendo האהובה. מסך 8\" גדול יותר, ביצועים משופרים ו-256GB.",
    price: 1980, oldPrice: null,
    connectivity: ["Wi-Fi 5", "Bluetooth 5.0", "USB-C", "UHS-I microSD"],
    screenSize: '8"', storage: "256GB",
    specs: {
      "מסך": "8\" LCD 1080p",
      "אחסון": "256GB",
      "סוללה": "עד 9 שעות",
      "קישוריות": "Wi-Fi, Bluetooth",
      "Joy-Con": "כולל 2 בקרים",
      "מצב": "נייד / מחובר לטלוויזיה"
    },
    rating: 4.8, reviews: 189, inStock: true
  },
  {
    id: 15, category: "גיימינג", brand: "Sony", badge: null,
    name: "Sony PlayStation 5 Pro 2TB",
    img: "imgs/ps5_pro.webp",
    shortDesc: "2TB · 4K 120fps · Ray Tracing · יבואן רשמי",
    fullDesc: "ה-PS5 Pro עם 2TB אחסון, GPU משופר ל-4K 120fps ו-Ray Tracing מתקדם. יבואן רשמי ישראל.",
    price: 3180, oldPrice: null,
    connectivity: ["Wi-Fi 6", "Bluetooth 5.1", "USB-A", "USB-C", "HDMI 2.1"],
    screenSize: null, storage: "2TB",
    specs: {
      "מעבד": "AMD Zen 2 (8-core)",
      "GPU": "AMD RDNA בדור משופר",
      "אחסון": "2TB NVMe SSD",
      "רזולוציה": "4K / 8K",
      "פריים ריט": "עד 120fps",
      "Ray Tracing": "כן",
      "יבואן": "רשמי"
    },
    rating: 4.9, reviews: 312, inStock: true
  },
  // ── קורקינטים ──
  {
    id: 16, category: "קורקינט חשמלי", brand: "Xiaomi", badge: "new",
    name: "Xiaomi Electric Scooter 5",
    img: "imgs/xiaomi_scooter5.jpg",
    shortDesc: "טווח 35 ק\"מ · 25 קמ\"ש · אפליקציה · IP54",
    fullDesc: "קורקינט חשמלי Xiaomi Scooter 5 עם טווח של 35 ק\"מ, מהירות מקסימלית 25 קמ\"ש וחיבור לאפליקציה. עמיד למים IP54.",
    price: 1980, oldPrice: null,
    connectivity: ["Bluetooth 5.0"],
    screenSize: null, storage: null,
    specs: {
      "טווח": "35 ק\"מ",
      "מהירות מקסימלית": "25 קמ\"ש",
      "עוצמת מנוע": "300W",
      "סוללה": "275Wh",
      "עמידות": "IP54",
      "משקל": "13.2 ק\"ג",
      "עומס מקסימלי": "100 ק\"ג"
    },
    rating: 4.6, reviews: 267, inStock: true
  },
  {
    id: 17, category: "קורקינט חשמלי", brand: "Xiaomi", badge: "sale",
    name: "Xiaomi Electric Scooter 4 Lite 2nd Gen",
    img: "imgs/xiaomi_scooter4.jpg",
    shortDesc: "טווח 25 ק\"מ · 20 קמ\"ש · מתקפל · קל משקל",
    fullDesc: "קורקינט חשמלי Xiaomi 4 Lite דור שני — קל, מתקפל ומושלם לעיר. טווח 25 ק\"מ ומהירות מקסימלית 20 קמ\"ש.",
    price: 1360, oldPrice: 1580,
    connectivity: ["Bluetooth 5.0"],
    screenSize: null, storage: null,
    specs: {
      "טווח": "25 ק\"מ",
      "מהירות מקסימלית": "20 קמ\"ש",
      "עוצמת מנוע": "250W",
      "משקל": "11 ק\"ג",
      "עומס מקסימלי": "100 ק\"ג",
      "גלגלים": "8.5 אינץ'"
    },
    rating: 4.5, reviews: 198, inStock: true
  },
  // ── אביזרים ──
  {
    id: 18, category: "אביזר", brand: "Tamar MT", badge: "hot",
    name: "כיסוי זוהר iPhone MagSafe",
    img: "imgs/case_iphone_glow.jpeg",
    shortDesc: "MagSafe · זוהר בחושך · סיליקון · כל דגמי iPhone",
    fullDesc: "כיסוי Tamar MagSafe זוהר בחושך לאייפון — מגן, אלגנטי ותואם MagSafe. קיים בצבעים מגוונים לכל דגמי ה-iPhone.",
    price: 120, oldPrice: null,
    connectivity: ["MagSafe"],
    screenSize: null, storage: null,
    specs: {
      "חומר": "סיליקון פרימיום",
      "קישוריות": "MagSafe",
      "תכונה": "זוהר בחושך",
      "תאימות": "iPhone 13 / 14 / 15 / 16",
      "צבעים": "סגול, ירוק, כחול, ורוד",
      "אחריות": "6 חודשים"
    },
    rating: 4.7, reviews: 456, inStock: true
  },
  {
    id: 19, category: "אביזר", brand: "Tamar MT", badge: null,
    name: "מגן מסך זכוכית iPhone 2.5D",
    img: "imgs/glass_iphone.jpeg",
    shortDesc: "2.5D · HD · קשיות 9H · מגן מלא",
    fullDesc: "מגן מסך זכוכית מחוסמת איכותית לאייפון. קשיות 9H, ציפוי אנטי-שמן ומגן מפני שריטות ושברים.",
    price: 90, oldPrice: null,
    connectivity: [],
    screenSize: null, storage: null,
    specs: {
      "סוג": "זכוכית מחוסמת",
      "קשיות": "9H",
      "עובי": "0.33 מ\"מ",
      "ציפוי": "אנטי-שמן, אנטי-טביעות",
      "תאימות": "iPhone 14 / 15 / 16 Series",
      "מה בקופסה": "מגן × 2, מטלית, מדריך"
    },
    rating: 4.5, reviews: 892, inStock: true
  },
  {
    id: 20, category: "אביזר", brand: "Tamar MT", badge: "sale",
    name: "כיסוי Galaxy זוהר MagSafe",
    img: "imgs/case_galaxy_glow.jpeg",
    shortDesc: "MagSafe · זוהר · Samsung Galaxy S23/S24/S25",
    fullDesc: "כיסוי Tamar MagSafe זוהר בחושך לגלקסי — הגנה מלאה עם תכונת הזוהר האהובה. מיוצר במיוחד לסמסונג Galaxy.",
    price: 120, oldPrice: 150,
    connectivity: ["MagSafe"],
    screenSize: null, storage: null,
    specs: {
      "חומר": "סיליקון פרימיום",
      "קישוריות": "MagSafe",
      "תכונה": "זוהר בחושך",
      "תאימות": "Galaxy S23 / S24 / S25",
      "צבעים": "ורוד, כחול, ירוק",
      "אחריות": "6 חודשים"
    },
    rating: 4.6, reviews: 321, inStock: true
  }
];

// ─── עגלה (localStorage) ──────────────────────────────────────────────────
function loadCart() {
  try { return JSON.parse(localStorage.getItem("wecomshop_cart")) || []; } catch { return []; }
}
function saveCart(c) {
  localStorage.setItem("wecomshop_cart", JSON.stringify(c));
}
function getCartCount() {
  return loadCart().reduce((sum, i) => sum + i.qty, 0);
}
function updateCartBadge() {
  const count = getCartCount();
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
  const el2 = document.getElementById("bottomCartCount");
  if (el2) el2.textContent = count;
}

