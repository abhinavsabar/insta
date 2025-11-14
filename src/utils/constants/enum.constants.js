// enum.constants.js

class Enum {
  // 🌗 APP MODES
  static AppMode = {
    LIGHT: "light",
    DARK: "dark",
    SYSTEM: "system",
  };

  // 🌍 LANGUAGE OPTIONS
  static Language = {
    ENGLISH: "en",
    HINDI: "hi",
    FRENCH: "fr",
    SPANISH: "es",
  };

  // 👤 USER ROLES
  static UserRole = {
    ADMIN: "admin",
    USER: "user",
    GUEST: "guest",
    SELLER: "seller",
  };

  // ✅ ACCOUNT STATUS
  static AccountStatus = {
    ACTIVE: "active",
    INACTIVE: "inactive",
    PENDING: "pending",
    SUSPENDED: "suspended",
  };

  // 📱 LOGIN TYPES
  static LoginType = {
    EMAIL: "email",
    GOOGLE: "google",
    FACEBOOK: "facebook",
    APPLE: "apple",
    PHONE: "phone",
  };

  // 🧾 ORDER STATUS
  static OrderStatus = {
    PLACED: "placed",
    CONFIRMED: "confirmed",
    SHIPPED: "shipped",
    DELIVERED: "delivered",
    CANCELLED: "cancelled",
    RETURNED: "returned",
  };

  // ⚙️ DEFAULT SETTINGS
  static Defaults = {
    THEME: Enum.AppMode.LIGHT,
    LANGUAGE: Enum.Language.ENGLISH,
    CURRENCY: "INR",
    COUNTRY: "India",
  };

  // 🏷️ GENDER
  static Gender = {
    MALE: "male",
    FEMALE: "female",
    OTHER: "other",
  };

  // 🧭 NAVIGATION TABS
  static NavTabs = {
    HOME: "Home",
    SEARCH: "Search",
    CART: "Cart",
    PROFILE: "Profile",
  };

  // 🔒 PERMISSIONS (individual)
  static Permission = {
    READ: "read",
    WRITE: "write",
    DELETE: "delete",
    CAMERA: "camera",
    LOCATION: "location",
    STORAGE: "storage",
    NOTIFICATIONS: "notifications",
    CONTACTS: "contacts",
    MICROPHONE: "microphone",
  };

  // 📋 REQUIRED APP PERMISSIONS (array)
  static RequiredPermissions = [
    Enum.Permission.CAMERA,
    Enum.Permission.LOCATION,
    Enum.Permission.STORAGE,
    Enum.Permission.NOTIFICATIONS,
  ];
}

export default new Enum();
