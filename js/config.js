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
};
