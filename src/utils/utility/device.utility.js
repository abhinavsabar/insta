import {
  Dimensions,
  Keyboard,
  Platform,
  StatusBar,
  Vibration,
  Linking,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import DeviceInfo from 'react-native-device-info';

class DeviceUtility {
  // 📱 Screen Info
  static getScreenWidth() {
    return Dimensions.get('window').width;
  }

  static getScreenHeight() {
    return Dimensions.get('window').height;
  }

  static getPixelRatio() {
    return Dimensions.get('window').scale;
  }

  // 📲 Orientation Helpers
  static isPortrait() {
    const { height, width } = Dimensions.get('window');
    return height >= width;
  }

  static isLandscape() {
    const { height, width } = Dimensions.get('window');
    return width > height;
  }

  // ⌨️ Keyboard Controls
  static hideKeyboard() {
    Keyboard.dismiss();
  }

  // 🔋 Platform Check
  static isAndroid() {
    return Platform.OS === 'android';
  }

  static isIOS() {
    return Platform.OS === 'ios';
  }

  // 🧱 Status Bar Control
  static hideStatusBar() {
    StatusBar.setHidden(true, 'slide');
  }

  static showStatusBar() {
    StatusBar.setHidden(false, 'slide');
  }

  static setStatusBarColor(color, animated = true) {
    if (Platform.OS === 'android') {
      StatusBar.setBackgroundColor(color, animated);
    }
  }

  static setStatusBarStyle(style = 'default') {
    StatusBar.setBarStyle(style, true);
  }

  // 🌐 Internet Connection
  static async hasInternetConnection() {
    try {
      const state = await NetInfo.fetch();
      return state.isConnected && state.isInternetReachable;
    } catch (error) {
      console.log('NetInfo error:', error);
      return false;
    }
  }

  // 💥 Vibration
  static vibrate(duration = 100) {
    Vibration.vibrate(duration);
  }

  // 🔗 Open External URL
  static async openUrl(url) {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.warn('Cannot open URL:', url);
      }
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  }

  // 💡 Device Info
  static async isPhysicalDevice() {
    return !(await DeviceInfo.isEmulator());
  }

  static async getDeviceName() {
    return await DeviceInfo.getDeviceName();
  }

  static async getSystemVersion() {
    return await DeviceInfo.getSystemVersion();
  }

  static async getAppVersion() {
    return await DeviceInfo.getVersion();
  }

  static async getBuildNumber() {
    return await DeviceInfo.getBuildNumber();
  }
}

export default DeviceUtility;
