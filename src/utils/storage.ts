import AsyncStorage from '@react-native-async-storage/async-storage';

const storage = {
  setItem: async (key: string, val: string) => {
    try {
      await AsyncStorage.setItem(key, val);
    } catch (error) {
      console.log(error);
    }
  },
  getItem: async (key: string) => {
    try {
      const data = await AsyncStorage.getItem(key);
      if (data !== null) {
        return data;
      }
    } catch (error) {
      console.log(error);
    }
  },
};

export default storage;