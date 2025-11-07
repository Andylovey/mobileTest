import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import bookingApi from '../utils/api';
import storage from '../utils/storage';
import { BookingData, ResponseData } from '../types';

function AppContent() {
  const [bookingData, setBookingData] = useState<BookingData>();

  useEffect(() => {
    fetchOriginData();
  }, []);

  const fetchOriginData = async () => {
    try {
      const result = (await bookingApi.fetchData()) as ResponseData;
      console.log('result fetch', result);
      storage.setItem('bookingData', JSON.stringify(result.data));
      setBookingData(result.data);
    } catch (error) {
      if (error instanceof Error) {
        // Alert.alert(error.message);
        // 数据过期后拉取数据
        refreshOriginData();
      }
    }
  };

  const refreshOriginData = async () => {
    try {
      const result = (await bookingApi.refreshData()) as ResponseData;
      console.log('result refresh', result);
      storage.setItem('bookingData', JSON.stringify(result.data));
      setBookingData(result.data);
    } catch (error) {
      if (error instanceof Error) {
        console.error('err:' + error.message);
      }
    }
  };

  const { shipReference, segments, expiryTime } = bookingData ?? {};

  return (
    <SafeAreaView style={styles.safeAreaViewWrap}>
      <View>
        <Text>shipReference: {shipReference}</Text>
        <Text>
          expiryTime: {new Date(Number(expiryTime) * 1000).toDateString()}
        </Text>
        {segments?.map(item => {
          const { originAndDestinationPair } = item ?? {};
          const { destination, destinationCity, origin, originCity } =
            originAndDestinationPair ?? {};
          return (
            <View key={item.id} style={styles.listItem}>
              <Text>destination Code: {destination.code}</Text>
              <Text>destinationCity: {destinationCity} </Text>
              <Text>origin Code: {origin.code}</Text>
              <Text>originCity: {originCity}</Text>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaViewWrap: {
    flex: 1,
  },
  listItem: {
    marginVertical: 30,
  },
});

export default AppContent;
