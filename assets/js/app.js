/* Luxury Shop - Front-end demo (LocalStorage) */

const STORAGE = {
  CART: "luxury_cart",
  USERS: "luxury_users",
  CURRENT_USER: "luxury_current_user",
  ORDERS: "luxury_orders",
  MESSAGES: "luxury_messages",
  COUPON: "luxury_coupon",
  REVIEWS: "luxury_reviews",
};

const ORDER_STATUSES = [
  { key: "pending", label: "Đang duyệt đơn hàng" },
  { key: "accepted", label: "Đơn hàng đã nhận" },
  { key: "shipping", label: "Đang vận chuyển" },
  { key: "delivered", label: "Đơn hàng đã đến" },
  { key: "reviewed", label: "Đã đánh giá" },
];


const COUPONS = {
  // Mã giảm giá áp dụng cho toàn bộ sản phẩm (demo)
  LUXURY20: 20,
  SALE25: 25,
};

function getAppliedCoupon() {
  return readJSON(STORAGE.COUPON, null);
}

function clearCoupon() {
  writeJSON(STORAGE.COUPON, null);
}

function applyCoupon(codeRaw) {
  const code = String(codeRaw || "").trim().toUpperCase();
  if (!code) return { ok: false, message: "Vui lòng nhập mã giảm giá." };
  const percent = COUPONS[code];
  if (!percent) return { ok: false, message: "Mã giảm giá không hợp lệ." };
  writeJSON(STORAGE.COUPON, { code, percent });
  return { ok: true, code, percent };
}

function calcTotals(cart) {
  const subtotal = cart.reduce((sum, it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    const price = p ? p.price : 0;
    return sum + price * (Number(it.qty) || 0);
  }, 0);

  const coupon = getAppliedCoupon();
  const percent = coupon?.percent ? Number(coupon.percent) : 0;
  const discount = percent > 0 ? Math.round((subtotal * percent) / 100) : 0;
  const total = Math.max(0, subtotal - discount);

  return { subtotal, discountPercent: percent, discountAmount: discount, total, coupon };
}

const PRODUCTS = [
  // WOMEN - Dresses
  {
    id: "w-dress-001",
    name: "Váy Hoa Giản Dị",
    price: 308000,
    gender: "women",
    category: "Váy",
    sku: "LD-WD001",
    description:
      "Váy hoa nhẹ nhàng, tôn dáng, phù hợp đi chơi. Chất vải mềm và thoáng, dễ phối phụ kiện.",
    image: "assets/images/vayhoa.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rfhk-m96qz81faso754.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rff4-m96qz8339rmdf4.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rfgh-m96qz7v1ll7mb3.webp",
    ],
  },
  {
    id: "w-dress-002",
    name: "Váy Dạ Hội Satin",
    price: 1262000,
    gender: "women",
    category: "Váy",
    sku: "LD-WD002",
    description:
      "Thiết kế satin sang trọng, bề mặt bóng nhẹ. Phù hợp sự kiện, tiệc tối. Có thể phối cùng clutch & giày cao gót.",
    image:
      "assets/images/vaydahoi.png",
    images: [
      "https://filebroker-cdn.lazada.vn/kf/S1c429e094668411a83a8e927d2db7a23D.jpg",
      "https://img.lazcdn.com/g/ff/kf/S2ca8376cd36b4f50ab71eadbf964c6e5V.jpg_720x720q80.jpg_.webp",
      "https://filebroker-cdn.lazada.vn/kf/S3c2d694477ad4402ba7f3dcf84225e51n.jpg",
    ],
  },
  {
    id: "w-dress-003",
    name: "Đầm len body nữ cao cổ phong cách Hàn Quốc",
    price: 990000,
    gender: "women",
    category: "Váy",
    sku: "LD-WD003",
    description:
      "Váy len thu đông giữ ấm vừa đủ, form ôm nhẹ. Phù hợp đi làm/đi cà phê. Dễ kết hợp áo khoác.",
   image: "assets/images/vaythudong.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lowdwwqvi1qz23.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lowdwwqvkuvveb.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lowdwwquvknvf1.webp",
    ],
  },

  // WOMEN - Tops
  {
    id: "w-top-001",
    name: "Áo Sơ Mi Nữ ",
    price: 790000,
    gender: "women",
    category: "Áo",
    sku: "LD-WT001",
    description:
      "Sơ mi trắng basic, dễ phối quần/ váy. Chất vải đứng form, ít nhăn, phù hợp nhiều hoàn cảnh.",
    image: "assets/images/aosomi.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-meipuv7g48hsfb.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-meipv9dfjk7aa1.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-meipv9djr9jbd2.webp",
    ],
  },
  {
    id: "w-top-002",
    name: "Áo khoác blazer Lovito màu trơn",
    price: 551000,
    gender: "women",
    category: "Áo",
    sku: "LD-WT002",
    description:
      "Blazer thanh lịch, tôn vai và dáng. Phù hợp đi làm hoặc sự kiện. Màu trung tính dễ phối đồ.",
    image: "assets/images/aokhoac.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-824hk-mfmdknes46x50c.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-824ge-mfmdkno5cpak8b.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-824ir-mfmdknlsesjzad.webp",
    ],
  },
  {
    id: "w-top-003",
    name: "Áo cardigan mỏng vải trơn co dãn",
    price: 450000,
    gender: "women",
    category: "Áo",
    sku: "LD-WT003",
    description:
      "Cardigan len mỏng nhẹ, phù hợp thời tiết se lạnh. Dễ phối váy/quần và tạo vẻ thanh lịch.",
   image: "assets/images/aoca.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rav3-mameffsuzvxf93.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rau8-mamefgxx8xkj63.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rauf-mamefg9ia2gj4b.webp",
    ],
  },

  // WOMEN - Pants
  {
    id: "w-pants-001",
    name: "Quần Tây Nữ Ống Suông",
    price: 530000,
    gender: "women",
    category: "Quần",
    sku: "LD-WP001",
    description:
      "Quần tây chất liệu dày dặn vừa phải, form chuẩn công sở, dễ phối sơ mi/blazer.",
   image: "assets/images/quantay.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mb6esddzgp94c8.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mb6esde9gamw62.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mb6esddzi3tk15.webp",
    ],
  },
  {
    id: "w-pants-002",
    name: "Quần Jean Nữ Ống Rộng Dáng Suông",
    price: 369000,
    gender: "women",
    category: "Quần",
    sku: "LD-WP002",
    description:
      "Jeans ống suông thời thượng, co giãn nhẹ. Phối tốt cùng áo thun/sơ mi.",
    image: "assets/images/quansuong.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-md5zg2zfqpwt44.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-md5zg313mw642c.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-md5zg2tlz8vh97.webp",
    ],
  },

  // WOMEN - Accessories
  {
    id: "w-acc-001",
    name: "Túi xách nữ/dây đeo chéo thời trang",
    price: 1100000,
    gender: "women",
    category: "Phụ kiện",
    sku: "LD-WA001",
    description:
      "Túi mini nhỏ gọn, tiện mang theo. Phù hợp đi chơi/đi cà phê, phối cùng váy hoặc quần jeans.",
    image: "assets/images/tuideo.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mimzi9zp15omce.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mimzi1f82kg63d.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mimzhfr3ez2e4b.webp",
    ],
  },
  {
    id: "w-acc-002",
    name: "Kính Mát Nữ ins Influencer",
    price: 350000,
    gender: "women",
    category: "Phụ kiện",
    sku: "LD-WA002",
    description:
      "Phiên Bản Hàn Quốc Kính Mát Nữ ins Influencer Kính Thời Trang Nữ UV400 Không Khung Kính Quá Nữ",
    image: "assets/images/kinhmat.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rd4d-lw2sue8uaqq51a.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rd5e-lw2sufcso9u555.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rd3v-lw2sug5dig3wd7.webp",
    ],
  },

  // MEN - Tops
  {
    id: "m-top-001",
    name: "Áo Sơ Mi Oxford",
    price: 320000,
    gender: "men",
    category: "Áo",
    sku: "LD-MT001",
    description:
      "Sơ mi oxford lịch lãm, đứng form, dễ phối quần tây hoặc jeans. Phù hợp đi làm.",
    image: "assets/images/aonam.png",
    images: [
      "https://down-vn.img.susercontent.com/file/a9a7a89f02d992cac85d6a5ae5ad8cb3.webp",
      "https://down-vn.img.susercontent.com/file/ef491ddf1fc2c4bdc9d7ca5bc6929e10.webp",
      "https://down-vn.img.susercontent.com/file/7ac99384b2575699ee4bb203700e12b1.webp",
    ],
  },
  {
    id: "m-top-002",
    name: "Áo Khoác Jean Nam",
    price: 650000,
    gender: "men",
    category: "Áo",
    sku: "LD-MT002",
    description:
      "Áo Khoác Jean Nam Siêu Nhẹ ICON105 Lightweight Indigo Form Loose bền bỉ, phong cách street tối giản. Phối tốt cùng áo thun.",
    image: "assets/images/aokhoacc.png",
    images: [
      "https://cdn.hstatic.net/products/1000360022/ao-khoac-jean-nam-sieu-nhe-icon105-lightweight-indigo-form-loose17_49858463cd084ff4b2b387f7e99021e2_grande.jpg",
      "https://cdn.hstatic.net/products/1000360022/d0158_1_7a4e3c8bb4b042cf81e88257910d5b69_grande.jpg",
      "https://cdn.hstatic.net/products/1000360022/ca_-_akid0217_-_alid0035_-_qjid0265_-_tuid0057_-_1601__2__50f5c9cbb4ca467d920fbc49630be568_grande.jpg",
    ],
  },
  {
    id: "m-top-003",
    name: "ThaliaWisp Áo Thun Nam Mỹ Vintage",
    price: 447000,
    gender: "men",
    category: "Áo",
    sku: "LD-MT003",
    description:
      "haliaWisp Áo Thun Nam Mỹ Vintage In Chữ Mùa Hè Tay Ngắn Rời, chất cotton thoáng, dễ phối với mọi outfit. Mặc đi học/đi chơi.",
    image: "assets/images/aonaam.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-7ra3v-mbm5t7a02oiv5f.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7ra3f-mbm5t7xb60yef0.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7ra2v-mbm5taon60wq73.webp",
    ],
  },

  // MEN - Pants
  {
    id: "m-pants-001",
    name: "Quần Kaki SlimFit",
    price: 560000,
    gender: "men",
    category: "Quần",
    sku: "LD-MP001",
    description:
      "Quần kaki slim fit gọn gàng, phù hợp công sở. Co giãn nhẹ giúp thoải mái khi vận động.",
    image: "assets/images/quankaki.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivp0nxn47458e.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivp0nxnjncwcc.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mivp0nxn5lol67.webp",
    ],
  },
  {
    id: "m-pants-002",
    name: "Quần Jeans NIYUN Distressed Wash",
    price: 1380000,
    gender: "men",
    category: "Quần",
    sku: "LD-MP002",
    description:
      "Quần Jeans NIYUN Distressed Washtối, dễ phối áo sơ mi hoặc áo thun. Phù hợp đi làm/đi chơi.",
    image: "assets/images/quanjen.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ml8tn3stkydk4b.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ml0xvt5504jqf0.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-ml0xtkthfthc9d.webp",
    ],
  },

  // MEN - Accessories
  {
    id: "m-acc-001",
    name: "Thắt Lưng Nam MB Horseshoe Buckle Black/Brown",
    price: 6520000,
    gender: "men",
    category: "Phụ kiện",
    sku: "LD-MA001",
    description:
      "TThắt Lưng Nam MB Horseshoe Buckle Black/Brown 30mm Da Bê 2 Mặt Đảo Chiều, Khóa Palladium MB111080",
    image: "assets/images/thatlung.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miv1qpjva7lte3.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miv1qpk4gb2eb0.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-miv1qpjw6io52c.webp",
    ],
  },
  {
    id: "m-acc-002",
    name: "Đồng Hồ Dây Da",
    price: 456000,
    gender: "men",
    category: "Phụ kiện",
    sku: "LD-MA002",
    description:
      "Đồng hồ nam dây da PABLO RAEZ dạ quang chống nước lịch sự đơn giản U850 CARIENT thanh lịch, phù hợp cả đi làm và đi tiệc. Mặt đồng hồ tối giản.",
    image: "assets/images/dongho.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj877ok6794y38.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj877olb7k0769.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-820l4-mj877ou1tczlaf.webp",
    ],
  },
  {
    id: "m-acc-003",
    name: "Ví Da Nam Cao Cấp Genk - GBLux06",
    price: 880000,
    gender: "men",
    category: "Phụ kiện",
    sku: "LD-MA003",
    description:
      "Ví da gập nhỏ gọn, nhiều ngăn tiện dụng. Phù hợp dùng hằng ngày.",
    image: "assets/images/vinam.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m9lcpyt3foyi3f.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m9lcqjjh3gj26b.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m9lcr2s0wl5m7f.webp",
    ],
  },
  {
    id: "m-acc-004",
    name: "KÍNH PHÂN CỰC POLARIZED",
    price: 200000,
    gender: "men",
    category: "Phụ kiện",
    sku: "LD-MA004",
    description:
      "KÍNH PHÂN CỰC POLARIZED ĐI ĐÊM ĐI NGÀY CHỐNG TIA UV 3043, thiết kế thời trang, phù hợp cả đi biển và đi phố. Tròng kính phân cực chống chói hiệu quả.",
    image: "assets/images/kinhmatnam.png",
    images: [
      "https://down-vn.img.susercontent.com/file/07f0a9ca5ff1a23be24c5868f4017396.webp",
      "https://down-vn.img.susercontent.com/file/d1903d1489241f5f120e6c4ec0c2990f.webp",
      "https://down-vn.img.susercontent.com/file/d18ec64e04b19ff58ed158f3f77f22c5.webp",
    ],
  },
  {
    id: "m-acc-005",
    name: "Túi đeo chéo nam thời trang cao cấp",
    price: 330000,
    gender: "men",
    category: "Phụ kiện",
    sku: "LD-MA005",
    description:
      "Túi đeo chéo nam thời trang cao cấp, ko thấm nước, túi đeo nhiều lớp có dây kéo TS16 - Ladykiller, thiết kế hiện đại, phù hợp đi chơi hoặc đi làm. Chất liệu bền bỉ.",
    image: "assets/images/tuinam.png",
    images: [
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m6ykxbwurq8x7a.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m6ykxbwuqbohf3.webp",
      "https://down-vn.img.susercontent.com/file/vn-11134207-7ra0g-m6ykxbx4rbmpa7.webp",
    ],
  },

  // UNISEX
  {
    id: "u-acc-001",
    name: "Mũ Lưỡi Trai ",
    price: 260000,
    gender: "unisex",
    category: "Phụ kiện",
    sku: "LD-UA001",
    description:
      "Mũ lưỡi trai, form đẹp, dễ phối đồ. Phù hợp cả nam và nữ.",
    image: "assets/images/mualuoi.png",
    images: [
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rfhh-m3p6co31cl7b1c.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rff8-m3p6cp6pp5lp0f.webp",
      "https://down-vn.img.susercontent.com/file/sg-11134201-7rfib-m3p6cp0vxn4b58.webp",
    ],
  },
];

