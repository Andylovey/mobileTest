import MockData from './booking.json';

const bookingApi = {
  fetchData() {
    return new Promise((resolve, reject) => {
      const currentTime = Math.floor(Date.now() / 1000);
      const expiryTime = parseInt(MockData.expiryTime);
      const isExpired = currentTime > expiryTime;

      if (isExpired) {
        return reject(new Error('数据已过期'));
      }
      resolve({
        code: 0,
        message: 'success',
        data: MockData,
      });
    });
  },
  refreshData() {
    return new Promise((resolve, reject) => {
      // 这里设置七天后过期
      const newExpiryTime = Math.floor(Date.now() / 1000) + 3600 * 24 * 7;
      const newBookingData = {
        ...MockData,
        expiryTime: newExpiryTime.toString(),
      };
      resolve({
        code: 0,
        message: 'success',
        data: newBookingData,
      });
    });
  },
};

export default bookingApi;
