import moment from 'moment';

/**
 * BeatnikFormatter
 * A utility class for formatting date, currency, phone numbers, and more.
 */
class Formatter {
  // 🔹 Format Date (default: dd-MM-YYYY)
  static formatDate(date = new Date(), format = 'DD-MM-YYYY') {
    try {
      return moment(date).format(format);
    } catch (error) {
      console.warn('Date format error:', error);
      return '';
    }
  }

  // 🔹 Format DateTime (e.g., "12 Nov 2025, 08:45 PM")
  static formatDateTime(date = new Date()) {
    return moment(date).format('DD MMM YYYY, hh:mm A');
  }

  // 🔹 Relative Time (e.g., "2 hours ago")
  static formatRelativeTime(date) {
    return moment(date).fromNow();
  }

  // 🔹 Format Currency (default USD)
  static formatCurrency(amount, locale = 'en-US', currency = 'USD') {
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
      }).format(amount);
    } catch (error) {
      console.warn('Currency format error:', error);
      return `$${amount}`;
    }
  }

  // 🔹 Format Phone Number (e.g., (123) 456-7890)
  static formatPhoneNumber(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
    } else if (cleaned.length === 11) {
      return `${cleaned.substring(0, 1)} (${cleaned.substring(1, 4)}) ${cleaned.substring(4, 7)}-${cleaned.substring(7)}`;
    }
    return phoneNumber;
  }

  // 🔹 Format Phone to International (+XX XXXXX XXXXX)
  static internationalFormatPhoneNumber(phoneNumber) {
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 4) return phoneNumber;

    const countryCode = `+${digits.substring(0, 2)}`;
    const rest = digits.substring(2);
    const formatted = rest.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
    return `${countryCode} ${formatted}`;
  }

  // 🔹 Convert number to "1.2K", "3.4M", etc.
  static formatCompactNumber(num) {
    if (num === null || num === undefined) return '0';
    if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
    return num.toString();
  }

  // 🔹 Format percentage (e.g., 0.85 → 85%)
  static formatPercentage(value, decimals = 0) {
    if (isNaN(value)) return '0%';
    return `${(value * 100).toFixed(decimals)}%`;
  }

  // 🔹 Format file size in KB, MB, GB
  static formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  }

  // 🔹 Capitalize the first letter of a string
  static capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // 🔹 Title Case (capitalize every word)
  static titleCase(text) {
    return text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  }

  // 🔹 Mask Email (e.g., a***@gmail.com)
  static maskEmail(email) {
    const [name, domain] = email.split('@');
    if (!name || !domain) return email;
    return `${name[0]}***@${domain}`;
  }

  // 🔹 Mask Phone Number (e.g., ******7890)
  static maskPhone(phoneNumber) {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    if (cleaned.length < 4) return phoneNumber;
    return `******${cleaned.slice(-4)}`;
  }

  // 🔹 Truncate text with ellipsis
  static truncate(text, length = 30) {
    if (!text) return '';
    return text.length > length ? `${text.slice(0, length)}...` : text;
  }

  // 🔹 Format boolean as Yes/No
  static formatBoolean(value) {
    return value ? 'Yes' : 'No';
  }

  // 🔹 Add leading zero (e.g., 7 -> 07)
  static padZero(num) {
    return num.toString().padStart(2, '0');
  }
}

export default Formatter;