const DEFAULT_SIZES = ["S", "M", "L", "XL"];
const DEFAULT_COLORS = ["Đen", "Trắng", "Xanh", "Nâu"];

function collectProductImageCandidates(product) {
  const main = product?.image ? [product.image] : [];
  const extra = Array.isArray(product?.images) ? product.images : [];
  return [...main, ...extra].filter(Boolean);
}

function getExclusiveProductImages(productId) {
  const product = getProductById(productId);
  if (!product) return [];

  const ownImages = Array.from(new Set(collectProductImageCandidates(product)));
  if (!ownImages.length) return [];

  // Keep only this product's own image list and pad by repeating its first image.
  while (ownImages.length < 3) {
    ownImages.push(ownImages[0]);
  }
  return ownImages.slice(0, 10);
}

function getProductReviewImagePool(productId) {
  const product = getProductById(productId);
  if (!product) return [];
  return Array.from(new Set(collectProductImageCandidates(product)));
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn("readJSON failed:", key, err);
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatVND(amount) {
  try {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount} VNĐ`;
  }
}

function getCurrentUser() {
  return readJSON(STORAGE.CURRENT_USER, null);
}

function setCurrentUser(user) {
  writeJSON(STORAGE.CURRENT_USER, user);
}

function getUsers() {
  return readJSON(STORAGE.USERS, []);
}

function saveUsers(users) {
  writeJSON(STORAGE.USERS, users);
}

function signUp({ name, email, password, phone }) {
  const users = getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, message: "Email này đã được đăng ký. Hãy đăng nhập nhé." };
  }
  const user = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: password, // demo only
    phone: (phone || "").trim(),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone });
  return { ok: true, user };
}

function signIn({ email, password }) {
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || user.password !== password) {
    return { ok: false, message: "Sai email hoặc mật khẩu." };
  }
  setCurrentUser({ id: user.id, name: user.name, email: user.email, phone: user.phone });
  return { ok: true, user };
}

function signOut() {
  localStorage.removeItem(STORAGE.CURRENT_USER);
}

/* Cart */
function getCart() {
  return readJSON(STORAGE.CART, []);
}

function saveCart(cart) {
  writeJSON(STORAGE.CART, cart);
  updateCartCount();
}

function getCartCount() {
  return getCart().reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
}

function defaultVariant() {
  return { size: "M", color: "Đen" };
}

function addToCart(productId, variant = defaultVariant(), qty = 1) {
  const cart = getCart();
  const key = `${productId}|${variant.size}|${variant.color}`;
  const existing = cart.find((it) => it.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, productId, variant, qty });
  }
  saveCart(cart);
  toast("Đã thêm vào giỏ hàng!");
}

function updateCartItem(key, updates) {
  const cart = getCart();
  const item = cart.find((it) => it.key === key);
  if (!item) return;
  Object.assign(item, updates);
  saveCart(cart);
}

function removeCartItem(key) {
  const cart = getCart().filter((it) => it.key !== key);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

/* Orders */
function getOrdersMap() {
  return readJSON(STORAGE.ORDERS, {});
}

function saveOrdersMap(map) {
  writeJSON(STORAGE.ORDERS, map);
}

function getOrdersForEmail(email) {
  const map = getOrdersMap();
  return map[email] || [];
}

function saveOrdersForEmail(email, orders) {
  const map = getOrdersMap();
  map[email] = orders;
  saveOrdersMap(map);
}

function calcCartTotal(cart) {
  return cart.reduce((sum, it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    const price = p ? p.price : 0;
    return sum + price * (Number(it.qty) || 0);
  }, 0);
}

function createOrderFromCart(options = {}) {
  const user = getCurrentUser();
  if (!user) return { ok: false, message: "Bạn cần đăng nhập để đặt hàng." };

  const sourceCart = Array.isArray(options.cartItems) ? options.cartItems : getCart();
  const cart = sourceCart.map((it) => ({
    ...it,
    qty: Math.max(1, Number(it?.qty) || 1),
    variant: { ...(it?.variant || {}) },
  }));
  if (!cart.length) return { ok: false, message: "Giỏ hàng đang trống." };

  const totals = calcTotals(cart);
  const total = totals.total;
  const order = {
    id: `OD${Date.now()}`,
    createdAt: new Date().toISOString(),
    items: cart,
    subtotal: totals.subtotal,
    discount: { percent: totals.discountPercent, amount: totals.discountAmount, code: totals.coupon?.code || null },
    total: totals.total,
    statusIndex: 0,
    payment: options.payment || { method: "unpaid", status: "unpaid" },
    shipping: options.shipping || null,
    review: null,
  };

  const orders = getOrdersForEmail(user.email);
  orders.unshift(order);
  saveOrdersForEmail(user.email, orders);

  if (options.clearStoredCart !== false) {
    clearCart();
  }
  return { ok: true, order };
}

function advanceOrderStatus(orderId) {
  const user = getCurrentUser();
  if (!user) return;

  const orders = getOrdersForEmail(user.email);
  const order = orders.find((o) => o.id === orderId);
  if (!order) return;

  // For demo: allow advancing until "delivered"
  if (order.statusIndex < 3) {
    order.statusIndex += 1;
    saveOrdersForEmail(user.email, orders);
  }
}

function submitReview(orderId, rating, comment, images = []) {
  const user = getCurrentUser();
  if (!user) return { ok: false, message: "Bạn cần đăng nhập." };

  const orders = getOrdersForEmail(user.email);
  const order = orders.find((o) => o.id === orderId);
  if (!order) return { ok: false, message: "Không tìm thấy đơn hàng." };

  if (order.statusIndex < 3) {
    return { ok: false, message: "Đơn hàng chưa đến, chưa thể đánh giá." };
  }

  const safeRating = normalizeOrderReviewRating(rating);
  const safeImages = sanitizeReviewImages(images, REVIEW_UPLOAD_MAX_FILES);
  order.review = {
    rating: safeRating,
    comment: (comment || "").trim(),
    images: safeImages,
    reviewedAt: new Date().toISOString(),
  };
  order.statusIndex = 4;

  try {
    // also add review to each product (demo)
    addReviewsForOrderItems(
      order.items || [],
      user.email,
      order.review.rating,
      order.review.comment,
      order.review.images
    );
    saveOrdersForEmail(user.email, orders);
  } catch (err) {
    console.error("submitReview failed:", err);
    return { ok: false, message: "Không thể lưu đánh giá. Vui lòng giảm kích thước/số lượng ảnh." };
  }

  return { ok: true };
}

/* Contact messages */
function saveMessage(message) {
  const list = readJSON(STORAGE.MESSAGES, []);
  list.unshift({ ...message, id: `MSG${Date.now()}`, createdAt: new Date().toISOString() });
  writeJSON(STORAGE.MESSAGES, list);
}

/* UI helpers */
function $(sel) {
  return document.querySelector(sel);
}

function toast(msg) {
  // Simple "toast" using alert fallback
  const el = $("#toast");
  if (!el) {
    alert(msg);
    return;
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  countEl.textContent = String(getCartCount());
}

function updateAccountUI() {
  const user = getCurrentUser();
  const accountLink = document.getElementById("account-link");
  const accountMenu = document.getElementById("account-menu");
  const dropdown = document.getElementById("account-dropdown");

  if (!accountLink || !accountMenu) return;

  if (user) {
    accountLink.textContent = `👤 ${user.name || "Tài khoản"}`;
    accountLink.setAttribute("href", "account.html");
    if (dropdown) {
      // attach logout
      const logoutBtn = document.getElementById("logout-btn");
      if (logoutBtn) {
        logoutBtn.onclick = () => {
          signOut();
          toast("Đã đăng xuất");
          setTimeout(() => (window.location.href = "index.html"), 300);
        };
      }
    }
  } else {
    accountLink.textContent = "Đăng nhập";
    accountLink.setAttribute("href", "login.html");
    accountMenu.classList.remove("open");
  }
}

function initNavbar() {
  updateCartCount();
  updateAccountUI();

  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
  }

  const accountMenu = document.getElementById("account-menu");
  const accountLink = document.getElementById("account-link");
  if (accountMenu && accountLink) {
    accountLink.addEventListener("click", (e) => {
      const user = getCurrentUser();
      if (!user) return; // normal link to login
      // if logged in, toggle dropdown
      e.preventDefault();
      accountMenu.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!accountMenu.contains(e.target)) accountMenu.classList.remove("open");
    });
  }
}

function initAccordions() {
  document.querySelectorAll(".accordion").forEach((acc) => {
    acc.querySelectorAll(".acc-item").forEach((item) => {
      const btn = item.querySelector(".acc-btn");
      const panel = item.querySelector(".acc-panel");
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        // close others
        acc.querySelectorAll(".acc-item").forEach((it) => {
          if (it === item) return;
          it.classList.remove("open");
          const p = it.querySelector(".acc-panel");
          if (p) p.style.maxHeight = null;
        });

        // toggle this
        const open = item.classList.toggle("open");
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : null;
      });
    });
  });
}

function initFloatingButtons() {
  if (document.getElementById("float-links")) return;
  const wrap = document.createElement("div");
  wrap.id = "float-links";
  wrap.innerHTML = `
    <a class="float-btn" href="https://m.me/" target="_blank" rel="noopener" aria-label="Messenger">
      <span class="float-ico">💬</span>
    </a>
    <a class="float-btn" href="https://zalo.me/" target="_blank" rel="noopener" aria-label="Zalo">
      <span class="float-ico">Zalo</span>
    </a>
  `;
  document.body.appendChild(wrap);
}

function initWelcomeModal() {
  // Show on homepage, but hide for 24 hours after user clicks X
  const page = document.body.getAttribute("data-page");
  if (page !== "home") return;
  if (document.querySelector(".welcome-modal")) return;

  const dismissKey = "luxury_welcome_dismiss_until";
  const dismissUntil = Number(localStorage.getItem(dismissKey) || 0);
  if (dismissUntil > Date.now()) return;

  const modal = document.createElement("div");
  modal.className = "welcome-modal";
  modal.innerHTML = `
    <div class="wm-backdrop"></div>
    <div class="wm-card" role="dialog" aria-modal="true" aria-label="Chào mừng">
      <button class="wm-close" type="button" aria-label="Đóng">×</button>
      <div class="wm-title">📣 Chào mừng bạn đến Shop THINH SUYE!</div>
      <div class="wm-body">
        <div class="wm-strong">Ưu đãi hôm nay:</div>
        <ul>
          <li>Nhập <strong>LUXURY20</strong> giảm <strong>20%</strong> toàn bộ sản phẩm.</li>
          <li>Nhập <strong>SALE25</strong> giảm <strong>25%</strong> toàn bộ sản phẩm.</li>
          <li>Freeship Khu Vực Tân PHú .</li>
          <li>Hỗ trợ thanh toán: Chuyển khoản / MoMo.</li>
        </ul>
        <div class="helper" style="margin-top:8px">* Cảm Ơn Khách Hàng Đã Ghé Vào Shop</div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const closeBtn = modal.querySelector(".wm-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      const oneDayMs = 24 * 60 * 60 * 1000;
      localStorage.setItem(dismissKey, String(Date.now() + oneDayMs));
      modal.remove();
    });
  }
}

