import AsyncStorage from '@react-native-async-storage/async-storage';

class BeatnikLocalStorage {
  // Singleton pattern
  static instance = null;

  static getInstance() {
    if (!BeatnikLocalStorage.instance) {
      BeatnikLocalStorage.instance = new BeatnikLocalStorage();
    }
    return BeatnikLocalStorage.instance;
  }

  // 🔹 Save data
  async saveData(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }

  // 🔹 Read data
  async readData(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error reading data:', error);
      return null;
    }
  }

  // 🔹 Remove a specific key
  async removeData(key) {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing data:', error);
    }
  }

  // 🔹 Clear all data
  async clearAll() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  // 🔹 Check if a key exists
  async hasKey(key) {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.error('Error checking key existence:', error);
      return false;
    }
  }
}

// Export singleton instance
export default BeatnikLocalStorage.getInstance();
