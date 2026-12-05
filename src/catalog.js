// الكتالوج مبني على صور المخزون الحقيقية بس.
// كل ستايل = كارت واحد، والألوان جواه بتتبدل لما العميل يدوس.

export const categories = [
  { id: "all", name: "كل حاجة" },
  { id: "hoodies", name: "هوديز" },
  { id: "sweats", name: "سويت شيرت" },
  { id: "jackets", name: "جاكيتات" },
  { id: "sneakers", name: "سنيكرز" },
  { id: "accessories", name: "إكسسوارات" },
];

const img = (slug) => ({
  src: `/img/${slug}.webp`,
  srcset: `/img/${slug}-500.webp 500w, /img/${slug}.webp 1000w`,
});

const garmentSizes = ["S", "M", "L", "XL", "XXL"];
const shoeSizes = ["40", "41", "42", "43", "44", "45"];

export const products = [
  {
    slug: "hoodie-oversize",
    name: "هودي أوفرسايز",
    cat: "hoodies",
    line: "قطن تقيل وقصة واسعة شوية، بيتلبس لوحده أو تحت جاكيت.",
    desc:
      "هودي بقبعة وكيسة قدام، قصته واسعة على الجسم مش ضيقة. القماش تقيل فبيقع مظبوط ومش بيلزق. متوفر بخمسة ألوان.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "grey", name: "رمادي غامق", hex: "#5b5b5b", photo: img("hoodie-pullover-grey") },
      { id: "olive", name: "زيتي", hex: "#4a5340", photo: img("hoodie-pullover-olive") },
      { id: "white", name: "أبيض", hex: "#f0efec", photo: img("hoodie-pullover-white") },
      { id: "mocha", name: "موكا", hex: "#6b5a4e", photo: img("hoodie-pullover-mocha") },
      { id: "cream", name: "كريمي", hex: "#e6e0d3", photo: img("hoodie-pullover-cream") },
    ],
  },
  {
    slug: "hoodie-zip",
    name: "هودي بسحاب",
    cat: "hoodies",
    line: "سحاب كامل من فوق لتحت، تفتحه أو تقفله على مزاجك.",
    desc:
      "هودي بسحاب كامل وجيوب على الجنب، قصته نضيفة على الجسم. ينفع فوق تيشيرت في الجو المتوسط.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "black", name: "أسود", hex: "#171717", photo: img("hoodie-zip-black") },
      { id: "grey", name: "رمادي فاتح", hex: "#c9c9c9", photo: img("hoodie-zip-grey") },
      { id: "brown", name: "بني", hex: "#4a3227", photo: img("hoodie-zip-brown") },
    ],
  },
  {
    slug: "crewneck",
    name: "سويت شيرت رقبة دائرية",
    cat: "sweats",
    line: "الأساس اللي بيشيل باقي اللبس. رقبة نضيفة وقصة مريحة.",
    desc:
      "سويت شيرت رقبة دائرية بأكتاف مسدولة، بيستحمل الغسيل وبيفضل شكله. أسهل قطعة تلبسها كل يوم.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "black", name: "أسود", hex: "#141414", photo: img("crew-black") },
      { id: "petrol", name: "بترول", hex: "#1b3a42", photo: img("crew-petrol") },
      { id: "green", name: "أخضر", hex: "#1f4a2c", photo: img("crew-green") },
      { id: "burgundy", name: "نبيتي", hex: "#5a1a2b", photo: img("crew-burgundy") },
      { id: "white", name: "أبيض", hex: "#f2f1ee", photo: img("crew-white") },
      { id: "grey", name: "رمادي", hex: "#b9b9b9", photo: img("crew-grey") },
    ],
  },
  {
    slug: "ax-crew",
    name: "سويت شيرت A|X",
    cat: "sweats",
    line: "A|X Armani Exchange بحروف بارزة. قطعة بتتكلم لوحدها.",
    desc:
      "سويت شيرت من A|X Armani Exchange بحروف مطبوعة كبيرة على الصدر. متوفر بتلات ألوان، والصور بتوريك التلاتة مع بعض.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "teal", name: "تيل", hex: "#1c6f7a", photo: img("ax-crew-group") },
      { id: "white", name: "أبيض", hex: "#f2f2f2", photo: img("ax-crew-group") },
      { id: "black", name: "أسود", hex: "#111111", photo: img("ax-crew-group") },
    ],
  },
  {
    slug: "hoodie-cord",
    name: "هودي كورداروي بلوكات",
    cat: "hoodies",
    line: "كورداروي دافي وبلوكات لون. مش زي أي هودي تاني.",
    desc:
      "هودي كورداروي بخطوط لون عريضة على الصدر، قماش دافي وثقيل شوية. قطعة الشتا اللي بتلفت النظر.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "tan", name: "بيج", hex: "#b8a184", photo: img("cord-tan") },
      { id: "green", name: "أخضر", hex: "#2f5744", photo: img("cord-green") },
    ],
  },
  {
    slug: "bomber",
    name: "جاكيت بومبر",
    cat: "jackets",
    line: "بومبر بقصة كلاسيك. يقفل اللبس ويطلّع الشكل نضيف.",
    desc:
      "جاكيت بومبر بياقة وسحاب وجيوب، قصة كلاسيك على الجسم. ينفع على هودي أو سويت شيرت في الشتا.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "wine", name: "نبيتي", hex: "#6b2b3a", photo: img("bomber-wine") },
      { id: "brown", name: "بني", hex: "#4a2f22", photo: img("bomber-brown") },
      { id: "black", name: "أسود", hex: "#1c1c1c", photo: img("bomber-black") },
    ],
    gallery: [
      { ...img("bomber-rail"), alt: "التلات ألوان من البومبر على الاستاند" },
      { ...img("bomber-colours"), alt: "البومبر الأسود والنبيتي والبني جنب بعض" },
    ],
  },
  {
    slug: "puffer",
    name: "جاكيت بافر",
    cat: "jackets",
    line: "خفيف على الجسم ودافي. للبرد اللي مش بيرحم.",
    desc:
      "بافر بقبعة وسحاب، مبطن وحابس الحرارة. تقيل في الدفا وخفيض في الوزن.",
    sizes: garmentSizes,
    price: null,
    new: true,
    colours: [
      { id: "black", name: "أسود", hex: "#1a1a1a", photo: img("puffer-black") },
      { id: "green", name: "أخضر", hex: "#4f9c78", photo: img("puffer-green") },
      { id: "cream", name: "كريمي", hex: "#efe4c9", photo: img("puffer-cream") },
    ],
  },
  {
    slug: "samba",
    name: "سنيكرز adidas Samba",
    cat: "sneakers",
    line: "adidas Samba. الكلاسيك اللي بيرجع كل سنة.",
    desc:
      "adidas Samba بالجلد والنعل البني، مقاس مظبوط. بيمشي مع جينز وبنطلون قماش.",
    sizes: shoeSizes,
    price: null,
    new: true,
    colours: [
      { id: "white", name: "أبيض / أسود", hex: "#f2f2f2", photo: img("samba-side") },
    ],
    gallery: [
      { ...img("samba-pair"), alt: "سنيكرز Samba من قدام" },
      { ...img("samba-back"), alt: "سنيكرز Samba من ورا" },
    ],
  },
  {
    slug: "ultraboost",
    name: "سنيكرز adidas Ultraboost",
    cat: "sneakers",
    line: "adidas Ultraboost. نعل بيستحمل المشي الطويل.",
    desc:
      "adidas Ultraboost بنعل Boost، مريح لو بتقف أو بتمشي كتير. متوفر بتلات ألوان.",
    sizes: shoeSizes,
    price: null,
    new: true,
    colours: [
      { id: "black", name: "أسود / أزرق", hex: "#141414", photo: img("boost-black") },
      { id: "white-red", name: "أبيض / أحمر", hex: "#f0f0f0", photo: img("boost-white-blue") },
      { id: "white-black", name: "أبيض / أسود", hex: "#e8e8e8", photo: img("boost-white-black") },
    ],
  },
  {
    slug: "caps-belts",
    name: "كابات وأحزمة",
    cat: "accessories",
    line: "كابات وأحزمة جلد. التفاصيل الصغيرة اللي بتكمّل الشكل.",
    desc:
      "كابات بألوان مختلفة وأحزمة جلد، موجودة في المحل. اسأل على المتاح.",
    sizes: [],
    price: null,
    new: false,
    colours: [
      { id: "mix", name: "ألوان مختلفة", hex: "#333333", photo: img("store-shelf") },
    ],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