function getSharedFooterInnerHtml() {
  return `
    <div class="site-footer__top">
      <div class="container">
        <div class="site-footer__grid">
          <div class="footer-col footer-brand">
            <div class="footer-logo">THINH SUYE</div>
            <div class="footer-company">
              <div class="footer-company__name">SHOP THỜI TRANG THINH SUYE VIỆT NAM</div>
              <div class="footer-company__line"><strong>Hotline:</strong> 1900 1234</div>
              <div class="footer-company__line">09:00 - 22:00 tất cả các ngày trong tuần.</div>

              <div class="footer-company__line" style="margin-top:12px">
                <strong>Cơ Sở :</strong> 56 Lê Văn Phan, Phú Thọ Hòa, Tân Phú, TP.HCM.
              </div>
            </div>
          </div>

          <div class="footer-col">
            <div class="footer-title">Giới thiệu</div>
            <ul class="footer-links">
              <li><a href="contact.html">Liên hệ với Thinh Suye </a></li>
              <li><a href="privacy.html">Chính sách bảo mật</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <div class="footer-title">Hỗ trợ khách hàng</div>
            <ul class="footer-links">
              <li><a href="support-faq.html">Hỏi đáp</a></li>
              <li><a href="support-loyalty.html">Chính sách khách hàng thân thiết</a></li>
              <li><a href="support-shipping.html">Chính sách vận chuyển</a></li>
              <li><a href="support-size.html">Hướng dẫn chọn kích cỡ</a></li>
              <li><a href="support-returns.html">Quy định đổi hàng</a></li>
              <li><a href="collections.html">Hướng dẫn mua hàng</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <div class="footer-title">Kết nối</div>
            <div class="footer-social">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
                <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>
                <span class="sr-only">Facebook</span>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">
                <i class="fa-brands fa-instagram" aria-hidden="true"></i>
                <span class="sr-only">Instagram</span>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">
                <i class="fa-brands fa-youtube" aria-hidden="true"></i>
                <span class="sr-only">YouTube</span>
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">
                <i class="fa-brands fa-tiktok" aria-hidden="true"></i>
                <span class="sr-only">TikTok</span>
              </a>
            </div>

            <div class="footer-title" style="margin-top:18px">Phương thức thanh toán</div>
            <div class="footer-payments">
              <span class="pay-badge">VISA</span>
              <span class="pay-badge">MASTER</span>
              <span class="pay-badge">MOMO</span>
              <span class="pay-badge">COD</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="site-footer__bottom">
      <div class="container">
        © <span data-current-year></span> by Thinh Suye. All rights reserved.
      </div>
    </div>
  `;
}

function normalizeHtml(html) {
  return String(html || "").replace(/\s+/g, " ").trim();
}

function initSharedFooter() {
  const desiredInner = getSharedFooterInnerHtml();
  let footer = document.querySelector("footer.site-footer");

  if (!footer) {
    footer = document.createElement("footer");
    footer.className = "site-footer";
    document.body.appendChild(footer);
  }

  if (normalizeHtml(footer.innerHTML) !== normalizeHtml(desiredInner)) {
    footer.innerHTML = desiredInner;
  }
}

function productUrl(id) {
  return `product.html?id=${encodeURIComponent(id)}`;
}

function renderProductCard(p) {
  const genderLabel =
    p.gender === "women" ? "Nữ" : p.gender === "men" ? "Nam" : "Unisex";
  return `
    <div class="product-card">
      <div class="product-media">
        <a class="product-link" href="${productUrl(p.id)}" aria-label="Xem thông tin ${escapeHtml(
          p.name
        )}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" class="product-image">
        </a>

        <div class="product-overlay" aria-hidden="true">
          <a class="overlay-btn" href="${productUrl(p.id)}">Xem thông tin</a>
        </div>
      </div>

      <div class="product-info">
        <div class="product-meta">
          <span class="pill">${genderLabel}</span>
          <span class="pill">${escapeHtml(p.category)}</span>
        </div>
        <a class="product-title-link" href="${productUrl(p.id)}">
          <h3 class="product-title">${escapeHtml(p.name)}</h3>
        </a>
        <span class="product-price">${formatVND(p.price)}</span>
      </div>
    </div>
  `;
}


function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

function renderRelatedProducts(current) {
  const sameCat = PRODUCTS.filter(
    (p) => p.id !== current.id && p.category === current.category
  );
  const sameGender = PRODUCTS.filter(
    (p) => p.id !== current.id && p.gender === current.gender
  );

  const merged = [...sameCat, ...sameGender];
  const unique = [];
  const seen = new Set();
  for (const p of merged) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    unique.push(p);
    if (unique.length >= 6) break;
  }
  return unique;
}

/* Size guide + Reviews (demo) */
const SIZE_GUIDES = {
  "Áo": [
    { size: "S", height: "155–165", weight: "45–52" },
    { size: "M", height: "160–170", weight: "53–60" },
    { size: "L", height: "165–175", weight: "61–70" },
    { size: "XL", height: "170–180", weight: "71–80" },
  ],
  "Quần": [
    { size: "S", height: "155–165", weight: "45–52" },
    { size: "M", height: "160–170", weight: "53–62" },
    { size: "L", height: "165–175", weight: "63–72" },
    { size: "XL", height: "170–180", weight: "73–82" },
  ],
  "Váy": [
    { size: "S", height: "155–165", weight: "45–52" },
    { size: "M", height: "160–170", weight: "53–60" },
    { size: "L", height: "165–175", weight: "61–70" },
    { size: "XL", height: "170–180", weight: "71–80" },
  ],
};

