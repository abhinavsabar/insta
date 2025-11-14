class Validation {
  // ===== EMAIL VALIDATION =====
  validateEmail({ value }) {
    if (!value || value.trim() === "") {
      return "Email is required.";
    }

    const emailRegExp = /^[\w.-]+@([\w-]+\.)+[\w-]{2,}$/;
    if (!emailRegExp.test(value)) {
      return "Invalid email address format.";
    }

    // Block disposable/yopmail domains
    const disposableDomains = [
      "yopmail.com",
      "mailinator.com",
      "guerrillamail.com",
      "10minutemail.com",
      "tempmail.com",
      "fakeinbox.com",
      "trashmail.com",
    ];
    const domain = value.split("@")[1]?.toLowerCase();
    if (disposableDomains.includes(domain)) {
      return "Disposable email addresses are not allowed.";
    }

    return null;
  }

  // ===== PASSWORD VALIDATION =====
  validatePassword({ value }) {
    if (!value || value.trim() === "") {
      return "Password is required.";
    }

    if (value.length < 8) {
      return "Password must be at least 8 characters long.";
    }

    if (!/[A-Z]/.test(value)) {
      return "Password must contain at least one uppercase letter.";
    }

    if (!/[a-z]/.test(value)) {
      return "Password must contain at least one lowercase letter.";
    }

    if (!/[0-9]/.test(value)) {
      return "Password must contain at least one number.";
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      return "Password must contain at least one special character.";
    }

    return null;
  }

  // ===== CONFIRM PASSWORD VALIDATION =====
  validateConfirmPassword({ pass, cnfpass }) {
    if (!cnfpass || cnfpass.trim() === "") {
      return "Please confirm your password.";
    }

    if (pass !== cnfpass) {
      return "Passwords do not match.";
    }

    return null;
  }

  // ===== PHONE NUMBER VALIDATION =====
  validatePhoneNumber({ value }) {
    if (!value || value.trim() === "") {
      return "Phone number is required.";
    }

    const phoneRegExp = /^\d{10}$/;
    if (!phoneRegExp.test(value)) {
      return "Invalid phone number format (10 digits required).";
    }

    if (/^[01]/.test(value)) {
      return "Phone number cannot start with 0 or 1.";
    }

    return null;
  }

  // ===== NAME VALIDATION =====
  validateName({ value }) {
    if (!value || value.trim() === "") {
      return "Name is required.";
    }

    const nameRegExp = /^[A-Za-z\s'.-]+$/;
    if (!nameRegExp.test(value)) {
      return "Name can only contain letters and spaces.";
    }

    if (value.trim().length < 2) {
      return "Name must be at least 2 characters long.";
    }

    return null;
  }

  // ===== USERNAME VALIDATION =====
  validateUsername({ value }) {
    if (!value || value.trim() === "") {
      return "Username is required.";
    }

    if (value.length < 4) {
      return "Username must be at least 4 characters long.";
    }

    const usernameRegExp = /^[a-zA-Z0-9._]+$/;
    if (!usernameRegExp.test(value)) {
      return "Username can only contain letters, numbers, dots, or underscores.";
    }

    return null;
  }

  // ===== AGE VALIDATION =====
  validateAge({ value }) {
    if (!value || value.trim() === "") {
      return "Age is required.";
    }

    const age = parseInt(value, 10);
    if (isNaN(age)) {
      return "Age must be a number.";
    }

    if (age < 13) {
      return "You must be at least 13 years old.";
    }

    if (age > 120) {
      return "Please enter a valid age.";
    }

    return null;
  }

  // ===== REQUIRED FIELD =====
  validateRequired({ value, fieldName = "This field" }) {
    if (!value || value.trim() === "") {
      return `${fieldName} is required.`;
    }
    return null;
  }

  // ===== URL VALIDATION =====
  validateURL({ value }) {
    if (!value || value.trim() === "") {
      return "URL is required.";
    }

    const urlRegExp =
      /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\/\w\-.]*)*\/?$/;
    if (!urlRegExp.test(value)) {
      return "Invalid URL format.";
    }

    return null;
  }

  // ===== PINCODE VALIDATION =====
  validatePincode({ value }) {
    if (!value || value.trim() === "") {
      return "Pincode is required.";
    }

    const pinRegExp = /^[1-9][0-9]{5}$/; // 6-digit Indian postal code
    if (!pinRegExp.test(value)) {
      return "Invalid pincode format.";
    }

    return null;
  }

  // ===== ADDRESS VALIDATION =====
  validateAddress({ value }) {
    if (!value || value.trim() === "") {
      return "Address is required.";
    }

    if (value.trim().length < 5) {
      return "Address must be at least 5 characters long.";
    }

    return null;
  }
}

export default new Validation();
