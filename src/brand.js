// كل حاجة عن البراند في مكان واحد.
// لو الاسم أو اللون أو الرقم اتغير، هنا بس.
export const brand = {
  name: "MO",
  taglineAr: "ملابس رجالي وسنيكرز",
  taglineEn: "MEN'S FASHION & SNEAKERS",

  // الهوية: أسود 60%، رمادي/أبيض 30%، أحمر 10%
  accent: "#C21522",
  accentDeep: "#8E0D18",

  // سيبها فاضية لحد ما تبعتهم، والسايت بيتصرف على الأساس ده
  whatsapp: "201129703735", // واتساب المحل (دولي، من غير + )
  phone: "01129703735",
  email: "moclothes6@gmail.com",
  address: "شارع الجلاتمة الرئيسي، الجلاتمة، الجيزة، 12866",
  addressLatin: "El-Galátma, Giza Governorate, Egypt, 12866",
  mapsUrl: "https://maps.app.goo.gl/iexafvatlngcqezz9",

  hero: {
    webp: "/img/hero-720.webp",
    jpg: "/img/hero-720.jpg",
    alt: "داخل محل MO، هوديز على الاستاند وسنيكرز على أرفف مضاءة",
  },

  // الأسعار: تقديرات حسب السوق المصري لشغل مش أصلي (مش أسعار صاحب المحل).
  // صاحب المحل يأكدها أو يغيّرها في catalog.js.
  showPrices: true,
  currency: "ج.م",
};

export const money = (n) =>
  `${n.toLocaleString("en-US")} ${brand.currency}`;

export const whatsappLink = (text) => {
  if (!brand.whatsapp) return "";
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
};