function renderSizeGuideHtml(product) {
  const rows = SIZE_GUIDES[product.category];
  if (!rows) return "";
  return `
    <div class="size-guide">
      <div class="size-guide__title">Bảng size theo chiều cao & cân nặng (tham khảo)</div>
      <div class="size-guide__table-wrap">
        <table class="size-table">
          <thead>
            <tr>
              <th>Size</th>
              <th>Chiều cao (cm)</th>
              <th>Cân nặng (kg)</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
                <tr>
                  <td><strong>${escapeHtml(r.size)}</strong></td>
                  <td>${escapeHtml(r.height)}</td>
                  <td>${escapeHtml(r.weight)}</td>
                </tr>
              `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="helper" style="margin-top:6px">* Số đo có thể thay đổi nhẹ tuỳ form/chất liệu.</div>
    </div>
  `;
}

function getReviewsMap() {
  return readJSON(STORAGE.REVIEWS, {});
}
function saveReviewsMap(map) {
  writeJSON(STORAGE.REVIEWS, map);
}

const REVIEW_SEED_COUNT = 10;
const REVIEW_INITIAL_VISIBLE = 2;
const REVIEW_MIN_AVG = 4.9;
const REVIEW_RATING_PATTERN = [5, 5, 5, 5, 5, 5, 5, 5, 5, 4];
const REVIEW_UPLOAD_MAX_FILES = 4;
const REVIEW_UPLOAD_MAX_EDGE = 1280;
const REVIEW_UPLOAD_JPEG_QUALITY = 0.82;
const REVIEW_SEED_USERS = [
  "honghoa081116",
  "minhthu_ng",
  "lamtran_92",
  "thanhha.store",
  "khanhlinh88",
  "hoangphuc.fit",
  "myduyenxinh",
  "tuananh_style",
  "haanh.tran",
  "trucquynh12",
  "phuongnhi_27",
  "baotran_09",
  "quynhanh.m",
  "ngocmai_90",
  "linhchi.bui",
  "ducanh_95",
  "nganpham_34",
  "thuytien.99",
  "kimanh.ng",
  "nhatminh_hn",
  "hoanganh.sg",
  "huyenmiu_",
  "kietnguyen",
  "myhanh.store",
];
const REVIEW_COMMENTS_BY_RATING = {
  5: [
    "Đường may gọn, form lên dáng đẹp. Nhận hàng ưng hơn mong đợi.",
    "Vải mềm, mặc rất thoải mái. Màu đúng ảnh, đáng tiền.",
    "Shop tư vấn nhanh, giao đúng size. Sẽ quay lại mua thêm.",
    "Đóng gói cẩn thận, chất vải xịn, mặc lên sang hơn nhiều.",
    "Sản phẩm đẹp, không có chỉ thừa. Mặc đi làm/đi chơi đều hợp.",
  ],
  4: [
    "Chất lượng ổn trong tầm giá, mặc khá tôn dáng.",
    "Màu hơi lệch nhẹ so với ảnh nhưng tổng thể vẫn đẹp.",
    "Giao nhanh, sản phẩm đúng mô tả. Form vừa vặn.",
    "Mặc thoải mái, chỉ cần ủi nhẹ trước khi mặc là đẹp.",
    "Khá hài lòng, sẽ theo dõi shop thêm.",
  ],
  3: [
    "Tạm ổn, chất liệu ở mức vừa phải.",
    "Form mặc được, chưa thật sự xuất sắc nhưng dùng ổn.",
    "Đúng mô tả cơ bản, kỳ vọng cao hơn một chút.",
    "Sản phẩm bình thường, giao hàng đúng hẹn.",
    "Ổn cho nhu cầu mặc hằng ngày.",
  ],
  2: [
    "Form chưa hợp với mình, cần cân nhắc kỹ size.",
    "Màu thực tế đậm hơn ảnh, trải nghiệm ở mức tạm.",
    "Chất liệu chưa đúng kỳ vọng của mình.",
  ],
  1: [
    "Nhận hàng chưa ưng ý, sẽ liên hệ shop hỗ trợ thêm.",
    "Không hợp form, trải nghiệm chưa tốt.",
    "Mình chưa hài lòng với lần mua này.",
  ],
};

function hashText(text) {
  const src = String(text || "");
  let h = 0;
  for (let i = 0; i < src.length; i += 1) {
    h = (h * 31 + src.charCodeAt(i)) >>> 0;
  }
  return h;
}

function normalizeReviewRating(rating) {
  const n = Math.round(Number(rating) || 5);
  return n >= 5 ? 5 : 4;
}

function normalizeOrderReviewRating(rating) {
  const n = Math.round(Number(rating) || 0);
  if (n <= 1) return 1;
  if (n >= 5) return 5;
  return n;
}

function sanitizeReviewImages(images, maxCount = REVIEW_UPLOAD_MAX_FILES) {
  return Array.from(
    new Set(
      (Array.isArray(images) ? images : [])
        .map((src) => (typeof src === "string" ? src.trim() : ""))
        .filter(
          (src) =>
            src &&
            (src.startsWith("data:image/") ||
              src.startsWith("https://") ||
              src.startsWith("http://") ||
              src.startsWith("assets/images/"))
        )
    )
  ).slice(0, maxCount);
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("Không thể đọc ảnh."));
    reader.readAsDataURL(file);
  });
}

function loadImageFromSrc(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không thể xử lý ảnh."));
    img.src = src;
  });
}

async function toReviewUploadDataURL(file) {
  if (!file || !/^image\//i.test(file.type || "")) return null;
  const raw = await readFileAsDataURL(file);
  if (!raw.startsWith("data:image/")) return null;

  try {
    const img = await loadImageFromSrc(raw);
    const srcW = img.naturalWidth || img.width || 0;
    const srcH = img.naturalHeight || img.height || 0;
    if (!srcW || !srcH) return raw;

    const scale = Math.min(1, REVIEW_UPLOAD_MAX_EDGE / Math.max(srcW, srcH));
    if (scale >= 0.999) return raw;

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(srcW * scale));
    canvas.height = Math.max(1, Math.round(srcH * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return raw;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", REVIEW_UPLOAD_JPEG_QUALITY);
  } catch (err) {
    console.warn("Review image optimize failed:", err);
    return raw;
  }
}

async function collectReviewUploadImages(fileList, maxCount = REVIEW_UPLOAD_MAX_FILES) {
  const files = Array.from(fileList || [])
    .filter((file) => /^image\//i.test(file.type || ""))
    .slice(0, maxCount);

  const out = [];
  for (const file of files) {
    try {
      const dataUrl = await toReviewUploadDataURL(file);
      if (dataUrl) out.push(dataUrl);
    } catch (err) {
      console.warn("Collect review image failed:", err);
    }
  }
  return sanitizeReviewImages(out, maxCount);
}

function renderReviewMedia(images, maxCount = 6) {
  const safe = sanitizeReviewImages(images, maxCount);
  if (!safe.length) return "";
  return `
    <div class="review-media">
      ${safe
        .map((src) => `<img class="rv-thumb" src="${escapeAttr(src)}" alt="Ảnh đánh giá">`)
        .join("")}
    </div>
  `;
}

function enforceMinimumReviewAverage(list, minAvg = REVIEW_MIN_AVG) {
  const next = (list || []).map((rv) => ({
    ...rv,
    rating: normalizeReviewRating(rv.rating),
  }));
  if (!next.length) return next;

  const calcAvg = () =>
    next.reduce((sum, rv) => sum + (Number(rv.rating) || 0), 0) / next.length;

  for (let i = 0; i < next.length && calcAvg() < minAvg; i += 1) {
    if ((Number(next[i].rating) || 0) < 5) {
      next[i].rating = 5;
    }
  }
  return next;
}

function getSeedReviewVariant(product, index, seed) {
  const color = DEFAULT_COLORS[(seed + index) % DEFAULT_COLORS.length];
  if (!product || product.category === "Phụ kiện") {
    const accVariants = ["Bản tiêu chuẩn", "Bản basic", "Bản mới", "Bản premium"];
    return `${color} • ${accVariants[(seed + index) % accVariants.length]}`;
  }
  const size = DEFAULT_SIZES[(seed + index) % DEFAULT_SIZES.length];
  return `${size} • ${color}`;
}

function buildSeedReviewsForProduct(productId) {
  const product = getProductById(productId);
  const seed = hashText(productId);
  const now = Date.now();
  const usedUserIndex = new Set();
  const list = [];
  const imgPool = getProductReviewImagePool(productId);
  const imgOrder = imgPool.length
    ? imgPool.map((_, idx) => imgPool[(idx + (seed % imgPool.length)) % imgPool.length])
    : [];

  for (let i = 0; i < REVIEW_SEED_COUNT; i += 1) {
    let userIndex = (seed + i * 7) % REVIEW_SEED_USERS.length;
    while (usedUserIndex.has(userIndex)) {
      userIndex = (userIndex + 1) % REVIEW_SEED_USERS.length;
    }
    usedUserIndex.add(userIndex);

    const rating = normalizeReviewRating(
      REVIEW_RATING_PATTERN[(seed + i) % REVIEW_RATING_PATTERN.length]
    );
    const comments = REVIEW_COMMENTS_BY_RATING[rating] || REVIEW_COMMENTS_BY_RATING[4];
    const comment = comments[(seed + i * 3) % comments.length];
    const createdAt = new Date(now - ((i + 1) * 36 + (seed % 12)) * 60 * 60 * 1000).toISOString();

    const images = i < imgOrder.length ? [imgOrder[i]] : [];

    list.push({
      user: REVIEW_SEED_USERS[userIndex],
      rating,
      createdAt,
      variant: getSeedReviewVariant(product, i, seed),
      comment,
      images,
      likes: 8 + ((seed + i * 17) % 420),
    });
  }

  return list;
}

function getReviewsForProduct(productId) {
  const map = getReviewsMap();
  const existingRaw = Array.isArray(map[productId]) ? map[productId] : [];
  const ownImgPool = getProductReviewImagePool(productId);
  const usedImages = new Set();
  const seedBase = hashText(productId);

  function normalizeReviewEntry(rv, index) {
    const rating = normalizeReviewRating(rv?.rating);
    const comments = REVIEW_COMMENTS_BY_RATING[rating] || REVIEW_COMMENTS_BY_RATING[5];
    const fallbackComment = comments[(seedBase + index * 11) % comments.length];
    const rawImages = sanitizeReviewImages(rv?.images, 6);
    const ownCandidates = rawImages.filter((src) => ownImgPool.includes(src));
    const externalImages = rawImages.filter((src) => !ownImgPool.includes(src));
    let chosen = ownCandidates.find((src) => !usedImages.has(src));
    if (!chosen) {
      chosen = ownImgPool.find((src) => !usedImages.has(src)) || null;
    }
    if (chosen) usedImages.add(chosen);

    return {
      ...rv,
      user: rv?.user || "Khách hàng",
      rating,
      comment: (rv?.comment || "").trim() || fallbackComment,
      images: chosen ? [...externalImages, chosen].slice(0, 6) : externalImages.slice(0, 6),
      likes: Math.max(0, Number(rv?.likes) || 0),
    };
  }

  let merged = existingRaw.map((rv, idx) => normalizeReviewEntry(rv, idx));
  if (merged.length < REVIEW_SEED_COUNT) {
    const seed = buildSeedReviewsForProduct(productId);
    for (const rv of seed) {
      if (merged.length >= REVIEW_SEED_COUNT) break;
      merged.push(normalizeReviewEntry(rv, merged.length));
    }
  }

  merged = enforceMinimumReviewAverage(merged, REVIEW_MIN_AVG);
  map[productId] = merged;
  saveReviewsMap(map);
  return merged;
}

function addReviewsForOrderItems(items, reviewerEmail, rating, comment, images = []) {
  const map = getReviewsMap();
  const username = (reviewerEmail || "").split("@")[0] || "khachhang";
  const safeRating = normalizeReviewRating(rating);
  const safeImages = sanitizeReviewImages(images, REVIEW_UPLOAD_MAX_FILES);

  items.forEach((it) => {
    const pid = it.productId;
    if (!pid) return;
    if (!Array.isArray(map[pid])) map[pid] = [];
    map[pid].unshift({
      user: username,
      rating: safeRating,
      createdAt: new Date().toISOString(),
      variant: `${it.variant?.size ? it.variant.size + " • " : ""}${it.variant?.color || ""}`.trim(),
      comment: comment || "Sản phẩm tốt.",
      images: safeImages,
      likes: 0,
    });
  });

  saveReviewsMap(map);
}

function renderStars(rating) {
  const r = Math.max(0, Math.min(5, Number(rating) || 0));
  const full = Math.round(r);
  return `<span class="stars" aria-label="${full} sao">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>`;
}

function renderProductReviews(productId, state = {}) {
  const box = document.getElementById("product-review-box");
  if (!box) return;

  const reviews = getReviewsForProduct(productId);
  const avg = reviews.length
    ? reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / reviews.length
    : 0;

  const counts = [0, 0, 0, 0, 0, 0];
  reviews.forEach((r) => {
    const k = Math.max(1, Math.min(5, Number(r.rating) || 0));
    counts[k] += 1;
  });

  const active = state.active || "all";
  const expanded = Boolean(state.expanded);
  function filteredList() {
    if (active === "all") return reviews;
    const k = Number(active);
    return reviews.filter((r) => Number(r.rating) === k);
  }
  const filtered = filteredList();
  const visible = expanded ? filtered : filtered.slice(0, REVIEW_INITIAL_VISIBLE);
  const remain = Math.max(0, filtered.length - visible.length);

  function renderList(list) {
    if (!list.length) return `<div class="helper" style="margin-top:12px">Chưa có đánh giá phù hợp.</div>`;
    return list
      .map((r) => {
        const date = new Date(r.createdAt).toLocaleString("vi-VN");
        const mediaHtml = renderReviewMedia(r.images, 6);

        return `
          <div class="review-item">
            <div class="review-avatar">👤</div>
            <div class="review-body">
              <div class="review-user">${escapeHtml(r.user || "Khách hàng")}</div>
              <div class="review-stars">${renderStars(r.rating)}</div>
              <div class="review-meta">${escapeHtml(date)}${r.variant ? ` | ${escapeHtml(r.variant)}` : ""}</div>
              <div class="review-text">${escapeHtml(r.comment || "").replaceAll("\n", "<br>")}</div>
              ${mediaHtml}
              <div class="review-like">👍 ${escapeHtml(r.likes || 0)}</div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  box.innerHTML = `
    <div class="card" style="margin-top:16px">
      <h3 style="margin-bottom:10px">ĐÁNH GIÁ SẢN PHẨM</h3>
      <div class="review-head">
        <div class="review-score">
          <div class="score-big">${avg.toFixed(1)}</div>
          <div class="score-sub">trên 5</div>
          <div class="score-stars">${renderStars(avg)}</div>
        </div>

        <div class="review-filters">
          <button class="rf-btn ${active === "all" ? "active" : ""}" data-rf="all">Tất cả (${reviews.length})</button>
          ${[5, 4]
            .map(
              (k) =>
                `<button class="rf-btn ${String(active) === String(k) ? "active" : ""}" data-rf="${k}">${k} Sao (${counts[k] || 0})</button>`
            )
            .join("")}
        </div>
      </div>

      <div id="review-list" class="review-list">
        ${renderList(visible)}
      </div>

      ${
        remain > 0
          ? `
        <div class="review-more-wrap">
          <button class="btn review-more-btn" type="button" data-review-more="1">Xem thêm ${remain} đánh giá</button>
        </div>
      `
          : ``
      }
    </div>
  `;

  box.querySelectorAll("[data-rf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextActive = btn.getAttribute("data-rf") || "all";
      renderProductReviews(productId, { active: nextActive, expanded: false });
    });
  });

  const moreBtn = box.querySelector("[data-review-more]");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      renderProductReviews(productId, { active, expanded: true });
    });
  }
}

