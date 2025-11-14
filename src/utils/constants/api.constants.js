class Api {
  constructor() {
    this.environment = process.env.PROJECT_ENV ?? 'dev';
    this.version = process.env.API_VERSION ?? 'v1';

    // Base URLs (auto switch based on environment)
    this.baseUrls = {
      dev: 'https://dev-api.example.com',
      staging: 'https://staging-api.example.com',
      prod: 'https://api.example.com',
    };
  }

  // Get the active base URL
  get baseUrl() {
    return this.baseUrls[this.environment] || this.baseUrls.dev;
  }

  /* -------------------------------------------------------------------------- */
  /*                          AUTHENTICATION ENDPOINTS                           */
  /* -------------------------------------------------------------------------- */
  get loginEndpoint() {
    return `${this.baseUrl}/user/${this.version}/sign-in`;
  }

  get verifyOtpEndpoint() {
    return `${this.baseUrl}/user/${this.version}/verify-otp`;
  }

  get signupEndpoint() {
    return `${this.baseUrl}/user/${this.version}/sign-up`;
  }

  get ssoEndpoint() {
    return `${this.baseUrl}/user/${this.version}/sso-auth`;
  }

  get logoutEndpoint() {
    return `${this.baseUrl}/user/${this.version}/logout`;
  }

  get sendOtpEndpoint() {
    return `${this.baseUrl}/user/${this.version}/send-otp`;
  }

  /* -------------------------------------------------------------------------- */
  /*                              USER MANAGEMENT                                */
  /* -------------------------------------------------------------------------- */
  get profileEndpoint() {
    return `${this.baseUrl}/user/${this.version}/profile`;
  }

  get updateProfileEndpoint() {
    return `${this.baseUrl}/user/${this.version}/update-profile`;
  }

  get changePasswordEndpoint() {
    return `${this.baseUrl}/user/${this.version}/change-password`;
  }

  get forgotPasswordEndpoint() {
    return `${this.baseUrl}/user/${this.version}/forgot-password`;
  }

  get resetPasswordEndpoint() {
    return `${this.baseUrl}/user/${this.version}/reset-password`;
  }

  /* -------------------------------------------------------------------------- */
  /*                               FILE UPLOADS                                 */
  /* -------------------------------------------------------------------------- */
  get presignedUrl() {
    return `${this.baseUrl}/user/${this.version}/presigned-url`;
  }

  /* -------------------------------------------------------------------------- */
  /*                               CONTENT / NEWS                               */
  /* -------------------------------------------------------------------------- */
  get newsUrl() {
    return `${this.baseUrl}/user/${this.version}/articles`;
  }

  get singleNewsUrl() {
    return `${this.baseUrl}/user/${this.version}/article`;
  }

  /* -------------------------------------------------------------------------- */
  /*                             BANK / TRANSACTIONS                            */
  /* -------------------------------------------------------------------------- */
  get bankDetailsUrl() {
    return `${this.baseUrl}/user/${this.version}/bank-details`;
  }

  get requestUrl() {
    return `${this.baseUrl}/user/${this.version}/requests`;
  }

  /* -------------------------------------------------------------------------- */
  /*                             SUPPORT & HELP PAGES                           */
  /* -------------------------------------------------------------------------- */
  get contactSupportUrl() {
    return `${this.baseUrl}/support/${this.version}/contact`;
  }

  get helpCenterUrl() {
    return `${this.baseUrl}/support/${this.version}/help-center`;
  }

  get faqUrl() {
    return `${this.baseUrl}/support/${this.version}/faq`;
  }

  get feedbackUrl() {
    return `${this.baseUrl}/support/${this.version}/feedback`;
  }

  /* -------------------------------------------------------------------------- */
  /*                            APP INFORMATION PAGES                            */
  /* -------------------------------------------------------------------------- */
  get aboutUrl() {
    return `${this.baseUrl}/info/${this.version}/about`;
  }

  get privacyPolicyUrl() {
    return `${this.baseUrl}/info/${this.version}/privacy-policy`;
  }

  get termsUrl() {
    return `${this.baseUrl}/info/${this.version}/terms`;
  }

  get appUpdateUrl() {
    return `${this.baseUrl}/info/${this.version}/update`;
  }

  /* -------------------------------------------------------------------------- */
  /*                            GENERAL PROJECT LINKS                            */
  /* -------------------------------------------------------------------------- */
  get homePageUrl() {
    return `https://www.example.com`;
  }

  get contactEmail() {
    return `support@example.com`;
  }

  get socialLinks() {
    return {
      instagram: 'https://instagram.com/example',
      twitter: 'https://twitter.com/example',
      facebook: 'https://facebook.com/example',
      linkedin: 'https://linkedin.com/company/example',
    };
  }
}

export default new Api();
