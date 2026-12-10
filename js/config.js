/* ===== إعدادات الربط =====
   بعد ما تعمل مشروع Supabase، حط هنا الـ Project URL والـ anon public key
   (من Supabase → Project Settings → API). لو سبتهم فاضيين الموقع بيشتغل بالمنتجات
   اللي في data.js والطلب بيروح على واتساب. */
const CONFIG = {
  SUPABASE_URL: "https://qilzomomdwmbbqsjrhba.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFpbHpvbW9tZHdtYmJxc2pyaGJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyODkzNzEsImV4cCI6MjExMTg2NTM3MX0.bsw3SoAJ8f4gfS4wsrqpoIeYNmMhpI0WdOmwV2OI1fk",
  BRAND: "vintoro",
  BRAND_NAME: "Vintoro Store",
  ORDER_PREFIX: "VT",
  SHAPE_BY_CATEGORY: { shirts: "shirt", tshirts: "tshirt", pants: "pants", jackets: "jacket", accessories: "belt" },
  PLACEHOLDER_COLORS: ["#1E2A33", "#14B8A6", "#2A2A31", "#3B3428", "#0F8F81", "#24242B", "#17171D"],
  // شكل الكلمة المميّزة (*كلمة*) في العناوين، وشكل كود الخصم
  HIGHLIGHT: { hero: "<span class=\"silver-text\">$1</span>", banner: "$1", code: "<span class=\"code\">$1</span>" },
  // النصوص الأصلية للموقع — لوحة التحكم ← محتوى الموقع بتبدأ منها
  // دليل المقاسات الافتراضي (لو القسم مالوش دليل في لوحة التحكم). h = الطول سم، w = الوزن كجم
  SIZE_CHART: {
    note: { ar: "مقاسات القطعة بالسنتيمتر", en: "Garment measurements in cm" },
    cols: [{ ar: "عرض الصدر", en: "Chest width" }, { ar: "الطول", en: "Length" }],
    rows: [
      { size: "S",   vals: ["52", "70"], h: [165, 172], w: [55, 65] },
      { size: "M",   vals: ["55", "72"], h: [170, 177], w: [65, 75] },
      { size: "L",   vals: ["58", "74"], h: [175, 182], w: [75, 85] },
      { size: "XL",  vals: ["61", "76"], h: [178, 186], w: [85, 95] },
      { size: "XXL", vals: ["64", "78"], h: [180, 192], w: [95, 110] },
    ],
  },
  CONTENT_DEFAULTS: {
  "announce": {
    "show": true,
    "ar": "",
    "en": ""
  },
  "hero": {
    "eyebrow": {
      "ar": "كوليكشن شتاء 2026",
      "en": "Winter 2026 collection"
    },
    "title": {
      "ar": "البس *بثقة*\nوامشي بقوة",
      "en": "Dress with *confidence*\nand walk with strength"
    },
    "subtitle": {
      "ar": "قمصان وجواكت وبناطيل بقصّات مظبوطة وخامات تقيلة، معمولة لراجل عارف هو عايز إيه.",
      "en": "Shirts, jackets and trousers with sharp cuts and heavyweight fabrics — made for a man who knows what he wants."
    },
    "btn1": {
      "ar": "تسوّق دلوقتي",
      "en": "Shop now",
      "link": "shop.html"
    },
    "btn2": {
      "ar": "كوليكشن الجواكت",
      "en": "Jackets collection",
      "link": "shop.html?cat=jackets"
    },
    "image": ""
  },
  "banner": {
    "show": false,
    "eyebrow": {
      "ar": "عرض لفترة محدودة",
      "en": "Limited-time offer"
    },
    "title": {
      "ar": "كوليكشن الجواكت الجديد وصل",
      "en": "The new jackets collection has arrived"
    },
    "text": {
      "ar": "جواكت جلد وبليزرات صوف بقصّات حديثة. استخدم كود {code} وخد خصم 10% على طلبك.",
      "en": "Leather jackets and wool blazers in modern cuts. Use code {code} for 10% off your order."
    },
    "code": "VINTORO10",
    "btn": {
      "ar": "اكتشف الجواكت",
      "en": "Discover jackets",
      "link": "shop.html?cat=jackets"
    },
    "image": ""
  },
  "testimonials": {
    "show": false,
    "items": [
      {
        "text": {
          "ar": "القميص خامته تقيلة والقصّة مظبوطة جدًا، أحسن من براندات أغلى بكتير.",
          "en": "The shirt is heavyweight and the cut is spot on — better than far pricier brands."
        },
        "name": {
          "ar": "اسم العميل",
          "en": "Customer name"
        }
      },
      {
        "text": {
          "ar": "الجاكيت الجلد وصل في يومين والتغليف محترم، وشكله على الطبيعة أحلى من الصور.",
          "en": "The leather jacket arrived in two days, nicely packaged, and looks better in person."
        },
        "name": {
          "ar": "اسم العميل",
          "en": "Customer name"
        }
      },
      {
        "text": {
          "ar": "استبدلت المقاس من غير أي تعقيد، وخدمة العملاء ردّت بسرعة.",
          "en": "I exchanged the size with no hassle, and customer service replied quickly."
        },
        "name": {
          "ar": "اسم العميل",
          "en": "Customer name"
        }
      }
    ]
  },
  "contact": {
    "phone": "",
    "whatsapp": "",
    "email": "",
    "address": {
      "ar": "الجيزة، مصر",
      "en": "Giza, Egypt"
    },
    "hours": {
      "ar": "مواعيد الرد: يوميًا من 11 الصبح لـ 11 بالليل",
      "en": "Response hours: daily from 11 AM to 11 PM"
    },
    "instagram": "",
    "facebook": "https://www.facebook.com/profile.php?id=61592672123007",
    "tiktok": ""
  }
},
};