/* Page: Product detail */
function initProductDetail() {
  const root = document.getElementById("product-root");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Nếu mở trực tiếp product.html mà không có ?id=...
  if (!id) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Thiếu mã sản phẩm</h3>
        <p class="helper">Vui lòng mở sản phẩm từ <b>Bộ sưu tập</b> hoặc kiểm tra tham số <strong>?id=</strong> trên URL.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="collections.html">Đi tới bộ sưu tập</a>
        </div>
      </div>
    `;
    return;
  }

  const product = getProductById(id);

  if (!product) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Không tìm thấy sản phẩm</h3>
        <p class="helper">Sản phẩm không tồn tại hoặc đã bị xoá.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="collections.html">Quay lại bộ sưu tập</a>
        </div>
      </div>
    `;
    return;
  }

  const genderLabel =
    product.gender === "women" ? "Nữ" : product.gender === "men" ? "Nam" : "Unisex";
  const isAccessory = product.category === "Phụ kiện";
  const images = getExclusiveProductImages(product.id);

  root.innerHTML = `
    <div class="card">
      <div class="breadcrumbs">
        <a href="index.html">Trang chủ</a> <span class="sep">/</span>
        <a href="collections.html">Bộ sưu tập</a> <span class="sep">/</span>
        <a href="collections.html?gender=${encodeURIComponent(product.gender)}">${escapeHtml(
          genderLabel
        )}</a> <span class="sep">/</span>
        <strong>${escapeHtml(product.name)}</strong>
      </div>

      <div class="product-detail">
        <div class="product-gallery">
          <div class="carousel" data-carousel>
            <div class="carousel-track" id="pd-track">
              ${images
                .slice(0, 10)
                .map(
                  (src, idx) => `
                    <div class="carousel-slide" data-slide="${idx}">
                      <img src="${src}" alt="Ảnh ${idx + 1} của ${escapeHtml(product.name)}">
                    </div>
                  `
                )
                .join("")}
            </div>

            <button class="carousel-btn prev" type="button" id="pd-prev" aria-label="Ảnh trước">‹</button>
            <button class="carousel-btn next" type="button" id="pd-next" aria-label="Ảnh sau">›</button>

            <div class="carousel-dots" id="pd-dots" aria-label="Chọn ảnh">
              ${images
                .slice(0, 10)
                .map((_, idx) => `<button class="dot" type="button" data-dot="${idx}" aria-label="Đến ảnh ${idx + 1}"></button>`)
                .join("")}
            </div>
          </div>
        </div>

        <div class="product-summary">
          <h1 class="product-h1">${escapeHtml(product.name)}</h1>

          <div class="product-tags">
            <span class="pill">${escapeHtml(genderLabel)}</span>
            <span class="pill">${escapeHtml(product.category)}</span>
            <span class="pill">SKU: ${escapeHtml(product.sku || product.id)}</span>
          </div>

          <div class="product-price-big">${formatVND(product.price)}</div>
          <p class="helper" style="margin-top:6px">
            * Vui lòng liên hệ shop để xác nhận tồn kho.
          </p>

          <div class="variant-grid">
            ${isAccessory ? `` : `
            <div class="field">
              <label for="pd-size">Size</label>
              <select id="pd-size">
                ${DEFAULT_SIZES.map((s) => `<option value="${s}">${s}</option>`).join("")}
              </select>
            </div>`}
            <div class="field">
              <label for="pd-color">Màu</label>
              <select id="pd-color">
                ${DEFAULT_COLORS.map((c) => `<option value="${c}">${c}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="pd-qty">Số lượng</label>
              <input id="pd-qty" type="text" inputmode="numeric" value="1" aria-label="Số lượng">
            </div>
          </div>

          <div class="product-cta">
            <button class="btn btn-primary" type="button" id="pd-add">Thêm vào giỏ</button>
            <button class="btn" type="button" id="pd-buy">Mua ngay</button>
            <a class="btn" href="cart.html">Xem giỏ hàng</a>
          </div>

          <div class="product-desc">
            <h3>Mô tả</h3>
            <p>${escapeHtml(product.description || "Sản phẩm thời trang tối giản, dễ phối đồ.")}</p>
          </div>
        </div>

        <div class="product-info-box product-info-box--wide">
          <h3>Thông tin sản phẩm</h3>
          <ul class="info-list">
            <li><strong>Danh mục:</strong> ${escapeHtml(product.category)}</li>
            <li><strong>Khu vực:</strong> ${escapeHtml(genderLabel)}</li>
            <li><strong>Chất liệu:</strong> Vải cao cấp</li>
            <li><strong>Bảo quản:</strong> Giặt nhẹ, không sấy nhiệt cao</li>
          </ul>
        </div>
        ${
          !isAccessory
            ? `<div class="product-size-box product-size-box--wide">${renderSizeGuideHtml(product)}</div>`
            : ``
        }
        <div class="product-review-box product-review-box--wide" id="product-review-box"></div>
      </div>
    </div>

    <div style="margin-top:18px">
      <h2 class="section-title" style="margin-bottom:10px">Sản phẩm liên quan</h2>
      <div id="related-products" class="product-grid"></div>
    </div>
  `;

  // Carousel
  const track = document.getElementById("pd-track");
  const dotsWrap = document.getElementById("pd-dots");
  const prevBtn = document.getElementById("pd-prev");
  const nextBtn = document.getElementById("pd-next");

  let slideIndex = 0;
  const slideCount = Math.min(images.length, 10);

  function setSlide(idx) {
    slideIndex = (idx + slideCount) % slideCount;
    if (track) track.style.transform = `translateX(-${slideIndex * 100}%)`;
    if (dotsWrap) {
      dotsWrap.querySelectorAll(".dot").forEach((d, i) => {
        d.classList.toggle("active", i === slideIndex);
      });
    }
  }

  if (dotsWrap) {
    dotsWrap.querySelectorAll("[data-dot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-dot")) || 0;
        setSlide(i);
      });
    });
  }
  if (prevBtn) prevBtn.addEventListener("click", () => setSlide(slideIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => setSlide(slideIndex + 1));

  // Auto slide every 3s
  let autoTimer = null;
  function startAuto() {
    stopAuto();
    autoTimer = window.setInterval(() => setSlide(slideIndex + 1), 3000);
  }
  function stopAuto() {
    if (autoTimer) window.clearInterval(autoTimer);
    autoTimer = null;
  }

  const carouselEl = root.querySelector("[data-carousel]");
  if (carouselEl) {
    carouselEl.addEventListener("mouseenter", stopAuto);
    carouselEl.addEventListener("mouseleave", startAuto);
    carouselEl.addEventListener("touchstart", stopAuto, { passive: true });
  }

  setSlide(0);
  startAuto();

  // Add to cart
  const addBtn = document.getElementById("pd-add");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const size = isAccessory ? "" : (document.getElementById("pd-size")?.value || "M");
      const color = document.getElementById("pd-color")?.value || "Đen";
      const qtyRaw = document.getElementById("pd-qty")?.value || "1";
      const qty = Math.max(1, Number(qtyRaw) || 1);
      addToCart(product.id, { size, color }, qty);
    });
  }

  // Buy now -> Checkout (use query params so checkout only includes this item)
  const buyBtn = document.getElementById("pd-buy");
  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      const size = isAccessory ? "" : (document.getElementById("pd-size")?.value || "M");
      const color = document.getElementById("pd-color")?.value || "Đen";
      const qtyRaw = document.getElementById("pd-qty")?.value || "1";
      const qty = Math.max(1, Number(qtyRaw) || 1);
      const url = `checkout.html?buyNow=${encodeURIComponent(product.id)}&qty=${encodeURIComponent(
        String(qty)
      )}&size=${encodeURIComponent(size)}&color=${encodeURIComponent(color)}`;
      window.location.href = url;
    });
  }

  // Related
  const relatedWrap = document.getElementById("related-products");
  if (relatedWrap) {
    const list = renderRelatedProducts(product);
    relatedWrap.innerHTML = list.map(renderProductCard).join("");
    bindAddToCart(relatedWrap);
  }

  // Reviews
  renderProductReviews(product.id);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function bindAddToCart(root = document) {
  root.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add")));
  });
}

/* Page: Home */
function initHome() {
  const featured = document.getElementById("featured-products");
  if (featured) {
    const picks = PRODUCTS.slice(0, 8);
    featured.innerHTML = picks.map(renderProductCard).join("");
    bindAddToCart(featured);
  }
}

/* Page: Collections */
function initCollections() {
  const grid = document.getElementById("collection-grid");
  const genderSel = document.getElementById("filter-gender");
  const catSel = document.getElementById("filter-category");
  const qInput = document.getElementById("filter-q");

  if (!grid || !genderSel || !catSel || !qInput) return;

  function apply() {
    const gender = genderSel.value;
    const cat = catSel.value;
    const q = qInput.value.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      const okGender = gender === "all" ? true : (p.gender === gender || (gender === "unisex" && p.gender === "unisex"));
      const okCat = cat === "all" ? true : p.category === cat;
      const okQ = !q ? true : p.name.toLowerCase().includes(q);
      return okGender && okCat && okQ;
    });

    grid.innerHTML = list.length
      ? list.map(renderProductCard).join("")
      : `<div class="card empty-state">Không tìm thấy sản phẩm phù hợp.</div>`;

    bindAddToCart(grid);
  }

  genderSel.addEventListener("change", apply);
  catSel.addEventListener("change", apply);
  qInput.addEventListener("input", apply);

  // deep link support: collections.html?gender=men
  const params = new URLSearchParams(window.location.search);
  const genderParam = params.get("gender");
  if (genderParam && ["men", "women", "unisex"].includes(genderParam)) {
    genderSel.value = genderParam;
  }

  apply();
}

/* Page: Cart */
function renderCart() {
  const user = getCurrentUser(); // not required to view, only checkout
  const wrap = document.getElementById("cart-root");
  if (!wrap) return;

  const params = new URLSearchParams(window.location.search);
  const buyNowId = params.get("buyNow");
  let cart = getCart();

  if (buyNowId) {
    const p = getProductById(buyNowId);
    const qty = Math.max(1, Number(params.get("qty") || "1") || 1);
    const size = (p && p.category === "Phụ kiện") ? "" : (params.get("size") || "M");
    const color = params.get("color") || "Đen";
    cart = p ? [{ productId: p.id, qty, variant: { size, color } }] : [];
  }

  if (!cart.length) {
    wrap.innerHTML = `
      <div class="card empty-state">
        <h3>Giỏ hàng trống</h3>
        <p class="helper">Hãy chọn thêm sản phẩm trong bộ sưu tập.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="collections.html">Đi đến bộ sưu tập</a>
        </div>
      </div>
    `;
    return;
  }

  const coupon = getAppliedCoupon();
  const discountPercent = coupon?.percent ? Number(coupon.percent) : 0;

  const rows = cart
    .map((it) => {
      const p = PRODUCTS.find((x) => x.id === it.productId);
      const price = p ? p.price : 0;
      const unit = discountPercent > 0 ? Math.round((price * (100 - discountPercent)) / 100) : price;
      const subtotal = unit * (Number(it.qty) || 0);
      const img = p ? p.image : "";
      const name = p ? p.name : it.productId;
      const isAcc = !!(p && p.category === "Phụ kiện");

      return `
        <tr>
          <td>
            <div class="cart-product">
              <a href="${p ? productUrl(p.id) : '#'}" aria-label="Xem thông tin ${escapeHtml(name)}">
                <img src="${img}" alt="${escapeHtml(name)}">
              </a>
              <div>
                <div style="font-weight:900">
                  ${p ? `<a href="${productUrl(p.id)}">${escapeHtml(name)}</a>` : escapeHtml(name)}
                </div>
                <div class="helper">Mã: ${escapeHtml(it.productId)}</div>
                <div class="inline-selects">
                  ${isAcc ? "" : `
                  <div style="min-width:120px">
                    <label for="size-${escapeAttr(it.key)}">Size</label>
                    <select id="size-${escapeAttr(it.key)}" data-variant="size" data-key="${escapeAttr(it.key)}">
                      ${["S","M","L","XL"].map(s => `<option value="${s}" ${it.variant?.size===s?"selected":""}>${s}</option>`).join("")}
                    </select>
                  </div>
                  `}
                  <div style="min-width:140px">
                    <label for="color-${escapeAttr(it.key)}">Màu</label>
                    <select id="color-${escapeAttr(it.key)}" data-variant="color" data-key="${escapeAttr(it.key)}">
                      ${["Đen","Trắng","Xanh","Nâu"].map(c => `<option value="${c}" ${it.variant?.color===c?"selected":""}>${c}</option>`).join("")}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </td>
          <td>${discountPercent>0 ? `<div style="font-weight:900">${formatVND(unit)}</div><div class="helper" style="text-decoration:line-through">${formatVND(price)}</div>` : formatVND(price)}</td>
          <td>
            <div class="qty-controls">
              <button type="button" data-qty="-1" data-key="${escapeAttr(it.key)}">−</button>
              <input type="text" inputmode="numeric" value="${Number(it.qty)||1}" data-qty-input="${escapeAttr(it.key)}" aria-label="Số lượng">
              <button type="button" data-qty="+1" data-key="${escapeAttr(it.key)}">+</button>
            </div>
          </td>
          <td><strong>${formatVND(subtotal)}</strong></td>
          <td>
            <button class="btn btn-danger" type="button" data-remove="${escapeAttr(it.key)}">Xóa</button>
          </td>
        </tr>
      `;
    })
    .join("");

  const totals = calcTotals(cart);

  wrap.innerHTML = `
    <div class="cart-wrap">
      <div class="card">
        <h3>Giỏ hàng</h3>
        <p class="helper">Bạn có thể thay đổi số lượng, size/màu hoặc xóa sản phẩm.</p>
        <div style="overflow:auto; margin-top:10px">
          <table class="cart-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Đơn giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>Thanh toán</h3>
        <div class="total-line">
          <span>Tạm tính</span>
          <strong>${formatVND(totals.subtotal)}</strong>
        </div>

        <div class="coupon-box" style="margin-top:10px">
          <label for="coupon-code" class="helper" style="display:block; margin-bottom:6px">Mã giảm giá (áp dụng toàn bộ sản phẩm)</label>
          <div style="display:flex; gap:8px; align-items:center">
            <input id="coupon-code" type="text" placeholder="VD: LUXURY20" style="flex:1">
            <button class="btn" type="button" id="coupon-apply">Áp dụng</button>
          </div>
          <div class="helper" id="coupon-hint" style="margin-top:6px">
            ${totals.coupon ? `Đang áp dụng mã <strong>${escapeHtml(totals.coupon.code)}</strong> (-${totals.discountPercent}%). <button type="button" class="link-btn" id="coupon-clear">Hủy</button>` : `Gợi ý: LUXURY20 (-20%), SALE25 (-25%)`}
          </div>
        </div>

        ${totals.discountPercent > 0 ? `
        <div class="total-line" style="margin-top:10px">
          <span>Giảm giá (${totals.discountPercent}%)</span>
          <strong>-${formatVND(totals.discountAmount)}</strong>
        </div>` : ``}

        <div class="total-line" style="margin-top:10px">
          <span><strong>Tổng cộng</strong></span>
          <strong>${formatVND(totals.total)}</strong>
        </div>

        <div class="helper"></div>
        <div style="margin-top:12px; display:grid; gap:10px">
          <button class="btn btn-primary" id="checkout-btn">Đặt hàng</button>
          <a class="btn" href="collections.html">Mua thêm</a>
        </div>
        ${
          user
            ? `<div class="helper" style="margin-top:10px">Đang đăng nhập: <strong>${escapeHtml(
                user.email
              )}</strong></div>`
            : `<div class="helper" style="margin-top:10px">Bạn chưa đăng nhập. Khi đặt hàng, hệ thống sẽ chuyển bạn sang trang đăng nhập.</div>`
        }
      </div>
    </div>
  `;


  // Coupon apply/clear
  const couponInput = document.getElementById("coupon-code");
  if (couponInput && totals.coupon?.code) couponInput.value = totals.coupon.code;

  const applyBtn = document.getElementById("coupon-apply");
  if (applyBtn) {
    applyBtn.addEventListener("click", () => {
      const code = couponInput?.value || "";
      const res = applyCoupon(code);
      toast(res.ok ? `Đã áp dụng mã ${res.code} (-${res.percent}%)` : res.message);
      renderCart();
    });
  }

  const clearBtn = document.getElementById("coupon-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearCoupon();
      toast("Đã hủy mã giảm giá.");
      renderCart();
    });
  }

  // Bind remove
  wrap.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeCartItem(btn.getAttribute("data-remove"));
      renderCart();
    });
  });

  // Bind qty +/- and input
  wrap.querySelectorAll("[data-qty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-key");
      const delta = btn.getAttribute("data-qty") === "+1" ? 1 : -1;
      const cartNow = getCart();
      const item = cartNow.find((it) => it.key === key);
      if (!item) return;
      const next = Math.max(1, (Number(item.qty) || 1) + delta);
      updateCartItem(key, { qty: next });
      renderCart();
    });
  });

  wrap.querySelectorAll("[data-qty-input]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const key = inp.getAttribute("data-qty-input");
      const value = Math.max(1, Number(inp.value) || 1);
      updateCartItem(key, { qty: value });
      renderCart();
    });
  });

  // Variant update (size/color) = "Sửa"
  wrap.querySelectorAll("[data-variant]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const key = sel.getAttribute("data-key");
      const which = sel.getAttribute("data-variant");
      const cartNow = getCart();
      const item = cartNow.find((it) => it.key === key);
      if (!item) return;

      const nextVariant = { ...(item.variant || defaultVariant()) };
      nextVariant[which] = sel.value;

      // Changing variant changes key; rebuild item safely
      const pId = item.productId;
      const qty = Number(item.qty) || 1;
      // remove old
      const rest = cartNow.filter((x) => x.key !== key);
      const newKey = `${pId}|${nextVariant.size}|${nextVariant.color}`;
      const existing = rest.find((x) => x.key === newKey);
      if (existing) existing.qty += qty;
      else rest.push({ key: newKey, productId: pId, variant: nextVariant, qty });
      saveCart(rest);
      renderCart();
    });
  });

  // Checkout
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const userNow = getCurrentUser();
      if (!userNow) {
        const returnTo = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.href = `login.html?return=${returnTo}`;
        return;
      }
      window.location.href = "checkout.html";
});
  }
}

function escapeAttr(str) {
  return String(str).replaceAll('"', "&quot;");
}

/* Page: Orders */
function formatPayment(payment) {
  if (!payment) return "Chưa chọn";
  const methodMap = {
    bank: "Ngân hàng",
    momo: "Ví MoMo",
    unpaid: "Chưa thanh toán",
  };
  const statusMap = {
    paid_demo: "Đã thanh toán (demo)",
    awaiting_transfer: "Chờ chuyển khoản",
    awaiting_momo: "Chờ MoMo",
    unpaid: "Chưa thanh toán",
  };
  const method = methodMap[payment.method] || payment.method || "Chưa chọn";
  const status = statusMap[payment.status] || payment.status || "";
  return status ? `${method} • ${status}` : method;
}

function renderOrders() {
  const root = document.getElementById("orders-root");
  if (!root) return;

  const user = getCurrentUser();
  if (!user) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Bạn chưa đăng nhập</h3>
        <p class="helper">Hãy đăng nhập để theo dõi đơn hàng.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="login.html?return=${encodeURIComponent(
            "orders.html"
          )}">Đi đến đăng nhập</a>
        </div>
      </div>
    `;
    return;
  }

  const orders = getOrdersForEmail(user.email);
  if (!orders.length) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Chưa có đơn hàng</h3>
        <p class="helper">Sau khi đặt hàng, bạn có thể theo dõi trạng thái ở đây.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="collections.html">Mua sắm ngay</a>
        </div>
      </div>
    `;
    return;
  }

  root.innerHTML = `
    <div class="order-list">
      ${orders.map(renderOrderCard).join("")}
    </div>
  `;

  root.querySelectorAll("[data-advance]").forEach((btn) => {
    btn.addEventListener("click", () => {
      advanceOrderStatus(btn.getAttribute("data-advance"));
      renderOrders();
    });
  });

  root.querySelectorAll("form[data-review]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const orderId = form.getAttribute("data-review");
      const rating = Number(form.querySelector('input[name="rating"]:checked')?.value || 0);
      const comment = form.querySelector('textarea[name="comment"]')?.value || "";
      const uploadInput = form.querySelector('input[name="images"]');
      const selectedFiles = Array.from(uploadInput?.files || []);
      const imageFiles = selectedFiles.filter((file) => /^image\//i.test(file.type || ""));

      if (!rating) {
        toast("Vui lòng chọn số sao đánh giá.");
        return;
      }

      if (selectedFiles.length > REVIEW_UPLOAD_MAX_FILES) {
        toast(`Chỉ tải lên tối đa ${REVIEW_UPLOAD_MAX_FILES} ảnh.`);
        return;
      }

      if (selectedFiles.length && !imageFiles.length) {
        toast("Vui lòng chọn tệp ảnh hợp lệ.");
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const defaultLabel = submitBtn?.textContent || "Gửi đánh giá";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi...";
      }

      const uploadedImages = await collectReviewUploadImages(imageFiles, REVIEW_UPLOAD_MAX_FILES);
      const res = submitReview(orderId, rating, comment, uploadedImages);
      if (!res.ok) {
        toast(res.message || "Không thể gửi đánh giá.");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultLabel;
        }
        return;
      }
      toast("Cảm ơn bạn đã đánh giá!");
      renderOrders();
    });
  });
}


function renderShippingRoute(order) {
  // Demo route checkpoints (you can replace with real tracking data)
  const checkpoints = [
    { title: "Đơn hàng đã được tạo", desc: "Đơn hàng đang được xử lý tại shop." },
    { title: "Đang được chuẩn bị", desc: "Người gửi đang chuẩn bị hàng." },
    { title: "Đã lấy hàng thành công", desc: "Shipper đã nhận hàng từ shop." },
    { title: "Đang vận chuyển", desc: "Đơn hàng đang trên đường tới bạn." },
    { title: "Đã đến bưu cục gần bạn", desc: "Đơn hàng đã đến trạm trung chuyển." },
    { title: "Sắp giao", desc: "Shipper sắp đến địa chỉ nhận." },
  ];

  // current step: shipping=2 -> step 3, delivered=3 -> last
  let current = 0;
  if (order.statusIndex >= 3) current = checkpoints.length - 1;
  else if (order.statusIndex >= 2) current = 3;

  const base = new Date(order.createdAt);
  function fmt(d){
    if (isNaN(d.getTime())) return "";
    return d.toLocaleString("vi-VN", { hour12:false });
  }

  return `
    <div class="ship-card">
      <div class="ship-head">
        <div>
          <div class="ship-title">Địa chỉ nhận hàng</div>
          <div class="ship-line">${escapeHtml(order.shipping?.name || "Khách hàng")}</div>
          <div class="ship-line">${escapeHtml(order.shipping?.phone || "—")}</div>
          <div class="ship-line">${escapeHtml(order.shipping?.address || "—")}</div>
        </div>
        <div class="ship-meta">
          <div><strong>Đơn vị VC:</strong> SPX Express (demo)</div>
          <div><strong>Mã vận đơn:</strong> ${escapeHtml(order.id)}</div>
        </div>
      </div>

      <div class="ship-timeline">
        ${checkpoints.map((cp, idx) => {
          const cls = idx < current ? "cp done" : idx === current ? "cp current" : "cp";
          const d = new Date(base.getTime() + (idx * 2 + 1) * 60 * 60 * 1000);
          return `
            <div class="${cls}">
              <div class="cp-dot"></div>
              <div class="cp-body">
                <div class="cp-top">
                  <div class="cp-time">${fmt(d)}</div>
                  <div class="cp-title">${escapeHtml(cp.title)}</div>
                </div>
                <div class="cp-desc">${escapeHtml(cp.desc)}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderOrderCard(order) {
  const statusLabel = ORDER_STATUSES[order.statusIndex]?.label || "—";
  const dt = new Date(order.createdAt);
  const dateText = isNaN(dt.getTime()) ? order.createdAt : dt.toLocaleString("vi-VN");

  const steps = ORDER_STATUSES.map((s, idx) => {
    const cls = idx < order.statusIndex ? "step active" : idx === order.statusIndex ? "step current" : "step";
    return `<div class="${cls}">${escapeHtml(s.label)}</div>`;
  }).join("");

  const items = (order.items || []).map((it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    const name = p ? p.name : it.productId;
    return `
      <div class="order-item">
        <div>
          <div style="font-weight:900">
            ${p ? `<a href="${productUrl(p.id)}">${escapeHtml(name)}</a>` : escapeHtml(name)}
          </div>
          <span>SL: ${Number(it.qty) || 1} • Size: ${escapeHtml(it.variant?.size || "M")} • Màu: ${escapeHtml(it.variant?.color || "Đen")}</span>
        </div>
        <div style="font-weight:900">${formatVND((p?.price || 0) * (Number(it.qty) || 1))}</div>
      </div>
    `;
  }).join("");

  const canAdvance = order.statusIndex < 3;
  const showReview = order.statusIndex >= 3 && order.statusIndex < 4;
  const reviewed = order.statusIndex === 4 && order.review;

  return `
    <div class="card">
      <div class="order-head">
        <div>
          <div class="order-id">#${escapeHtml(order.id)}</div>
          <div class="helper">Ngày tạo: ${escapeHtml(dateText)}</div>
          <div class="helper">Thanh toán: ${escapeHtml(formatPayment(order.payment))}</div>
        </div>
        <div style="text-align:right">
          <div class="pill">${escapeHtml(statusLabel)}</div>
          <div style="margin-top:8px; font-weight:900">${formatVND(order.total || 0)}</div>
        </div>
      </div>

      <div class="timeline">${steps}</div>

      ${order.statusIndex >= 2 ? renderShippingRoute(order) : ""}

      <div class="order-items">${items}</div>

      <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end">
        ${
          canAdvance
            ? `<button class="btn btn-primary" type="button" data-advance="${escapeAttr(order.id)}">Cập nhật trạng thái (demo)</button>`
            : ""
        }
        <a class="btn" href="collections.html">Mua thêm</a>
      </div>

      ${
        showReview
          ? `
        <div class="review-box">
          <h3>Đánh giá đơn hàng</h3>
          <p class="helper">Sau khi đơn hàng đã đến, bạn có thể để lại đánh giá.</p>
          <form data-review="${escapeAttr(order.id)}">
            <div class="stars" style="margin:10px 0 12px">
              ${[5, 4, 3, 2, 1].map((n) => `
                <input id="rate-${escapeAttr(order.id)}-${n}" type="radio" name="rating" value="${n}">
                <label class="star-label" for="rate-${escapeAttr(order.id)}-${n}">${"★".repeat(n)} (${n} sao)</label>
              `).join("")}
            </div>
            <label for="cmt-${escapeAttr(order.id)}">Nội dung</label>
            <textarea id="cmt-${escapeAttr(order.id)}" name="comment" placeholder="Hãy chia sẻ trải nghiệm của bạn..."></textarea>
            <label for="review-images-${escapeAttr(order.id)}" style="margin-top:10px; display:block">Ảnh đánh giá</label>
            <input
              id="review-images-${escapeAttr(order.id)}"
              class="review-upload-input"
              type="file"
              name="images"
              accept="image/*"
              multiple
            />
            <div class="helper">Tải tối đa ${REVIEW_UPLOAD_MAX_FILES} ảnh.</div>
            <div style="margin-top:10px">
              <button class="btn btn-primary" type="submit">Gửi đánh giá</button>
            </div>
          </form>
        </div>
      `
          : reviewed
          ? `
        <div class="review-box">
          <h3>Đánh giá của bạn</h3>
          <div class="pill">Số sao: ${"★".repeat(Math.max(0, Math.min(5, Number(order.review.rating) || 0)))}</div>
          <p style="margin-top:10px">${escapeHtml(order.review.comment || "")}</p>
          ${renderReviewMedia(order.review.images || [], 6)}
        </div>
      `
          : ""
      }
    </div>
  `;
}

/* Page: Account */
function renderAccount() {
  const root = document.getElementById("account-root");
  if (!root) return;

  const user = getCurrentUser();
  if (!user) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Bạn chưa đăng nhập</h3>
        <p class="helper">Đăng nhập để xem thông tin tài khoản và đơn hàng.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="login.html?return=${encodeURIComponent(
            "account.html"
          )}">Đi đến đăng nhập</a>
        </div>
      </div>
    `;
    return;
  }

  const orders = getOrdersForEmail(user.email);
  const lastOrder = orders[0];

  root.innerHTML = `
    <div class="card">
      <h3>Tài khoản</h3>
      <div class="contact-info" style="margin-top:10px">
        <div class="contact-row">
          <div class="icon">👤</div>
          <div>
            <div style="font-weight:900">${escapeHtml(user.name || "—")}</div>
            <div class="helper">Tên khách hàng</div>
          </div>
        </div>

        <div class="contact-row">
          <div class="icon">📧</div>
          <div>
            <div style="font-weight:900">${escapeHtml(user.email || "—")}</div>
            <div class="helper">Email đăng nhập</div>
          </div>
        </div>

        <div class="contact-row">
          <div class="icon">📞</div>
          <div>
            <div style="font-weight:900">${escapeHtml(user.phone || "Chưa cập nhật")}</div>
            <div class="helper">Số điện thoại</div>
          </div>
        </div>
      </div>

      <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap">
        <a class="btn btn-primary" href="orders.html">Theo dõi đơn hàng</a>
        <a class="btn" href="collections.html">Bộ sưu tập</a>
        <button class="btn btn-danger" type="button" id="logout-now">Đăng xuất</button>
      </div>

      ${
        lastOrder
          ? `
        <div class="review-box">
          <h3>Đơn gần nhất</h3>
          <div class="order-head" style="margin-top:10px">
            <div>
              <div class="order-id">#${escapeHtml(lastOrder.id)}</div>
              <div class="helper">${escapeHtml(ORDER_STATUSES[lastOrder.statusIndex]?.label || "")}</div>
            </div>
            <div style="text-align:right; font-weight:900">${formatVND(lastOrder.total || 0)}</div>
          </div>
        </div>
      `
          : `
        <div class="review-box">
          <h3>Chưa có đơn hàng</h3>
          <p class="helper">Bạn chưa đặt hàng. Hãy ghé bộ sưu tập để mua sắm nhé.</p>
        </div>
      `
      }
    </div>
  `;

  const btn = document.getElementById("logout-now");
  if (btn) {
    btn.addEventListener("click", () => {
      signOut();
      toast("Đã đăng xuất");
      setTimeout(() => (window.location.href = "index.html"), 350);
    });
  }
}

/* Page: Contact */
function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.setAttribute("novalidate", "novalidate");

  let statusEl = form.querySelector("#contact-form-status");
  if (!statusEl) {
    statusEl = document.createElement("div");
    statusEl.id = "contact-form-status";
    statusEl.className = "form-status";
    form.appendChild(statusEl);
  }

  const requiredFields = [
    { name: "name", message: "Vui lòng nhập họ tên." },
    { name: "phone", message: "Vui lòng nhập số điện thoại." },
    { name: "email", message: "Vui lòng nhập email." },
    { name: "message", message: "Vui lòng nhập nội dung." },
  ];

  function getField(name) {
    return form.querySelector(`[name="${name}"]`);
  }

  function setFormStatus(type, message) {
    if (!statusEl) return;
    statusEl.textContent = message || "";
    statusEl.classList.remove("form-status--success", "form-status--error");
    if (type === "success") statusEl.classList.add("form-status--success");
    if (type === "error") statusEl.classList.add("form-status--error");
  }

  function clearFieldError(field) {
    if (!field) return;
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    const next = field.nextElementSibling;
    if (next && next.classList.contains("field-error")) {
      next.remove();
    }
  }

  function setFieldError(field, message) {
    if (!field) return;
    clearFieldError(field);

    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");

    const err = document.createElement("div");
    err.className = "field-error";
    err.textContent = message;
    field.insertAdjacentElement("afterend", err);
  }

  requiredFields.forEach(({ name }) => {
    const field = getField(name);
    if (!field) return;
    field.addEventListener("input", () => {
      setFormStatus("", "");
      if (field.value.trim()) {
        clearFieldError(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    requiredFields.forEach(({ name }) => clearFieldError(getField(name)));

    let hasError = false;
    requiredFields.forEach(({ name, message }) => {
      const field = getField(name);
      if (!field) return;
      if (!field.value.trim()) {
        setFieldError(field, message);
        hasError = true;
      }
    });

    if (hasError) {
      setFormStatus("error", "Bạn vui lòng điền đầy đủ thông tin.");
      toast("Bạn vui lòng điền đầy đủ thông tin.");
      return;
    }

    const name = getField("name")?.value.trim();
    const phone = getField("phone")?.value.trim();
    const email = getField("email")?.value.trim();
    const message = getField("message")?.value.trim();

    saveMessage({ name, phone, email, message });
    form.reset();
    setFormStatus("success", "Đã gửi thành công!");
    toast("Đã gửi thành công!");
  });
}

/* Page: Auth */
function initAuth() {
  const container = document.getElementById("auth-container");
  if (!container) return;

  const registerBtn = document.getElementById("register");
  const loginBtn = document.getElementById("login");

  // toggle UI
  if (registerBtn) registerBtn.addEventListener("click", () => container.classList.add("active"));
  if (loginBtn) loginBtn.addEventListener("click", () => container.classList.remove("active"));

  const signUpForm = document.getElementById("signup-form");
  const signInForm = document.getElementById("signin-form");

  const urlParams = new URLSearchParams(window.location.search);
  const returnTo = urlParams.get("return") || "account.html";

  if (signUpForm) {
    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = signUpForm.querySelector('input[name="name"]')?.value || "";
      const phone = signUpForm.querySelector('input[name="phone"]')?.value || "";
      const email = signUpForm.querySelector('input[name="email"]')?.value || "";
      const password = signUpForm.querySelector('input[name="password"]')?.value || "";

      if (!name.trim() || !email.trim() || !password) {
        toast("Vui lòng nhập tên, email và mật khẩu.");
        return;
      }

      const res = signUp({ name, email, password, phone });
      if (!res.ok) {
        toast(res.message || "Không thể đăng ký.");
        return;
      }

      updateAccountUI();
      updateCartCount();
      toast("Đăng ký thành công!");
      setTimeout(() => (window.location.href = returnTo), 400);
    });
  }

  if (signInForm) {
    signInForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = signInForm.querySelector('input[name="email"]')?.value || "";
      const password = signInForm.querySelector('input[name="password"]')?.value || "";

      if (!email.trim() || !password) {
        toast("Vui lòng nhập email và mật khẩu.");
        return;
      }

      const res = signIn({ email, password });
      if (!res.ok) {
        toast(res.message || "Không thể đăng nhập.");
        return;
      }

      updateAccountUI();
      updateCartCount();
      toast("Đăng nhập thành công!");
      setTimeout(() => (window.location.href = returnTo), 350);
    });
  }
}

