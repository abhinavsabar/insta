// AppTexts.js
// Centralized app-wide text constants for easy localization and maintenance

class AppTexts {
  /* -------------------------------------------------------------------------- */
  /*                              ONBOARDING TEXTS                              */
  /* -------------------------------------------------------------------------- */
  static onBoardingTitle1 = "Choose your product";
  static onBoardingTitle2 = "Select Payment Method";
  static onBoardingTitle3 = "Deliver at your doorstep";

  static onBoardingSubTitle1 =
    "Welcome to a world of limitless choices. Your perfect product awaits!";
  static onBoardingSubTitle2 =
    "For seamless transactions, choose your payment path. Your convenience, our priority!";
  static onBoardingSubTitle3 =
    "From our doorstep to yours. Swift, secure, and contactless delivery!";

  /* -------------------------------------------------------------------------- */
  /*                         AUTHENTICATION / LOGIN TEXTS                       */
  /* -------------------------------------------------------------------------- */
  static firstName = "First Name";
  static lastName = "Last Name";
  static username = "Username";
  static email = "Email";
  static phoneNo = "Phone Number";
  static password = "Password";
  static newPassword = "New Password";
  static confirmPassword = "Confirm Password";
  static rememberMe = "Remember Me";
  static forgetPassword = "Forgot Password?";
  static signIn = "Sign In";
  static signUp = "Sign Up";
  static createAccount = "Create Account";
  static orSignInWith = "or sign in with";
  static orSignUpWith = "or sign up with";
  static iAgreeTo = "I agree to";
  static privacyPolicy = "Privacy Policy";
  static termsOfUse = "Terms of Use";
  static and = "and";
  static continueText = "Continue";
  static submit = "Submit";
  static done = "Done";
  static logout = "Logout";
  static skip = "Skip";

  static loginTitle = "Welcome Back";
  static loginSubTitle =
    "Discover limitless choices and unmatched convenience.";
  static signUpTitle = "Let's create your account";
  static forgetPasswordTitle = "Forgot Password?";
  static forgetPasswordSubTitle =
    "Enter your email and we’ll send you a link to reset your password.";

  static changeYourPasswordTitle = "Password Reset Email Sent";
  static changeYourPasswordSubTitle =
    "Check your inbox to reset your password securely.";

  static confirmEmail = "Verify Your Email Address!";
  static confirmEmailSubTitle =
    "Verify your email to activate your account and start exploring.";

  static yourAccountCreatedTitle = "Account Created Successfully!";
  static yourAccountCreatedSubTitle =
    "Welcome aboard! Enjoy seamless shopping and exclusive offers.";

  /* -------------------------------------------------------------------------- */
  /*                                 HOME TEXTS                                 */
  /* -------------------------------------------------------------------------- */
  static homeAppbarTitle = "Good Day for Shopping";
  static homeAppbarSubTitle = "Welcome, User";
  static searchPlaceholder = "Search for products, brands, or categories...";
  static viewAll = "View All";
  static popular = "Popular";
  static trending = "Trending";
  static recommended = "Recommended";
  static seeMore = "See More";

  /* -------------------------------------------------------------------------- */
  /*                               BUTTON LABELS                                */
  /* -------------------------------------------------------------------------- */
  static ok = "OK";
  static cancel = "Cancel";
  static yes = "Yes";
  static no = "No";
  static save = "Save";
  static delete = "Delete";
  static retry = "Retry";
  static next = "Next";
  static previous = "Previous";
  static update = "Update";
  static edit = "Edit";
  static close = "Close";

  /* -------------------------------------------------------------------------- */
  /*                                ALERT MESSAGES                              */
  /* -------------------------------------------------------------------------- */
  static error = "Something went wrong!";
  static success = "Operation successful!";
  static invalidEmail = "Please enter a valid email address.";
  static invalidPassword =
    "Password must be at least 8 characters long, including a number and symbol.";
  static passwordsNotMatch = "Passwords do not match.";
  static fillAllFields = "Please fill in all fields.";
  static networkError = "Network error. Check your internet connection.";
  static permissionDenied =
    "Permission denied. Please enable it from settings.";
  static comingSoon = "This feature is coming soon!";
  static noDataFound = "No data found.";
  static loading = "Loading...";
  static successMessage = "Your action was completed successfully!";
  static logoutConfirm = "Are you sure you want to logout?";

  /* -------------------------------------------------------------------------- */
  /*                              PERMISSION PROMPTS                            */
  /* -------------------------------------------------------------------------- */
  static permissions = [
    {
      key: "camera",
      title: "Camera Access",
      message:
        "We need access to your camera to let you take photos or scan QR codes.",
    },
    {
      key: "location",
      title: "Location Access",
      message:
        "We need your location to provide better recommendations and delivery options.",
    },
    {
      key: "storage",
      title: "Storage Access",
      message:
        "We need storage access to upload or save files and images securely.",
    },
    {
      key: "notification",
      title: "Notification Access",
      message:
        "Enable notifications to stay updated on offers and order status.",
    },
  ];

  /* -------------------------------------------------------------------------- */
  /*                                 APP GENERAL                                */
  /* -------------------------------------------------------------------------- */
  static appName = "App";
  static poweredBy = "Powered by App Technologies";
  static version = "Version 1.0.0";
  static language = "Language";
  static theme = "Theme";
  static darkMode = "Dark Mode";
  static lightMode = "Light Mode";
  static currency = "Currency";
}

export default AppTexts;
