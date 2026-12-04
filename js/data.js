/* ===== بيانات المنتجات =====
   عدّل الأسعار والأسماء من هنا.
   لإضافة صورة حقيقية لمنتج: حط الصورة في فولدر images واكتب مسارها في image
   مثال: image: "images/shirt-1.jpg"  — ولو فاضية هيظهر رسم بديل بألوان البراند. */
const PRODUCTS = [
  { id:1, name:"قميص أكسفورد كلاسيك", cat:"shirts", shape:"shirt", price:950, old:1150, tag:"خصم", bg:"#1E2A33",
    colors:["#FFFFFF","#9DB4C8","#0B0B0F"], sizes:["M","L","XL","XXL"], image:"",
    desc:"قميص أكسفورد قطن 100% بياقة بزراير، قصّة سليم فيت تنفع للشغل والخروج." },
  { id:2, name:"جاكيت جلد بايكر", cat:"jackets", shape:"jacket", price:3200, tag:"جديد", bg:"#14B8A6",
    colors:["#0B0B0F","#5A3A26"], sizes:["M","L","XL"], image:"",
    desc:"جاكيت جلد طبيعي بسوستة جانبية وبطانة دافية، قطعة أساسية في دولاب الشتا." },
  { id:3, name:"تيشيرت قطن بيزك", cat:"tshirts", shape:"tshirt", price:450, bg:"#2A2A31",
    colors:["#0B0B0F","#FFFFFF","#14B8A6","#6B7280"], sizes:["S","M","L","XL","XXL"], image:"",
    desc:"تيشيرت قطن مصري تقيل، قصّة ريجيولار ولونه ثابت مع الغسيل." },
  { id:4, name:"بنطلون تشينو", cat:"pants", shape:"pants", price:850, bg:"#3B3428",
    colors:["#C2B280","#0B0B0F","#1E2A33"], sizes:["30","32","34","36","38"], image:"",
    desc:"بنطلون تشينو قطن مع لمسة ليكرا للراحة، قصّة سليم بتليق مع الكاجوال والرسمي." },
  { id:5, name:"بولو بيكيه", cat:"tshirts", shape:"polo", price:620, old:750, tag:"خصم", bg:"#0F8F81",
    colors:["#14B8A6","#0B0B0F","#FFFFFF"], sizes:["M","L","XL","XXL"], image:"",
    desc:"تيشيرت بولو بخامة بيكيه بتهوّي، شيك من غير ما يبقى رسمي." },
  { id:6, name:"بليزر صوف", cat:"jackets", shape:"jacket", price:2750, bg:"#24242B",
    colors:["#24242B","#1E2A33"], sizes:["48","50","52","54"], image:"",
    desc:"بليزر صوف بقصّة إيطالي وكتف خفيف، يلبس على قميص أو تيشيرت." },
  { id:7, name:"جينز سليم داكن", cat:"pants", shape:"pants", price:990, tag:"جديد", bg:"#1E2A33",
    colors:["#1E2A33","#0B0B0F"], sizes:["30","32","34","36"], image:"",
    desc:"جينز دنيم تقيل بغسلة داكنة، قصّة سليم وخامة مرنة." },
  { id:8, name:"قميص كتان صيفي", cat:"shirts", shape:"shirt", price:880, bg:"#D8DCE1",
    colors:["#F3EAD8","#FFFFFF","#9DB4C8"], sizes:["M","L","XL"], image:"",
    desc:"قميص كتان خفيف بياقة كوبية، مثالي للصيف والسفر." },
  { id:9, name:"حزام جلد طبيعي", cat:"accessories", shape:"belt", price:390, bg:"#17171D",
    colors:["#0B0B0F","#5A3A26"], sizes:["مقاس واحد"], image:"",
    desc:"حزام جلد طبيعي بإبزيم معدن فضّي مطفي، عرض 3.5 سم." },
];

const CATEGORIES = {
  all:"الكل", shirts:"قمصان", tshirts:"تيشيرتات", pants:"بناطيل", jackets:"جواكت", accessories:"إكسسوارات"
};

const CURRENCY = "ج.م";
let FREE_SHIPPING_FROM = 2000;
let SHIPPING_FEE = 70;
const WHATSAPP_NUMBER = "201000000000"; // غيّر لرقم الواتساب الحقيقي

/* ===== الألوان ===== (اللون بيتخزن بالشكل "الاسم|#hex") */
const COLOR_PRESETS = [
  ["أسود","#111111"],["أبيض","#FFFFFF"],["أوف وايت","#F5F0E6"],["كريمي","#F3EAD8"],["بيج","#D9C3A0"],
  ["جملي","#C19A6B"],["كافيه","#A47551"],["بني","#6B4226"],["رمادي فاتح","#C8C8C8"],["رمادي","#808080"],
  ["رصاصي غامق","#4A4A4A"],["كحلي","#1F2A44"],["أزرق","#2F5DA8"],["لبني","#A7C7E7"],["تركواز","#14B8A6"],
  ["منت","#A8D5BA"],["زيتي","#5B6236"],["أخضر زمردي","#0F5B4A"],["نبيتي","#6D1A36"],["أحمر","#C0392B"],
  ["وردي","#F4A6B8"],["فوشيا","#D63384"],["موف","#9B7BB8"],["ليلكي","#C8A2C8"],["سيمون","#F7A58C"],
  ["برتقالي","#E67E22"],["أصفر","#F2C94C"],["مستردة","#D4A017"],["دهبي","#D4AF37"],["فضي","#C0C0C0"],
];
function colorHex(c) { const s = String(c || ""); return s.includes("|") ? s.split("|")[1] : s; }
function colorName(c) {
  const s = String(c || "");
  const p = COLOR_PRESETS.find(([, h]) => h.toLowerCase() === s.toLowerCase());
  const name = s.includes("|") ? s.split("|")[0] : (p ? p[0] : "");
  return window.I18N ? I18N.t(name) : name;
}
