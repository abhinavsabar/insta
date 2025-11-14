// Images.js
// Centralized image management for React Native

const BASE_URL = "https://yourcdn.com/assets/"; // optional (for remote URLs)

const Images = {
  // 🟣 App Logos
  appLogo: {
    light: require("../assets/logos/beatnik_logo-white.png"),
    dark: require("../assets/logos/beatnik_logo-black2.png"),
  },

  // 🟢 OnBoarding Images
  onboarding: {
    img1: require("../assets/images/on_boarding_images/onboarding_image.png"),
    img2: require("../assets/images/on_boarding_images/onboarding_image2.png"),
    img3: require("../assets/images/on_boarding_images/onboarding_image3.png"),
  },

  // 🔵 Icons
  icons: {
    google: require("../assets/icons/google.webp"),
    facebook: require("../assets/icons/facebook.webp"),
  },

  // 🟠 Illustrations
  illustrations: {
    confirmEmail: require("../assets/illustration/confirm-email.png"),
    successEmailVerified: require("../assets/illustration/success.png"),
  },

  // 🟡 Banners (local or remote)
  banners: {
    banner1: require("../assets/banner/banner11.webp"),
    banner2: require("../assets/banner/banner12.webp"),
    banner3: require("../assets/banner/banner13.webp"),
    banner4: require("../assets/banner/banner1.webp"),
    // Example of remote banner:
    remoteBanner: { uri: `${BASE_URL}banner/banner15.webp` },
  },

  // 🟤 Product Images
  products: {
    product1: require("../assets/images/product/DarkMagenta.png"),
    product2: require("../assets/images/product/Black_totatot.webp"),
    product3: require("../assets/images/product/product_image3.webp"),
    product4: require("../assets/images/product/productImage4.webp"),
  },

  // ⚫ Categories
  categories: {
    cat1: require("../assets/images/category/cat1.jpg"),
    cat2: require("../assets/images/category/cat2.webp"),
    cat3: require("../assets/images/category/cat3.webp"),
    cat4: require("../assets/images/category/cat4.webp"),
    cat5: require("../assets/images/category/cat5.jpg"),
    cat6: require("../assets/images/category/cat6.webp"),
    cat7: require("../assets/images/category/cat7.jpg"),
  },
};

export default Images;