function initToast() {
  // attach a toast element if missing
  if (document.getElementById("toast")) return;
  const toastEl = document.createElement("div");
  toastEl.id = "toast";
  toastEl.style.position = "fixed";
  toastEl.style.left = "50%";
  toastEl.style.bottom = "22px";
  toastEl.style.transform = "translateX(-50%)";
  toastEl.style.background = "rgba(17,24,39,0.95)";
  toastEl.style.color = "#fff";
  toastEl.style.padding = "10px 14px";
  toastEl.style.borderRadius = "14px";
  toastEl.style.fontWeight = "800";
  toastEl.style.zIndex = "2000";
  toastEl.style.boxShadow = "0 12px 30px rgba(0,0,0,.25)";
  toastEl.style.opacity = "0";
  toastEl.style.pointerEvents = "none";
  toastEl.style.transition = "opacity .2s ease";
  toastEl.classList.add("toast");
  document.body.appendChild(toastEl);

  // Use class toggle for fade
  const style = document.createElement("style");
  style.textContent = `#toast.show{opacity:1;}`;
  document.head.appendChild(style);
}

function initCheckout() {
  const root = document.getElementById("checkout-root");
  if (!root) return;

  const user = getCurrentUser();
  if (!user) {
    window.location.href = `login.html?return=${encodeURIComponent(window.location.pathname + window.location.search)}`;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const buyNowId = params.get("buyNow");
  let cart = getCart();

  if (buyNowId) {
    const p = getProductById(buyNowId);
    const qty = Math.max(1, Number(params.get("qty") || "1") || 1);
    const size = (p && p.category === "Phụ kiện") ? "" : (params.get("size") || "M");
    const color = params.get("color") || "Đen";
    cart = p ? [{ productId: p.id, qty, variant: { size, color } }] : [];
  }

  if (!cart.length) {
    root.innerHTML = `
      <div class="card empty-state">
        <h3>Giỏ hàng đang trống</h3>
        <p class="helper">Hãy chọn sản phẩm trước khi thanh toán.</p>
        <div style="margin-top:12px">
          <a class="btn btn-primary" href="collections.html">Đi đến bộ sưu tập</a>
        </div>
      </div>
    `;
    return;
  }

  const totals = calcTotals(cart);
  const total = totals.total;
  const draftCode = `LUX-${String(Date.now()).slice(-6)}`;

  const bankInfo = {
    bank: "MBBank (MB)",
    accountName: "NGUYEN VAN THỊNH",
    accountNumber: "0398873482",
  };

  const momoInfo = {
    phone: "0900 000 000",
    name: "THINH SUYE",
  };
  const momoQrImage = "assets/images/maQR.jpg";

  root.innerHTML = `
    <div class="container">
      <h1 class="page-title">Thanh toán</h1>
      <p class="helper">Chọn phương thức thanh toán: <strong>Ngân hàng</strong> hoặc <strong>Ví MoMo</strong> (bản demo).</p>

      <div class="checkout-grid">
        <div class="card">
          <h3>Thông tin giao hàng</h3>
          <div class="form-grid">
            <div>
              <label class="label">Họ tên</label>
              <input class="input" id="ship-name" placeholder="Nguyễn Văn A" />
            </div>
            <div>
              <label class="label">Số điện thoại</label>
              <input class="input" id="ship-phone" placeholder="09xxxxxxxx" />
            </div>
            <div class="span-2">
              <label class="label">Địa chỉ</label>
              <input class="input" id="ship-address" placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" />
            </div>
            <div class="span-2">
              <label class="label">Ghi chú</label>
              <textarea class="input" id="ship-note" rows="3" placeholder="Giao giờ hành chính, gọi trước khi giao..."></textarea>
            </div>
          </div>

          <div style="margin-top:18px">
            <h3>Phương thức thanh toán</h3>

            <div class="pay-methods">
              <label class="pay-method">
                <input type="radio" name="pay" value="bank" checked />
                <div>
                  <div class="pm-title">Chuyển khoản ngân hàng</div>
                  <div class="helper">Chuyển khoản theo nội dung để đối soát nhanh.</div>
                </div>
              </label>

              <label class="pay-method">
                <input type="radio" name="pay" value="momo" />
                <div>
                  <div class="pm-title">Ví MoMo</div>
                  <div class="helper">Quét QR demo hoặc mở ứng dụng MoMo.</div>
                </div>
              </label>
            </div>

            <div class="pay-panel" id="pay-panel-bank">
              <div class="helper">Thông tin chuyển khoản</div>
              <div class="kv">
                <div><strong>Ngân hàng:</strong> ${escapeHtml(bankInfo.bank)}</div>
                <div><strong>Chủ TK:</strong> ${escapeHtml(bankInfo.accountName)}</div>
                <div><strong>Số TK:</strong> <span class="mono">${escapeHtml(bankInfo.accountNumber)}</span></div>
                <div><strong>Số tiền:</strong> <span class="mono">${formatVND(total)}</span></div>
                <div><strong>Nội dung:</strong> <span class="mono">${escapeHtml(draftCode)}</span></div>
              </div>
              <label class="checkbox-line">
                <input type="checkbox" id="bank-confirm" />
                <span>Tôi đã chuyển khoản</span>
              </label>
            </div>

            <div class="pay-panel" id="pay-panel-momo" style="display:none">
              <div class="helper">MoMo</div>
              <div class="momo-box">
                <img class="qr" alt="QR MoMo" id="momo-qr" src="${momoQrImage}"/>
                <div>
                  <div><strong>Người nhận:</strong> ${escapeHtml(momoInfo.name)}</div>
                  <div><strong>SĐT:</strong> <span class="mono">${escapeHtml(momoInfo.phone)}</span></div>
                  <div><strong>Số tiền:</strong> <span class="mono">${formatVND(total)}</span></div>
                  <div><strong>Nội dung:</strong> <span class="mono">${escapeHtml(draftCode)}</span></div>
                  <label class="checkbox-line" style="margin-top:10px">
                    <input type="checkbox" id="momo-confirm" />
                    <span>Tôi đã thanh toán MoMo</span>
                  </label>
                </div>
              </div>
            </div>

            <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap">
              <button class="btn btn-primary" id="pay-submit">Xác nhận & tạo đơn</button>
              <a class="btn" href="cart.html">Quay lại giỏ hàng</a>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Đơn hàng</h3>
          <div class="helper">Mã đối soát: <strong class="mono">${escapeHtml(draftCode)}</strong></div>
          <div class="mini-items" style="margin-top:12px">
            ${cart
              .map((it) => {
                const p = getProductById(it.productId);
                const name = p ? p.name : it.name || "Sản phẩm";
                const price = p ? p.price : it.price || 0;
                return `
                  <div class="mini-item">
                    <div class="mini-left">
                      <div class="mini-name">${escapeHtml(name)}</div>
                      <div class="helper">SL: ${escapeHtml(it.qty || 1)} • ${escapeHtml(`${it.variant?.size ? it.variant.size + " • " : ""}${it.variant?.color || ""}`.trim() || "")}</div>
                    </div>
                    <div class="mini-right">${formatVND(price * (it.qty || 1))}</div>
                  </div>
                `;
              })
              .join("")}
          </div>
          <div class="line"></div>
          <div class="row">
            <span>Tạm tính</span>
            <strong>${formatVND(totals.subtotal)}</strong>
          </div>

          ${totals.discountPercent > 0 ? `
          <div class="row">
            <span>Giảm giá (${totals.coupon?.code || ""} -${totals.discountPercent}%)</span>
            <strong>-${formatVND(totals.discountAmount)}</strong>
          </div>` : ``}

          <div class="row">
            <span><strong>Tổng cộng</strong></span>
            <strong>${formatVND(totals.total)}</strong>
          </div>
          <div class="helper" style="margin-top:10px">
          </div>
        </div>
      </div>
    </div>
  `;

  const radios = root.querySelectorAll('input[name="pay"]');
  const bankPanel = document.getElementById("pay-panel-bank");
  const momoPanel = document.getElementById("pay-panel-momo");

  radios.forEach((r) => {
    r.addEventListener("change", () => {
      const val = root.querySelector('input[name="pay"]:checked')?.value;
      if (val === "momo") {
        momoPanel.style.display = "";
        bankPanel.style.display = "none";
      } else {
        bankPanel.style.display = "";
        momoPanel.style.display = "none";
      }
    });
  });

  const submit = document.getElementById("pay-submit");
  if (!submit) return;
  const defaultSubmitLabel = submit.textContent;

  const nameEl = document.getElementById("ship-name");
  const phoneEl = document.getElementById("ship-phone");
  const addressEl = document.getElementById("ship-address");
  const noteEl = document.getElementById("ship-note");

  function clearCheckoutFieldError(field) {
    if (!field) return;
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    const next = field.nextElementSibling;
    if (next && next.classList.contains("field-error") && next.dataset.checkoutError === "1") {
      next.remove();
    }
  }

  function setCheckoutFieldError(field, message) {
    if (!field) return;
    clearCheckoutFieldError(field);
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    const err = document.createElement("div");
    err.className = "field-error";
    err.dataset.checkoutError = "1";
    err.textContent = message;
    field.insertAdjacentElement("afterend", err);
  }

  [nameEl, phoneEl, addressEl].forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => {
      if (field.value.trim()) clearCheckoutFieldError(field);
    });
  });

  submit.addEventListener("click", () => {
    const name = nameEl?.value.trim() || "";
    const phone = phoneEl?.value.trim() || "";
    const address = addressEl?.value.trim() || "";
    const note = noteEl?.value.trim() || "";
    const method = root.querySelector('input[name="pay"]:checked')?.value || "bank";

    clearCheckoutFieldError(nameEl);
    clearCheckoutFieldError(phoneEl);
    clearCheckoutFieldError(addressEl);

    const requiredFields = [
      { el: nameEl, value: name, message: "Vui lòng nhập họ tên." },
      { el: phoneEl, value: phone, message: "Vui lòng nhập số điện thoại." },
      { el: addressEl, value: address, message: "Vui lòng nhập địa chỉ." },
    ];

    let hasError = false;
    requiredFields.forEach(({ el, value, message }) => {
      if (!value) {
        setCheckoutFieldError(el, message);
        hasError = true;
      }
    });

    if (hasError) {
      toast("Vui lòng nhập đủ Họ tên, SĐT và Địa chỉ.");
      const firstMissing = requiredFields.find(({ value }) => !value)?.el || null;
      if (firstMissing) firstMissing.focus();
      return;
    }

    submit.disabled = true;
    submit.textContent = "Đang tạo đơn...";

    let paymentStatus = "unpaid";
    if (method === "bank") {
      paymentStatus = document.getElementById("bank-confirm").checked ? "paid_demo" : "awaiting_transfer";
    }
    if (method === "momo") {
      paymentStatus = document.getElementById("momo-confirm").checked ? "paid_demo" : "awaiting_momo";
    }

    let res;
    try {
      res = createOrderFromCart({
        shipping: { name, phone, address, note },
        payment: { method, status: paymentStatus, ref: draftCode },
        cartItems: cart,
        clearStoredCart: !buyNowId,
      });
    } catch (err) {
      console.error("createOrderFromCart failed:", err);
      toast("Không thể tạo đơn hàng. Vui lòng thử lại.");
      submit.disabled = false;
      submit.textContent = defaultSubmitLabel;
      return;
    }

    if (!res.ok) {
      toast(res.message || "Không thể tạo đơn hàng.");
      submit.disabled = false;
      submit.textContent = defaultSubmitLabel;
      return;
    }

    toast("Tạo đơn thành công!");
    setTimeout(() => window.location.assign("orders.html"), 500);
  });
}

function bootstrapApp() {
  initSharedFooter();

  // Auto set year in footer
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  initToast();
  initNavbar();
  initAccordions();
  initFloatingButtons();
  initWelcomeModal();

  const page = document.body.getAttribute("data-page");
  if (page === "home") initHome();
  if (page === "collections") initCollections();
  if (page === "product") initProductDetail();
  if (page === "cart") renderCart();
  if (page === "orders") renderOrders();
  if (page === "account") renderAccount();
  if (page === "contact") initContact();
  if (page === "checkout") initCheckout();
  if (page === "auth") initAuth();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp);
} else {
  bootstrapApp();
}
